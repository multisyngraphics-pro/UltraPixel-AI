
import "./style.css";
import * as ort from "onnxruntime-web/webgpu";
import * as ortWasm from "onnxruntime-web";

ortWasm.env.wasm.wasmPaths =
  "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/";

ortWasm.env.wasm.numThreads = 1;

const $ = (id) => document.getElementById(id);

const fileInput = $("fileInput");
const dropzone = $("dropzone");
const editor = $("editor");

const MODEL_WEBGPU =
  "https://huggingface.co/vlad-grig/realesr-general-x4v3-onnx/resolve/main/onnx/model_fp16.onnx";

const MODEL_WASM =
  "https://huggingface.co/vlad-grig/realesr-general-x4v3-onnx/resolve/main/onnx/model.onnx";

const MODEL_MODNET =
  "https://huggingface.co/fazicreations134/pixlume-ai-models/resolve/main/modnet.onnx";

const MODEL_GFPGAN =
  "https://huggingface.co/fazicreations134/pixlume-ai-models/resolve/main/gfpgan.onnx";

let sourceImage = null;
let sourceName = "image";
let sourceUrl = null;

let selectedSize = 3840;
let selectedFormat = "image/png";

let resultBlob = null;
let resultUrl = null;
let originalResultUrl = null;

let session = null;
let modnetSession = null;
let gfpganSession = null;
let engineName = "";

let backgroundEnabled = false;
let portraitEnabled = false;
let cropEnabled = false;
let showOriginal = false;

let cropRatio = "free";

// ------------------------------------
// ADD FEATURE CONTROLS
// ------------------------------------

const featureBox = document.createElement("div");

featureBox.innerHTML = `
<style>
.px-features {
  display:grid;
  gap:12px;
  margin:18px 0;
}
.px-feature {
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:12px;
  padding:13px;
  border:1px solid #ffffff20;
  border-radius:11px;
  background:#ffffff07;
}
.px-feature strong {
  display:block;
  font-size:12px;
  color:#f4f6fb;
}
.px-feature small {
  display:block;
  color:#8996ad;
  font-size:10px;
  margin-top:4px;
}
.px-toggle {
  accent-color:#8995ff;
  width:19px;
  height:19px;
  cursor:pointer;
}
.px-crop {
  display:flex;
  gap:8px;
  align-items:center;
  flex-wrap:wrap;
}
.px-crop select {
  padding:10px;
  border-radius:8px;
  background:#151d30;
  color:white;
  border:1px solid #ffffff30;
}
.px-action {
  border:1px solid #8794ff;
  background:#8794ff20;
  color:#c5caff;
  padding:9px 13px;
  border-radius:8px;
  cursor:pointer;
}
.px-compare {
  display:flex;
  gap:8px;
  margin:15px 0;
}
.px-compare button {
  flex:1;
  padding:11px;
  border-radius:8px;
  border:1px solid #8794ff;
  background:#8794ff20;
  color:white;
  cursor:pointer;
}
</style>

<div class="px-features">

  <div class="px-feature">
    <div>
      <strong>AI Background Removal</strong>
      <small>Remove image background using MODNet</small>
    </div>
    <input class="px-toggle" id="bgToggle" type="checkbox">
  </div>

  <div class="px-feature">
    <div>
      <strong>AI Portrait Enhancement</strong>
      <small>Enhance portrait details using GFPGAN</small>
    </div>
    <input class="px-toggle" id="portraitToggle" type="checkbox">
  </div>

  <div class="px-feature">
    <div>
      <strong>Crop Image</strong>
      <small>Choose a crop ratio and apply crop</small>
    </div>
    <input class="px-toggle" id="cropToggle" type="checkbox">
  </div>

  <div class="px-feature" id="cropOptions" style="display:none">
    <div>
      <strong>Crop Ratio</strong>
      <small>Apply a centered crop</small>
    </div>
    <div class="px-crop">
      <select id="cropRatio">
        <option value="free">Free / Original</option>
        <option value="1:1">1:1 Square</option>
        <option value="4:5">4:5 Portrait</option>
        <option value="3:4">3:4 Portrait</option>
        <option value="16:9">16:9 Landscape</option>
        <option value="9:16">9:16 Story</option>
      </select>
      <button class="px-action" id="applyCrop">Apply Crop</button>
      <button class="px-action" id="resetCrop">Reset</button>
    </div>
  </div>

</div>
`;

const controls = document.querySelector(".controls");

controls.insertBefore(
  featureBox,
  controls.querySelector(".primary-button")
);

$("bgToggle").onchange = (e) => {
  backgroundEnabled = e.target.checked;
};

$("portraitToggle").onchange = (e) => {
  portraitEnabled = e.target.checked;
};

$("cropToggle").onchange = (e) => {
  cropEnabled = e.target.checked;
  $("cropOptions").style.display =
    cropEnabled ? "flex" : "none";
};

$("cropRatio").onchange = (e) => {
  cropRatio = e.target.value;
};

// ------------------------------------
// CROP SYSTEM
// ------------------------------------

let croppedImage = null;

function cropCanvas(image, ratio) {
  const canvas = document.createElement("canvas");

  const w = image.naturalWidth || image.width;
  const h = image.naturalHeight || image.height;

  let targetRatio = w / h;

  if (ratio !== "free") {
    const parts = ratio.split(":").map(Number);
    targetRatio = parts[0] / parts[1];
  }

  let sx = 0;
  let sy = 0;
  let sw = w;
  let sh = h;

  if (w / h > targetRatio) {
    sw = h * targetRatio;
    sx = (w - sw) / 2;
  } else {
    sh = w / targetRatio;
    sy = (h - sh) / 2;
  }

  canvas.width = Math.round(sw);
  canvas.height = Math.round(sh);

  canvas.getContext("2d").drawImage(
    image,
    sx, sy, sw, sh,
    0, 0, canvas.width, canvas.height
  );

  return canvas;
}

$("applyCrop").onclick = () => {
  if (!sourceImage) return;

  if (cropRatio === "free") {
    croppedImage = null;
    setStatus("Original image dimensions restored.");
    return;
  }

  croppedImage = cropCanvas(sourceImage, cropRatio);

  $("preview").src = croppedImage.toDataURL("image/png");

  $("fileMeta").textContent =
    `${croppedImage.width} × ${croppedImage.height} px · Cropped`;

  setStatus("Crop applied successfully.");
};

$("resetCrop").onclick = () => {
  croppedImage = null;

  if (sourceImage) {
    $("preview").src = sourceUrl;
    $("fileMeta").textContent =
      `${sourceImage.naturalWidth} × ${sourceImage.naturalHeight} px`;
  }

  setStatus("Crop reset.");
};

// ------------------------------------
// FILE UPLOAD
// ------------------------------------

$("browseBtn").onclick = () => fileInput.click();

dropzone.onclick = (e) => {
  if (e.target.id !== "browseBtn") fileInput.click();
};

["dragenter", "dragover"].forEach((evt) => {
  dropzone.addEventListener(evt, (e) => {
    e.preventDefault();
    dropzone.classList.add("drag");
  });
});

["dragleave", "drop"].forEach((evt) => {
  dropzone.addEventListener(evt, (e) => {
    e.preventDefault();
    dropzone.classList.remove("drag");
  });
});

dropzone.addEventListener("drop", (e) => {
  const file = e.dataTransfer.files?.[0];
  if (file) loadFile(file);
});

fileInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (file) loadFile(file);
});

function loadFile(file) {
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
    return setStatus("Please choose PNG, JPG or WebP.");
  }

  if (file.size > 25 * 1024 * 1024) {
    return setStatus("Please use an image smaller than 25 MB.");
  }

  const url = URL.createObjectURL(file);
  const img = new Image();

  img.onload = () => {
    if (sourceUrl) URL.revokeObjectURL(sourceUrl);

    sourceUrl = url;
    sourceImage = img;
    croppedImage = null;

    sourceName = file.name.replace(/\.[^.]+$/, "") || "image";

    $("preview").src = url;

    $("fileMeta").textContent =
      `${img.naturalWidth} × ${img.naturalHeight} px · ${(file.size / 1048576).toFixed(2)} MB`;

    dropzone.classList.add("hidden");
    editor.classList.remove("hidden");

    $("upscaleBtn").disabled = false;
    $("result").classList.add("hidden");

    if (resultUrl) URL.revokeObjectURL(resultUrl);
    if (originalResultUrl) URL.revokeObjectURL(originalResultUrl);

    resultUrl = null;
    originalResultUrl = null;
    resultBlob = null;

    setStatus("Image ready.");
  };

  img.onerror = () => {
    URL.revokeObjectURL(url);
    setStatus("Image could not be opened.");
  };

  img.src = url;
}

// ------------------------------------
// REMOVE IMAGE
// ------------------------------------

$("removeBtn").onclick = () => {
  sourceImage = null;
  croppedImage = null;
  fileInput.value = "";

  editor.classList.add("hidden");
  dropzone.classList.remove("hidden");

  $("result").classList.add("hidden");
  $("upscaleBtn").disabled = true;

  [sourceUrl, resultUrl, originalResultUrl].forEach((url) => {
    if (url) URL.revokeObjectURL(url);
  });

  sourceUrl = null;
  resultUrl = null;
  originalResultUrl = null;
  resultBlob = null;
};

// ------------------------------------
// RESOLUTION
// ------------------------------------

document.querySelectorAll(".resolution").forEach((button) => {
  button.onclick = () => {
    document.querySelectorAll(".resolution").forEach((item) => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    selectedSize = Number(button.dataset.size);
  };
});

// ------------------------------------
// FORMAT
// ------------------------------------

document.querySelectorAll(".format").forEach((button) => {
  button.onclick = () => {
    document.querySelectorAll(".format").forEach((item) => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    selectedFormat = button.dataset.format;
  };
});

// ------------------------------------
// STATUS AND PROGRESS
// ------------------------------------

function setStatus(message) {
  $("status").textContent = message;
}

function progress(percent, message) {
  $("progress").classList.remove("hidden");
  $("progressBar").style.width = `${percent}%`;
  $("progressPct").textContent = `${Math.round(percent)}%`;
  $("progressText").textContent = message;
}

// ------------------------------------
// LOAD UPSCALER
// ------------------------------------

async function getSession() {
  if (session) return session;

  setStatus("Loading upscaler model...");

  try {
    if (navigator.gpu) {
      session = await ort.InferenceSession.create(
        MODEL_WEBGPU,
        { executionProviders: ["webgpu"] }
      );

      engineName = "WebGPU";
    } else {
      session = await ortWasm.InferenceSession.create(
        MODEL_WASM,
        { executionProviders: ["wasm"] }
      );

      engineName = "WASM CPU";
    }

    return session;

  } catch (error) {
    console.warn("WebGPU failed. Trying WASM.", error);

    session = await ortWasm.InferenceSession.create(
      MODEL_WASM,
      { executionProviders: ["wasm"] }
    );

    engineName = "WASM CPU";
    return session;
  }
}

// ------------------------------------
// LOAD EXTRA AI MODELS
// ------------------------------------

async function getModnetSession() {
  if (!modnetSession) {
    setStatus("Loading MODNet background model...");

    modnetSession = await ortWasm.InferenceSession.create(
      MODEL_MODNET,
      { executionProviders: ["wasm"] }
    );
  }

  return modnetSession;
}

async function getGfpganSession() {
  if (!gfpganSession) {
    setStatus("Loading GFPGAN portrait model...");

    gfpganSession = await ortWasm.InferenceSession.create(
      MODEL_GFPGAN,
      { executionProviders: ["wasm"] }
    );
  }

  return gfpganSession;
}

// ------------------------------------
// IMAGE TO TENSOR
// ------------------------------------

function imageTensor(canvas, size = null, normalize = false) {
  const w = size || canvas.width;
  const h = size || canvas.height;

  const temp = document.createElement("canvas");
  temp.width = w;
  temp.height = h;

  const ctx = temp.getContext("2d", {
    willReadFrequently: true
  });

  ctx.drawImage(canvas, 0, 0, w, h);

  const data = ctx.getImageData(0, 0, w, h).data;
  const plane = w * h;
  const output = new Float32Array(plane * 3);

  for (let i = 0; i < plane; i++) {
    for (let c = 0; c < 3; c++) {
      const value = data[i * 4 + c] / 255;

      output[c * plane + i] =
        normalize ? (value * 2 - 1) : value;
    }
  }

  return new ortWasm.Tensor(
    "float32",
    output,
    [1, 3, h, w]
  );
}

// ------------------------------------
// TENSOR TO CANVAS
// ------------------------------------

function tensorToCanvas(tensor, normalized = false) {
  const dims = tensor.dims;

  const height = dims[dims.length - 2];
  const width = dims[dims.length - 1];

  const channels = dims[1] || 3;
  const plane = height * width;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  const pixels = ctx.createImageData(width, height);

  for (let i = 0; i < plane; i++) {
    for (let c = 0; c < 3; c++) {
      let value = tensor.data[c * plane + i];

      if (normalized) value = (value + 1) / 2;

      pixels.data[i * 4 + c] =
        Math.max(0, Math.min(255, Math.round(value * 255)));
    }

    pixels.data[i * 4 + 3] = 255;
  }

  ctx.putImageData(pixels, 0, 0);
  return canvas;
}

// ------------------------------------
// MODNET BACKGROUND REMOVAL
// ------------------------------------

async function removeBackground(image) {
  const sess = await getModnetSession();

  const inputSize = 512;
  const input = imageTensor(image, inputSize, true);

  let outputs;

  try {
    outputs = await sess.run({
      [sess.inputNames[0]]: input
    });

    const matte = outputs[sess.outputNames[0]];

    const maskCanvas = document.createElement("canvas");
    maskCanvas.width = matte.dims[matte.dims.length - 1];
    maskCanvas.height = matte.dims[matte.dims.length - 2];

    const maskCtx = maskCanvas.getContext("2d");
    const maskData = maskCtx.createImageData(
      maskCanvas.width,
      maskCanvas.height
    );

    for (let i = 0; i < matte.data.length; i++) {
      let value = matte.data[i];

      // MODNet matte is expected to be a 0..1 alpha mask.
      value = Math.max(0, Math.min(1, value));

      const alpha = Math.round(value * 255);

      maskData.data[i * 4] = 255;
      maskData.data[i * 4 + 1] = 255;
      maskData.data[i * 4 + 2] = 255;
      maskData.data[i * 4 + 3] = alpha;
    }

    maskCtx.putImageData(maskData, 0, 0);

    const output = document.createElement("canvas");
    output.width = image.width;
    output.height = image.height;

    const ctx = output.getContext("2d");

    ctx.drawImage(image, 0, 0);
    ctx.globalCompositeOperation = "destination-in";
    ctx.drawImage(maskCanvas, 0, 0, output.width, output.height);
    ctx.globalCompositeOperation = "source-over";

    return output;

  } finally {
    input.dispose?.();

    if (outputs) {
      Object.values(outputs).forEach((t) => t.dispose?.());
    }
  }
}

// ------------------------------------
// GFPGAN PORTRAIT ENHANCEMENT
// ------------------------------------

async function enhancePortrait(image) {
  const sess = await getGfpganSession();

  const input = imageTensor(image, 512, true);
  let outputs;

  try {
    outputs = await sess.run({
      [sess.inputNames[0]]: input
    });

    const output = tensorToCanvas(
      outputs[sess.outputNames[0]],
      true
    );

    const finalCanvas = document.createElement("canvas");
    finalCanvas.width = image.width;
    finalCanvas.height = image.height;

    const ctx = finalCanvas.getContext("2d");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    ctx.drawImage(
      output,
      0, 0,
      finalCanvas.width,
      finalCanvas.height
    );

    return finalCanvas;

  } finally {
    input.dispose?.();

    if (outputs) {
      Object.values(outputs).forEach((t) => t.dispose?.());
    }
  }
}

// ------------------------------------
// UPSCALER TENSOR PROCESSING
// ------------------------------------

function canvasToTensor(canvas) {
  const data = canvas.getContext("2d", {
    willReadFrequently: true
  }).getImageData(0, 0, canvas.width, canvas.height).data;

  const plane = canvas.width * canvas.height;
  const output = new Float32Array(plane * 3);

  for (let i = 0; i < plane; i++) {
    output[i] = data[i * 4] / 255;
    output[plane + i] = data[i * 4 + 1] / 255;
    output[plane * 2 + i] = data[i * 4 + 2] / 255;
  }

  return new ort.Tensor(
    "float32",
    output,
    [1, 3, canvas.height, canvas.width]
  );
}

function upscaleTensorToCanvas(tensor) {
  const [, , height, width] = tensor.dims;
  const data = tensor.data;
  const plane = height * width;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  const pixels = ctx.createImageData(width, height);

  for (let i = 0; i < plane; i++) {
    pixels.data[i * 4] =
      Math.max(0, Math.min(255, Math.round(data[i] * 255)));

    pixels.data[i * 4 + 1] =
      Math.max(0, Math.min(255, Math.round(data[plane + i] * 255)));

    pixels.data[i * 4 + 2] =
      Math.max(0, Math.min(255, Math.round(data[plane * 2 + i] * 255)));

    pixels.data[i * 4 + 3] = 255;
  }

  ctx.putImageData(pixels, 0, 0);
  return canvas;
}

async function runTile(sess, tile) {
  const input = canvasToTensor(tile);
  let outputs;

  try {
    outputs = await sess.run({
      [sess.inputNames[0]]: input
    });

    return upscaleTensorToCanvas(
      outputs[sess.outputNames[0]]
    );

  } finally {
    input.dispose?.();

    if (outputs) {
      Object.values(outputs).forEach((t) => t.dispose?.());
    }
  }
}

// ------------------------------------
// TILED UPSCALING
// ------------------------------------

async function upscaleTiled(sess, image, targetSize) {
  const tileSize = 484;
  const overlap = 16;
  const scale = 4;

  const originalWidth = image.width * scale;
  const originalHeight = image.height * scale;

  const resizeRatio =
    targetSize / Math.max(originalWidth, originalHeight);

  const output = document.createElement("canvas");

  output.width = Math.max(1, Math.round(originalWidth * resizeRatio));
  output.height = Math.max(1, Math.round(originalHeight * resizeRatio));

  const ctx = output.getContext("2d");

  const cols = Math.ceil(image.width / tileSize);
  const rows = Math.ceil(image.height / tileSize);
  const total = cols * rows;

  let completed = 0;

  for (let y = 0; y < image.height; y += tileSize) {
    for (let x = 0; x < image.width; x += tileSize) {
      const sx = Math.max(0, x - overlap);
      const sy = Math.max(0, y - overlap);

      const ex = Math.min(image.width, x + tileSize + overlap);
      const ey = Math.min(image.height, y + tileSize + overlap);

      const tile = document.createElement("canvas");
      tile.width = ex - sx;
      tile.height = ey - sy;

      tile.getContext("2d").drawImage(
        image,
        sx, sy,
        tile.width, tile.height,
        0, 0,
        tile.width, tile.height
      );

      let enhanced;

      try {
        enhanced = await runTile(sess, tile);

        const cropX = (x - sx) * scale;
        const cropY = (y - sy) * scale;

        const cropW = Math.min(tileSize, image.width - x) * scale;
        const cropH = Math.min(tileSize, image.height - y) * scale;

        ctx.drawImage(
          enhanced,
          cropX, cropY, cropW, cropH,
          Math.round(x * scale * resizeRatio),
          Math.round(y * scale * resizeRatio),
          Math.round(cropW * resizeRatio),
          Math.round(cropH * resizeRatio)
        );

      } finally {
        tile.width = 1;
        tile.height = 1;

        if (enhanced) {
          enhanced.width = 1;
          enhanced.height = 1;
        }
      }

      completed++;

      progress(
        10 + completed / total * 70,
        `Upscaling ${completed}/${total} tiles...`
      );

      await new Promise((resolve) => setTimeout(resolve, 0));
    }
  }

  return output;
}

// ------------------------------------
// EXPORT
// ------------------------------------

function canvasBlob(canvas, type) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => blob
        ? resolve(blob)
        : reject(new Error("Image export failed.")),
      type,
      type === "image/jpeg" ? 0.94 : undefined
    );
  });
}

// ------------------------------------
// BEFORE / AFTER TOGGLE
// ------------------------------------

const compare = document.createElement("div");
compare.className = "px-compare";

compare.innerHTML = `
  <button id="showBefore">Original Image</button>
  <button id="showAfter">Enhanced Image</button>
`;

$("result").insertBefore(
  compare,
  $("result").querySelector(".result-image")
);

$("showBefore").onclick = () => {
  if (!originalResultUrl) return;

  showOriginal = true;
  $("resultPreview").src = originalResultUrl;
};

$("showAfter").onclick = () => {
  if (!resultUrl) return;

  showOriginal = false;
  $("resultPreview").src = resultUrl;
};

// ------------------------------------
// MAIN PROCESS BUTTON
// ------------------------------------

$("upscaleBtn").onclick = async () => {
  if (!sourceImage) return;

  $("upscaleBtn").disabled = true;
  $("result").classList.add("hidden");

  let working = null;
  let outputCanvas = null;

  try {
    working = document.createElement("canvas");
    const original = croppedImage || sourceImage;

    working.width = original.width || original.naturalWidth;
    working.height = original.height || original.naturalHeight;

    working.getContext("2d").drawImage(original, 0, 0);

    // Preserve the pre-processing image for comparison.
    const beforeBlob = await canvasBlob(working, "image/png");

    if (portraitEnabled) {
      progress(5, "Enhancing portrait with GFPGAN...");

      working = await enhancePortrait(working);
    }

    progress(10, "Loading upscaler...");

    const sess = await getSession();

    const originalLongEdge = Math.max(
      working.width,
      working.height
    );

    const resizeRatio = Math.min(
      1,
      (selectedSize / 4) / originalLongEdge
    );

    const input = document.createElement("canvas");

    input.width = Math.max(1, Math.round(working.width * resizeRatio));
    input.height = Math.max(1, Math.round(working.height * resizeRatio));

    const inputCtx = input.getContext("2d");
    inputCtx.imageSmoothingEnabled = true;
    inputCtx.imageSmoothingQuality = "high";
    inputCtx.drawImage(working, 0, 0, input.width, input.height);

    progress(15, "AI upscaling...");

    outputCanvas = await upscaleTiled(
      sess,
      input,
      selectedSize
    );

    input.width = 1;
    input.height = 1;

    // Remove background after upscaling to retain transparency.
    if (backgroundEnabled) {
      progress(85, "Removing background with MODNet...");

      const transparentCanvas = await removeBackground(outputCanvas);

      outputCanvas.width = 1;
      outputCanvas.height = 1;

      outputCanvas = transparentCanvas;
    }

    progress(95, "Preparing final image...");

    // JPEG does not support transparency.
    let exportFormat = selectedFormat;

    if (backgroundEnabled && selectedFormat === "image/jpeg") {
      exportFormat = "image/png";
      setStatus("Transparent background requires PNG. Exporting PNG.");
    }

    resultBlob = await canvasBlob(outputCanvas, exportFormat);

    if (resultUrl) URL.revokeObjectURL(resultUrl);
    if (originalResultUrl) URL.revokeObjectURL(originalResultUrl);

    resultUrl = URL.createObjectURL(resultBlob);
    originalResultUrl = URL.createObjectURL(beforeBlob);

    $("resultPreview").src = resultUrl;
    $("resultMeta").textContent =
      `${outputCanvas.width} × ${outputCanvas.height} px · ${(resultBlob.size / 1048576).toFixed(2)} MB · ${engineName}`;

    $("result").classList.remove("hidden");

    showOriginal = false;

    progress(100, "Finished");
    setStatus("Image processing completed.");

  } catch (error) {
    console.error("Processing error:", error);

    setStatus(
      `Processing failed: ${error.message || "Device memory or model error."}`
    );

    progress(0, "Processing failed");

  } finally {
    if (outputCanvas) {
      outputCanvas.width = 1;
      outputCanvas.height = 1;
    }

    $("upscaleBtn").disabled = false;
  }
};

// ------------------------------------
// DOWNLOAD
// ------------------------------------

$("downloadBtn").onclick = () => {
  if (!resultUrl) return;

  const extension =
    resultBlob.type === "image/jpeg" ? "jpg" :
    resultBlob.type === "image/webp" ? "webp" : "png";

  const link = document.createElement("a");

  link.href = resultUrl;
  link.download =
    `${sourceName}-pixlume-${selectedSize}.${extension}`;

  link.click();
};
