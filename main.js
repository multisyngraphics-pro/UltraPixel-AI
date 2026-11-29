import "./style.css";

import * as ort from "onnxruntime-web/webgpu";
import * as ortWasm from "onnxruntime-web";
ortWasm.env.wasm.wasmPaths =
  "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/";

ortWasm.env.wasm.numThreads = 1;

const $ = (id) => document.getElementById(id);
const fileInput = $("fileInput"), dropzone = $("dropzone"), editor = $("editor");
let sourceImage = null, sourceName = "image", selectedSize = 3840, selectedFormat = "image/png";
let resultBlob = null, resultUrl = null, session = null, engineName = "";

const MODEL_WEBGPU = "https://huggingface.co/vlad-grig/realesr-general-x4v3-onnx/resolve/main/onnx/model_fp16.onnx";
const MODEL_WASM = "https://huggingface.co/vlad-grig/realesr-general-x4v3-onnx/resolve/main/onnx/model.onnx";

$("browseBtn").onclick = () => fileInput.click();
dropzone.onclick = (e) => { if (e.target.id !== "browseBtn") fileInput.click(); };
["dragenter","dragover"].forEach(evt => dropzone.addEventListener(evt, e => { e.preventDefault(); dropzone.classList.add("drag"); }));
["dragleave","drop"].forEach(evt => dropzone.addEventListener(evt, e => { e.preventDefault(); dropzone.classList.remove("drag"); }));
dropzone.addEventListener("drop", e => { const f=e.dataTransfer.files?.[0]; if(f) loadFile(f); });
fileInput.addEventListener("change", e => { if(e.target.files?.[0]) loadFile(e.target.files[0]); });

function loadFile(file) {
  if (!["image/png","image/jpeg","image/webp"].includes(file.type)) return setStatus("Please choose a PNG, JPG or WebP image.");
  if (file.size > 25 * 1024 * 1024) return setStatus("For this first version, please use an image smaller than 25 MB.");
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    sourceImage = img; sourceName = file.name.replace(/\.[^.]+$/, "") || "image";
    $("preview").src = url; $("fileMeta").textContent = `${img.naturalWidth} × ${img.naturalHeight} px · ${(file.size/1024/1024).toFixed(2)} MB`;
    dropzone.classList.add("hidden"); editor.classList.remove("hidden"); $("upscaleBtn").disabled = false;
    $("result").classList.add("hidden"); setStatus("Ready to enhance.");
  };
  img.onerror = () => setStatus("This image could not be opened.");
  img.src = url;
}
$("removeBtn").onclick = () => {
  sourceImage=null; fileInput.value=""; editor.classList.add("hidden"); dropzone.classList.remove("hidden");
  $("result").classList.add("hidden"); $("upscaleBtn").disabled=true;
  if(resultUrl) URL.revokeObjectURL(resultUrl); resultUrl=null; resultBlob=null;
};
document.querySelectorAll(".resolution").forEach(b => b.onclick=()=>{document.querySelectorAll(".resolution").forEach(x=>x.classList.remove("active"));b.classList.add("active");selectedSize=Number(b.dataset.size);});
document.querySelectorAll(".format").forEach(b => b.onclick=()=>{document.querySelectorAll(".format").forEach(x=>x.classList.remove("active"));b.classList.add("active");selectedFormat=b.dataset.format;});

function setStatus(msg){ $("status").textContent=msg; }
function progress(p,msg){ $("progress").classList.remove("hidden"); $("progressBar").style.width=`${p}%`; $("progressPct").textContent=`${Math.round(p)}%`; $("progressText").textContent=msg; }

async function getSession() {
  if(session) return session;
  setStatus("Loading AI model. The first download may take a moment…");
  try {
    if (navigator.gpu) {
      session = await ort.InferenceSession.create(MODEL_WEBGPU,{executionProviders:["webgpu"]});
      engineName = "WebGPU";
    } else {
      session = await ortWasm.InferenceSession.create(MODEL_WASM,{executionProviders:["wasm"]});
      engineName = "WASM CPU";
    }
    return session;
  } catch (err) {
    console.error(err);
    // If WebGPU model failed, try the CPU-compatible FP32 model.
    if (engineName !== "WASM CPU") {
      session = await ortWasm.InferenceSession.create(MODEL_WASM,{executionProviders:["wasm"]});
      engineName = "WASM CPU";
      return session;
    }
    throw err;
  }
}

function canvasToTensor(canvas) {
  const ctx=canvas.getContext("2d",{willReadFrequently:true}), {data}=ctx.getImageData(0,0,canvas.width,canvas.height);
  const plane=canvas.width*canvas.height, out=new Float32Array(plane*3);
  for(let i=0;i<plane;i++){out[i]=data[i*4]/255;out[plane+i]=data[i*4+1]/255;out[plane*2+i]=data[i*4+2]/255;}
  return new ort.Tensor("float32",out,[1,3,canvas.height,canvas.width]);
}
function tensorToCanvas(tensor) {
  const [,,h,w]=tensor.dims, a=tensor.data, plane=h*w;
  const c=document.createElement("canvas"); c.width=w;c.height=h;
  const ctx=c.getContext("2d"), image=ctx.createImageData(w,h);
  for(let i=0;i<plane;i++){image.data[i*4]=Math.max(0,Math.min(255,a[i]*255));image.data[i*4+1]=Math.max(0,Math.min(255,a[plane+i]*255));image.data[i*4+2]=Math.max(0,Math.min(255,a[plane*2+i]*255));image.data[i*4+3]=255;}
  ctx.putImageData(image,0,0); return c;
}
async function runTile(sess, tile) {
  const input=canvasToTensor(tile);
  const feeds={}; feeds[sess.inputNames[0]]=input;
  const output=await sess.run(feeds);
  return tensorToCanvas(output[sess.outputNames[0]]);
}
async function upscaleTiled(sess, image) {
  const tileSize=256, overlap=16, scale=4;
  const out=document.createElement("canvas"); out.width=image.width*scale; out.height=image.height*scale;
  const outCtx=out.getContext("2d");
  const cols=Math.ceil(image.width/tileSize), rows=Math.ceil(image.height/tileSize), total=cols*rows;
  let done=0;
  for(let y=0;y<image.height;y+=tileSize){
    for(let x=0;x<image.width;x+=tileSize){
      const sx=Math.max(0,x-overlap), sy=Math.max(0,y-overlap);
      const ex=Math.min(image.width,x+tileSize+overlap), ey=Math.min(image.height,y+tileSize+overlap);
      const tile=document.createElement("canvas");tile.width=ex-sx;tile.height=ey-sy;
      tile.getContext("2d").drawImage(image,sx,sy,ex-sx,ey-sy,0,0,tile.width,tile.height);
      const enhanced=await runTile(sess,tile);
      const cropL=(x-sx)*scale,cropT=(y-sy)*scale;
      const cropR=(ex-(x+Math.min(tileSize,image.width-x)))*scale;
      const cropB=(ey-(y+Math.min(tileSize,image.height-y)))*scale;
      const dw=Math.min(tileSize,image.width-x)*scale, dh=Math.min(tileSize,image.height-y)*scale;
      outCtx.drawImage(enhanced,cropL,cropT,dw,dh,x*scale,y*scale,dw,dh);
      done++; progress(10+done/total*75,`Enhancing tile ${done} of ${total} · ${engineName}`);
      await new Promise(r=>setTimeout(r,0));
    }
  }
  return out;
}
function fitLongEdge(canvas, target) {
  const long=Math.max(canvas.width,canvas.height);
  const ratio=target/long, w=Math.max(1,Math.round(canvas.width*ratio)), h=Math.max(1,Math.round(canvas.height*ratio));
  const final=document.createElement("canvas");final.width=w;final.height=h;
  const ctx=final.getContext("2d");ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";ctx.drawImage(canvas,0,0,w,h);
  return final;
}
function canvasBlob(canvas,type){return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error("Could not export image.")),type,type==="image/jpeg"?0.94:undefined));}

$("upscaleBtn").onclick = async () => {
  if(!sourceImage) return;
  $("upscaleBtn").disabled=true; $("result").classList.add("hidden");
  try {
    progress(2,"Loading AI model…");
    const sess=await getSession();
    const input=document.createElement("canvas");input.width=sourceImage.naturalWidth;input.height=sourceImage.naturalHeight;
    input.getContext("2d").drawImage(sourceImage,0,0);
    const aiCanvas=await upscaleTiled(sess,input);
    progress(90,"Preparing selected resolution…");
    const finalCanvas=fitLongEdge(aiCanvas,selectedSize);
    resultBlob=await canvasBlob(finalCanvas,selectedFormat);
    if(resultUrl) URL.revokeObjectURL(resultUrl);
    resultUrl=URL.createObjectURL(resultBlob);
    $("resultPreview").src=resultUrl;
    $("resultMeta").textContent=`${finalCanvas.width} × ${finalCanvas.height} px · ${(resultBlob.size/1024/1024).toFixed(2)} MB · ${engineName}`;
    $("result").classList.remove("hidden");progress(100,"Finished");setStatus("Your image has been enhanced successfully.");
  } catch(err) {
    console.error(err); setStatus(`Upscaling failed: ${err.message || "Your device may not have enough memory."}`);
    progress(0,"Could not complete");
  } finally { $("upscaleBtn").disabled=false; }
};
$("downloadBtn").onclick=()=>{
  if(!resultUrl)return;
  const ext=selectedFormat==="image/jpeg"?"jpg":selectedFormat==="image/webp"?"webp":"png";
  const a=document.createElement("a");a.href=resultUrl;a.download=`${sourceName}-ultrapixel-${selectedSize}.${ext}`;a.click();
};
