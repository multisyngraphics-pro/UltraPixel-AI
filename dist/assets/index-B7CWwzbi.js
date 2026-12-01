var Ov=Object.defineProperty;var zv=(e,t,r)=>t in e?Ov(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var dl=(e,t,r)=>zv(e,typeof t!="symbol"?t+"":t,r);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function r(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=r(i);fetch(i.href,a)}})();/*!
 * ONNX Runtime Web v1.31.1
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var np=Object.defineProperty,Bv=Object.getOwnPropertyDescriptor,Rv=Object.getOwnPropertyNames,Mv=Object.prototype.hasOwnProperty,Nv=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),Be=(e,t,r)=>()=>{if(r)throw r[0];try{return e&&(t=e(e=0)),t}catch(n){throw r=[n],n}},Va=(e,t)=>{for(var r in t)np(e,r,{get:t[r],enumerable:!0})},Dv=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Rv(t))!Mv.call(e,i)&&i!==r&&np(e,i,{get:()=>t[i],enumerable:!(n=Bv(t,i))||n.enumerable});return e},xo=e=>Dv(np({},"__esModule",{value:!0}),e),qn,vr,pl,Yn,cl,Yg,Qg,ip=Be(()=>{"use strict";qn=new Map,vr=[],pl=new WeakMap,Yn=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let n=qn.get(e);if(n===void 0)qn.set(e,{backend:t,priority:r});else{if(n.priority>r)return;if(n.priority===r&&n.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let i=vr.indexOf(e);i!==-1&&vr.splice(i,1);for(let a=0;a<vr.length;a++)if(qn.get(vr[a]).priority<=r){vr.splice(a,0,e);return}vr.push(e)}return}throw new TypeError("not a valid backend")},cl=async e=>{let t=qn.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{if(!r){let n=t.backend,i=pl.get(n);t.initPromise=i?i.then(async()=>n.init(e),async()=>n.init(e)):n.init(e),pl.set(n,t.initPromise)}return await t.initPromise,t.initialized=!0,t.backend}catch(n){return r||(t.error=`${n}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},Yg=async e=>{let t=e.executionProviders||[],r=t.map(u=>typeof u=="string"?u:u.name),n=r.length===0?vr:r,i,a=[],s=new Set;for(let u of n){let c=await cl(u);typeof c=="string"?a.push({name:u,err:c}):(i||(i=c),i===c&&s.add(u))}if(!i)throw new Error(`no available backend found. ERR: ${a.map(u=>`[${u.name}] ${u.err}`).join(", ")}`);for(let{name:u,err:c}of a)r.includes(u)&&console.warn(`removing requested execution provider "${u}" from session options because it is not available: ${c}`);let o=t.filter(u=>s.has(typeof u=="string"?u:u.name));return[i,new Proxy(e,{get:(u,c)=>c==="executionProviders"?o:Reflect.get(u,c)})]},Qg=async()=>{let e=[];for(let r of vr){if(typeof qn.get(r).backend.createLoraAdapterHandler!="function")continue;let n=await cl(r);if(typeof n!="string")return n;e.push({name:r,err:n})}let t=e.length===0?"":` ERR: ${e.map(r=>`[${r.name}] ${r.err}`).join(", ")}`;throw new Error(`no available backend supports LoRA adapters.${t}`)}}),Uv=Be(()=>{"use strict";ip()}),Xg,Lv=Be(()=>{"use strict";Xg="1.31.1"}),fl,ht,Jg=Be(()=>{"use strict";Lv(),fl="warning",ht={wasm:{},webgl:{},webgpu:{},versions:{common:Xg},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);fl=e}},get logLevel(){return fl}},Object.defineProperty(ht,"logLevel",{enumerable:!0})}),rt,Pv=Be(()=>{"use strict";Jg(),rt=ht}),Dd,hl,Br,Rr,bn,vn,ap=Be(()=>{"use strict";Jg(),Dd=(e,t)=>{(typeof ht.trace>"u"?!ht.wasm.trace:!ht.trace)||console.timeStamp(`${e}::ORT::${t}`)},hl=(e,t)=>{var i;let r=((i=new Error().stack)==null?void 0:i.split(/\r\n|\r|\n/g))||[],n=!1;for(let a=0;a<r.length;a++){if(n&&!r[a].includes("TRACE_FUNC")){let s=`FUNC_${e}::${r[a].trim().split(" ")[1]}`;t&&(s+=`::${t}`),Dd("CPU",s);return}r[a].includes("TRACE_FUNC")&&(n=!0)}},Br=e=>{(typeof ht.trace>"u"?!ht.wasm.trace:!ht.trace)||hl("BEGIN",e)},Rr=e=>{(typeof ht.trace>"u"?!ht.wasm.trace:!ht.trace)||hl("END",e)},bn=e=>{(typeof ht.trace>"u"?!ht.wasm.trace:!ht.trace)||console.time(`ORT::${e}`)},vn=e=>{(typeof ht.trace>"u"?!ht.wasm.trace:!ht.trace)||console.timeEnd(`ORT::${e}`)}}),sp,e0=Be(()=>{"use strict";ip(),ap(),sp=class t0{constructor(t,r){this.backend=t,this.handler=r}static async create(t){if(Br(),typeof t!="string"&&!(t instanceof Uint8Array))throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let r=await Qg(),n=await r.createLoraAdapterHandler(t);return Rr(),new t0(r,n)}async release(){return this.handler.dispose()}}}),r0,n0,Wv=Be(()=>{"use strict";r0=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let n=r.getContext("2d");if(n!=null){let i,a;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[3]):(i=e.dims[3],a=e.dims[2]);let s=(t==null?void 0:t.format)!==void 0?t.format:"RGB",o=t==null?void 0:t.norm,u,c;o===void 0||o.mean===void 0?u=[255,255,255,255]:typeof o.mean=="number"?u=[o.mean,o.mean,o.mean,o.mean]:(u=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(u[3]=o.mean[3])),o===void 0||o.bias===void 0?c=[0,0,0,0]:typeof o.bias=="number"?c=[o.bias,o.bias,o.bias,o.bias]:(c=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(c[3]=o.bias[3]));let h=a*i,m=0,g=h,v=h*2,$=-1;s==="RGBA"?(m=0,g=h,v=h*2,$=h*3):s==="RGB"?(m=0,g=h,v=h*2):s==="RBG"&&(m=0,v=h,g=h*2);for(let E=0;E<a;E++)for(let A=0;A<i;A++){let T=(e.data[m++]-c[0])*u[0],x=(e.data[g++]-c[1])*u[1],O=(e.data[v++]-c[2])*u[2],B=$===-1?255:(e.data[$++]-c[3])*u[3];n.fillStyle="rgba("+T+","+x+","+O+","+B+")",n.fillRect(A,E,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},n0=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),n;if(r!=null){let i,a,s;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[1],s=e.dims[3]):(i=e.dims[3],a=e.dims[2],s=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",u=t==null?void 0:t.norm,c,h;u===void 0||u.mean===void 0?c=[255,255,255,255]:typeof u.mean=="number"?c=[u.mean,u.mean,u.mean,u.mean]:(c=[u.mean[0],u.mean[1],u.mean[2],255],u.mean[3]!==void 0&&(c[3]=u.mean[3])),u===void 0||u.bias===void 0?h=[0,0,0,0]:typeof u.bias=="number"?h=[u.bias,u.bias,u.bias,u.bias]:(h=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(h[3]=u.bias[3]));let m=a*i;if(t!==void 0&&(t.format!==void 0&&s===4&&t.format!=="RGBA"||s===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let g=4,v=0,$=1,E=2,A=3,T=0,x=m,O=m*2,B=-1;o==="RGBA"?(T=0,x=m,O=m*2,B=m*3):o==="RGB"?(T=0,x=m,O=m*2):o==="RBG"&&(T=0,O=m,x=m*2),n=r.createImageData(i,a);for(let M=0;M<a*i;v+=g,$+=g,E+=g,A+=g,M++)n.data[v]=(e.data[T++]-h[0])*c[0],n.data[$]=(e.data[x++]-h[1])*c[1],n.data[E]=(e.data[O++]-h[2])*c[2],n.data[A]=B===-1?255:(e.data[B++]-h[3])*c[3]}else throw new Error("Can not access image data");return n}}),eo,i0,a0,s0,o0,u0,Gv=Be(()=>{"use strict";op(),eo=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:n}=t,i=t.norm??{mean:255,bias:0},a,s;typeof i.mean=="number"?a=[i.mean,i.mean,i.mean,i.mean]:a=[i.mean[0],i.mean[1],i.mean[2],i.mean[3]??255],typeof i.bias=="number"?s=[i.bias,i.bias,i.bias,i.bias]:s=[i.bias[0],i.bias[1],i.bias[2],i.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",u=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",c=r*n,h=u==="RGBA"?new Float32Array(c*4):new Float32Array(c*3),m=4,g=0,v=1,$=2,E=3,A=0,T=c,x=c*2,O=-1;o==="RGB"&&(m=3,g=0,v=1,$=2,E=-1),u==="RGBA"?O=c*3:u==="RBG"?(A=0,x=c,T=c*2):u==="BGR"&&(x=0,T=c,A=c*2);for(let B=0;B<c;B++,g+=m,$+=m,v+=m,E+=m)h[A++]=(e[g]+s[0])/a[0],h[T++]=(e[v]+s[1])/a[1],h[x++]=(e[$]+s[2])/a[2],O!==-1&&E!==-1&&(h[O++]=(e[E]+s[3])/a[3]);return u==="RGBA"?new Mt("float32",h,[1,4,r,n]):new Mt("float32",h,[1,3,r,n])},i0=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,n=typeof ImageData<"u"&&e instanceof ImageData,i=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,a=typeof e=="string",s,o=t??{},u=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},c=h=>typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||h instanceof OffscreenCanvas?h.getContext("2d"):null;if(r){let h=u();h.width=e.width,h.height=e.height;let m=c(h);if(m!=null){let g=e.height,v=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(g=t.resizedHeight,v=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=g,o.width=v}else o.tensorFormat="RGBA",o.height=g,o.width=v;m.drawImage(e,0,0),s=m.getImageData(0,0,v,g).data}else throw new Error("Can not access image data")}else if(n){let h,m;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(h=t.resizedHeight,m=t.resizedWidth):(h=e.height,m=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=h,o.width=m,t!==void 0){let g=u();g.width=m,g.height=h;let v=c(g);if(v!=null)v.putImageData(e,0,0),s=v.getImageData(0,0,m,h).data;else throw new Error("Can not access image data")}else s=e.data}else if(i){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let h=u();h.width=e.width,h.height=e.height;let m=c(h);if(m!=null){let g=e.height,v=e.width;return m.drawImage(e,0,0,v,g),s=m.getImageData(0,0,v,g).data,o.height=g,o.width=v,eo(s,o)}else throw new Error("Can not access image data")}else{if(a)return new Promise((h,m)=>{let g=u(),v=c(g);if(!e||!v)return m();let $=new Image;$.crossOrigin="Anonymous",$.src=e,$.onload=()=>{g.width=$.width,g.height=$.height,v.drawImage($,0,0,g.width,g.height);let E=v.getImageData(0,0,g.width,g.height);o.height=g.height,o.width=g.width,h(eo(E.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(s!==void 0)return eo(s,o);throw new Error("Input data provided is not supported - aborted tensor creation")},a0=(e,t)=>{let{width:r,height:n,download:i,dispose:a}=t,s=[1,n,r,4];return new Mt({location:"texture",type:"float32",texture:e,dims:s,download:i,dispose:a})},s0=(e,t)=>{let{dataType:r,dims:n,download:i,dispose:a}=t;return new Mt({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:n,download:i,dispose:a})},o0=(e,t)=>{let{dataType:r,dims:n,download:i,dispose:a}=t;return new Mt({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:n,download:i,dispose:a})},u0=(e,t,r)=>new Mt({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),fn,Ra,ml,l0,qv=Be(()=>{"use strict";fn=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),Ra=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),ml=!1,l0=()=>{if(!ml){ml=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,n=typeof r<"u"&&r.from;e&&(fn.set("int64",BigInt64Array),Ra.set(BigInt64Array,"int64")),t&&(fn.set("uint64",BigUint64Array),Ra.set(BigUint64Array,"uint64")),n?(fn.set("float16",r),Ra.set(r,"float16")):fn.set("float16",Uint16Array)}}}),d0,p0,Vv=Be(()=>{"use strict";op(),d0=e=>{let t=1;for(let r=0;r<e.length;r++){let n=e[r];if(typeof n!="number"||!Number.isSafeInteger(n))throw new TypeError(`dims[${r}] must be an integer, got: ${n}`);if(n<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${n}`);t*=n}return t},p0=(e,t)=>{switch(e.location){case"cpu":return new Mt(e.type,e.data,t);case"cpu-pinned":return new Mt({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new Mt({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new Mt({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new Mt({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),Mt,op=Be(()=>{"use strict";Wv(),Gv(),qv(),Vv(),Mt=class{constructor(e,t,r){l0();let n,i;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,n=e.type,i=e.dims,e.location){case"cpu-pinned":{let s=fn.get(n);if(!s)throw new TypeError(`unsupported type "${n}" to create tensor from pinned buffer`);if(!(e.data instanceof s))throw new TypeError(`buffer should be of type ${s.name}`);this.cpuData=e.data;break}case"texture":{if(n!=="float32")throw new TypeError(`unsupported type "${n}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(n!=="float32"&&n!=="float16"&&n!=="int32"&&n!=="int64"&&n!=="uint32"&&n!=="uint8"&&n!=="bool"&&n!=="uint4"&&n!=="int4")throw new TypeError(`unsupported type "${n}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(n!=="float32"&&n!=="float16"&&n!=="int32"&&n!=="int64"&&n!=="uint32"&&n!=="uint64"&&n!=="int8"&&n!=="uint8"&&n!=="bool"&&n!=="uint4"&&n!=="int4")throw new TypeError(`unsupported type "${n}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let s,o;if(typeof e=="string")if(n=e,o=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");s=t}else{let u=fn.get(e);if(u===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&u===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${u.name} as data.`);e==="uint64"||e==="int64"?s=u.from(t,BigInt):s=u.from(t)}else if(t instanceof u)s=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")s=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&u!==Uint16Array)s=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${n} tensor's data must be type of ${u}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let u=typeof e[0];if(u==="string")n="string",s=e;else if(u==="boolean")n="bool",s=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${u}.`)}else if(e instanceof Uint8ClampedArray)n="uint8",s=Uint8Array.from(e);else{let u=Ra.get(e.constructor);if(u===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);n=u,s=e}if(o===void 0)o=[s.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");i=o,this.cpuData=s,this.dataLocation="cpu"}let a=d0(i);if(this.cpuData&&a!==this.cpuData.length&&!((n==="uint4"||n==="int4")&&Math.ceil(a/2)===this.cpuData.length))throw new Error(`Tensor's size(${a}) does not match data length(${this.cpuData.length}).`);this.type=n,this.dims=i,this.size=a}static async fromImage(e,t){return i0(e,t)}static fromTexture(e,t){return a0(e,t)}static fromGpuBuffer(e,t){return s0(e,t)}static fromMLTensor(e,t){return o0(e,t)}static fromPinnedBuffer(e,t,r){return u0(e,t,r)}toDataURL(e){return r0(this,e)}toImageData(e){return n0(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return p0(this,e)}}}),tr,c0=Be(()=>{"use strict";op(),tr=Mt}),f0,Fv=Be(()=>{"use strict";ip(),e0(),c0(),ap(),f0=class h0{constructor(t,r){this.handler=t,this.backend=r}async run(t,r,n){Br(),bn("InferenceSession.run");let i={},a={};if(typeof t!="object"||t===null||t instanceof tr||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let s=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof tr)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");s=!1;for(let h of r){if(typeof h!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(h)===-1)throw new RangeError(`'fetches' contains invalid output name: ${h}.`);i[h]=null}if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else{let h=!1,m=Object.getOwnPropertyNames(r);for(let g of this.outputNames)if(m.indexOf(g)!==-1){let v=r[g];(v===null||v instanceof tr)&&(h=!0,s=!1,i[g]=v)}if(h){if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else a=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let h of this.inputNames)if(typeof t[h]>"u")throw new Error(`input '${h}' is missing in 'feeds'.`);if(s)for(let h of this.outputNames)i[h]=null;let o;if(a.activeLoraAdapters!==void 0){if(!Array.isArray(a.activeLoraAdapters))throw new TypeError("'activeLoraAdapters' must be an array.");o=a.activeLoraAdapters.map(h=>{if(!(h instanceof sp))throw new TypeError("'activeLoraAdapters' must be an array of LoraAdapter objects.");if(h.backend!==this.backend)throw new Error("LoRA adapter was created by a different backend than the session.");return h.handler})}let u=await this.handler.run(t,i,a,o),c={};for(let h in u)if(Object.hasOwnProperty.call(u,h)){let m=u[h];m instanceof tr?c[h]=m:c[h]=new tr(m.type,m.data,m.dims)}return vn("InferenceSession.run"),Rr(),c}async release(){return this.handler.dispose()}static async create(t,r,n,i){Br(),bn("InferenceSession.create");let a,s={};if(typeof t=="string"){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let h=t,m=0,g=t.byteLength;if(typeof r=="object"&&r!==null)s=r;else if(typeof r=="number"){if(m=r,!Number.isSafeInteger(m))throw new RangeError("'byteOffset' must be an integer.");if(m<0||m>=h.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${h.byteLength}).`);if(g=t.byteLength-m,typeof n=="number"){if(g=n,!Number.isSafeInteger(g))throw new RangeError("'byteLength' must be an integer.");if(g<=0||m+g>h.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${h.byteLength-m}].`);if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else if(typeof n<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");a=new Uint8Array(h,m,g)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,u]=await Yg(s),c=await o.createInferenceSessionHandler(a,u);return vn("InferenceSession.create"),Rr(),new h0(c,o)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),up,Hv=Be(()=>{"use strict";Fv(),up=f0}),m0,jv=Be(()=>{"use strict";e0(),m0=sp}),Kv=Be(()=>{"use strict"}),Zv=Be(()=>{"use strict"}),Yv=Be(()=>{"use strict"}),Qv=Be(()=>{"use strict"}),Xv={};Va(Xv,{InferenceSession:()=>up,LoraAdapter:()=>m0,TRACE:()=>Dd,TRACE_EVENT_BEGIN:()=>bn,TRACE_EVENT_END:()=>vn,TRACE_FUNC_BEGIN:()=>Br,TRACE_FUNC_END:()=>Rr,Tensor:()=>tr,env:()=>rt,registerBackend:()=>Yn});var Dr=Be(()=>{"use strict";Uv(),Pv(),Hv(),jv(),c0(),Kv(),Zv(),ap(),Yv(),Qv()}),lp=Be(()=>{"use strict"}),g0={};Va(g0,{default:()=>y0});var gl,yl,y0,Jv=Be(()=>{"use strict";var e;B0(),En(),dp(),gl="ort-wasm-proxy-worker",yl=((e=globalThis.self)==null?void 0:e.name)===gl,yl&&(self.onmessage=t=>{let{type:r,in:n}=t.data;try{switch(r){case"init-wasm":pp(n.wasm).then(()=>{gp(n).then(()=>{postMessage({type:r})},i=>{postMessage({type:r,err:i})})},i=>{postMessage({type:r,err:i})});break;case"init-ep":{let{epName:i,env:a}=n;yp(a,i).then(()=>{postMessage({type:r})},s=>{postMessage({type:r,err:s})});break}case"copy-from":{let{buffer:i}=n,a=Eo(i);postMessage({type:r,out:a});break}case"create":{let{model:i,options:a}=n;wp(i,a).then(s=>{postMessage({type:r,out:s})},s=>{postMessage({type:r,err:s})});break}case"release":bp(n),postMessage({type:r});break;case"run":{let{sessionId:i,inputIndices:a,inputs:s,outputIndices:o,options:u}=n;vp(i,a,s,o,new Array(o.length).fill(null),u).then(c=>{c.some(h=>h[3]!=="cpu")?postMessage({type:r,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:r,out:c},$p([...s,...c]))},c=>{postMessage({type:r,err:c})});break}case"end-profiling":_p(n),postMessage({type:r});break;default:}}catch(i){postMessage({type:r,err:i})}}),y0=yl?null:t=>new Worker(t??zt,{type:"module",name:gl})}),w0={};Va(w0,{default:()=>b0});async function Rc(e={}){var zc,Bc;var t=e,r=!!globalThis.window,n=!!globalThis.WorkerGlobalScope,i=n&&((zc=self.name)==null?void 0:zc.startsWith("em-pthread"));t.mountExternalData=(d,p)=>{d.startsWith("./")&&(d=d.substring(2)),(t.md||(t.md=new Map)).set(d,p)},t.unmountExternalData=()=>{delete t.md,delete t.af,delete t.$e,delete t.bf},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let a=()=>{let d=p=>(...y)=>{let w=st;return y=p(...y),st!=w?new Promise((I,z)=>{Kr={resolve:I,reject:z}}):y};(p=>{for(let y of p)t[y]=d(t[y])})("_OrtAppendExecutionProvider _OrtAppendExecutionProviderV2 _OrtCreateSession _OrtRun _OrtRunWithBinding _OrtBindInput".split(" ")),typeof jsepRunAsync<"u"&&(t._OrtRun=jsepRunAsync(t._OrtRun),t._OrtRunWithBinding=jsepRunAsync(t._OrtRunWithBinding)),a=void 0};t.asyncInit=()=>{a==null||a()};var s,o,u=(d,p)=>{throw p},c=import.meta.url,h="";if(r||n){try{h=new URL(".",c).href}catch{}n&&(o=d=>{var p=new XMLHttpRequest;return p.open("GET",d,!1),p.responseType="arraybuffer",p.send(null),new Uint8Array(p.response)}),s=async d=>{if(D(d))return new Promise((y,w)=>{var I=new XMLHttpRequest;I.open("GET",d,!0),I.responseType="arraybuffer",I.onload=()=>{I.status==200||I.status==0&&I.response?y(I.response):w(I.status)},I.onerror=w,I.send(null)});var p=await fetch(d,{credentials:"same-origin"});if(p.ok)return p.arrayBuffer();throw Error(p.status+" : "+p.url)}}var m,g,v,$,E,A,T=console.log.bind(console),x=console.error.bind(console),O=T,B=x,M=!1,D=d=>d.startsWith("file://");function S(){Ft.buffer!=G.buffer&&W()}if(i){let d=function(p){try{var y=p.data,w=y.gd;if(w==="load"){let I=[];self.onmessage=z=>I.push(z),A=()=>{postMessage({gd:"loaded"});for(let z of I)d(z);self.onmessage=d};for(let z of y.Ce)t[z]&&!t[z].proxy||(t[z]=(...L)=>{postMessage({gd:"callHandler",Be:z,args:L})},z=="print"&&(O=t[z]),z=="printErr"&&(B=t[z]));Ft=y.Ue,W(),g=y.Ve,Ae(),Js()}else if(w==="run"){(function(I){var z=(S(),N)[I+52>>>2>>>0];I=(S(),N)[I+56>>>2>>>0],Qs(z,z-I),me(z)})(y.cd),fa(y.cd,0,0,1,0,0),ii(),Fr(y.cd),k||(zs(),k=!0);try{ir(y.He,y.rd)}catch(I){if(I!="unwind")throw I}}else y.target!=="setimmediate"&&(w==="checkMailbox"?k&&pr():w&&(B(`worker: received unknown command ${w}`),B(y)))}catch(I){throw Hs(),I}};var k=!1;self.onunhandledrejection=p=>{throw p.reason||p},self.onmessage=d}var G,j,J,Y,q,N,ie,ue,le,ne,ae,Le=!1;function W(){var d=Ft.buffer;t.HEAP8=G=new Int8Array(d),J=new Int16Array(d),t.HEAPU8=j=new Uint8Array(d),Y=new Uint16Array(d),t.HEAP32=q=new Int32Array(d),t.HEAPU32=N=new Uint32Array(d),ie=new Float32Array(d),ue=new Float64Array(d),le=new BigInt64Array(d),ne=new BigUint64Array(d)}function re(){Le=!0,i?A():br.ic()}function oe(d){throw B(d="Aborted("+d+")"),M=!0,d=new WebAssembly.RuntimeError(d+". Build with -sASSERTIONS for more info."),E==null||E(d),d}function Z(){return{a:{qa:q1,f:Go,E:qo,j:Vo,p:Fo,l:Ho,fa:jo,b:Ko,da:Zo,hc:di,r:Yo,ea:hi,Wa:mi,dc:gi,fc:yi,Xa:wi,Ua:bi,Na:vi,Ta:_i,oa:$i,ec:xi,bc:Ti,Va:Si,cc:Ei,ab:Qo,Da:Xo,Yb:Jo,Wb:tu,Ca:nu,O:iu,K:au,Xb:su,ka:fu,Zb:hu,Qa:mu,$b:yu,Ga:wu,Ub:bu,Ea:vu,Pa:Fr,Za:_u,V:Su,n:Au,c:qr,sb:Ou,w:zu,N:Bu,B:Ru,k:Mu,o:Ri,tb:Nu,J:Du,T:Uu,g:Lu,u:Pu,m:Wu,i:Gu,Ka:qu,La:Vu,Ma:Fu,Ia:Ui,Ja:Li,Vb:Pi,cb:ju,$a:Zu,U:Yu,rb:Qu,Fa:Xu,_a:Ku,Z:Ju,Ya:el,ac:tl,I:Hu,fb:rl,$:mr,pa:On,_b:qi,eb:nl,db:Vi,nb:Ya,A:Yi,sa:Qa,ra:Xa,pb:Ja,_:Qi,v:es,mb:ts,lb:rs,kb:ns,ob:is,ib:as,hb:ss,gb:os,Ra:Ji,Sa:ea,gc:be,Y:ta,Ha:ra,ma:na,Oa:ia,la:aa,Hb:Iv,va:$v,Ib:kv,wa:_v,H:uv,e:j1,s:F1,x:V1,D:iv,Kb:wv,W:yv,z:Q1,xa:bv,ba:xv,ha:gv,Lb:mv,Ba:Z1,za:dv,Nb:cv,ya:hv,Ob:pv,ua:Ev,ca:vv,d:H1,C:Y1,q:K1,Gb:Cv,t:J1,y:sv,F:X1,G:ev,L:ov,Pb:lv,R:Tv,ia:nv,aa:Sv,Rb:rv,Aa:tv,Mb:fv,Qb:av,h:ls,a:Ft,bb:ze,Jb:ds,X:ps,M:cs,na:fs,Fb:hs,ja:ms,S:gs,Cb:ys,Db:ws,xb:bs,yb:vs,P:_s,zb:$s,Ab:xs,ta:Ts,Tb:Ss,qb:Es,Q:ks,jb:Is,Eb:Cs,ub:As,vb:il,wb:sa,ga:al,Bb:sl,Sb:ol}}}async function Ae(){function d(w,I){var z=br=w.exports;w={};for(let[L,U]of Object.entries(z))typeof U=="function"?(z=$u(U),w[L]=z):w[L]=U;return br=w,br=(function(){var L=br,U=X=>te=>X(te)>>>0,V=X=>()=>X()>>>0;return(L=Object.assign({},L)).jc=U(L.jc),L.Uc=V(L.Uc),L.Wc=U(L.Wc),L.Id=(X=>(te,we)=>X(te,we)>>>0)(L.Id),L.Nd=U(L.Nd),L.Od=V(L.Od),L.Sd=U(L.Sd),L})(),$t.push(br.zd),Os=(w=br).jc,zs=w.kc,t._OrtInit=w.lc,t._OrtGetLastError=w.mc,t._OrtCreateSessionOptions=w.nc,t._OrtAppendExecutionProvider=w.oc,t._OrtGetEpDevices=w.pc,t._OrtEpDevice_EpName=w.qc,t._OrtAppendExecutionProviderV2=w.rc,t._OrtAddFreeDimensionOverride=w.sc,t._OrtAddSessionConfigEntry=w.tc,t._OrtReleaseSessionOptions=w.uc,t._OrtCreateSession=w.vc,t._OrtReleaseSession=w.wc,t._OrtGetInputOutputCount=w.xc,t._OrtGetInputOutputMetadata=w.yc,t._OrtFree=w.zc,t._OrtCreateTensor=w.Ac,t._OrtGetTensorData=w.Bc,t._OrtReleaseTensor=w.Cc,t._OrtCreateLoraAdapter=w.Dc,t._OrtReleaseLoraAdapter=w.Ec,t._OrtCreateRunOptions=w.Fc,t._OrtAddRunConfigEntry=w.Gc,t._OrtRunOptionsAddActiveLoraAdapter=w.Hc,t._OrtReleaseRunOptions=w.Ic,t._OrtCreateBinding=w.Jc,t._OrtBindInput=w.Kc,t._OrtBindOutput=w.Lc,t._OrtClearBoundOutputs=w.Mc,t._OrtReleaseBinding=w.Nc,t._OrtRunWithBinding=w.Oc,t._OrtRun=w.Pc,t._OrtEndProfiling=w.Qc,Bs=t._OrtCreateWebGpuInstance=w.Rc,t._wgpuCreateInstance=w.Sc,oa=t._OrtGetWebGpuDevice=w.Tc,Un=w.Uc,St=t._free=w.Vc,wr=t._malloc=w.Wc,Rs=t._wgpuBufferRelease=w.Xc,Ms=w.Yc,Ns=w.Zc,Ds=w._c,Us=w.$c,Ls=w.ad,Ps=w.dd,Ws=w.ed,Gs=w.od,qs=w.pd,Vs=w.qd,ua=w.sd,la=w.td,da=w.ud,pa=w.vd,en=w.wd,ca=w.xd,Fs=w.yd,fa=w.Bd,Hs=w.Cd,js=w.Dd,Ks=w.Ed,ha=w.Fd,Zs=w.Gd,Ys=w.Hd,ma=w.Id,Ce=w.Jd,tn=w.Kd,Qs=w.Ld,me=w.Md,Ln=w.Nd,he=w.Od,ga=w.Pd,Pn=w.Qd,l=w.Rd,f=w.Sd,_=w.Td,b=w.Ud,C=w.Vd,R=w.Wd,P=w.Xd,H=w.Yd,ee=w.Zd,se=w._d,xe=w.$d,Re=w.ae,Ve=w.be,Fe=w.ce,Kt=w.de,Wn=w.ee,Xs=w.fe,Gn=w.ge,ic=w.he,ac=w.ie,sc=w.je,oc=w.ke,uc=w.le,lc=w.me,dc=w.oe,pc=w.pe,cc=w.qe,fc=w.re,hc=w.se,mc=w.te,gc=w.ue,yc=w.Ie,wc=w.Je,bc=w.Ke,vc=w.Le,_c=w.Me,$c=w.Ne,xc=w.Oe,Tc=w.Pe,Sc=w.Qe,Ec=w.Re,kc=w.Te,Ic=w.vf,Cc=w.wf,Ac=w.xf,Oc=w.yf,g=I,br}var p,y=Z();return t.instantiateWasm?new Promise(w=>{t.instantiateWasm(y,(I,z)=>{w(d(I,z))})}):i?d(new WebAssembly.Instance(g,Z()),g):(ae??(ae=t.locateFile?t.locateFile?t.locateFile("ort-wasm-simd-threaded.asyncify.wasm",h):h+"ort-wasm-simd-threaded.asyncify.wasm":new URL("/assets/ort-wasm-simd-threaded.asyncify-AkdHdxrx.wasm",import.meta.url).href),p=await(async function(w){var I=ae;if(!m&&!D(I))try{var z=fetch(I,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(z,w)}catch(L){B(`wasm streaming compile failed: ${L}`),B("falling back to ArrayBuffer instantiation")}return(async function(L,U){try{var V=await(async function(X){if(!m)try{var te=await s(X);return new Uint8Array(te)}catch{}if(X==ae&&m)X=new Uint8Array(m);else{if(!o)throw"both async and sync fetching of the wasm failed";X=o(X)}return X})(L);return await WebAssembly.instantiate(V,U)}catch(X){B(`failed to asynchronously prepare wasm: ${X}`),oe(X)}})(I,w)})(y),d(p.instance,p.module))}class ve{constructor(p){dl(this,"name","ExitStatus");this.message=`Program terminated with exit(${p})`,this.status=p}}var _e=d=>{d.terminate(),d.onmessage=()=>{}},nt=[],Ye=0,wt=null,Pt=d=>{qe.length==0&&(si(),ai(qe[0]));var p=qe.pop();if(!p)return 6;ot.push(p),rr[d.cd]=p,p.cd=d.cd;var y={gd:"run",He:d.Ge,rd:d.rd,cd:d.cd};return p.postMessage(y,d.we),0},Se=0,ye=(d,p,...y)=>{var w,I=16*y.length,z=he(),L=Ln(I),U=L>>>3;for(w of y)typeof w=="bigint"?((S(),le)[U++>>>0]=1n,(S(),le)[U++>>>0]=w):((S(),le)[U++>>>0]=0n,(S(),ue)[U++>>>0]=w);return d=js(d,0,I,L,p),me(z),d};function ze(d){if(i)return ye(0,1,d);if(v=d,!(0<Se)){for(var p of ot)_e(p);for(p of qe)_e(p);qe=[],ot=[],rr={},M=!0}u(0,new ve(d))}function ke(d){if(i)return ye(1,0,d);be(d)}var be=d=>{if(v=d,i)throw ke(d),"unwind";ze(d)},qe=[],ot=[],$t=[],rr={},nr=d=>{var p=d.cd;delete rr[p],qe.push(d),ot.splice(ot.indexOf(d),1),d.cd=0,Ks(p)};function ii(){$t.forEach(d=>d())}var ai=d=>new Promise(p=>{d.onmessage=I=>{var z=I.data;if(I=z.gd,z.nd&&z.nd!=Un()){var L=rr[z.nd];L?L.postMessage(z,z.we):B(`Internal error! Worker sent a message "${I}" to target pthread ${z.nd}, but that thread no longer exists!`)}else I==="checkMailbox"?pr():I==="spawnThread"?Pt(z):I==="cleanupThread"?ut(()=>{nr(rr[z.Se])}):I==="loaded"?(d.loaded=!0,p(d)):z.target==="setimmediate"?d.postMessage(z):I==="uncaughtException"?d.onerror(z.error):I==="callHandler"?t[z.Be](...z.args):I&&B(`worker sent an unknown command ${I}`)},d.onerror=I=>{throw B(`worker sent an error! ${I.filename}:${I.lineno}: ${I.message}`),I};var y,w=[];for(y of[])t.propertyIsEnumerable(y)&&w.push(y);d.postMessage({gd:"load",Ce:w,Ue:Ft,Ve:g})});function si(){var d=new Worker((()=>{let p=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new p("ort.webgpu.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});qe.push(d)}var Ft,ir=(d,p)=>{Se=0,d=b(d,p),0<Se?v=d:ha(d)},Cn=[],dr=0,it=d=>-9007199254740992>d||9007199254740992<d?NaN:Number(d);function Go(d){var p=new Lr(d>>>=0);return(S(),G)[p.hd+12>>>0]==0&&(oi(p,!0),dr--),ui(p,!1),Cn.push(p),f(d)}var It=0,qo=()=>{Ce(0,0);var d=Cn.pop();ga(d.Ad),It=0};function oi(d,p){p=p?1:0,(S(),G)[d.hd+12>>>0]=p}function ui(d,p){p=p?1:0,(S(),G)[d.hd+13>>>0]=p}class Lr{constructor(p){this.Ad=p,this.hd=p-24}}var Pr=d=>{var p=It;if(!p)return tn(0),0;var y=new Lr(p);(S(),N)[y.hd+16>>>2>>>0]=p;var w=(S(),N)[y.hd+4>>>2>>>0];if(!w)return tn(0),p;for(var I of d){if(I===0||I===w)break;if(l(I,w,y.hd+16))return tn(I),p}return tn(w),p};function Vo(){return Pr([])}function Fo(d){return Pr([d>>>0])}function Ho(d,p,y,w){return Pr([d>>>0,p>>>0,y>>>0,w>>>0])}var jo=()=>{var d=Cn.pop();d||oe("no exception to throw");var p=d.Ad;throw(S(),G)[d.hd+13>>>0]==0&&(Cn.push(d),ui(d,!0),oi(d,!1),dr++),Pn(p),It=p};function Ko(d,p,y){var w=new Lr(d>>>=0);throw p>>>=0,y>>>=0,(S(),N)[w.hd+16>>>2>>>0]=0,(S(),N)[w.hd+4>>>2>>>0]=p,(S(),N)[w.hd+8>>>2>>>0]=y,Pn(d),dr++,It=d}var Zo=()=>dr;function li(d,p,y,w){return i?ye(2,1,d,p,y,w):di(d,p,y,w)}function di(d,p,y,w){if(d>>>=0,p>>>=0,y>>>=0,w>>>=0,!globalThis.SharedArrayBuffer)return 6;var I=[];return i&&I.length===0?li(d,p,y,w):(d={Ge:y,cd:d,rd:w,we:I},i?(d.gd="spawnThread",postMessage(d,I),0):Pt(d))}function Yo(d){throw It||(It=d>>>0),It}var pi=globalThis.TextDecoder&&new TextDecoder,ci=(d,p,y,w)=>{if(y=p+y,w)return y;for(;d[p]&&!(p>=y);)++p;return p},fi=(d,p=0,y,w)=>{if(16<(y=ci(d,p>>>=0,y,w))-p&&d.buffer&&pi)return pi.decode(d.buffer instanceof ArrayBuffer?d.subarray(p,y):d.slice(p,y));for(w="";p<y;){var I=d[p++];if(128&I){var z=63&d[p++];if((224&I)==192)w+=String.fromCharCode((31&I)<<6|z);else{var L=63&d[p++];65536>(I=(240&I)==224?(15&I)<<12|z<<6|L:(7&I)<<18|z<<12|L<<6|63&d[p++])?w+=String.fromCharCode(I):(I-=65536,w+=String.fromCharCode(55296|I>>10,56320|1023&I))}}else w+=String.fromCharCode(I)}return w},Ke=(d,p,y)=>(d>>>=0)?fi((S(),j),d,p,y):"";function hi(d,p,y){return i?ye(3,1,d,p,y):0}function mi(d,p){if(i)return ye(4,1,d,p)}function gi(d,p){if(i)return ye(5,1,d,p)}function yi(d,p,y){if(i)return ye(6,1,d,p,y)}function wi(d,p,y){return i?ye(7,1,d,p,y):0}function bi(d,p){if(i)return ye(8,1,d,p)}function vi(d,p,y){if(i)return ye(9,1,d,p,y)}function _i(d,p,y,w){if(i)return ye(10,1,d,p,y,w)}function $i(d,p,y,w){if(i)return ye(11,1,d,p,y,w)}function xi(d,p,y,w){if(i)return ye(12,1,d,p,y,w)}function Ti(d){if(i)return ye(13,1,d)}function Si(d,p){if(i)return ye(14,1,d,p)}function Ei(d,p,y){if(i)return ye(15,1,d,p,y)}var Qo=()=>oe(""),at=d=>{d>>>=0;for(var p="";;){var y=(S(),j)[d++>>>0];if(!y)return p;p+=String.fromCharCode(y)}},Wr={},Gr={},Ct=class extends Error{constructor(d){super(d),this.name="BindingError"}};function dt(d,p,y={}){return(function(w,I,z={}){var L=I.name;if(!w)throw new Ct(`type "${L}" must have a positive integer typeid pointer`);if(Gr.hasOwnProperty(w)){if(z.De)return;throw new Ct(`Cannot register type '${L}' twice`)}Gr[w]=I,Wr.hasOwnProperty(w)&&(I=Wr[w],delete Wr[w],I.forEach(U=>U()))})(d,p,y)}var ki=(d,p,y)=>{switch(p){case 1:return y?w=>(S(),G)[w>>>0]:w=>(S(),j)[w>>>0];case 2:return y?w=>(S(),J)[w>>>1>>>0]:w=>(S(),Y)[w>>>1>>>0];case 4:return y?w=>(S(),q)[w>>>2>>>0]:w=>(S(),N)[w>>>2>>>0];case 8:return y?w=>(S(),le)[w>>>3>>>0]:w=>(S(),ne)[w>>>3>>>0];default:throw new TypeError(`invalid integer width (${p}): ${d}`)}};function Xo(d,p,y,w,I){d>>>=0,y>>>=0,p=at(p>>>0);let z=L=>L;if(w=w===0n){let L=8*y;z=U=>BigInt.asUintN(L,U),I=z(I)}dt(d,{name:p,bd:z,kd:(L,U)=>(typeof U=="number"&&(U=BigInt(U)),U),jd:ki(p,y,!w),ld:null})}function Jo(d,p,y,w){dt(d>>>=0,{name:p=at(p>>>0),bd:function(I){return!!I},kd:function(I,z){return z?y:w},jd:function(I){return this.bd((S(),j)[I>>>0])},ld:null})}var Ii=[],bt=[0,1,,1,null,1,!0,1,!1,1];function qr(d){9<(d>>>=0)&&--bt[d+1]===0&&(bt[d]=void 0,Ii.push(d))}var Qe=d=>{if(!d)throw new Ct(`Cannot use deleted val. handle = ${d}`);return bt[d]},tt=d=>{switch(d){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let p=Ii.pop()||bt.length;return bt[p]=d,bt[p+1]=1,p}};function Vr(d){return this.bd((S(),N)[d>>>2>>>0])}var eu={name:"emscripten::val",bd:d=>{var p=Qe(d);return qr(d),p},kd:(d,p)=>tt(p),jd:Vr,ld:null};function tu(d){return dt(d>>>0,eu)}var ru=(d,p)=>{switch(p){case 4:return function(y){return this.bd((S(),ie)[y>>>2>>>0])};case 8:return function(y){return this.bd((S(),ue)[y>>>3>>>0])};default:throw new TypeError(`invalid float width (${p}): ${d}`)}};function nu(d,p,y){y>>>=0,dt(d>>>=0,{name:p=at(p>>>0),bd:w=>w,kd:(w,I)=>I,jd:ru(p,y),ld:null})}function iu(d,p,y,w,I){d>>>=0,y>>>=0,p=at(p>>>0);let z=U=>U;if(w===0){var L=32-8*y;z=U=>U<<L>>>L,I=z(I)}dt(d,{name:p,bd:z,kd:(U,V)=>V,jd:ki(p,y,w!==0),ld:null})}function au(d,p,y){function w(z){var L=(S(),N)[z>>>2>>>0];return z=(S(),N)[z+4>>>2>>>0],new I((S(),G).buffer,z,L)}var I=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][p];dt(d>>>=0,{name:y=at(y>>>0),bd:w,jd:w},{De:!0})}var ft=(d,p,y)=>{var w=(S(),j);if(p>>>=0,0<y){var I=p;y=p+y-1;for(var z=0;z<d.length;++z){var L=d.codePointAt(z);if(127>=L){if(p>=y)break;w[p++>>>0]=L}else if(2047>=L){if(p+1>=y)break;w[p++>>>0]=192|L>>6,w[p++>>>0]=128|63&L}else if(65535>=L){if(p+2>=y)break;w[p++>>>0]=224|L>>12,w[p++>>>0]=128|L>>6&63,w[p++>>>0]=128|63&L}else{if(p+3>=y)break;w[p++>>>0]=240|L>>18,w[p++>>>0]=128|L>>12&63,w[p++>>>0]=128|L>>6&63,w[p++>>>0]=128|63&L,z++}}w[p>>>0]=0,d=p-I}else d=0;return d},xt=d=>{for(var p=0,y=0;y<d.length;++y){var w=d.charCodeAt(y);127>=w?p++:2047>=w?p+=2:55296<=w&&57343>=w?(p+=4,++y):p+=3}return p};function su(d,p){dt(d>>>=0,{name:p=at(p>>>0),bd(y){var w=(S(),N)[y>>>2>>>0];return w=Ke(y+4,w,!0),St(y),w},kd(y,w){w instanceof ArrayBuffer&&(w=new Uint8Array(w));var I=typeof w=="string";if(!(I||ArrayBuffer.isView(w)&&w.BYTES_PER_ELEMENT==1))throw new Ct("Cannot pass non-string to std::string");var z=I?xt(w):w.length,L=wr(4+z+1),U=L+4;return(S(),N)[L>>>2>>>0]=z,I?ft(w,U,z+1):(S(),j).set(w,U>>>0),y!==null&&y.push(St,L),L},jd:Vr,ld(y){St(y)}})}var Ci=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,ou=(d,p,y)=>{if(d>>>=1,16<(p=ci((S(),Y),d,p/2,y))-d&&Ci)return Ci.decode((S(),Y).slice(d,p));for(y="";d<p;++d){var w=(S(),Y)[d>>>0];y+=String.fromCharCode(w)}return y},uu=(d,p,y)=>{if(y??(y=2147483647),2>y)return 0;var w=p;y=(y-=2)<2*d.length?y/2:d.length;for(var I=0;I<y;++I){var z=d.charCodeAt(I);(S(),J)[p>>>1>>>0]=z,p+=2}return(S(),J)[p>>>1>>>0]=0,p-w},lu=d=>2*d.length,du=(d,p,y)=>{var w="";d>>>=2;for(var I=0;!(I>=p/4);I++){var z=(S(),N)[d+I>>>0];if(!z&&!y)break;w+=String.fromCodePoint(z)}return w},pu=(d,p,y)=>{if(p>>>=0,y??(y=2147483647),4>y)return 0;var w=p;y=w+y-4;for(var I=0;I<d.length;++I){var z=d.codePointAt(I);if(65535<z&&I++,(S(),q)[p>>>2>>>0]=z,(p+=4)+4>y)break}return(S(),q)[p>>>2>>>0]=0,p-w},cu=d=>{for(var p=0,y=0;y<d.length;++y)65535<d.codePointAt(y)&&y++,p+=4;return p};function fu(d,p,y){if(d>>>=0,p>>>=0,y=at(y>>>=0),p===2)var w=ou,I=uu,z=lu;else w=du,I=pu,z=cu;dt(d,{name:y,bd:L=>{var U=(S(),N)[L>>>2>>>0];return U=w(L+4,U*p,!0),St(L),U},kd:(L,U)=>{if(typeof U!="string")throw new Ct(`Cannot pass non-string to C++ string type ${y}`);var V=z(U),X=wr(4+V+p);return(S(),N)[X>>>2>>>0]=V/p,I(U,X+4,V+p),L!==null&&L.push(St,X),X},jd:Vr,ld(L){St(L)}})}function hu(d,p){dt(d>>>=0,{Ee:!0,name:p=at(p>>>0),bd:()=>{},kd:()=>{}})}function mu(d){fa(d>>>0,!n,1,!r,131072,!1),ii()}var ut=d=>{if(!M)try{if(d(),!(0<Se))try{i?Un()&&ha(v):be(v)}catch(p){p instanceof ve||p=="unwind"||u(0,p)}}catch(p){p instanceof ve||p=="unwind"||u(0,p)}},gu=!Atomics.waitAsync||((Bc=globalThis.navigator)==null?void 0:Bc.userAgent)&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function Fr(d){d>>>=0,gu||(Atomics.waitAsync((S(),q),d>>>2,d).value.then(pr),d+=128,Atomics.store((S(),q),d>>>2,1))}var pr=()=>ut(()=>{var d=Un();d&&(Fr(d),Ys())});function yu(d,p){(d>>>=0)==p>>>0?setTimeout(pr):i?postMessage({nd:d,gd:"checkMailbox"}):(d=rr[d])&&d.postMessage({gd:"checkMailbox"})}var Hr=[];function wu(d,p,y,w,I){for(p>>>=0,I>>>=0,Hr.length=0,y=I>>>3,w=I+w>>>3;y<w;){var z;z=(S(),le)[y++>>>0]?(S(),le)[y++>>>0]:(S(),ue)[y++>>>0],Hr.push(z)}return(p?ul[p]:G1[d])(...Hr)}var bu=()=>{Se=0};function vu(d){d>>>=0,i?postMessage({gd:"cleanupThread",Se:d}):nr(rr[d])}function _u(d){}var cr=d=>{try{d()}catch(p){oe(p)}};function $u(d){var p=(...y)=>{fr.push(d);try{return d(...y)}finally{M||(fr.pop(),st&&yt===1&&fr.length===0&&(yt=0,Se+=1,cr(Cc),typeof Fibers<"u"&&Fibers.df()))}};return zi.set(d,p),p}var yt=0,st=null,Ai=0,fr=[],jr=new Map,Oi=new Map,zi=new Map,xu=0,Kr=null,Tu=[],Bi=d=>(function(p){if(!M){if(yt===0){var y=!1,w=!1;p((I=0)=>{if(!M&&(Ai=I,y=!0,w)){yt=2,cr(()=>Ac(st)),typeof MainLoop<"u"&&MainLoop.Ae&&MainLoop.resume(),I=!1;try{var z=(function(){var V=(S(),q)[st+8>>>2>>>0];return V=Oi.get(V),V=zi.get(V),--Se,V()})()}catch(V){z=V,I=!0}var L=!1;if(!st){var U=Kr;U&&(Kr=null,(I?U.reject:U.resolve)(z),L=!0)}if(I&&!L)throw z}}),w=!0,y||(yt=1,st=(function(){var I=wr(65548),z=I+12;if((S(),N)[I>>>2>>>0]=z,(S(),N)[I+4>>>2>>>0]=z+65536,z=fr[0],!jr.has(z)){var L=xu++;jr.set(z,L),Oi.set(L,z)}return z=jr.get(z),(S(),q)[I+8>>>2>>>0]=z,I})(),typeof MainLoop<"u"&&MainLoop.Ae&&MainLoop.pause(),cr(()=>Ic(st)))}else yt===2?(yt=0,cr(Oc),St(st),st=null,Tu.forEach(ut)):oe(`invalid state: ${yt}`);return Ai}})(p=>{d().then(p)});function Su(d){return d>>>=0,Bi(async()=>{var p=await Qe(d);return tt(p)})}var Zr=[],Eu=d=>{var p=Zr.length;return Zr.push(d),p},ku=(d,p)=>{for(var y=Array(d),w=0;w<d;++w){var I=w,z=(S(),N)[p+4*w>>>2>>>0],L=Gr[z];if(L===void 0)throw d=`parameter ${w}`,z=Os(z),p=at(z),St(z),new Ct(`${d} has unknown type ${p}`);y[I]=L}return y},Iu=(d,p,y)=>{var w=[];return d=d(w,y),w.length&&((S(),N)[p>>>2>>>0]=tt(w)),d},Cu={},hr=d=>{var p=Cu[d];return p===void 0?at(d):p};function Au(d,p,y){var[w,...I]=ku(d,p>>>0);p=w.kd.bind(w);var z=I.map(V=>V.jd.bind(V));d--;var L={toValue:Qe};switch(d=z.map((V,X)=>{var te=`argFromPtr${X}`;return L[te]=V,`${te}(args${X?"+"+8*X:""})`}),y){case 0:var U="toValue(handle)";break;case 2:U="new (toValue(handle))";break;case 3:U="";break;case 1:L.getStringOrSymbol=hr,U="toValue(handle)[getStringOrSymbol(methodName)]"}return U+=`(${d})`,w.Ee||(L.toReturnWire=p,L.emval_returnValue=Iu,U=`return emval_returnValue(toReturnWire, destructorsRef, ${U})`),U=`return function (handle, methodName, destructorsRef, args) {
  ${U}
  }`,y=new Function(Object.keys(L),U)(...Object.values(L)),U=`methodCaller<(${I.map(V=>V.name)}) => ${w.name}>`,Eu(Object.defineProperty(y,"name",{value:U}))}function Ou(d,p){return p>>>=0,(d=Qe(d>>>0))==Qe(p)}function zu(d){return(d>>>=0)?(d=hr(d),tt(globalThis[d])):tt(globalThis)}function Bu(d){return d=hr(d>>>0),tt(t[d])}function Ru(d,p){return p>>>=0,d=Qe(d>>>0),p=Qe(p),tt(d[p])}function Mu(d){9<(d>>>=0)&&(bt[d+1]+=1)}function Ri(d,p,y,w,I){return Zr[d>>>0](p>>>0,y>>>0,w>>>0,I>>>0)}function Nu(d,p,y,w,I){return Ri(d>>>0,p>>>0,y>>>0,w>>>0,I>>>0)}function Du(){return tt([])}function Uu(d){d=Qe(d>>>0);for(var p=Array(d.length),y=0;y<d.length;y++)p[y]=d[y];return tt(p)}function Lu(d){return tt(hr(d>>>0))}function Pu(){return tt({})}function Wu(d){for(var p=Qe(d>>>=0);p.length;){var y=p.pop();p.pop()(y)}qr(d)}function Gu(d,p,y){p>>>=0,y>>>=0,d=Qe(d>>>0),p=Qe(p),y=Qe(y),d[p]=y}function qu(d,p){d=it(d),p>>>=0,d=new Date(1e3*d),(S(),q)[p>>>2>>>0]=d.getUTCSeconds(),(S(),q)[p+4>>>2>>>0]=d.getUTCMinutes(),(S(),q)[p+8>>>2>>>0]=d.getUTCHours(),(S(),q)[p+12>>>2>>>0]=d.getUTCDate(),(S(),q)[p+16>>>2>>>0]=d.getUTCMonth(),(S(),q)[p+20>>>2>>>0]=d.getUTCFullYear()-1900,(S(),q)[p+24>>>2>>>0]=d.getUTCDay(),d=(d.getTime()-Date.UTC(d.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(S(),q)[p+28>>>2>>>0]=d}var Mi=d=>d%4==0&&(d%100!=0||d%400==0),Ni=[0,31,60,91,121,152,182,213,244,274,305,335],Di=[0,31,59,90,120,151,181,212,243,273,304,334];function Vu(d,p){d=it(d),p>>>=0,d=new Date(1e3*d),(S(),q)[p>>>2>>>0]=d.getSeconds(),(S(),q)[p+4>>>2>>>0]=d.getMinutes(),(S(),q)[p+8>>>2>>>0]=d.getHours(),(S(),q)[p+12>>>2>>>0]=d.getDate(),(S(),q)[p+16>>>2>>>0]=d.getMonth(),(S(),q)[p+20>>>2>>>0]=d.getFullYear()-1900,(S(),q)[p+24>>>2>>>0]=d.getDay();var y=(Mi(d.getFullYear())?Ni:Di)[d.getMonth()]+d.getDate()-1|0;(S(),q)[p+28>>>2>>>0]=y,(S(),q)[p+36>>>2>>>0]=-60*d.getTimezoneOffset(),y=new Date(d.getFullYear(),6,1).getTimezoneOffset();var w=new Date(d.getFullYear(),0,1).getTimezoneOffset();d=0|(y!=w&&d.getTimezoneOffset()==Math.min(w,y)),(S(),q)[p+32>>>2>>>0]=d}function Fu(d){d>>>=0;var p=new Date((S(),q)[d+20>>>2>>>0]+1900,(S(),q)[d+16>>>2>>>0],(S(),q)[d+12>>>2>>>0],(S(),q)[d+8>>>2>>>0],(S(),q)[d+4>>>2>>>0],(S(),q)[d>>>2>>>0],0),y=(S(),q)[d+32>>>2>>>0],w=p.getTimezoneOffset(),I=new Date(p.getFullYear(),6,1).getTimezoneOffset(),z=new Date(p.getFullYear(),0,1).getTimezoneOffset(),L=Math.min(z,I);return 0>y?(S(),q)[d+32>>>2>>>0]=+(I!=z&&L==w):0<y!=(L==w)&&(I=Math.max(z,I),p.setTime(p.getTime()+6e4*((0<y?L:I)-w))),(S(),q)[d+24>>>2>>>0]=p.getDay(),y=(Mi(p.getFullYear())?Ni:Di)[p.getMonth()]+p.getDate()-1|0,(S(),q)[d+28>>>2>>>0]=y,(S(),q)[d>>>2>>>0]=p.getSeconds(),(S(),q)[d+4>>>2>>>0]=p.getMinutes(),(S(),q)[d+8>>>2>>>0]=p.getHours(),(S(),q)[d+12>>>2>>>0]=p.getDate(),(S(),q)[d+16>>>2>>>0]=p.getMonth(),(S(),q)[d+20>>>2>>>0]=p.getYear(),d=p.getTime(),BigInt(isNaN(d)?-1:d/1e3)}function Ui(d,p,y,w,I,z,L){return i?ye(16,1,d,p,y,w,I,z,L):-52}function Li(d,p,y,w,I,z){if(i)return ye(17,1,d,p,y,w,I,z)}var Ht={},Hu=()=>performance.timeOrigin+performance.now();function Pi(d,p){if(i)return ye(18,1,d,p);if(Ht[d]&&(clearTimeout(Ht[d].id),delete Ht[d]),!p)return 0;var y=setTimeout(()=>{delete Ht[d],ut(()=>Zs(d,performance.timeOrigin+performance.now()))},p);return Ht[d]={id:y,cf:p},0}function ju(d,p,y,w){d>>>=0,p>>>=0,y>>>=0,w>>>=0;var I=new Date().getFullYear(),z=new Date(I,0,1).getTimezoneOffset();I=new Date(I,6,1).getTimezoneOffset();var L=Math.max(z,I);(S(),N)[d>>>2>>>0]=60*L,(S(),q)[p>>>2>>>0]=+(z!=I),d=(p=U=>{var V=Math.abs(U);return`UTC${0<=U?"-":"+"}${String(Math.floor(V/60)).padStart(2,"0")}${String(V%60).padStart(2,"0")}`})(z),p=p(I),I<z?(ft(d,y,17),ft(p,w,17)):(ft(d,w,17),ft(p,y,17))}var Ku=()=>Date.now();function Zu(d,p,y){return y>>>=0,0<=d&&3>=d?(d===0?d=Date.now():d=performance.timeOrigin+performance.now(),d=Math.round(1e6*d),(S(),le)[y>>>3>>>0]=BigInt(d),0):28}var Yr=[],Wi=(d,p)=>{Yr.length=0;for(var y;y=(S(),j)[d++>>>0];){var w=y!=105;p+=(w&=y!=112)&&p%8?4:0,Yr.push(y==112?(S(),N)[p>>>2>>>0]:y==106?(S(),le)[p>>>3>>>0]:y==105?(S(),q)[p>>>2>>>0]:(S(),ue)[p>>>3>>>0]),p+=w?8:4}return Yr};function Yu(d,p,y){return d>>>=0,p=Wi(p>>>0,y>>>0),ul[d](...p)}function Qu(d,p,y){return d>>>=0,p=Wi(p>>>0,y>>>0),ul[d](...p)}var Xu=()=>{};function Ju(d,p){return B(Ke(d>>>0,p>>>0))}var el=()=>{throw Se+=1,"unwind"};function tl(){return 4294901760}var rl=()=>1,mr=()=>navigator.hardwareConcurrency,Wt={},Gi=d=>{var p=xt(d)+1,y=wr(p);return y&&ft(d,y,p),y},An=d=>{var p;return(p=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(d))?+p[1]:(p=/:(\d+):\d+(?:\)|$)/.exec(d))?2147483648|+p[1]:0},Qr=d=>{for(var p of d)(d=An(p))&&(Wt[d]=p)};function nl(){var d=Error().stack.toString().split(`
`);return d[0]=="Error"&&d.shift(),Qr(d),Wt.ne=An(d[3]),Wt.Fe=d,Wt.ne}function On(d){if(!(d=Wt[d>>>0]))return 0;var p;if(p=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(d))d=p[1];else if(p=/^\s+at (.*) \(.*\)$/.exec(d))d=p[1];else{if(!(p=/^(.+?)@/.exec(d)))return 0;d=p[1]}return St(On.ve??0),On.ve=Gi(d),On.ve}function qi(d){d>>>=0;var p=(S(),j).length;if(d<=p||4294901760<d)return!1;for(var y=1;4>=y;y*=2){var w=p*(1+.2/y);w=Math.min(w,d+100663296);e:{w=(Math.min(4294901760,65536*Math.ceil(Math.max(d,w)/65536))-Ft.buffer.byteLength+65535)/65536|0;try{Ft.grow(w),W();var I=1;break e}catch{}I=void 0}if(I)return!0}return!1}function Vi(d,p,y){if(d>>>=0,p>>>=0,Wt.ne==d)var w=Wt.Fe;else(w=Error().stack.toString().split(`
`))[0]=="Error"&&w.shift(),Qr(w);for(var I=3;w[I]&&An(w[I])!=d;)++I;for(d=0;d<y&&w[d+I];++d)(S(),q)[p+4*d>>>2>>>0]=An(w[d+I]);return d}var At=d=>{var p=xt(d)+1,y=Ln(p);return ft(d,y,p),y},gr=d=>(S(),N)[d>>>2>>>0]+4294967296*(S(),q)[d+4>>>2>>>0],lt=[],Fi=(d,p)=>{lt[d>>>0]=p},Gt=[],Xr=[],yr=(d,p)=>{Xr[d]=new Promise(y=>p.finally(()=>y(d)))},fe=d=>{if(d)return lt[d>>>0]},zn=(d,p)=>{for(d=(S(),N)[d>>>2>>>0];d;d=(S(),N)[d>>>2>>>0])p[(S(),q)[d+4>>>2>>>0]](d)},Bn=(d,p,y)=>{(S(),N)[d>>>2>>>0]=p,(S(),N)[d+4>>>2>>>0]=y},Hi=d=>{var p=(S(),N)[d>>>2>>>0];return d=(S(),N)[d+4>>>2>>>0],Ke(p,d)},Tt=d=>{var p=(S(),N)[d>>>2>>>0];return d=(S(),N)[d+4>>>2>>>0],p?Ke(p,d):d===0?"":void 0},Rn=d=>{var p=Tt(d+4),y=(y=(S(),N)[d+12>>>2>>>0])?fe(y):"auto";if(d+=16){var w=fe((S(),N)[d+4>>>2>>>0]),I=(S(),N)[d+16>>>2>>>0],z=(S(),N)[d+20>>>2>>>0];if(I){for(var L={},U=0;U<I;++U){var V=z+24*U;L[Hi(V+4)]=(S(),ue)[V+16>>>3>>>0]}I=L}else I=void 0;d={module:w,constants:I,entryPoint:Tt(d+8)}}else d=void 0;return{label:p,layout:y,compute:d}},Ot=(d,p)=>{function y(z,L,U,V=0){z=d[z]??V,(S(),N)[L+U>>>2>>>0]=z}function w(z,L,U,V=0){L+=U,z=d[z]??V,(S(),N)[L>>>2>>>0]=z,V=(S(),N)[L>>>2>>>0],(S(),N)[L+4>>>2>>>0]=(z-V)/4294967296}var I=(S(),N)[p>>>2>>>0];y("maxTextureDimension1D",p,4),y("maxTextureDimension2D",p,8),y("maxTextureDimension3D",p,12),y("maxTextureArrayLayers",p,16),y("maxBindGroups",p,20),y("maxBindGroupsPlusVertexBuffers",p,24),y("maxBindingsPerBindGroup",p,28),y("maxDynamicUniformBuffersPerPipelineLayout",p,32),y("maxDynamicStorageBuffersPerPipelineLayout",p,36),y("maxSampledTexturesPerShaderStage",p,40),y("maxSamplersPerShaderStage",p,44),y("maxStorageBuffersPerShaderStage",p,48),y("maxStorageTexturesPerShaderStage",p,52),y("maxUniformBuffersPerShaderStage",p,56),y("minUniformBufferOffsetAlignment",p,80),y("minStorageBufferOffsetAlignment",p,84),w("maxUniformBufferBindingSize",p,64),w("maxStorageBufferBindingSize",p,72),y("maxVertexBuffers",p,88),w("maxBufferSize",p,96),y("maxVertexAttributes",p,104),y("maxVertexBufferArrayStride",p,108),y("maxInterStageShaderVariables",p,112),y("maxColorAttachments",p,116),y("maxColorAttachmentBytesPerSample",p,120),y("maxComputeWorkgroupStorageSize",p,124),y("maxComputeInvocationsPerWorkgroup",p,128),y("maxComputeWorkgroupSizeX",p,132),y("maxComputeWorkgroupSizeY",p,136),y("maxComputeWorkgroupSizeZ",p,140),y("maxComputeWorkgroupsPerDimension",p,144),y("maxImmediateSize",p,148),I!==0&&(S(),y("maxStorageBuffersInVertexStage",I,8,d.maxStorageBuffersPerShaderStage),y("maxStorageBuffersInFragmentStage",I,16,d.maxStorageBuffersPerShaderStage),y("maxStorageTexturesInVertexStage",I,12,d.maxStorageTexturesPerShaderStage),y("maxStorageTexturesInFragmentStage",I,20,d.maxStorageTexturesPerShaderStage))},Jr=(d,p)=>{(S(),N)[p+52>>>2>>>0]=d.subgroupMinSize,(S(),N)[p+56>>>2>>>0]=d.subgroupMaxSize;var y=Gi(d.vendor+d.architecture+d.device+d.description),w=xt(d.vendor);Bn(p+4,y,w),y+=w,w=xt(d.architecture),Bn(p+12,y,w),y+=w,w=xt(d.device),Bn(p+20,y,w),y+=w,w=xt(d.description),Bn(p+28,y,w),y+=w,(S(),q)[p+36>>>2>>>0]=2,y=d.isFallbackAdapter?3:4,(S(),q)[p+40>>>2>>>0]=y,(S(),N)[p+44>>>2>>>0]=0,(S(),N)[p+48>>>2>>>0]=0,zn(p,{327739:I=>{let z=0,L=0;if(d.subgroupMatrixConfigs){z=d.subgroupMatrixConfigs.length,L=wr(20*z);for(let[U,V]of d.subgroupMatrixConfigs.entries()){let X=L+20*U,te=Er.indexOf(V.componentType),we=Er.indexOf(V.resultComponentType);(S(),q)[X>>>2>>>0]=te,(S(),q)[X+4>>>2>>>0]=we,(S(),N)[X+8>>>2>>>0]=V.M,(S(),N)[X+12>>>2>>>0]=V.N,(S(),N)[X+16>>>2>>>0]=V.K}}(S(),N)[I+12>>>2>>>0]=L,(S(),N)[I+8>>>2>>>0]=z}})},ji=[,,"uniform","storage","read-only-storage"],Fa=[,"validation","out-of-memory","internal"],Ha=[,"compatibility","core"],Ki={1:"core-features-and-limits",2:"depth-clip-control",3:"depth32float-stencil8",4:"texture-compression-bc",5:"texture-compression-bc-sliced-3d",6:"texture-compression-etc2",7:"texture-compression-astc",8:"texture-compression-astc-sliced-3d",9:"timestamp-query",10:"indirect-first-instance",11:"shader-f16",12:"rg11b10ufloat-renderable",13:"bgra8unorm-storage",14:"float32-filterable",15:"float32-blendable",16:"clip-distances",17:"dual-source-blending",18:"subgroups",19:"texture-formats-tier1",20:"texture-formats-tier2",21:"primitive-index",22:"texture-component-swizzle",23:"subgroup-size-control",327692:"chromium-experimental-unorm16-texture-formats",327729:"chromium-experimental-multi-draw-indirect",327732:"chromium-experimental-subgroup-matrix"},Zi=[,"low-power","high-performance"],ja=[,"occlusion","timestamp"],Ka=[,,"filtering","non-filtering","comparison"],Oe=[,,"write-only","read-only","read-write"],Er=[,"f32","f16","u32","i32","u8","i8"],Za=[,"r8unorm","r8snorm","r8uint","r8sint","r16unorm","r16snorm","r16uint","r16sint","r16float","rg8unorm","rg8snorm","rg8uint","rg8sint","r32float","r32uint","r32sint","rg16unorm","rg16snorm","rg16uint","rg16sint","rg16float","rgba8unorm","rgba8unorm-srgb","rgba8snorm","rgba8uint","rgba8sint","bgra8unorm","bgra8unorm-srgb","rgb10a2uint","rgb10a2unorm","rg11b10ufloat","rgb9e5ufloat","rg32float","rg32uint","rg32sint","rgba16unorm","rgba16snorm","rgba16uint","rgba16sint","rgba16float","rgba32float","rgba32uint","rgba32sint","stencil8","depth16unorm","depth24plus","depth24plus-stencil8","depth32float","depth32float-stencil8","bc1-rgba-unorm","bc1-rgba-unorm-srgb","bc2-rgba-unorm","bc2-rgba-unorm-srgb","bc3-rgba-unorm","bc3-rgba-unorm-srgb","bc4-r-unorm","bc4-r-snorm","bc5-rg-unorm","bc5-rg-snorm","bc6h-rgb-ufloat","bc6h-rgb-float","bc7-rgba-unorm","bc7-rgba-unorm-srgb","etc2-rgb8unorm","etc2-rgb8unorm-srgb","etc2-rgb8a1unorm","etc2-rgb8a1unorm-srgb","etc2-rgba8unorm","etc2-rgba8unorm-srgb","eac-r11unorm","eac-r11snorm","eac-rg11unorm","eac-rg11snorm","astc-4x4-unorm","astc-4x4-unorm-srgb","astc-5x4-unorm","astc-5x4-unorm-srgb","astc-5x5-unorm","astc-5x5-unorm-srgb","astc-6x5-unorm","astc-6x5-unorm-srgb","astc-6x6-unorm","astc-6x6-unorm-srgb","astc-8x5-unorm","astc-8x5-unorm-srgb","astc-8x6-unorm","astc-8x6-unorm-srgb","astc-8x8-unorm","astc-8x8-unorm-srgb","astc-10x5-unorm","astc-10x5-unorm-srgb","astc-10x6-unorm","astc-10x6-unorm-srgb","astc-10x8-unorm","astc-10x8-unorm-srgb","astc-10x10-unorm","astc-10x10-unorm-srgb","astc-12x10-unorm","astc-12x10-unorm-srgb","astc-12x12-unorm","astc-12x12-unorm-srgb"],Ee=[,,"float","unfilterable-float","depth","sint","uint"],Mn=[,"1d","2d","2d-array","cube","cube-array","3d"],Ie={undefined:1,unknown:1,destroyed:2};function Ya(d,p,y,w,I,z){p=it(p),y=it(y),w>>>=0,I>>>=0,z>>>=0;var L=fe(d>>>0);if(d={},z){var U=(S(),N)[z+12>>>2>>>0];if(U){var V=(S(),N)[z+16>>>2>>>0];d.requiredFeatures=Array.from((S(),N).subarray(V>>>2>>>0,V+4*U>>>2>>>0),te=>Ki[te])}if(U=(S(),N)[z+20>>>2>>>0]){let te=function(Me,je,rn,ya=!1){je+=rn,(je=(S(),N)[je>>>2>>>0])==4294967295||ya&&je==0||(X[Me]=je)},we=function(Me,je,rn){je+=rn,rn=(S(),N)[je>>>2>>>0];var ya=(S(),N)[je+4>>>2>>>0];rn==4294967295&&ya==4294967295||(X[Me]=gr(je))};V=(S(),N)[U>>>2>>>0];var X={};te("maxTextureDimension1D",U,4),te("maxTextureDimension2D",U,8),te("maxTextureDimension3D",U,12),te("maxTextureArrayLayers",U,16),te("maxBindGroups",U,20),te("maxBindGroupsPlusVertexBuffers",U,24),te("maxBindingsPerBindGroup",U,28),te("maxDynamicUniformBuffersPerPipelineLayout",U,32),te("maxDynamicStorageBuffersPerPipelineLayout",U,36),te("maxSampledTexturesPerShaderStage",U,40),te("maxSamplersPerShaderStage",U,44),te("maxStorageBuffersPerShaderStage",U,48),te("maxStorageTexturesPerShaderStage",U,52),te("maxUniformBuffersPerShaderStage",U,56),te("minUniformBufferOffsetAlignment",U,80),te("minStorageBufferOffsetAlignment",U,84),we("maxUniformBufferBindingSize",U,64),we("maxStorageBufferBindingSize",U,72),te("maxVertexBuffers",U,88),we("maxBufferSize",U,96),te("maxVertexAttributes",U,104),te("maxVertexBufferArrayStride",U,108),te("maxInterStageShaderVariables",U,112),te("maxColorAttachments",U,116),te("maxColorAttachmentBytesPerSample",U,120),te("maxComputeWorkgroupStorageSize",U,124),te("maxComputeInvocationsPerWorkgroup",U,128),te("maxComputeWorkgroupSizeX",U,132),te("maxComputeWorkgroupSizeY",U,136),te("maxComputeWorkgroupSizeZ",U,140),te("maxComputeWorkgroupsPerDimension",U,144),te("maxImmediateSize",U,148,!0),V!==0&&(S(),"maxStorageBuffersInVertexStage"in GPUSupportedLimits.prototype&&(te("maxStorageBuffersInVertexStage",V,8),te("maxStorageTexturesInVertexStage",V,12),te("maxStorageBuffersInFragmentStage",V,16),te("maxStorageTexturesInFragmentStage",V,20))),d.requiredLimits=X}(U=(S(),N)[z+24>>>2>>>0])&&(U={label:Tt(U+4)},d.defaultQueue=U),d.label=Tt(z+4)}Se+=1,yr(p,L.requestDevice(d).then(te=>{--Se,ut(()=>{lt[I>>>0]=te.queue,lt[w>>>0]=te,Se+=1,yr(y,te.lost.then(we=>{ut(()=>{te.onuncapturederror=()=>{};var Me=he(),je=At(we.message);la(y,Ie[we.reason],je),me(Me)}),--Se})),te.onuncapturederror=we=>{var Me=5;we.error instanceof GPUValidationError?Me=2:we.error instanceof GPUOutOfMemoryError?Me=3:we.error instanceof GPUInternalError&&(Me=4);var je=he();we=At(we.error.message),Fs(w,Me,we),me(je)},"adapterInfo"in te||(te.adapterInfo=L.info),ca(p,1,w,0)})},te=>{--Se,ut(()=>{var we=he(),Me=At(te.message);ca(p,3,w,Me),y&&la(y,4,Me),me(we)})}))}function Yi(d){var p=fe(d>>>=0),y=Gt[d];if(y){for(var w=0;w<y.length;++w)y[w]();delete Gt[d]}p.destroy()}function Qa(d,p,y){y>>>=0;var w=fe(d>>>=0);y==4294967295&&(y=void 0);try{var I=w.getMappedRange(p>>>0,y)}catch{return 0}var z=ma(16,I.byteLength);return(S(),j).set(new Uint8Array(I),z>>>0),Gt[d].push(()=>St(z)),z}function Xa(d,p,y){y>>>=0;var w=fe(d>>>=0);y==4294967295&&(y=void 0);try{var I=w.getMappedRange(p>>>0,y)}catch{return 0}var z=ma(16,I.byteLength);return(S(),j).fill(0,z,I.byteLength),Gt[d].push(()=>{new Uint8Array(I).set((S(),j).subarray(z>>>0,z+I.byteLength>>>0)),St(z)}),z}function Ja(d,p,y,w,I){d>>>=0,p=it(p),y=it(y),I>>>=0;var z=fe(d);Gt[d]=[],I==4294967295&&(I=void 0),Se+=1,yr(p,z.mapAsync(y,w>>>0,I).then(()=>{--Se,ut(()=>{da(p,1,0)})},L=>{--Se,ut(()=>{he();var U=At(L.message);da(p,L.name==="AbortError"?4:L.name==="OperationError"?3:0,U),delete Gt[d]})}))}function Qi(d){var p=fe(d>>>=0),y=Gt[d];if(y){for(var w=0;w<y.length;++w)y[w]();delete Gt[d],p.unmap()}}function es(d){delete lt[d>>>0]}function ts(d,p,y){d>>>=0,p>>>=0,y>>>=0;var w=!!(S(),N)[p+32>>>2>>>0];p={label:Tt(p+4),usage:(S(),N)[p+16>>>2>>>0],size:gr(p+24),mappedAtCreation:w},d=fe(d);try{var I=d.createBuffer(p)}catch{return!1}return lt[y>>>0]=I,w&&(Gt[y]=[]),!0}function rs(d,p,y,w){d>>>=0,p=it(p),w>>>=0,y=Rn(y>>>0),d=fe(d),Se+=1,yr(p,d.createComputePipelineAsync(y).then(I=>{--Se,ut(()=>{lt[w>>>0]=I,ua(p,1,w,0)})},I=>{--Se,ut(()=>{var z=he(),L=At(I.message);ua(p,I.reason==="validation"?3:I.reason==="internal"?4:0,w,L),me(z)})}))}function ns(d,p,y){d>>>=0,p>>>=0,y>>>=0;var w=(S(),N)[p>>>2>>>0],I=(S(),q)[w+4>>>2>>>0];p={label:Tt(p+4),code:""},I===2&&(p.code=Hi(w+8)),d=fe(d).createShaderModule(p),lt[y>>>0]=d}var is=d=>{(d=fe(d)).onuncapturederror=null,d.destroy()};function as(d,p){p=it(p),d=fe(d>>>0),Se+=1,yr(p,d.popErrorScope().then(y=>{--Se,ut(()=>{var w=5;y?y instanceof GPUValidationError?w=2:y instanceof GPUOutOfMemoryError?w=3:y instanceof GPUInternalError&&(w=4):w=1;var I=he(),z=y?At(y.message):0;pa(p,1,w,z),me(I)})},y=>{--Se,ut(()=>{var w=he(),I=At(y.message);pa(p,1,5,I),me(w)})}))}function ss(d,p,y,w){if(p=it(p),w>>>=0,y>>>=0){var I={featureLevel:Ha[(S(),q)[y+4>>>2>>>0]],powerPreference:Zi[(S(),q)[y+8>>>2>>>0]],forceFallbackAdapter:!!(S(),N)[y+12>>>2>>>0]};(d=(S(),N)[y>>>2>>>0])!==0&&(S(),I.ff=!!(S(),N)[d+8>>>2>>>0])}"gpu"in navigator?(Se+=1,yr(p,navigator.gpu.requestAdapter(I).then(z=>{--Se,ut(()=>{if(z)lt[w>>>0]=z,en(p,1,w,0);else{var L=he(),U=At("WebGPU not available on this browser (requestAdapter returned null)");en(p,3,w,U),me(L)}})},z=>{--Se,ut(()=>{var L=he(),U=At(z.message);en(p,4,w,U),me(L)})}))):(I=he(),d=At("WebGPU not available on this browser (navigator.gpu is not available)"),en(p,3,w,d),me(I))}function os(d,p,y){return d>>>=0,p>>>=0,y>>>=0,Bi(async()=>{var w=[];if(y){var I=(S(),q)[y>>>2>>>0];w.length=p+1,w[p]=new Promise(U=>setTimeout(U,I,0))}else w.length=p;for(var z=0;z<p;++z){var L=gr(d+8*z);if(!(L in Xr))return L;w[z]=Xr[L]}return w=await Promise.race(w),delete Xr[w],w})}var Nn,Dn={},Xi=()=>{var w;if(!Nn){var d,p={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(((w=globalThis.navigator)==null?void 0:w.language)??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(d in Dn)Dn[d]===void 0?delete p[d]:p[d]=Dn[d];var y=[];for(d in p)y.push(`${d}=${p[d]}`);Nn=y}return Nn};function Ji(d,p){if(i)return ye(19,1,d,p);d>>>=0,p>>>=0;var y,w=0,I=0;for(y of Xi()){var z=p+w;(S(),N)[d+I>>>2>>>0]=z,w+=ft(y,z,1/0)+1,I+=4}return 0}function ea(d,p){if(i)return ye(20,1,d,p);d>>>=0,p>>>=0;var y=Xi();for(var w of((S(),N)[d>>>2>>>0]=y.length,d=0,y))d+=xt(w)+1;return(S(),N)[p>>>2>>>0]=d,0}function ta(d){return i?ye(21,1,d):52}function ra(d,p,y,w,I){return i?ye(22,1,d,p,y,w,I):52}function na(d,p,y,w){return i?ye(23,1,d,p,y,w):52}function ia(d,p,y,w){return i?ye(24,1,d,p,y,w):70}var us=[null,[],[]];function aa(d,p,y,w){if(i)return ye(25,1,d,p,y,w);p>>>=0,y>>>=0,w>>>=0;for(var I=0,z=0;z<y;z++){var L=(S(),N)[p>>>2>>>0],U=(S(),N)[p+4>>>2>>>0];p+=8;for(var V=0;V<U;V++){var X=d,te=(S(),j)[L+V>>>0],we=us[X];te===0||te===10?((X===1?O:B)(fi(we)),we.length=0):we.push(te)}I+=U}return(S(),N)[w>>>2>>>0]=I,0}function ls(d){return d>>>0}function ds(d,p){return Ot(fe(d>>>0).limits,p>>>0),1}function ps(d,p){return fe(d>>>0).features.has(Ki[p])}function cs(d){return BigInt(fe(d>>>0).size)}function fs(d){return BigInt(fe(d>>>0).usage)}function hs(d,p){if(d>>>=0,p>>>=0){var y=Tt(p+4);y={label:y,timestampWrites:p=(p=(S(),N)[p+12>>>2>>>0])!==0?{querySet:fe((S(),N)[p+4>>>2>>>0]),beginningOfPassWriteIndex:(S(),N)[p+8>>>2>>>0],endOfPassWriteIndex:(S(),N)[p+12>>>2>>>0]}:void 0}}return p=fe(d),d=Ls(0),y=p.beginComputePass(y),lt[d>>>0]=y,d}function ms(d,p,y,w){y=it(y),(w=it(w))==-1&&(w=void 0),(d=fe(d>>>0)).clearBuffer(fe(p>>>0),y,w)}function gs(d,p,y,w,I,z){y=it(y),I=it(I),z=it(z),fe(d>>>0).copyBufferToBuffer(fe(p>>>0),y,fe(w>>>0),I,z)}function ys(d){var p=fe(d>>>0);return d=Ds(0),p=p.finish(),lt[d>>>0]=p,d}function ws(d,p,y,w,I,z){z=it(z),fe(d>>>0).resolveQuerySet(fe(p>>>0),y,w,fe(I>>>0),z)}function bs(d,p,y,w){fe(d>>>0).dispatchWorkgroups(p,y,w)}function vs(d,p,y){y=it(y),fe(d>>>0).dispatchWorkgroupsIndirect(fe(p>>>0),y)}function _s(d){fe(d>>>0).end()}function $s(d,p,y,w,I){w>>>=0,I>>>=0,d=fe(d>>>0),y=fe(y>>>0),w==0?d.setBindGroup(p,y):d.setBindGroup(p,y,(S(),N),I>>>2,w)}function xs(d,p){fe(d>>>0).setPipeline(fe(p>>>0))}function Ts(d,p,y){fe(d>>>0).ef(fe(p>>>0),y)}function Ss(d,p){function y(I){var z=(S(),N)[I+8>>>2>>>0],L=(S(),N)[I+32>>>2>>>0],U=(S(),N)[I+36>>>2>>>0],V=0;return zn(I,{14:X=>{V=(S(),N)[X+8>>>2>>>0]}}),z?((L=gr(I+24))==-1&&(L=void 0),z={buffer:fe(z),offset:gr(I+16),size:L}):z=fe(L||U||V),{binding:(S(),N)[I+4>>>2>>>0],resource:z}}d>>>=0,p={label:Tt((p>>>=0)+4),layout:fe((S(),N)[p+12>>>2>>>0]),entries:(function(I,z){for(var L=[],U=0;U<I;++U)L.push(y(z+40*U));return L})((S(),N)[p+16>>>2>>>0],(S(),N)[p+20>>>2>>>0])},d=fe(d);var w=Ms(0);return Fi(w,d.createBindGroup(p)),w}function Es(d,p){function y(V){var X=(S(),N)[V+4>>>2>>>0];if(X)return{type:ji[X],hasDynamicOffset:!!(S(),N)[V+8>>>2>>>0],minBindingSize:gr(V+16)}}function w(V){if(V=(S(),N)[V+4>>>2>>>0])return{type:Ka[V]}}function I(V){var X=(S(),N)[V+4>>>2>>>0];if(X)return{sampleType:Ee[X],viewDimension:Mn[(S(),q)[V+8>>>2>>>0]],multisampled:!!(S(),N)[V+12>>>2>>>0]}}function z(V){var X=(S(),N)[V+4>>>2>>>0];if(X)return{access:Oe[X],format:Za[(S(),q)[V+8>>>2>>>0]],viewDimension:Mn[(S(),q)[V+12>>>2>>>0]]}}function L(V){var X={binding:(S(),N)[V+4>>>2>>>0],visibility:(S(),N)[V+8>>>2>>>0],buffer:y(V+24),sampler:w(V+48),texture:I(V+56),storageTexture:z(V+72)};return zn(V,{13:()=>{X.externalTexture={}}}),X}d>>>=0,p={label:Tt((p>>>=0)+4),entries:(function(V,X){for(var te=[],we=0;we<V;++we)te.push(L(X+88*we));return te})((S(),N)[p+12>>>2>>>0],(S(),N)[p+16>>>2>>>0])},d=fe(d);var U=Ns(0);return Fi(U,d.createBindGroupLayout(p)),U}function ks(d,p){var y;return d>>>=0,(p>>>=0)&&(y={label:Tt(p+4)}),p=fe(d),d=Us(0),y=p.createCommandEncoder(y),lt[d>>>0]=y,d}function Is(d,p){d>>>=0,p>>>=0;for(var y=(S(),N)[p+12>>>2>>>0],w=(S(),N)[p+16>>>2>>>0],I=[],z=0;z<y;++z)I.push(fe((S(),N)[w+4*z>>>2>>>0]));return p={label:Tt(p+4),bindGroupLayouts:I,immediateSize:(S(),N)[p+20>>>2>>>0]},y=fe(d),d=Ps(0),p=y.createPipelineLayout(p),lt[d>>>0]=p,d}function Cs(d,p){d>>>=0,p>>>=0,p={type:ja[(S(),q)[p+12>>>2>>>0]],count:(S(),N)[p+16>>>2>>>0]};var y=fe(d);return d=Ws(0),p=y.createQuerySet(p),lt[d>>>0]=p,d}function As(d,p){return Jr(fe(d>>>0).adapterInfo,p>>>0),1}var jt={"core-features-and-limits":1,"depth-clip-control":2,"depth32float-stencil8":3,"texture-compression-bc":4,"texture-compression-bc-sliced-3d":5,"texture-compression-etc2":6,"texture-compression-astc":7,"texture-compression-astc-sliced-3d":8,"timestamp-query":9,"indirect-first-instance":10,"shader-f16":11,"rg11b10ufloat-renderable":12,"bgra8unorm-storage":13,"float32-filterable":14,"float32-blendable":15,"clip-distances":16,"dual-source-blending":17,subgroups:18,"texture-formats-tier1":19,"texture-formats-tier2":20,"primitive-index":21,"texture-component-swizzle":22,"subgroup-size-control":23,"chromium-experimental-unorm16-texture-formats":327692,"chromium-experimental-multi-draw-indirect":327729,"chromium-experimental-subgroup-matrix":327732};function il(d,p){p>>>=0;var y=fe(d>>>0);d=wr(4*y.features.size);var w=0,I=0;for(let z of y.features)0<=(y=jt[z])&&((S(),q)[d+w>>>2>>>0]=y,w+=4,I++);(S(),N)[p+4>>>2>>>0]=d,(S(),N)[p>>>2>>>0]=I}function sa(d,p){return Ot(fe(d>>>0).limits,p>>>0),1}function al(d,p){fe(d>>>0).pushErrorScope(Fa[p])}function sl(d,p,y){p>>>=0,y>>>=0,d=fe(d>>>0),p=Array.from((S(),q).subarray(y>>>2>>>0,y+4*p>>>2>>>0),w=>fe(w)),d.submit(p)}function ol(d,p,y,w,I){y=it(y),w>>>=0,I>>>=0,d=fe(d>>>0),p=fe(p>>>0),w=(S(),j).subarray(w>>>0,w+I>>>0),d.writeBuffer(p,y,w,0,I)}i||(function(){for(var d=t.numThreads-1;d--;)si();nt.push(async()=>{var p=(async function(){if(!i)return Promise.all(qe.map(ai))})();Ye++,await p,--Ye==0&&wt&&(p=wt,wt=null,p())})})(),i||(Ft=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),W()),t.wasmBinary&&(m=t.wasmBinary),t.stackSave=()=>he(),t.stackRestore=d=>me(d),t.stackAlloc=d=>Ln(d),t.setValue=function(d,p,y="i8"){switch(y.endsWith("*")&&(y="*"),y){case"i1":case"i8":(S(),G)[d>>>0]=p;break;case"i16":(S(),J)[d>>>1>>>0]=p;break;case"i32":(S(),q)[d>>>2>>>0]=p;break;case"i64":(S(),le)[d>>>3>>>0]=BigInt(p);break;case"float":(S(),ie)[d>>>2>>>0]=p;break;case"double":(S(),ue)[d>>>3>>>0]=p;break;case"*":(S(),N)[d>>>2>>>0]=p;break;default:oe(`invalid type for setValue: ${y}`)}},t.getValue=function(d,p="i8"){switch(p.endsWith("*")&&(p="*"),p){case"i1":case"i8":return(S(),G)[d>>>0];case"i16":return(S(),J)[d>>>1>>>0];case"i32":return(S(),q)[d>>>2>>>0];case"i64":return(S(),le)[d>>>3>>>0];case"float":return(S(),ie)[d>>>2>>>0];case"double":return(S(),ue)[d>>>3>>>0];case"*":return(S(),N)[d>>>2>>>0];default:oe(`invalid type for getValue: ${p}`)}},t.UTF8ToString=Ke,t.stringToUTF8=ft,t.lengthBytesUTF8=xt;var Os,zs,Bs,oa,Un,St,wr,Rs,Ms,Ns,Ds,Us,Ls,Ps,Ws,Gs,qs,Vs,ua,la,da,pa,en,ca,Fs,fa,Hs,js,Ks,ha,Zs,Ys,ma,Ce,tn,Qs,me,Ln,he,ga,Pn,l,f,_,b,C,R,P,H,ee,se,xe,Re,Ve,Fe,Kt,Wn,Xs,Gn,ic,ac,sc,oc,uc,lc,dc,pc,cc,fc,hc,mc,gc,yc,wc,bc,vc,_c,$c,xc,Tc,Sc,Ec,kc,Ic,Cc,Ac,Oc,br,G1=[ze,ke,li,hi,mi,gi,yi,wi,bi,vi,_i,$i,xi,Ti,Si,Ei,Ui,Li,Pi,Ji,ea,ta,ra,na,ia,aa],ul={1428092:(d,p,y,w,I)=>{if(t===void 0||!t.md)return 1;if((d=Ke(Number(d>>>0))).startsWith("./")&&(d=d.substring(2)),!(d=t.md.get(d)))return 2;if(p=Number(p>>>0),y=Number(y>>>0),w=Number(w>>>0),p+y>d.byteLength)return 3;try{let z=d.subarray(p,p+y);switch(I){case 0:(S(),j).set(z,w>>>0);break;case 1:t.xe?t.xe(w,z):t.Ze(w,z);break;default:return 4}return 0}catch{return 4}},1428916:()=>typeof navigator<"u"&&navigator.gpu?1:0,1428988:(d,p,y)=>{t.ze(d,(S(),j).subarray(p>>>0,p+y>>>0))},1429052:()=>t.Xe(),1429094:d=>{t.ye(d)},1429131:()=>typeof wasmOffsetConverter<"u"};function q1(){return typeof wasmOffsetConverter<"u"}function V1(d,p,y,w){var I=he();try{return Fe(d,p,y,w)}catch(z){if(me(I),z!==z+0)throw z;Ce(1,0)}}function F1(d,p,y){var w=he();try{return Re(d,p,y)}catch(I){if(me(w),I!==I+0)throw I;Ce(1,0)}}function H1(d){var p=he();try{ee(d)}catch(y){if(me(p),y!==y+0)throw y;Ce(1,0)}}function j1(d,p){var y=he();try{return b(d,p)}catch(w){if(me(y),w!==w+0)throw w;Ce(1,0)}}function K1(d,p,y){var w=he();try{_(d,p,y)}catch(I){if(me(w),I!==I+0)throw I;Ce(1,0)}}function Z1(d,p,y,w){var I=he();try{return ic(d,p,y,w)}catch(z){if(me(I),z!==z+0)throw z;Ce(1,0)}}function Y1(d,p){var y=he();try{Kt(d,p)}catch(w){if(me(y),w!==w+0)throw w;Ce(1,0)}}function Q1(d,p,y,w,I,z,L){var U=he();try{return xe(d,p,y,w,I,z,L)}catch(V){if(me(U),V!==V+0)throw V;Ce(1,0)}}function X1(d,p,y,w,I,z){var L=he();try{C(d,p,y,w,I,z)}catch(U){if(me(L),U!==U+0)throw U;Ce(1,0)}}function J1(d,p,y,w){var I=he();try{P(d,p,y,w)}catch(z){if(me(I),z!==z+0)throw z;Ce(1,0)}}function ev(d,p,y,w,I,z,L){var U=he();try{Xs(d,p,y,w,I,z,L)}catch(V){if(me(U),V!==V+0)throw V;Ce(1,0)}}function tv(d,p,y,w,I,z,L){var U=he();try{Gn(d,p,y,w,I,z,L)}catch(V){if(me(U),V!==V+0)throw V;Ce(1,0)}}function rv(d,p,y,w,I,z,L,U){var V=he();try{fc(d,p,y,w,I,z,L,U)}catch(X){if(me(V),X!==X+0)throw X;Ce(1,0)}}function nv(d,p,y,w,I,z,L,U,V,X,te,we){var Me=he();try{ac(d,p,y,w,I,z,L,U,V,X,te,we)}catch(je){if(me(Me),je!==je+0)throw je;Ce(1,0)}}function iv(d,p,y,w,I){var z=he();try{return Wn(d,p,y,w,I)}catch(L){if(me(z),L!==L+0)throw L;Ce(1,0)}}function av(d,p,y,w,I,z){var L=he();try{hc(d,p,y,w,I,z)}catch(U){if(me(L),U!==U+0)throw U;Ce(1,0)}}function sv(d,p,y,w,I){var z=he();try{se(d,p,y,w,I)}catch(L){if(me(z),L!==L+0)throw L;Ce(1,0)}}function ov(d,p,y,w,I,z,L,U){var V=he();try{Ve(d,p,y,w,I,z,L,U)}catch(X){if(me(V),X!==X+0)throw X;Ce(1,0)}}function uv(d){var p=he();try{return mc(d)}catch(y){if(me(p),y!==y+0)throw y;Ce(1,0)}}function lv(d,p,y,w,I,z,L,U,V){var X=he();try{R(d,p,y,w,I,z,L,U,V)}catch(te){if(me(X),te!==te+0)throw te;Ce(1,0)}}function dv(d,p,y){var w=he();try{return H(d,p,y)}catch(I){if(me(w),I!==I+0)throw I;Ce(1,0)}}function pv(d,p){var y=he();try{return Ec(d,p)}catch(w){if(me(y),w!==w+0)throw w;return Ce(1,0),0n}}function cv(d,p,y,w){var I=he();try{return gc(d,p,y,w)}catch(z){if(me(I),z!==z+0)throw z;Ce(1,0)}}function fv(d,p,y,w,I,z,L){var U=he();try{kc(d,p,y,w,I,z,L)}catch(V){if(me(U),V!==V+0)throw V;Ce(1,0)}}function hv(d){var p=he();try{return sc(d)}catch(y){if(me(p),y!==y+0)throw y;return Ce(1,0),0n}}function mv(d,p,y,w,I){var z=he();try{return yc(d,p,y,w,I)}catch(L){if(me(z),L!==L+0)throw L;Ce(1,0)}}function gv(d,p,y,w,I,z){var L=he();try{return wc(d,p,y,w,I,z)}catch(U){if(me(L),U!==U+0)throw U;Ce(1,0)}}function yv(d,p,y,w,I,z){var L=he();try{return pc(d,p,y,w,I,z)}catch(U){if(me(L),U!==U+0)throw U;Ce(1,0)}}function wv(d,p,y,w,I,z){var L=he();try{return bc(d,p,y,w,I,z)}catch(U){if(me(L),U!==U+0)throw U;Ce(1,0)}}function bv(d,p,y,w,I,z,L,U){var V=he();try{return cc(d,p,y,w,I,z,L,U)}catch(X){if(me(V),X!==X+0)throw X;Ce(1,0)}}function vv(d,p,y,w,I){var z=he();try{return vc(d,p,y,w,I)}catch(L){if(me(z),L!==L+0)throw L;return Ce(1,0),0n}}function _v(d,p,y,w){var I=he();try{return _c(d,p,y,w)}catch(z){if(me(I),z!==z+0)throw z;Ce(1,0)}}function $v(d,p,y,w){var I=he();try{return $c(d,p,y,w)}catch(z){if(me(I),z!==z+0)throw z;Ce(1,0)}}function xv(d,p,y,w,I,z,L,U,V,X,te,we){var Me=he();try{return xc(d,p,y,w,I,z,L,U,V,X,te,we)}catch(je){if(me(Me),je!==je+0)throw je;Ce(1,0)}}function Tv(d,p,y,w,I,z,L,U,V,X,te){var we=he();try{Tc(d,p,y,w,I,z,L,U,V,X,te)}catch(Me){if(me(we),Me!==Me+0)throw Me;Ce(1,0)}}function Sv(d,p,y,w,I,z,L,U,V,X,te,we,Me,je,rn,ya){var Av=he();try{Sc(d,p,y,w,I,z,L,U,V,X,te,we,Me,je,rn,ya)}catch(ll){if(me(Av),ll!==ll+0)throw ll;Ce(1,0)}}function Ev(d,p,y){var w=he();try{return uc(d,p,y)}catch(I){if(me(w),I!==I+0)throw I;return Ce(1,0),0n}}function kv(d,p,y){var w=he();try{return oc(d,p,y)}catch(I){if(me(w),I!==I+0)throw I;Ce(1,0)}}function Iv(d,p,y){var w=he();try{return lc(d,p,y)}catch(I){if(me(w),I!==I+0)throw I;Ce(1,0)}}function Cv(d,p,y,w){var I=he();try{dc(d,p,y,w)}catch(z){if(me(I),z!==z+0)throw z;Ce(1,0)}}function Js(){if(0<Ye)wt=Js;else if(i)$==null||$(t),re();else{for(var d=nt;0<d.length;)d.shift()(t);0<Ye?wt=Js:(t.calledRun=!0,M||(re(),$==null||$(t)))}}return i||(br=await Ae(),Js()),t.PTR_SIZE=4,t.webgpuInit=d=>{let p=new WeakMap,y,w,I=1;t.webgpuRegisterDevice=U=>{if(w!==void 0)throw Error("another WebGPU EP inference session is being created.");if(U){var V=p.get(U);if(!V){let X=((te,we=0)=>{var Me=Vs(we);return we=qs(we,Me),lt[Me>>>0]=te.queue,lt[we>>>0]=te,we})(U,V=Bs());V=[I++,V,X],p.set(U,V)}return y=U,w=V[0],V}y=void 0,w=0};let z=new Map;t.webgpuOnCreateSession=U=>{if(w!==void 0){var V=w;if(w=void 0,U){let X=oa(V);z.set(U,X),V===0&&d(y??fe(X))}y=void 0}},t.webgpuOnReleaseSession=U=>{z.delete(U)};let L=Symbol("gpuBufferMetadata");t.webgpuRegisterBuffer=(U,V,X)=>{if(X)return U[L]=[X,NaN],X;if(X=U[L])return X[1]++,X[0];if((V=z.get(V))===void 0)throw Error("Invalid session handle passed to webgpuRegisterBuffer");return V=((te,we=0)=>(te.mapState==="unmapped"||oe(),we=Gs(we),lt[we>>>0]=te,we))(U,V),U[L]=[V,1],V},t.webgpuUnregisterBuffer=U=>{let V=U[L];if(!V)throw Error("Buffer is not registered");V[1]--,V[1]===0&&(Rs(V[0]),delete U[L])},t.webgpuGetBuffer=U=>fe(U),t.webgpuCreateDownloader=(U,V,X)=>{if((X=z.get(X))===void 0)throw Error("Invalid session handle passed to webgpuRegisterBuffer");let te=fe(X),we=16*Math.ceil(Number(V)/16);return async()=>{let Me=te.createBuffer({size:we,usage:9});try{let je=te.createCommandEncoder();return je.copyBufferToBuffer(U,0,Me,0,we),te.queue.submit([je.finish()]),await Me.mapAsync(GPUMapMode.READ),Me.getMappedRange().slice(0,V)}finally{Me.destroy()}}},t.xe=(U,V)=>{var X=V.buffer;let te=V.byteOffset,we=V.byteLength;if(V=16*Math.ceil(Number(we)/16),U=fe(U),!y){var Me=oa(w);y=fe(Me)}let je=(Me=y.createBuffer({mappedAtCreation:!0,size:V,usage:6})).getMappedRange();new Uint8Array(je).set(new Uint8Array(X,te,we)),Me.unmap(),(X=y.createCommandEncoder()).copyBufferToBuffer(Me,0,U,0,V),y.queue.submit([X.finish()]),Me.destroy()}},t.webnnInit=d=>{let p=d[0];[t.Xe,t.ye,t.webnnEnsureTensor,t.ze,t.webnnDownloadTensor,t.We,t.webnnEnableTraceEvent]=d.slice(1),t.webnnReleaseTensorId=t.ye,t.webnnUploadTensor=t.ze,t.webnnRegisterMLContext=t.We,t.webnnOnRunStart=y=>p.onRunStart(y),t.webnnOnRunEnd=p.onRunEnd.bind(p),t.webnnOnReleaseSession=y=>{p.onReleaseSession(y)},t.webnnCreateMLTensorDownloader=(y,w)=>p.createMLTensorDownloader(y,w),t.webnnRegisterMLTensor=(y,w,I,z)=>p.registerMLTensor(y,w,I,z),t.webnnCreateMLContext=y=>p.createMLContext(y),t.webnnRegisterGraphInput=p.registerGraphInput.bind(p),t.webnnIsGraphInput=p.isGraphInput.bind(p),t.webnnRegisterGraphOutput=p.registerGraphOutput.bind(p),t.webnnIsGraphOutput=p.isGraphOutput.bind(p),t.webnnCreateTemporaryTensor=p.createTemporaryTensor.bind(p),t.webnnIsGraphInputOutputTypeSupported=p.isGraphInputOutputTypeSupported.bind(p)},Le?t:new Promise((d,p)=>{$=d,E=p})}var b0,Mc,e_=Be(()=>{"use strict";var e,t;b0=Rc,Mc=(t=(e=globalThis.self)==null?void 0:e.name)==null?void 0:t.startsWith("em-pthread"),Mc&&Rc()}),wl,Ud,Nc,zt,v0,to,Dc,Uc,bl,Lc,vl,_0,_l,$0,dp=Be(()=>{"use strict";lp(),wl=typeof location>"u"?void 0:location.origin,Ud=import.meta.url>"file:"&&import.meta.url<"file;",Nc=()=>{if(Ud){let e=URL;return new URL(new e("ort.webgpu.bundle.min.mjs",import.meta.url).href,wl).href}return import.meta.url},zt=Nc(),v0=()=>{if(zt&&!zt.startsWith("blob:"))return zt.substring(0,zt.lastIndexOf("/")+1)},to=(e,t)=>{try{let r=t??zt;return(r?new URL(e,r):new URL(e)).origin===wl}catch{return!1}},Dc=(e,t)=>{let r=t??zt;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},Uc=(e,t)=>`${t??"./"}${e}`,bl=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},Lc=async e=>(await import(e)).default,vl=(Jv(),xo(g0)).default,_0=async()=>{if(!zt)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(to(zt))return[void 0,vl()];let e=await bl(zt);return[e,vl(e)]},_l=(e_(),xo(w0)).default,$0=async(e,t,r,n)=>{let i=_l&&!(e||t);if(i)if(zt)i=to(zt)||n&&!r;else if(n&&!r)i=!0;else throw new Error("cannot determine the script source URL.");if(i)return[void 0,_l];{let a="ort-wasm-simd-threaded.asyncify.mjs",s=e??Dc(a,t),o=r&&s&&!to(s,t),u=o?await bl(s):s??Uc(a,t);return[o?u:void 0,await Lc(u)]}}}),$l,ro,wa,xl,Pc,Wc,Gc,pp,De,En=Be(()=>{"use strict";dp(),ro=!1,wa=!1,xl=!1,Pc=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Wc=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},Gc=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},pp=async e=>{if(ro)return Promise.resolve();if(wa)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(xl)throw new Error("previous call to 'initializeWebAssembly()' failed.");wa=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!Gc())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!Wc())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let n=Pc();r>1&&!n&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let i=e.wasmPaths,a=typeof i=="string"?i:void 0,s=i==null?void 0:i.mjs,o=(s==null?void 0:s.href)??s,u=i==null?void 0:i.wasm,c=(u==null?void 0:u.href)??u,h=e.wasmBinary,[m,g]=await $0(o,a,r>1,!!h||!!c),v=!1,$=[];if(t>0&&$.push(new Promise(E=>{setTimeout(()=>{v=!0,E()},t)})),$.push(new Promise((E,A)=>{let T={numThreads:r};if(h)T.wasmBinary=h,T.locateFile=x=>x;else if(c||a)T.locateFile=x=>c??a+x;else if(o&&o.indexOf("blob:")!==0)T.locateFile=x=>new URL(x,o).href;else if(m){let x=v0();x&&(T.locateFile=O=>x+O)}g(T).then(x=>{wa=!1,ro=!0,$l=x,E(),m&&URL.revokeObjectURL(m)},x=>{wa=!1,xl=!0,A(x)})})),await Promise.race($),v)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},De=()=>{if(ro&&$l)return $l;throw new Error("WebAssembly is not initialized yet.")}}),Rt,To,Ne,cp=Be(()=>{"use strict";En(),Rt=(e,t)=>{let r=De(),n=r.lengthBytesUTF8(e)+1,i=r._malloc(n);return r.stringToUTF8(e,i,n),t.push(i),i},To=(e,t,r,n)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([i,a])=>{let s=t?t+i:i;if(typeof a=="object")To(a,s+".",r,n);else if(typeof a=="string"||typeof a=="number")n(s,a.toString());else if(typeof a=="boolean")n(s,a?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof a}`)})},Ne=e=>{let t=De(),r=t.stackSave();try{let n=t.PTR_SIZE,i=t.stackAlloc(2*n);t._OrtGetLastError(i,i+n);let a=Number(t.getValue(i,n===4?"i32":"i64")),s=t.getValue(i+n,"*"),o=s?t.UTF8ToString(s):"";throw new Error(`${e} ERROR_CODE: ${a}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(r)}}}),x0,t_=Be(()=>{"use strict";En(),cp(),x0=(e,t)=>{let r=De(),n=0,i=[],a=e||{};try{if((e==null?void 0:e.logSeverityLevel)===void 0)a.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if((e==null?void 0:e.logVerbosityLevel)===void 0)a.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);(e==null?void 0:e.terminate)===void 0&&(a.terminate=!1);let s=0;(e==null?void 0:e.tag)!==void 0&&(s=Rt(e.tag,i)),n=r._OrtCreateRunOptions(a.logSeverityLevel,a.logVerbosityLevel,!!a.terminate,s),n===0&&Ne("Can't create run options."),(e==null?void 0:e.extra)!==void 0&&To(e.extra,"",new WeakSet,(o,u)=>{let c=Rt(o,i),h=Rt(u,i);r._OrtAddRunConfigEntry(n,c,h)!==0&&Ne(`Can't set a run config entry: ${o} - ${u}.`)});for(let o of t)r._OrtRunOptionsAddActiveLoraAdapter(n,o)!==0&&Ne("Can't add an active LoRA adapter.");return[n,i]}catch(s){throw n!==0&&r._OrtReleaseRunOptions(n),i.forEach(o=>r._free(o)),s}}}),qc,Vc,Fc,Vn,ar,Hc,jc,Kc,T0,r_=Be(()=>{"use strict";En(),cp(),qc=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},Vc=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Fc=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},Vn=(e,t,r,n)=>{let i=Rt(t,n),a=Rt(r,n);De()._OrtAddSessionConfigEntry(e,i,a)!==0&&Ne(`Can't set a session config entry: ${t} - ${r}.`)},ar=(e,t,r,n)=>{let i=Rt(t,n),a=Rt(r,n);e.push([i,a])},Hc=9,jc=()=>{let e=De(),t=e.stackSave();try{let r=e.stackAlloc(e.PTR_SIZE),n=e.stackAlloc(e.PTR_SIZE),i=e._OrtGetEpDevices(r,n);if(i===Hc)return;i!==0&&Ne("Can't get execution provider devices.");let a=Number(e.getValue(r,"*")),s=Number(e.getValue(n,"*")),o=new Map;for(let u=0;u<s;u++){let c=Number(e.getValue(a+u*e.PTR_SIZE,"*")),h=e.UTF8ToString(e._OrtEpDevice_EpName(c)),m=o.get(h);m?m.push(c):o.set(h,[c])}return o}finally{e.stackRestore(t)}},Kc=async(e,t,r)=>{let n=t.executionProviders;for(let i of n){let a=typeof i=="string"?i:i.name,s=[],o;switch(a){case"webnn":if(a="WEBNN",Vn(e,"session.disable_quant_qdq","1",r),Vn(e,"session.disable_qdq_constant_folding","1",r),typeof i!="string"){let g=i==null?void 0:i.deviceType;g&&Vn(e,"deviceType",g,r)}break;case"webgpu":{a="WebGPU";let g=jc();if(g!==void 0&&(a="WebGpuExecutionProvider",o=g.get(a),o===void 0)){let E=[...g.keys()].join(", ")||"(none)";throw new Error(`no execution provider device is registered for: ${a}. registered: ${E}.`)}let v;if(typeof i!="string"){let E=i;if(E.device)if(typeof GPUDevice<"u"&&E.device instanceof GPUDevice)v=E.device;else throw new Error("Invalid GPU device set in WebGPU EP options.");let{enableGraphCapture:A}=t;if(typeof A=="boolean"&&A&&ar(s,"enableGraphCapture","1",r),typeof E.preferredLayout=="string"&&ar(s,"preferredLayout",E.preferredLayout,r),E.forceCpuNodeNames){let T=Array.isArray(E.forceCpuNodeNames)?E.forceCpuNodeNames:[E.forceCpuNodeNames];ar(s,"forceCpuNodeNames",T.join(`
`),r)}E.validationMode&&ar(s,"validationMode",E.validationMode,r),typeof E.enableMatmulFp32Accumulation=="boolean"&&ar(s,"enableMatmulFp32Accumulation",E.enableMatmulFp32Accumulation?"1":"0",r);for(let T of["storageBufferCacheMode","uniformBufferCacheMode","queryResolveBufferCacheMode","defaultBufferCacheMode"]){let x=E[T];if(x){if(x!=="disabled"&&x!=="lazyRelease"&&x!=="simple"&&x!=="bucket")throw new Error(`${T} must be one of 'disabled', 'lazyRelease', 'simple' or 'bucket': ${x}`);ar(s,T,x,r)}}}let $=De().webgpuRegisterDevice(v);if($){let[E,A,T]=$;ar(s,"deviceId",E.toString(),r),ar(s,"webgpuInstance",A.toString(),r),ar(s,"webgpuDevice",T.toString(),r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${a}`)}let u=s.length,c=0,h=0;if(u>0){c=De()._malloc(u*De().PTR_SIZE),r.push(c),h=De()._malloc(u*De().PTR_SIZE),r.push(h);for(let g=0;g<u;g++)De().setValue(c+g*De().PTR_SIZE,s[g][0],"*"),De().setValue(h+g*De().PTR_SIZE,s[g][1],"*")}let m;if(o!==void 0){let g=De()._malloc(De().PTR_SIZE);r.push(g),De().setValue(g,o[0],"*"),m=await De()._OrtAppendExecutionProviderV2(e,g,1,c,h,u)}else{let g=Rt(a,r);m=await De()._OrtAppendExecutionProvider(e,g,c,h,u)}m!==0&&Ne(`Can't append execution provider: ${a}.`)}},T0=async e=>{let t=De(),r=0,n=[],i=e||{};Fc(i);try{let a=qc(i.graphOptimizationLevel??"all"),s=Vc(i.executionMode??"sequential"),o=typeof i.logId=="string"?Rt(i.logId,n):0,u=i.logSeverityLevel??2;if(!Number.isInteger(u)||u<0||u>4)throw new Error(`log severity level is not valid: ${u}`);let c=i.logVerbosityLevel??0;if(!Number.isInteger(c)||c<0||c>4)throw new Error(`log verbosity level is not valid: ${c}`);let h=typeof i.optimizedModelFilePath=="string"?Rt(i.optimizedModelFilePath,n):0;if(r=t._OrtCreateSessionOptions(a,!!i.enableCpuMemArena,!!i.enableMemPattern,s,!!i.enableProfiling,0,o,u,c,h),r===0&&Ne("Can't create session options."),i.executionProviders&&await Kc(r,i,n),i.enableGraphCapture!==void 0){if(typeof i.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${i.enableGraphCapture}`);Vn(r,"enableGraphCapture",i.enableGraphCapture.toString(),n)}if(i.freeDimensionOverrides)for(let[m,g]of Object.entries(i.freeDimensionOverrides)){if(typeof m!="string")throw new Error(`free dimension override name must be a string: ${m}`);if(typeof g!="number"||!Number.isInteger(g)||g<0)throw new Error(`free dimension override value must be a non-negative integer: ${g}`);let v=Rt(m,n);t._OrtAddFreeDimensionOverride(r,v,g)!==0&&Ne(`Can't set a free dimension override: ${m} - ${g}.`)}return i.extra!==void 0&&To(i.extra,"",new WeakSet,(m,g)=>{Vn(r,m,g,n)}),[r,n]}catch(a){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&Ne("Can't release session options."),n.forEach(s=>t._free(s)),a}}}),hn,vo,Kn,Wa,So,fp,hp,Ld,ri=Be(()=>{"use strict";hn=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},vo=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},Kn=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],n=typeof t=="number"?t:t.reduce((i,a)=>i*a,1);return r>0?Math.ceil(n*r):void 0},Wa=e=>{switch(e){case"float16":return typeof Float16Array<"u"?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},So=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},fp=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",hp=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Ld=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),Uo,mp=Be(()=>{"use strict";lp(),Uo=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),n=r?parseInt(r,10):0;if(n<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let i=t.body.getReader(),a;try{a=new ArrayBuffer(n)}catch(o){if(o instanceof RangeError){let u=Math.ceil(n/65536);a=new WebAssembly.Memory({initial:u,maximum:u}).buffer}else throw o}let s=0;for(;;){let{done:o,value:u}=await i.read();if(o)break;let c=u.byteLength;new Uint8Array(a,s,c).set(u),s+=c}return new Uint8Array(a,0,n)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),S0,n_=Be(()=>{"use strict";ri(),S0=(e,t)=>new(Wa(t))(e)}),Zc,Yc,Qc,Xc,E0,Jc,_t,k0=Be(()=>{"use strict";ri(),Zc=["V","I","W","E","F"],Yc=(e,t)=>{console.log(`[${Zc[e]},${new Date().toISOString()}]${t}`)},E0=(e,t)=>{Qc=e,Xc=t},Jc=(e,t)=>{let r=So(e),n=So(Qc);r>=n&&Yc(r,typeof t=="function"?t():t)},_t=(...e)=>{Xc&&Jc(...e)}}),Tl,ef,Sl,tf,El,rf,kl,Il,Cl,nf,I0,i_=Be(()=>{"use strict";ri(),k0(),Tl=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),ef=(e,t)=>{if(t==="int32")return e;let r=Tl.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let n=r/8;if(e.byteLength%n!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${n}.`);let i=e.byteLength/n,a=new(Wa(t))(e.buffer,e.byteOffset,i);switch(t){case"int64":case"uint64":{let s=new Int32Array(i);for(let o=0;o<i;o++){let u=a[o];if(u>2147483647n||u<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");s[o]=Number(u)}return new Uint8Array(s.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&a.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let s=Int32Array.from(a,Number);return new Uint8Array(s.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},Sl=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,n=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let i=BigInt64Array.from(n,BigInt);return new Uint8Array(i.buffer)}case"uint64":{if(n.some(a=>a<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let i=BigUint64Array.from(n,BigInt);return new Uint8Array(i.buffer)}case"int8":{if(n.some(a=>a<-128||a>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let i=Int8Array.from(n,Number);return new Uint8Array(i.buffer)}case"uint8":{if(n.some(i=>i<0||i>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(n,Number)}case"uint32":{if(n.some(a=>a<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let i=Uint32Array.from(n,Number);return new Uint8Array(i.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},tf=1,El=()=>tf++,rf=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),kl=(e,t)=>{let r=Tl.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((n,i)=>n*i)*r/8):0},Il=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:n,dataType:i,shape:a,fallbackDataType:s}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=n,this.dataType=i,this.tensorShape=a,this.fallbackDataType=s}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return kl(this.dataType,this.tensorShape)}destroy(){_t("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=Sl(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return new Uint8Array(r).buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((n,i)=>n===r[i])}setIsDataConverted(e){this.isDataConverted=e}},Cl=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,n){let i=this.tensorManager.getMLContext(e),a=this.tensorManager.getMLOpSupportLimits(e),s;if(!(a!=null&&a.input.dataTypes.includes(t))){if(s=rf.get(t),!s||!(a!=null&&a.input.dataTypes.includes(s)))throw new Error(`WebNN backend does not support data type: ${t}`);_t("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${s}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(i,t,r))return this.wrapper.tensor;if(n){if(this.wrapper.byteLength!==kl(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,o,!0,!0,s),n&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=ef(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else _t("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){var t,r;if(this.activeUpload){let n=(t=this.wrapper)!=null&&t.isDataConverted?Sl(this.activeUpload,(r=this.wrapper)==null?void 0:r.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(n):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(n);return}else return n.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},nf=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=El();return this.tensorTrackersById.set(e,new Cl(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,n,i){_t("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${n}, copyOld: ${i}}`);let a=this.tensorTrackersById.get(t);if(!a)throw new Error("Tensor not found.");return a.ensureTensor(e,r,n,i)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){_t("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t==null?void 0:t.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,n){let i=this.getMLContext(e),a=El(),s=new Il({sessionId:e,context:i,tensor:t,dataType:r,shape:n});return this.tensorTrackersById.set(a,new Cl(this,s)),this.externalTensors.add(s),a}async getCachedTensor(e,t,r,n,i,a,s){let o=this.getMLContext(e);for(let[c,h]of this.freeTensors.entries())if(h.canReuseTensor(o,t,r)){_t("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}`);let m=this.freeTensors.splice(c,1)[0];return m.sessionId=e,m}_t("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}}`);let u=await o.createTensor({dataType:s??t,shape:r,dimensions:r,usage:n,writable:i,readable:a});return new Il({sessionId:e,context:o,tensor:u,dataType:t,shape:r,fallbackDataType:s})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},I0=(...e)=>new nf(...e)}),C0={};Va(C0,{WebNNBackend:()=>A0});var ba,af,A0,a_=Be(()=>{"use strict";ri(),En(),n_(),i_(),k0(),ba=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),af=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),n=Object.keys(t).sort();return r.length===n.length&&r.every((i,a)=>i===n[a]&&e[i]===t[i])},A0=class{constructor(e){this.tensorManager=I0(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,E0(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){_t("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){_t("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)_t("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(n=>n.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let n=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:n}),n}}else if(e===void 0){let r=this.mlContextCache.findIndex(n=>n.options===void 0&&n.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let n=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:n}),n}}let t=this.mlContextCache.findIndex(r=>af(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let n=this.mlContextCache.findIndex(i=>i.mlContext===t);n!==-1&&this.mlContextCache.splice(n,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){_t("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,n,i){let a=ba.get(r);if(!a)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,a,n,i)}async createTemporaryTensor(e,t,r){_t("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let n=ba.get(t);if(!n)throw new Error(`Unsupported ONNX data type: ${t}`);let i=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,i,n,r,!1);let a=this.temporarySessionTensorIds.get(e);return a?a.push(i):this.temporarySessionTensorIds.set(e,[i]),i}uploadTensor(e,t){if(!De().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");_t("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return S0(r,t)}}registerMLTensor(e,t,r,n){let i=ba.get(r);if(!i)throw new Error(`Unsupported ONNX data type: ${r}`);let a=this.tensorManager.registerTensor(e,t,i,n);return _t("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${i}, dimensions: ${n}} -> {tensorId: ${a}}`),a}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let n=ba.get(hn(t)),i=this.mlOpSupportLimitsBySessionId.get(e);return typeof n>"u"?!1:r?!!(i!=null&&i.input.dataTypes.includes(n)):!!(i!=null&&i.output.dataTypes.includes(n))}flush(){}}}),sf,gp,yp,kr,of,Al,Eo,wp,bp,va,uf,nn,O0,z0,Ol,vp,_p,$p,B0=Be(()=>{"use strict";Dr(),t_(),r_(),ri(),En(),cp(),mp(),sf=(e,t)=>{De()._OrtInit(e,t)!==0&&Ne("Can't initialize onnxruntime.")},gp=async e=>{sf(e.wasm.numThreads,So(e.logLevel))},yp=async(e,t)=>{var n,i;(i=(n=De()).asyncInit)==null||i.call(n);let r=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(r){if(typeof r.limits!="object"||typeof r.features!="object"||typeof r.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let a=e.webgpu.powerPreference;if(a!==void 0&&a!=="low-power"&&a!=="high-performance")throw new Error(`Invalid powerPreference setting: "${a}"`);let s=e.webgpu.forceFallbackAdapter;if(s!==void 0&&typeof s!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${s}"`);if(r=await navigator.gpu.requestAdapter({powerPreference:a,forceFallbackAdapter:s}),!r)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");if(t==="webgpu"&&De().webgpuInit(a=>{e.webgpu.device=a}),t==="webnn"){let a=new(a_(),xo(C0)).WebNNBackend(e);De().webnnInit([a,()=>a.reserveTensorId(),s=>a.releaseTensorId(s),async(s,o,u,c,h)=>a.ensureTensor(s,o,u,c,h),(s,o)=>{a.uploadTensor(s,o)},async(s,o)=>a.downloadTensor(s,o),(s,o)=>a.registerMLContext(s,o),!!e.trace])}},kr=new Map,of=e=>{let t=De(),r=t.stackSave();try{let n=t.PTR_SIZE,i=t.stackAlloc(2*n);t._OrtGetInputOutputCount(e,i,i+n)!==0&&Ne("Can't get session input/output count.");let a=n===4?"i32":"i64";return[Number(t.getValue(i,a)),Number(t.getValue(i+n,a))]}finally{t.stackRestore(r)}},Al=(e,t)=>{let r=De(),n=r.stackSave(),i=0;try{let a=r.PTR_SIZE,s=r.stackAlloc(2*a);r._OrtGetInputOutputMetadata(e,t,s,s+a)!==0&&Ne("Can't get session input/output metadata.");let o=Number(r.getValue(s,"*"));i=Number(r.getValue(s+a,"*"));let u=r.HEAP32[i/4];if(u===0)return[o,0];let c=r.HEAPU32[i/4+1],h=[];for(let m=0;m<c;m++){let g=Number(r.getValue(i+8+m*a,"*"));h.push(g!==0?r.UTF8ToString(g):Number(r.getValue(i+8+(m+c)*a,"*")))}return[o,u,h]}finally{r.stackRestore(n),i!==0&&r._OrtFree(i)}},Eo=e=>{let t=De(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},wp=async(e,t)=>{var m,g,v,$;let r,n,i=De();Array.isArray(e)?[r,n]=e:e.buffer===i.HEAPU8.buffer?[r,n]=[e.byteOffset,e.byteLength]:[r,n]=Eo(e);let a=0,s=0,o=0,u=[],c=[],h=[];try{if([s,u]=await T0(t),(t==null?void 0:t.externalData)&&i.mountExternalData){let k=[];for(let G of t.externalData){let j=typeof G=="string"?G:G.path,J=typeof G=="string"?G:G.data;k.push(Uo(J).then(Y=>{i.mountExternalData(j,Y)}))}await Promise.all(k)}for(let k of(t==null?void 0:t.executionProviders)??[])if((typeof k=="string"?k:k.name)==="webnn"){if(i.shouldTransferToMLTensor=!1,typeof k!="string"){let G=k,j=G==null?void 0:G.context,J=G==null?void 0:G.gpuDevice,Y=G==null?void 0:G.deviceType,q=G==null?void 0:G.powerPreference;j?i.currentContext=j:J?i.currentContext=await i.webnnCreateMLContext(J):i.currentContext=await i.webnnCreateMLContext({deviceType:Y,powerPreference:q})}else i.currentContext=await i.webnnCreateMLContext();break}a=await i._OrtCreateSession(r,n,s),(m=i.webgpuOnCreateSession)==null||m.call(i,a),a===0&&Ne("Can't create a session."),(g=i.jsepOnCreateSession)==null||g.call(i),i.currentContext&&(i.webnnRegisterMLContext(a,i.currentContext),i.currentContext=void 0,i.shouldTransferToMLTensor=!0);let[E,A]=of(a),T=!!(t!=null&&t.enableGraphCapture),x=[],O=[],B=[],M=[],D=[];for(let k=0;k<E;k++){let[G,j,J]=Al(a,k);G===0&&Ne("Can't get an input name."),c.push(G);let Y=i.UTF8ToString(G);x.push(Y),B.push(j===0?{name:Y,isTensor:!1}:{name:Y,isTensor:!0,type:vo(j),shape:J})}for(let k=0;k<A;k++){let[G,j,J]=Al(a,k+E);G===0&&Ne("Can't get an output name."),h.push(G);let Y=i.UTF8ToString(G);O.push(Y),M.push(j===0?{name:Y,isTensor:!1}:{name:Y,isTensor:!0,type:vo(j),shape:J});{if(T&&(t==null?void 0:t.preferredOutputLocation)===void 0){D.push("gpu-buffer");continue}let q=typeof(t==null?void 0:t.preferredOutputLocation)=="string"?t.preferredOutputLocation:((v=t==null?void 0:t.preferredOutputLocation)==null?void 0:v[Y])??"cpu",N=i.webnnIsGraphOutput;if(q==="cpu"&&N&&N(a,Y)){D.push("ml-tensor-cpu-output");continue}if(q!=="cpu"&&q!=="cpu-pinned"&&q!=="gpu-buffer"&&q!=="ml-tensor")throw new Error(`Not supported preferred output location: ${q}.`);if(T&&q!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${q}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);D.push(q)}}let S=null;return D.some(k=>k==="gpu-buffer"||k==="ml-tensor"||k==="ml-tensor-cpu-output")&&(o=i._OrtCreateBinding(a),o===0&&Ne("Can't create IO binding."),S={handle:o,outputPreferredLocations:D,outputPreferredLocationsEncoded:D.map(k=>k==="ml-tensor-cpu-output"?"ml-tensor":k).map(k=>Ld(k))}),kr.set(a,[a,c,h,S,T,!1]),[a,x,O,B,M]}catch(E){throw c.forEach(A=>i._OrtFree(A)),h.forEach(A=>i._OrtFree(A)),o!==0&&i._OrtReleaseBinding(o)!==0&&Ne("Can't release IO binding."),a!==0&&i._OrtReleaseSession(a)!==0&&Ne("Can't release session."),E}finally{i._free(r),s!==0&&i._OrtReleaseSessionOptions(s)!==0&&Ne("Can't release session options."),u.forEach(E=>i._free(E)),($=i.unmountExternalData)==null||$.call(i)}},bp=e=>{var u,c,h;let t=De(),r=kr.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[n,i,a,s,o]=r;s&&(o&&t._OrtClearBoundOutputs(s.handle)!==0&&Ne("Can't clear bound outputs."),t._OrtReleaseBinding(s.handle)!==0&&Ne("Can't release IO binding.")),(u=t.jsepOnReleaseSession)==null||u.call(t,e),(c=t.webnnOnReleaseSession)==null||c.call(t,e),(h=t.webgpuOnReleaseSession)==null||h.call(t,e),i.forEach(m=>t._OrtFree(m)),a.forEach(m=>t._OrtFree(m)),t._OrtReleaseSession(n)!==0&&Ne("Can't release session."),kr.delete(e)},va=new Map,uf=1,nn=new Map,O0=e=>{let t=De(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a LoRA adapter. failed to allocate a buffer of size ${e.byteLength}.`);try{t.HEAPU8.set(e,r);let n=t._OrtCreateLoraAdapter(r,e.byteLength);n===0&&Ne("Can't create a LoRA adapter.");let i=uf++;return va.set(i,n),i}finally{t._free(r)}},z0=e=>{let t=De(),r=va.get(e);if(r===void 0)throw new Error(`cannot release LoRA adapter. invalid adapter id: ${e}`);if(nn.has(e))throw new Error(`cannot release LoRA adapter. the adapter is used by a run in progress. adapter id: ${e}`);t._OrtReleaseLoraAdapter(r)!==0&&Ne("Can't release LoRA adapter."),va.delete(e)},Ol=async(e,t,r,n,i,a,s=!1)=>{if(!e){t.push(0);return}let o=De(),u=o.PTR_SIZE,c=e[0],h=e[1],m=e[3],g=m,v,$;if(c==="string"&&(m==="gpu-buffer"||m==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(s&&m!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${a} when enableGraphCapture is true.`);if(m==="gpu-buffer"){let T=e[2].gpuBuffer;$=Kn(hn(c),h);{let x=o.webgpuRegisterBuffer;if(!x)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');v=x(T,n)}}else if(m==="ml-tensor"){let T=e[2].mlTensor;$=Kn(hn(c),h);let x=o.webnnRegisterMLTensor;if(!x)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');v=x(n,T,hn(c),h)}else{let T=e[2];if(Array.isArray(T)){$=u*T.length,v=o._malloc($),r.push(v);for(let x=0;x<T.length;x++){if(typeof T[x]!="string")throw new TypeError(`tensor data at index ${x} is not a string`);o.setValue(v+x*u,Rt(T[x],r),"*")}}else{let x=o.webnnIsGraphInput,O=o.webnnIsGraphOutput;if(c!=="string"&&x&&O){let B=o.UTF8ToString(i);if(x(n,B)||O(n,B)){let M=hn(c);$=Kn(M,h),g="ml-tensor";let D=o.webnnCreateTemporaryTensor,S=o.webnnUploadTensor;if(!D||!S)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let k=await D(n,M,h);S(k,new Uint8Array(T.buffer,T.byteOffset,T.byteLength)),v=k}else $=T.byteLength,v=o._malloc($),r.push(v),o.HEAPU8.set(new Uint8Array(T.buffer,T.byteOffset,$),v)}else $=T.byteLength,v=o._malloc($),r.push(v),o.HEAPU8.set(new Uint8Array(T.buffer,T.byteOffset,$),v)}}let E=o.stackSave(),A=o.stackAlloc(4*h.length);try{h.forEach((x,O)=>o.setValue(A+O*u,x,u===4?"i32":"i64"));let T=o._OrtCreateTensor(hn(c),v,$,A,h.length,Ld(g));T===0&&Ne(`Can't create tensor for input/output. session=${n}, index=${a}.`),t.push(T)}finally{o.stackRestore(E)}},vp=async(e,t,r,n,i,a,s=[])=>{var N,ie,ue,le;let o=De(),u=o.PTR_SIZE,c=kr.get(e);if(!c)throw new Error(`cannot run inference. invalid session id: ${e}`);let h=c[0],m=c[1],g=c[2],v=c[3],$=c[4],E=c[5],A=[];if(s.length>0){if(v)throw new Error("LoRA adapters are not supported for a session that uses IO binding, e.g. when an output is preferred to be on GPU, or when the WebNN execution provider produces an output.");for(let ne of s){let ae=va.get(ne);if(ae===void 0)throw new Error(`cannot run inference. invalid LoRA adapter id: ${ne}`);A.push(ae)}}let T=t.length,x=n.length,O=0,B=[],M=[],D=[],S=[],k=[],G=o.stackSave(),j=o.stackAlloc(T*u),J=o.stackAlloc(T*u),Y=o.stackAlloc(x*u),q=o.stackAlloc(x*u);try{for(let W of s)nn.set(W,(nn.get(W)??0)+1);[O,B]=x0(a,A),bn("wasm prepareInputOutputTensor");for(let W=0;W<T;W++)await Ol(r[W],M,S,e,m[t[W]],t[W],$);for(let W=0;W<x;W++)await Ol(i[W],D,S,e,g[n[W]],T+n[W],$);vn("wasm prepareInputOutputTensor");for(let W=0;W<T;W++)o.setValue(j+W*u,M[W],"*"),o.setValue(J+W*u,m[t[W]],"*");for(let W=0;W<x;W++)o.setValue(Y+W*u,D[W],"*"),o.setValue(q+W*u,g[n[W]],"*");if(v&&!E){let{handle:W,outputPreferredLocations:re,outputPreferredLocationsEncoded:oe}=v;if(m.length!==T)throw new Error(`input count from feeds (${T}) is expected to be always equal to model's input count (${m.length}).`);bn("wasm bindInputsOutputs");for(let Z=0;Z<T;Z++){let Ae=t[Z];await o._OrtBindInput(W,m[Ae],M[Z])!==0&&Ne(`Can't bind input[${Z}] for session=${e}.`)}for(let Z=0;Z<x;Z++){let Ae=n[Z];(N=i[Z])!=null&&N[3]?(k.push(D[Z]),o._OrtBindOutput(W,g[Ae],D[Z],0)!==0&&Ne(`Can't bind pre-allocated output[${Z}] for session=${e}.`)):o._OrtBindOutput(W,g[Ae],0,oe[Ae])!==0&&Ne(`Can't bind output[${Z}] to ${re[Z]} for session=${e}.`)}vn("wasm bindInputsOutputs"),kr.set(e,[h,m,g,v,$,!0])}(ie=o.jsepOnRunStart)==null||ie.call(o,h),(ue=o.webnnOnRunStart)==null||ue.call(o,h);let ne;v?ne=await o._OrtRunWithBinding(h,v.handle,x,Y,O):ne=await o._OrtRun(h,J,j,T,q,x,Y,O),ne!==0&&Ne("failed to call OrtRun().");let ae=[],Le=[];bn("wasm ProcessOutputTensor");for(let W=0;W<x;W++){let re=Number(o.getValue(Y+W*u,"*"));if(re===D[W]||k.includes(D[W])){ae.push(i[W]),re!==D[W]&&o._OrtReleaseTensor(re)!==0&&Ne("Can't release tensor.");continue}let oe=o.stackSave(),Z=o.stackAlloc(4*u),Ae=!1,ve,_e=0;try{o._OrtGetTensorData(re,Z,Z+u,Z+2*u,Z+3*u)!==0&&Ne(`Can't access output tensor data on index ${W}.`);let nt=u===4?"i32":"i64",Ye=Number(o.getValue(Z,nt));_e=o.getValue(Z+u,"*");let wt=o.getValue(Z+u*2,"*"),Pt=Number(o.getValue(Z+u*3,nt)),Se=[];for(let ke=0;ke<Pt;ke++)Se.push(Number(o.getValue(wt+ke*u,nt)));o._OrtFree(wt)!==0&&Ne("Can't free memory for tensor dims.");let ye=Se.reduce((ke,be)=>ke*be,1);ve=vo(Ye);let ze=v==null?void 0:v.outputPreferredLocations[n[W]];if(ve==="string"){if(ze==="gpu-buffer"||ze==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let ke=[];for(let be=0;be<ye;be++){let qe=o.getValue(_e+be*u,"*"),ot=o.getValue(_e+(be+1)*u,"*"),$t=be===ye-1?void 0:ot-qe;ke.push(o.UTF8ToString(qe,$t))}ae.push([ve,Se,ke,"cpu"])}else if(ze==="gpu-buffer"&&ye>0){let ke=o.webgpuGetBuffer;if(!ke)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let be=ke(_e),qe=Kn(Ye,ye);if(qe===void 0||!fp(ve))throw new Error(`Unsupported data type: ${ve}`);Ae=!0;{o.webgpuRegisterBuffer(be,e,_e);let ot=o.webgpuCreateDownloader(be,qe,e);ae.push([ve,Se,{gpuBuffer:be,download:async()=>{let $t=await ot();return new(Wa(ve))($t)},dispose:()=>{o._OrtReleaseTensor(re)!==0&&Ne("Can't release tensor.")}},"gpu-buffer"])}}else if(ze==="ml-tensor"&&ye>0){let ke=o.webnnEnsureTensor,be=o.webnnIsGraphInputOutputTypeSupported;if(!ke||!be)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(Kn(Ye,ye)===void 0||!hp(ve))throw new Error(`Unsupported data type: ${ve}`);if(!be(e,ve,!1))throw new Error(`preferredLocation "ml-tensor" for ${ve} output is not supported by current WebNN Context.`);let qe=await ke(e,_e,Ye,Se,!1);Ae=!0,ae.push([ve,Se,{mlTensor:qe,download:o.webnnCreateMLTensorDownloader(_e,ve),dispose:()=>{o.webnnReleaseTensorId(_e),o._OrtReleaseTensor(re)}},"ml-tensor"])}else if(ze==="ml-tensor-cpu-output"&&ye>0){let ke=o.webnnCreateMLTensorDownloader(_e,ve)(),be=ae.length;Ae=!0,Le.push((async()=>{let qe=[be,await ke];return o.webnnReleaseTensorId(_e),o._OrtReleaseTensor(re),qe})()),ae.push([ve,Se,[],"cpu"])}else{let ke=Wa(ve),be=new ke(ye);new Uint8Array(be.buffer,be.byteOffset,be.byteLength).set(o.HEAPU8.subarray(_e,_e+be.byteLength)),ae.push([ve,Se,be,"cpu"])}}finally{o.stackRestore(oe),ve==="string"&&_e&&o._free(_e),Ae||o._OrtReleaseTensor(re)}}v&&!$&&(o._OrtClearBoundOutputs(v.handle)!==0&&Ne("Can't clear bound outputs."),kr.set(e,[h,m,g,v,$,!1]));for(let[W,re]of await Promise.all(Le))ae[W][2]=re;return vn("wasm ProcessOutputTensor"),ae}finally{(le=o.webnnOnRunEnd)==null||le.call(o,h),o.stackRestore(G),r.forEach(ne=>{ne&&ne[3]==="gpu-buffer"&&o.webgpuUnregisterBuffer(ne[2].gpuBuffer)}),i.forEach(ne=>{ne&&ne[3]==="gpu-buffer"&&o.webgpuUnregisterBuffer(ne[2].gpuBuffer)}),M.forEach(ne=>o._OrtReleaseTensor(ne)),D.forEach(ne=>o._OrtReleaseTensor(ne)),S.forEach(ne=>o._free(ne)),O!==0&&o._OrtReleaseRunOptions(O),B.forEach(ne=>o._free(ne));for(let ne of s){let ae=nn.get(ne)-1;ae===0?nn.delete(ne):nn.set(ne,ae)}}},_p=e=>{let t=De(),r=kr.get(e);if(!r)throw new Error("invalid session id");let n=r[0],i=t._OrtEndProfiling(n);i===0&&Ne("Can't get an profile file name."),t._OrtFree(i)},$p=e=>{let t=[];for(let r of e){let n=r[2];!Array.isArray(n)&&"buffer"in n&&t.push(n.buffer)}return t}}),sr,Et,Fn,_a,$a,no,zl,io,an,sn,lf,R0,M0,N0,D0,U0,L0,P0,W0,G0,xp=Be(()=>{"use strict";Dr(),B0(),En(),dp(),mp(),sr=()=>!!rt.wasm.proxy&&typeof document<"u",Fn=!1,_a=!1,$a=!1,io=new Map,an=(e,t)=>{let r=io.get(e);r?r.push(t):io.set(e,[t])},sn=()=>{if(Fn||!_a||$a||!Et)throw new Error("worker not ready")},lf=e=>{switch(e.data.type){case"init-wasm":Fn=!1,e.data.err?($a=!0,zl[1](e.data.err)):(_a=!0,zl[0]()),no&&(URL.revokeObjectURL(no),no=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=io.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},R0=async()=>{if(!_a){if(Fn)throw new Error("multiple calls to 'initWasm()' detected.");if($a)throw new Error("previous call to 'initWasm()' failed.");if(Fn=!0,sr())return new Promise((e,t)=>{Et==null||Et.terminate(),_0().then(([r,n])=>{try{Et=n,Et.onerror=a=>t(a),Et.onmessage=lf,zl=[e,t];let i={type:"init-wasm",in:rt};!i.in.wasm.wasmPaths&&(r||Ud)&&(i.in.wasm.wasmPaths={wasm:new URL("/assets/ort-wasm-simd-threaded.asyncify-AkdHdxrx.wasm",import.meta.url).href}),Et.postMessage(i),no=r}catch(i){t(i)}},t)});try{await pp(rt.wasm),await gp(rt),_a=!0}catch(e){throw $a=!0,e}finally{Fn=!1}}},M0=async e=>{if(sr())return sn(),new Promise((t,r)=>{an("init-ep",[t,r]);let n={type:"init-ep",in:{epName:e,env:rt}};Et.postMessage(n)});await yp(rt,e)},N0=async e=>sr()?(sn(),new Promise((t,r)=>{an("copy-from",[t,r]);let n={type:"copy-from",in:{buffer:e}};Et.postMessage(n,[e.buffer])})):Eo(e),D0=async(e,t)=>{if(sr()){if(t!=null&&t.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return sn(),new Promise((r,n)=>{an("create",[r,n]);let i={type:"create",in:{model:e,options:{...t}}},a=[];e instanceof Uint8Array&&a.push(e.buffer),Et.postMessage(i,a)})}else return wp(e,t)},U0=async e=>{if(sr())return sn(),new Promise((t,r)=>{an("release",[t,r]);let n={type:"release",in:e};Et.postMessage(n)});bp(e)},L0=async e=>{if(sr())throw new Error("LoRA adapter is not supported for proxy.");let t=typeof e=="string"?await Uo(e):e;return O0(t)},P0=async e=>{if(sr())throw new Error("LoRA adapter is not supported for proxy.");z0(e)},W0=async(e,t,r,n,i,a,s)=>{if(sr()){if(s.length>0)throw new Error("LoRA adapter is not supported for proxy.");if(r.some(o=>o[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(i.some(o=>o))throw new Error("pre-allocated output tensor is not supported for proxy.");return sn(),new Promise((o,u)=>{an("run",[o,u]);let c=r,h={type:"run",in:{sessionId:e,inputIndices:t,inputs:c,outputIndices:n,options:a}};Et.postMessage(h,$p(c))})}else return vp(e,t,r,n,i,a,s)},G0=async e=>{if(sr())return sn(),new Promise((t,r)=>{an("end-profiling",[t,r]);let n={type:"end-profiling",in:e};Et.postMessage(n)});_p(e)}}),Tp,q0=Be(()=>{"use strict";Dr(),xp(),Tp=class{async loadAdapter(e){Br(),this.adapterId=await L0(e),Rr()}async dispose(){return P0(this.adapterId)}}}),Bl,df,V0,s_=Be(()=>{"use strict";Dr(),q0(),xp(),ri(),lp(),mp(),Bl=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},df=e=>{switch(e[3]){case"cpu":return new tr(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!fp(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:n,dispose:i}=e[2];return tr.fromGpuBuffer(r,{dataType:t,dims:e[1],download:n,dispose:i})}case"ml-tensor":{let t=e[0];if(!hp(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:n,dispose:i}=e[2];return tr.fromMLTensor(r,{dataType:t,dims:e[1],download:n,dispose:i})}default:throw new Error(`invalid data location: ${e[3]}`)}},V0=class{async fetchModelAndCopyToWasmMemory(e){return N0(await Uo(e))}async loadModel(e,t){Br();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await D0(r,t),Rr()}async dispose(){return U0(this.sessionId)}async run(e,t,r,n=[]){Br();let i=n.map(v=>{if(!(v instanceof Tp))throw new Error("LoRA adapter was not created by the WebAssembly backend.");return v.adapterId}),a=[],s=[];Object.entries(e).forEach(v=>{let $=v[0],E=v[1],A=this.inputNames.indexOf($);if(A===-1)throw new Error(`invalid input '${$}'`);a.push(E),s.push(A)});let o=[],u=[];Object.entries(t).forEach(v=>{let $=v[0],E=v[1],A=this.outputNames.indexOf($);if(A===-1)throw new Error(`invalid output '${$}'`);o.push(E),u.push(A)});let c=a.map((v,$)=>Bl(v,()=>`input "${this.inputNames[s[$]]}"`)),h=o.map((v,$)=>v?Bl(v,()=>`output "${this.outputNames[u[$]]}"`):null),m=await W0(this.sessionId,s,c,u,h,r,i),g={};for(let v=0;v<m.length;v++)g[this.outputNames[u[v]]]=o[v]??df(m[v]);return Rr(),g}startProfiling(){}endProfiling(){G0(this.sessionId)}}}),F0,o_=Be(()=>{"use strict";F0=e=>{if(e!=null&&e.epContextDataRead)throw new Error('session option "epContextDataRead" is not supported by ONNX Runtime Web')}}),H0={};Va(H0,{OnnxruntimeWebAssemblyBackend:()=>Wd,initializeFlags:()=>Pd,wasmBackend:()=>j0});var Pd,Wd,j0,u_=Be(()=>{"use strict";Dr(),q0(),xp(),s_(),o_(),Pd=()=>{(typeof rt.wasm.initTimeout!="number"||rt.wasm.initTimeout<0)&&(rt.wasm.initTimeout=0);let e=rt.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),rt.wasm.simd=!1),typeof rt.wasm.proxy!="boolean"&&(rt.wasm.proxy=!1),typeof rt.wasm.trace!="boolean"&&(rt.wasm.trace=!1),typeof rt.wasm.numThreads!="number"||!Number.isInteger(rt.wasm.numThreads)||rt.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)rt.wasm.numThreads=1;else{let t=typeof navigator>"u"?Nv("node:os").cpus().length:navigator.hardwareConcurrency;rt.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},Wd=class{async init(e){Pd(),await R0(),await M0(e)}async createInferenceSessionHandler(e,t){F0(t);let r=new V0;return await r.loadModel(e,t),r}async createLoraAdapterHandler(e){let t=new Tp;return await t.loadAdapter(e),t}},j0=new Wd});Dr();Dr();Dr();var l_="1.31.1";{let e=(u_(),xo(H0)).wasmBackend;Yn("webgpu",e,5),Yn("webnn",e,5),Yn("cpu",e,10),Yn("wasm",e,10)}Object.defineProperty(rt.versions,"web",{value:l_,enumerable:!0});/*!
 * ONNX Runtime Web v1.31.1
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var Sp=Object.defineProperty,d_=Object.getOwnPropertyDescriptor,p_=Object.getOwnPropertyNames,c_=Object.prototype.hasOwnProperty,f_=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),Q=(e,t,r)=>()=>{if(r)throw r[0];try{return e&&(t=e(e=0)),t}catch(n){throw r=[n],n}},ni=(e,t)=>{for(var r in t)Sp(e,r,{get:t[r],enumerable:!0})},h_=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of p_(t))!c_.call(e,i)&&i!==r&&Sp(e,i,{get:()=>t[i],enumerable:!(n=d_(t,i))||n.enumerable});return e},Ga=e=>h_(Sp({},"__esModule",{value:!0}),e),Hn,_r,Rl,Qn,Ml,K0,Z0,Ep=Q(()=>{"use strict";Hn=new Map,_r=[],Rl=new WeakMap,Qn=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let n=Hn.get(e);if(n===void 0)Hn.set(e,{backend:t,priority:r});else{if(n.priority>r)return;if(n.priority===r&&n.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let i=_r.indexOf(e);i!==-1&&_r.splice(i,1);for(let a=0;a<_r.length;a++)if(Hn.get(_r[a]).priority<=r){_r.splice(a,0,e);return}_r.push(e)}return}throw new TypeError("not a valid backend")},Ml=async e=>{let t=Hn.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{if(!r){let n=t.backend,i=Rl.get(n);t.initPromise=i?i.then(async()=>n.init(e),async()=>n.init(e)):n.init(e),Rl.set(n,t.initPromise)}return await t.initPromise,t.initialized=!0,t.backend}catch(n){return r||(t.error=`${n}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},K0=async e=>{let t=e.executionProviders||[],r=t.map(u=>typeof u=="string"?u:u.name),n=r.length===0?_r:r,i,a=[],s=new Set;for(let u of n){let c=await Ml(u);typeof c=="string"?a.push({name:u,err:c}):(i||(i=c),i===c&&s.add(u))}if(!i)throw new Error(`no available backend found. ERR: ${a.map(u=>`[${u.name}] ${u.err}`).join(", ")}`);for(let{name:u,err:c}of a)r.includes(u)&&console.warn(`removing requested execution provider "${u}" from session options because it is not available: ${c}`);let o=t.filter(u=>s.has(typeof u=="string"?u:u.name));return[i,new Proxy(e,{get:(u,c)=>c==="executionProviders"?o:Reflect.get(u,c)})]},Z0=async()=>{let e=[];for(let r of _r){if(typeof Hn.get(r).backend.createLoraAdapterHandler!="function")continue;let n=await Ml(r);if(typeof n!="string")return n;e.push({name:r,err:n})}let t=e.length===0?"":` ERR: ${e.map(r=>`[${r.name}] ${r.err}`).join(", ")}`;throw new Error(`no available backend supports LoRA adapters.${t}`)}}),m_=Q(()=>{"use strict";Ep()}),Y0,g_=Q(()=>{"use strict";Y0="1.31.1"}),Nl,mt,Q0=Q(()=>{"use strict";g_(),Nl="warning",mt={wasm:{},webgl:{},webgpu:{},versions:{common:Y0},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);Nl=e}},get logLevel(){return Nl}},Object.defineProperty(mt,"logLevel",{enumerable:!0})}),Ze,y_=Q(()=>{"use strict";Q0(),Ze=mt}),ko,Dl,Vt,Dt,_n,$n,kp=Q(()=>{"use strict";Q0(),ko=(e,t)=>{(typeof mt.trace>"u"?!mt.wasm.trace:!mt.trace)||console.timeStamp(`${e}::ORT::${t}`)},Dl=(e,t)=>{var i;let r=((i=new Error().stack)==null?void 0:i.split(/\r\n|\r|\n/g))||[],n=!1;for(let a=0;a<r.length;a++){if(n&&!r[a].includes("TRACE_FUNC")){let s=`FUNC_${e}::${r[a].trim().split(" ")[1]}`;t&&(s+=`::${t}`),ko("CPU",s);return}r[a].includes("TRACE_FUNC")&&(n=!0)}},Vt=e=>{(typeof mt.trace>"u"?!mt.wasm.trace:!mt.trace)||Dl("BEGIN",e)},Dt=e=>{(typeof mt.trace>"u"?!mt.wasm.trace:!mt.trace)||Dl("END",e)},_n=e=>{(typeof mt.trace>"u"?!mt.wasm.trace:!mt.trace)||console.time(`ORT::${e}`)},$n=e=>{(typeof mt.trace>"u"?!mt.wasm.trace:!mt.trace)||console.timeEnd(`ORT::${e}`)}}),Ip,X0=Q(()=>{"use strict";Ep(),kp(),Ip=class J0{constructor(t,r){this.backend=t,this.handler=r}static async create(t){if(Vt(),typeof t!="string"&&!(t instanceof Uint8Array))throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let r=await Z0(),n=await r.createLoraAdapterHandler(t);return Dt(),new J0(r,n)}async release(){return this.handler.dispose()}}}),ey,ty,w_=Q(()=>{"use strict";ey=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let n=r.getContext("2d");if(n!=null){let i,a;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[3]):(i=e.dims[3],a=e.dims[2]);let s=(t==null?void 0:t.format)!==void 0?t.format:"RGB",o=t==null?void 0:t.norm,u,c;o===void 0||o.mean===void 0?u=[255,255,255,255]:typeof o.mean=="number"?u=[o.mean,o.mean,o.mean,o.mean]:(u=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(u[3]=o.mean[3])),o===void 0||o.bias===void 0?c=[0,0,0,0]:typeof o.bias=="number"?c=[o.bias,o.bias,o.bias,o.bias]:(c=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(c[3]=o.bias[3]));let h=a*i,m=0,g=h,v=h*2,$=-1;s==="RGBA"?(m=0,g=h,v=h*2,$=h*3):s==="RGB"?(m=0,g=h,v=h*2):s==="RBG"&&(m=0,v=h,g=h*2);for(let E=0;E<a;E++)for(let A=0;A<i;A++){let T=(e.data[m++]-c[0])*u[0],x=(e.data[g++]-c[1])*u[1],O=(e.data[v++]-c[2])*u[2],B=$===-1?255:(e.data[$++]-c[3])*u[3];n.fillStyle="rgba("+T+","+x+","+O+","+B+")",n.fillRect(A,E,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},ty=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),n;if(r!=null){let i,a,s;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[1],s=e.dims[3]):(i=e.dims[3],a=e.dims[2],s=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",u=t==null?void 0:t.norm,c,h;u===void 0||u.mean===void 0?c=[255,255,255,255]:typeof u.mean=="number"?c=[u.mean,u.mean,u.mean,u.mean]:(c=[u.mean[0],u.mean[1],u.mean[2],255],u.mean[3]!==void 0&&(c[3]=u.mean[3])),u===void 0||u.bias===void 0?h=[0,0,0,0]:typeof u.bias=="number"?h=[u.bias,u.bias,u.bias,u.bias]:(h=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(h[3]=u.bias[3]));let m=a*i;if(t!==void 0&&(t.format!==void 0&&s===4&&t.format!=="RGBA"||s===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let g=4,v=0,$=1,E=2,A=3,T=0,x=m,O=m*2,B=-1;o==="RGBA"?(T=0,x=m,O=m*2,B=m*3):o==="RGB"?(T=0,x=m,O=m*2):o==="RBG"&&(T=0,O=m,x=m*2),n=r.createImageData(i,a);for(let M=0;M<a*i;v+=g,$+=g,E+=g,A+=g,M++)n.data[v]=(e.data[T++]-h[0])*c[0],n.data[$]=(e.data[x++]-h[1])*c[1],n.data[E]=(e.data[O++]-h[2])*c[2],n.data[A]=B===-1?255:(e.data[B++]-h[3])*c[3]}else throw new Error("Can not access image data");return n}}),ao,ry,ny,iy,ay,sy,b_=Q(()=>{"use strict";Cp(),ao=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:n}=t,i=t.norm??{mean:255,bias:0},a,s;typeof i.mean=="number"?a=[i.mean,i.mean,i.mean,i.mean]:a=[i.mean[0],i.mean[1],i.mean[2],i.mean[3]??255],typeof i.bias=="number"?s=[i.bias,i.bias,i.bias,i.bias]:s=[i.bias[0],i.bias[1],i.bias[2],i.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",u=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",c=r*n,h=u==="RGBA"?new Float32Array(c*4):new Float32Array(c*3),m=4,g=0,v=1,$=2,E=3,A=0,T=c,x=c*2,O=-1;o==="RGB"&&(m=3,g=0,v=1,$=2,E=-1),u==="RGBA"?O=c*3:u==="RBG"?(A=0,x=c,T=c*2):u==="BGR"&&(x=0,T=c,A=c*2);for(let B=0;B<c;B++,g+=m,$+=m,v+=m,E+=m)h[A++]=(e[g]+s[0])/a[0],h[T++]=(e[v]+s[1])/a[1],h[x++]=(e[$]+s[2])/a[2],O!==-1&&E!==-1&&(h[O++]=(e[E]+s[3])/a[3]);return u==="RGBA"?new Nt("float32",h,[1,4,r,n]):new Nt("float32",h,[1,3,r,n])},ry=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,n=typeof ImageData<"u"&&e instanceof ImageData,i=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,a=typeof e=="string",s,o=t??{},u=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},c=h=>typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||h instanceof OffscreenCanvas?h.getContext("2d"):null;if(r){let h=u();h.width=e.width,h.height=e.height;let m=c(h);if(m!=null){let g=e.height,v=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(g=t.resizedHeight,v=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=g,o.width=v}else o.tensorFormat="RGBA",o.height=g,o.width=v;m.drawImage(e,0,0),s=m.getImageData(0,0,v,g).data}else throw new Error("Can not access image data")}else if(n){let h,m;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(h=t.resizedHeight,m=t.resizedWidth):(h=e.height,m=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=h,o.width=m,t!==void 0){let g=u();g.width=m,g.height=h;let v=c(g);if(v!=null)v.putImageData(e,0,0),s=v.getImageData(0,0,m,h).data;else throw new Error("Can not access image data")}else s=e.data}else if(i){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let h=u();h.width=e.width,h.height=e.height;let m=c(h);if(m!=null){let g=e.height,v=e.width;return m.drawImage(e,0,0,v,g),s=m.getImageData(0,0,v,g).data,o.height=g,o.width=v,ao(s,o)}else throw new Error("Can not access image data")}else{if(a)return new Promise((h,m)=>{let g=u(),v=c(g);if(!e||!v)return m();let $=new Image;$.crossOrigin="Anonymous",$.src=e,$.onload=()=>{g.width=$.width,g.height=$.height,v.drawImage($,0,0,g.width,g.height);let E=v.getImageData(0,0,g.width,g.height);o.height=g.height,o.width=g.width,h(ao(E.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(s!==void 0)return ao(s,o);throw new Error("Input data provided is not supported - aborted tensor creation")},ny=(e,t)=>{let{width:r,height:n,download:i,dispose:a}=t,s=[1,n,r,4];return new Nt({location:"texture",type:"float32",texture:e,dims:s,download:i,dispose:a})},iy=(e,t)=>{let{dataType:r,dims:n,download:i,dispose:a}=t;return new Nt({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:n,download:i,dispose:a})},ay=(e,t)=>{let{dataType:r,dims:n,download:i,dispose:a}=t;return new Nt({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:n,download:i,dispose:a})},sy=(e,t,r)=>new Nt({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),mn,Ma,Ul,oy,v_=Q(()=>{"use strict";mn=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),Ma=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),Ul=!1,oy=()=>{if(!Ul){Ul=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,n=typeof r<"u"&&r.from;e&&(mn.set("int64",BigInt64Array),Ma.set(BigInt64Array,"int64")),t&&(mn.set("uint64",BigUint64Array),Ma.set(BigUint64Array,"uint64")),n?(mn.set("float16",r),Ma.set(r,"float16")):mn.set("float16",Uint16Array)}}}),uy,ly,__=Q(()=>{"use strict";Cp(),uy=e=>{let t=1;for(let r=0;r<e.length;r++){let n=e[r];if(typeof n!="number"||!Number.isSafeInteger(n))throw new TypeError(`dims[${r}] must be an integer, got: ${n}`);if(n<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${n}`);t*=n}return t},ly=(e,t)=>{switch(e.location){case"cpu":return new Nt(e.type,e.data,t);case"cpu-pinned":return new Nt({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new Nt({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new Nt({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new Nt({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),Nt,Cp=Q(()=>{"use strict";w_(),b_(),v_(),__(),Nt=class{constructor(e,t,r){oy();let n,i;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,n=e.type,i=e.dims,e.location){case"cpu-pinned":{let s=mn.get(n);if(!s)throw new TypeError(`unsupported type "${n}" to create tensor from pinned buffer`);if(!(e.data instanceof s))throw new TypeError(`buffer should be of type ${s.name}`);this.cpuData=e.data;break}case"texture":{if(n!=="float32")throw new TypeError(`unsupported type "${n}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(n!=="float32"&&n!=="float16"&&n!=="int32"&&n!=="int64"&&n!=="uint32"&&n!=="uint8"&&n!=="bool"&&n!=="uint4"&&n!=="int4")throw new TypeError(`unsupported type "${n}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(n!=="float32"&&n!=="float16"&&n!=="int32"&&n!=="int64"&&n!=="uint32"&&n!=="uint64"&&n!=="int8"&&n!=="uint8"&&n!=="bool"&&n!=="uint4"&&n!=="int4")throw new TypeError(`unsupported type "${n}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let s,o;if(typeof e=="string")if(n=e,o=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");s=t}else{let u=mn.get(e);if(u===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&u===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${u.name} as data.`);e==="uint64"||e==="int64"?s=u.from(t,BigInt):s=u.from(t)}else if(t instanceof u)s=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")s=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&u!==Uint16Array)s=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${n} tensor's data must be type of ${u}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let u=typeof e[0];if(u==="string")n="string",s=e;else if(u==="boolean")n="bool",s=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${u}.`)}else if(e instanceof Uint8ClampedArray)n="uint8",s=Uint8Array.from(e);else{let u=Ma.get(e.constructor);if(u===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);n=u,s=e}if(o===void 0)o=[s.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");i=o,this.cpuData=s,this.dataLocation="cpu"}let a=uy(i);if(this.cpuData&&a!==this.cpuData.length&&!((n==="uint4"||n==="int4")&&Math.ceil(a/2)===this.cpuData.length))throw new Error(`Tensor's size(${a}) does not match data length(${this.cpuData.length}).`);this.type=n,this.dims=i,this.size=a}static async fromImage(e,t){return ry(e,t)}static fromTexture(e,t){return ny(e,t)}static fromGpuBuffer(e,t){return iy(e,t)}static fromMLTensor(e,t){return ay(e,t)}static fromPinnedBuffer(e,t,r){return sy(e,t,r)}toDataURL(e){return ey(this,e)}toImageData(e){return ty(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return ly(this,e)}}}),lr,dy=Q(()=>{"use strict";Cp(),lr=Nt}),py,$_=Q(()=>{"use strict";Ep(),X0(),dy(),kp(),py=class cy{constructor(t,r){this.handler=t,this.backend=r}async run(t,r,n){Vt(),_n("InferenceSession.run");let i={},a={};if(typeof t!="object"||t===null||t instanceof lr||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let s=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof lr)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");s=!1;for(let h of r){if(typeof h!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(h)===-1)throw new RangeError(`'fetches' contains invalid output name: ${h}.`);i[h]=null}if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else{let h=!1,m=Object.getOwnPropertyNames(r);for(let g of this.outputNames)if(m.indexOf(g)!==-1){let v=r[g];(v===null||v instanceof lr)&&(h=!0,s=!1,i[g]=v)}if(h){if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else a=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let h of this.inputNames)if(typeof t[h]>"u")throw new Error(`input '${h}' is missing in 'feeds'.`);if(s)for(let h of this.outputNames)i[h]=null;let o;if(a.activeLoraAdapters!==void 0){if(!Array.isArray(a.activeLoraAdapters))throw new TypeError("'activeLoraAdapters' must be an array.");o=a.activeLoraAdapters.map(h=>{if(!(h instanceof Ip))throw new TypeError("'activeLoraAdapters' must be an array of LoraAdapter objects.");if(h.backend!==this.backend)throw new Error("LoRA adapter was created by a different backend than the session.");return h.handler})}let u=await this.handler.run(t,i,a,o),c={};for(let h in u)if(Object.hasOwnProperty.call(u,h)){let m=u[h];m instanceof lr?c[h]=m:c[h]=new lr(m.type,m.data,m.dims)}return $n("InferenceSession.run"),Dt(),c}async release(){return this.handler.dispose()}static async create(t,r,n,i){Vt(),_n("InferenceSession.create");let a,s={};if(typeof t=="string"){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let h=t,m=0,g=t.byteLength;if(typeof r=="object"&&r!==null)s=r;else if(typeof r=="number"){if(m=r,!Number.isSafeInteger(m))throw new RangeError("'byteOffset' must be an integer.");if(m<0||m>=h.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${h.byteLength}).`);if(g=t.byteLength-m,typeof n=="number"){if(g=n,!Number.isSafeInteger(g))throw new RangeError("'byteLength' must be an integer.");if(g<=0||m+g>h.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${h.byteLength-m}].`);if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else if(typeof n<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");a=new Uint8Array(h,m,g)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,u]=await K0(s),c=await o.createInferenceSessionHandler(a,u);return $n("InferenceSession.create"),Dt(),new cy(c,o)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),Io,x_=Q(()=>{"use strict";$_(),Io=py}),fy,T_=Q(()=>{"use strict";X0(),fy=Ip}),S_=Q(()=>{"use strict"}),E_=Q(()=>{"use strict"}),k_=Q(()=>{"use strict"}),I_=Q(()=>{"use strict"}),C_={};ni(C_,{InferenceSession:()=>Io,LoraAdapter:()=>fy,TRACE:()=>ko,TRACE_EVENT_BEGIN:()=>_n,TRACE_EVENT_END:()=>$n,TRACE_FUNC_BEGIN:()=>Vt,TRACE_FUNC_END:()=>Dt,Tensor:()=>lr,env:()=>Ze,registerBackend:()=>Qn});var Lt=Q(()=>{"use strict";m_(),y_(),x_(),T_(),dy(),S_(),E_(),kp(),k_(),I_()}),Ap=Q(()=>{"use strict"}),hy={};ni(hy,{default:()=>my});var Ll,Pl,my,A_=Q(()=>{"use strict";var e;T1(),kn(),Op(),Ll="ort-wasm-proxy-worker",Pl=((e=globalThis.self)==null?void 0:e.name)===Ll,Pl&&(self.onmessage=t=>{let{type:r,in:n}=t.data;try{switch(r){case"init-wasm":zp(n.wasm).then(()=>{Zp(n).then(()=>{postMessage({type:r})},i=>{postMessage({type:r,err:i})})},i=>{postMessage({type:r,err:i})});break;case"init-ep":{let{epName:i,env:a}=n;Yp(a,i).then(()=>{postMessage({type:r})},s=>{postMessage({type:r,err:s})});break}case"copy-from":{let{buffer:i}=n,a=Mo(i);postMessage({type:r,out:a});break}case"create":{let{model:i,options:a}=n;Qp(i,a).then(s=>{postMessage({type:r,out:s})},s=>{postMessage({type:r,err:s})});break}case"release":Xp(n),postMessage({type:r});break;case"run":{let{sessionId:i,inputIndices:a,inputs:s,outputIndices:o,options:u}=n;Jp(i,a,s,o,new Array(o.length).fill(null),u).then(c=>{c.some(h=>h[3]!=="cpu")?postMessage({type:r,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:r,out:c},tc([...s,...c]))},c=>{postMessage({type:r,err:c})});break}case"end-profiling":ec(n),postMessage({type:r});break;default:}}catch(i){postMessage({type:r,err:i})}}),my=Pl?null:t=>new Worker(t??Bt,{type:"module",name:Ll})}),gy={};ni(gy,{default:()=>yy});async function pf(e={}){var ga,Pn;var t=e,r=!!globalThis.window,n=!!globalThis.WorkerGlobalScope,i=n&&((ga=self.name)==null?void 0:ga.startsWith("em-pthread"));t.mountExternalData=(l,f)=>{l.startsWith("./")&&(l=l.substring(2)),(t.jd||(t.jd=new Map)).set(l,f)},t.unmountExternalData=()=>{delete t.jd,delete t.ke,delete t.je,delete t.le},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let a=l=>async(...f)=>{var _;try{if(t.hd)throw Error("Session already started");let b=t.hd={Vd:f[0],errors:[]},C=await l(...f);if(t.hd!==b)throw Error("Session mismatch");(_=t.pd)==null||_.flush();let R=b.errors;if(0<R.length){let P=await Promise.all(R);if(P=P.filter(H=>H),0<P.length)throw Error(P.join(`
`))}return C}finally{t.hd=null}};t.jsepInit=(l,f)=>{if(l==="webgpu"){[t.pd,t.Ld,t.Pd,t.rd,t.Od,t.ic,t.Qd,t.Sd,t.Md,t.Nd,t.Rd]=f;let _=t.pd;t.jsepRegisterBuffer=(b,C,R,P)=>_.registerBuffer(b,C,R,P),t.jsepGetBuffer=b=>_.getBuffer(b),t.jsepCreateDownloader=(b,C,R)=>_.createDownloader(b,C,R),t.jsepOnCreateSession=b=>{_.onCreateSession(b)},t.jsepOnReleaseSession=b=>{_.onReleaseSession(b)},t.jsepOnRunStart=b=>_.onRunStart(b),t.Td=(b,C)=>{_.upload(b,C)}}else if(l==="webnn"){let _=f[0];[t.ce,t.Cd,t.webnnEnsureTensor,t.Dd,t.webnnDownloadTensor,t.be,t.webnnEnableTraceEvent]=f.slice(1),t.webnnReleaseTensorId=t.Cd,t.webnnUploadTensor=t.Dd,t.webnnRegisterMLContext=t.be,t.webnnOnRunStart=b=>_.onRunStart(b),t.webnnOnRunEnd=_.onRunEnd.bind(_),t.webnnOnReleaseSession=b=>{_.onReleaseSession(b)},t.webnnCreateMLTensorDownloader=(b,C)=>_.createMLTensorDownloader(b,C),t.webnnRegisterMLTensor=(b,C,R,P)=>_.registerMLTensor(b,C,R,P),t.webnnCreateMLContext=b=>_.createMLContext(b),t.webnnRegisterGraphInput=_.registerGraphInput.bind(_),t.webnnIsGraphInput=_.isGraphInput.bind(_),t.webnnRegisterGraphOutput=_.registerGraphOutput.bind(_),t.webnnIsGraphOutput=_.isGraphOutput.bind(_),t.webnnCreateTemporaryTensor=_.createTemporaryTensor.bind(_),t.webnnIsGraphInputOutputTypeSupported=_.isGraphInputOutputTypeSupported.bind(_)}};let s=()=>{let l=f=>(..._)=>{let b=st;return _=f(..._),st!=b?new Promise((C,R)=>{Kr={resolve:C,reject:R}}):_};(f=>{for(let _ of f)t[_]=l(t[_])})("_OrtAppendExecutionProvider _OrtAppendExecutionProviderV2 _OrtCreateSession _OrtRun _OrtRunWithBinding _OrtBindInput".split(" ")),a!==void 0&&(t._OrtRun=a(t._OrtRun),t._OrtRunWithBinding=a(t._OrtRunWithBinding)),s=void 0};t.asyncInit=()=>{s==null||s()};var o,u,c=(l,f)=>{throw f},h=import.meta.url,m="";if(r||n){try{m=new URL(".",h).href}catch{}n&&(u=l=>{var f=new XMLHttpRequest;return f.open("GET",l,!1),f.responseType="arraybuffer",f.send(null),new Uint8Array(f.response)}),o=async l=>{if(S(l))return new Promise((_,b)=>{var C=new XMLHttpRequest;C.open("GET",l,!0),C.responseType="arraybuffer",C.onload=()=>{C.status==200||C.status==0&&C.response?_(C.response):b(C.status)},C.onerror=b,C.send(null)});var f=await fetch(l,{credentials:"same-origin"});if(f.ok)return f.arrayBuffer();throw Error(f.status+" : "+f.url)}}var g,v,$,E,A,T,x=console.log.bind(console),O=console.error.bind(console),B=x,M=O,D=!1,S=l=>l.startsWith("file://");function k(){ir.buffer!=j.buffer&&re()}if(i){let l=function(f){try{var _=f.data,b=_.bd;if(b==="load"){let C=[];self.onmessage=R=>C.push(R),T=()=>{postMessage({bd:"loaded"});for(let R of C)l(R);self.onmessage=l};for(let R of _.Hd)t[R]&&!t[R].proxy||(t[R]=(...P)=>{postMessage({bd:"callHandler",Fd:R,args:P})},R=="print"&&(B=t[R]),R=="printErr"&&(M=t[R]));ir=_.Zd,re(),v=_.$d,ve(),he()}else if(b==="run"){(function(C){var R=(k(),ie)[C+52>>>2>>>0];C=(k(),ie)[C+56>>>2>>>0],Za(R,R-C),Ee(R)})(_.ad),ji(_.ad,0,0,1,0,0),ai(),Fr(_.ad),G||(Tt(),G=!0);try{Cn(_.Xd,_.nd)}catch(C){if(C!="unwind")throw C}}else _.target!=="setimmediate"&&(b==="checkMailbox"?G&&pr():b&&(M(`worker: received unknown command ${b}`),M(_)))}catch(C){throw Fa(),C}};var G=!1;self.onunhandledrejection=f=>{throw f.reason||f},self.onmessage=l}var j,J,Y,q,N,ie,ue,le,ne,ae,Le,W=!1;function re(){var l=ir.buffer;t.HEAP8=j=new Int8Array(l),Y=new Int16Array(l),t.HEAPU8=J=new Uint8Array(l),q=new Uint16Array(l),t.HEAP32=N=new Int32Array(l),t.HEAPU32=ie=new Uint32Array(l),ue=new Float32Array(l),le=new Float64Array(l),ne=new BigInt64Array(l),ae=new BigUint64Array(l)}function oe(){W=!0,i?T():jt.vb()}function Z(l){throw M(l="Aborted("+l+")"),D=!0,l=new WebAssembly.RuntimeError(l+". Build with -sASSERTIONS for more info."),A==null||A(l),l}function Ae(){return{a:{na:sl,jb:al,g:Go,G:qo,f:Vo,o:Fo,h:Ho,$:jo,b:Ko,S:Zo,Ja:di,n:Yo,aa:hi,_a:mi,Fa:gi,Ha:yi,$a:wi,Ya:bi,Ra:vi,Xa:_i,la:$i,Ga:xi,Da:Ti,Za:Si,Ea:Ei,eb:Qo,ga:Xo,ya:Jo,wa:tu,fa:nu,N:iu,I:au,xa:su,_:fu,za:hu,Ua:mu,Ba:yu,Ka:wu,ua:bu,ha:vu,Ta:Fr,bb:_u,Q:Su,r:Au,c:qr,kb:Ou,y:zu,M:Bu,D:Ru,m:Mu,s:Ri,lb:Nu,J:Du,R:Uu,j:Lu,u:Pu,q:Wu,k:Gu,Oa:qu,Pa:Vu,Qa:Fu,Ma:Ui,Na:Li,va:Pi,gb:ju,db:Zu,v:Yu,ba:Qu,ia:Xu,cb:Ku,V:Ju,ab:el,Ca:tl,F:Hu,U:rl,ma:Qr,Aa:nl,ib:An,hb:On,Va:gr,Wa:lt,Ia:qe,T:Fi,La:Gt,ka:Xr,Sa:yr,ja:zn,nb:me,oa:Ys,ob:Qs,pa:Zs,H:la,e:Bs,t:Os,w:ol,B:Ps,pb:js,Z:Hs,x:wr,qa:Ks,X:ma,ca:fa,qb:Fs,ea:Un,O:Ws,sb:pa,ra:ca,tb:da,L:Vs,Y:ha,d:zs,A:St,l:oa,mb:Ln,p:Ms,z:Ns,C:Rs,E:Ds,K:Gs,sa:ua,P:Ce,da:qs,W:tn,ub:Ls,ta:Us,rb:en,i:Bn,a:ir,fb:ke}}}async function ve(){function l(b,C){var R=jt=b.exports;b={};for(let[P,H]of Object.entries(R))typeof H=="function"?(R=$u(H),b[P]=R):b[P]=H;return jt=b,jt=(function(){var P=jt,H=se=>xe=>se(xe)>>>0,ee=se=>()=>se()>>>0;return(P=Object.assign({},P)).wb=H(P.wb),P.ec=ee(P.ec),P.gc=H(P.gc),P.uc=H(P.uc),P.vc=ee(P.vc),P.zc=H(P.zc),P})(),rr.push(jt.hc),Hi=(b=jt).wb,Tt=b.xb,t._OrtInit=b.yb,t._OrtGetLastError=b.zb,t._OrtCreateSessionOptions=b.Ab,t._OrtAppendExecutionProvider=b.Bb,t._OrtGetEpDevices=b.Cb,t._OrtEpDevice_EpName=b.Db,t._OrtAppendExecutionProviderV2=b.Eb,t._OrtAddFreeDimensionOverride=b.Fb,t._OrtAddSessionConfigEntry=b.Gb,t._OrtReleaseSessionOptions=b.Hb,t._OrtCreateSession=b.Ib,t._OrtReleaseSession=b.Jb,t._OrtGetInputOutputCount=b.Kb,t._OrtGetInputOutputMetadata=b.Lb,t._OrtFree=b.Mb,t._OrtCreateTensor=b.Nb,t._OrtGetTensorData=b.Ob,t._OrtReleaseTensor=b.Pb,t._OrtCreateLoraAdapter=b.Qb,t._OrtReleaseLoraAdapter=b.Rb,t._OrtCreateRunOptions=b.Sb,t._OrtAddRunConfigEntry=b.Tb,t._OrtRunOptionsAddActiveLoraAdapter=b.Ub,t._OrtReleaseRunOptions=b.Vb,t._OrtCreateBinding=b.Wb,t._OrtBindInput=b.Xb,t._OrtBindOutput=b.Yb,t._OrtClearBoundOutputs=b.Zb,t._OrtReleaseBinding=b._b,t._OrtRunWithBinding=b.$b,t._OrtRun=b.ac,t._OrtEndProfiling=b.bc,t._JsepOutput=b.cc,t._JsepGetNodeName=b.dc,Rn=b.ec,Ot=t._free=b.fc,Jr=t._malloc=b.gc,ji=b.jc,Fa=b.kc,Ha=b.lc,Ki=b.mc,Zi=b.nc,ja=b.oc,Ka=b.pc,Oe=b.qc,Er=b.rc,Za=b.sc,Ee=b.tc,Mn=b.uc,Ie=b.vc,Ya=b.wc,Yi=b.xc,Qa=b.yc,Xa=b.zc,Ja=b.Ac,Qi=b.Bc,es=b.Cc,ts=b.Dc,rs=b.Ec,ns=b.Fc,is=b.Gc,as=b.Hc,ss=b.Ic,os=b.Jc,Nn=b.Kc,Dn=b.Lc,Xi=b.Mc,Ji=b.Nc,ea=b.Oc,ta=b.Pc,ra=b.Qc,na=b.Rc,ia=b.Sc,us=b.Tc,aa=b.Uc,ls=b.Vc,ds=b.Wc,ps=b.Xc,cs=b.Yc,fs=b._c,hs=b.$c,ms=b.kd,gs=b.ld,ys=b.qd,ws=b.vd,bs=b.wd,vs=b.xd,_s=b.yd,$s=b.zd,xs=b.Ad,Ts=b.Bd,Ss=b.Gd,Es=b.Jd,ks=b.fe,Is=b.ge,Cs=b.he,As=b.ie,v=C,jt}var f,_=Ae();return t.instantiateWasm?new Promise(b=>{t.instantiateWasm(_,(C,R)=>{b(l(C,R))})}):i?l(new WebAssembly.Instance(v,Ae()),v):(Le??(Le=t.locateFile?t.locateFile?t.locateFile("ort-wasm-simd-threaded.jsep.wasm",m):m+"ort-wasm-simd-threaded.jsep.wasm":new URL("/assets/ort-wasm-simd-threaded.jsep-Dt5UNR3U.wasm",import.meta.url).href),f=await(async function(b){var C=Le;if(!g&&!S(C))try{var R=fetch(C,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(R,b)}catch(P){M(`wasm streaming compile failed: ${P}`),M("falling back to ArrayBuffer instantiation")}return(async function(P,H){try{var ee=await(async function(se){if(!g)try{var xe=await o(se);return new Uint8Array(xe)}catch{}if(se==Le&&g)se=new Uint8Array(g);else{if(!u)throw"both async and sync fetching of the wasm failed";se=u(se)}return se})(P);return await WebAssembly.instantiate(ee,H)}catch(se){M(`failed to asynchronously prepare wasm: ${se}`),Z(se)}})(C,b)})(_),l(f.instance,f.module))}class _e{constructor(f){dl(this,"name","ExitStatus");this.message=`Program terminated with exit(${f})`,this.status=f}}var nt=l=>{l.terminate(),l.onmessage=()=>{}},Ye=[],wt=0,Pt=null,Se=l=>{ot.length==0&&(Ft(),si(ot[0]));var f=ot.pop();if(!f)return 6;$t.push(f),nr[l.ad]=f,f.ad=l.ad;var _={bd:"run",Xd:l.Wd,nd:l.nd,ad:l.ad};return f.postMessage(_,l.ud),0},ye=0,ze=(l,f,..._)=>{var b,C=16*_.length,R=Ie(),P=Mn(C),H=P>>>3;for(b of _)typeof b=="bigint"?((k(),ne)[H++>>>0]=1n,(k(),ne)[H++>>>0]=b):((k(),ne)[H++>>>0]=0n,(k(),le)[H++>>>0]=b);return l=Ha(l,0,C,P,f),Ee(R),l};function ke(l){if(i)return ze(0,1,l);if($=l,!(0<ye)){for(var f of $t)nt(f);for(f of ot)nt(f);ot=[],$t=[],nr={},D=!0}c(0,new _e(l))}function be(l){if(i)return ze(1,0,l);qe(l)}var qe=l=>{if($=l,i)throw be(l),"unwind";ke(l)},ot=[],$t=[],rr=[],nr={},ii=l=>{var f=l.ad;delete nr[f],ot.push(l),$t.splice($t.indexOf(l),1),l.ad=0,Ki(f)};function ai(){rr.forEach(l=>l())}var si=l=>new Promise(f=>{l.onmessage=C=>{var R=C.data;if(C=R.bd,R.md&&R.md!=Rn()){var P=nr[R.md];P?P.postMessage(R,R.ud):M(`Internal error! Worker sent a message "${C}" to target pthread ${R.md}, but that thread no longer exists!`)}else C==="checkMailbox"?pr():C==="spawnThread"?Se(R):C==="cleanupThread"?ut(()=>{ii(nr[R.Yd])}):C==="loaded"?(l.loaded=!0,f(l)):R.target==="setimmediate"?l.postMessage(R):C==="uncaughtException"?l.onerror(R.error):C==="callHandler"?t[R.Fd](...R.args):C&&M(`worker sent an unknown command ${C}`)},l.onerror=C=>{throw M(`worker sent an error! ${C.filename}:${C.lineno}: ${C.message}`),C};var _,b=[];for(_ of[])t.propertyIsEnumerable(_)&&b.push(_);l.postMessage({bd:"load",Hd:b,Zd:ir,$d:v})});function Ft(){var l=new Worker((()=>{let f=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new f("ort.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});ot.push(l)}var ir,Cn=(l,f)=>{ye=0,l=Qi(l,f),0<ye?$=l:Zi(l)},dr=[],it=0;function Go(l){var f=new Lr(l>>>=0);return(k(),j)[f.cd+12>>>0]==0&&(oi(f,!0),it--),ui(f,!1),dr.push(f),Xa(l)}var It=0,qo=()=>{Oe(0,0);var l=dr.pop();Ya(l.od),It=0};function oi(l,f){f=f?1:0,(k(),j)[l.cd+12>>>0]=f}function ui(l,f){f=f?1:0,(k(),j)[l.cd+13>>>0]=f}class Lr{constructor(f){this.od=f,this.cd=f-24}}var Pr=l=>{var f=It;if(!f)return Er(0),0;var _=new Lr(f);(k(),ie)[_.cd+16>>>2>>>0]=f;var b=(k(),ie)[_.cd+4>>>2>>>0];if(!b)return Er(0),f;for(var C of l){if(C===0||C===b)break;if(Qa(C,b,_.cd+16))return Er(C),f}return Er(b),f};function Vo(){return Pr([])}function Fo(l){return Pr([l>>>0])}function Ho(l,f,_,b){return Pr([l>>>0,f>>>0,_>>>0,b>>>0])}var jo=()=>{var l=dr.pop();l||Z("no exception to throw");var f=l.od;throw(k(),j)[l.cd+13>>>0]==0&&(dr.push(l),ui(l,!0),oi(l,!1),it++),Yi(f),It=f};function Ko(l,f,_){var b=new Lr(l>>>=0);throw f>>>=0,_>>>=0,(k(),ie)[b.cd+16>>>2>>>0]=0,(k(),ie)[b.cd+4>>>2>>>0]=f,(k(),ie)[b.cd+8>>>2>>>0]=_,Yi(l),it++,It=l}var Zo=()=>it;function li(l,f,_,b){return i?ze(2,1,l,f,_,b):di(l,f,_,b)}function di(l,f,_,b){if(l>>>=0,f>>>=0,_>>>=0,b>>>=0,!globalThis.SharedArrayBuffer)return 6;var C=[];return i&&C.length===0?li(l,f,_,b):(l={Wd:_,ad:l,nd:b,ud:C},i?(l.bd="spawnThread",postMessage(l,C),0):Se(l))}function Yo(l){throw It||(It=l>>>0),It}var pi=globalThis.TextDecoder&&new TextDecoder,ci=(l,f,_,b)=>{if(_=f+_,b)return _;for(;l[f]&&!(f>=_);)++f;return f},fi=(l,f=0,_,b)=>{if(16<(_=ci(l,f>>>=0,_,b))-f&&l.buffer&&pi)return pi.decode(l.buffer instanceof ArrayBuffer?l.subarray(f,_):l.slice(f,_));for(b="";f<_;){var C=l[f++];if(128&C){var R=63&l[f++];if((224&C)==192)b+=String.fromCharCode((31&C)<<6|R);else{var P=63&l[f++];65536>(C=(240&C)==224?(15&C)<<12|R<<6|P:(7&C)<<18|R<<12|P<<6|63&l[f++])?b+=String.fromCharCode(C):(C-=65536,b+=String.fromCharCode(55296|C>>10,56320|1023&C))}}else b+=String.fromCharCode(C)}return b},Ke=(l,f,_)=>(l>>>=0)?fi((k(),J),l,f,_):"";function hi(l,f,_){return i?ze(3,1,l,f,_):0}function mi(l,f){if(i)return ze(4,1,l,f)}function gi(l,f){if(i)return ze(5,1,l,f)}function yi(l,f,_){if(i)return ze(6,1,l,f,_)}function wi(l,f,_){return i?ze(7,1,l,f,_):0}function bi(l,f){if(i)return ze(8,1,l,f)}function vi(l,f,_){if(i)return ze(9,1,l,f,_)}function _i(l,f,_,b){if(i)return ze(10,1,l,f,_,b)}function $i(l,f,_,b){if(i)return ze(11,1,l,f,_,b)}function xi(l,f,_,b){if(i)return ze(12,1,l,f,_,b)}function Ti(l){if(i)return ze(13,1,l)}function Si(l,f){if(i)return ze(14,1,l,f)}function Ei(l,f,_){if(i)return ze(15,1,l,f,_)}var Qo=()=>Z(""),at=l=>{l>>>=0;for(var f="";;){var _=(k(),J)[l++>>>0];if(!_)return f;f+=String.fromCharCode(_)}},Wr={},Gr={},Ct=class extends Error{constructor(l){super(l),this.name="BindingError"}};function dt(l,f,_={}){return(function(b,C,R={}){var P=C.name;if(!b)throw new Ct(`type "${P}" must have a positive integer typeid pointer`);if(Gr.hasOwnProperty(b)){if(R.Id)return;throw new Ct(`Cannot register type '${P}' twice`)}Gr[b]=C,Wr.hasOwnProperty(b)&&(C=Wr[b],delete Wr[b],C.forEach(H=>H()))})(l,f,_)}var ki=(l,f,_)=>{switch(f){case 1:return _?b=>(k(),j)[b>>>0]:b=>(k(),J)[b>>>0];case 2:return _?b=>(k(),Y)[b>>>1>>>0]:b=>(k(),q)[b>>>1>>>0];case 4:return _?b=>(k(),N)[b>>>2>>>0]:b=>(k(),ie)[b>>>2>>>0];case 8:return _?b=>(k(),ne)[b>>>3>>>0]:b=>(k(),ae)[b>>>3>>>0];default:throw new TypeError(`invalid integer width (${f}): ${l}`)}};function Xo(l,f,_,b,C){l>>>=0,_>>>=0,f=at(f>>>0);let R=P=>P;if(b=b===0n){let P=8*_;R=H=>BigInt.asUintN(P,H),C=R(C)}dt(l,{name:f,Zc:R,ed:(P,H)=>(typeof H=="number"&&(H=BigInt(H)),H),dd:ki(f,_,!b),gd:null})}function Jo(l,f,_,b){dt(l>>>=0,{name:f=at(f>>>0),Zc:function(C){return!!C},ed:function(C,R){return R?_:b},dd:function(C){return this.Zc((k(),J)[C>>>0])},gd:null})}var Ii=[],bt=[0,1,,1,null,1,!0,1,!1,1];function qr(l){9<(l>>>=0)&&--bt[l+1]===0&&(bt[l]=void 0,Ii.push(l))}var Qe=l=>{if(!l)throw new Ct(`Cannot use deleted val. handle = ${l}`);return bt[l]},tt=l=>{switch(l){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let f=Ii.pop()||bt.length;return bt[f]=l,bt[f+1]=1,f}};function Vr(l){return this.Zc((k(),ie)[l>>>2>>>0])}var eu={name:"emscripten::val",Zc:l=>{var f=Qe(l);return qr(l),f},ed:(l,f)=>tt(f),dd:Vr,gd:null};function tu(l){return dt(l>>>0,eu)}var ru=(l,f)=>{switch(f){case 4:return function(_){return this.Zc((k(),ue)[_>>>2>>>0])};case 8:return function(_){return this.Zc((k(),le)[_>>>3>>>0])};default:throw new TypeError(`invalid float width (${f}): ${l}`)}};function nu(l,f,_){_>>>=0,dt(l>>>=0,{name:f=at(f>>>0),Zc:b=>b,ed:(b,C)=>C,dd:ru(f,_),gd:null})}function iu(l,f,_,b,C){l>>>=0,_>>>=0,f=at(f>>>0);let R=H=>H;if(b===0){var P=32-8*_;R=H=>H<<P>>>P,C=R(C)}dt(l,{name:f,Zc:R,ed:(H,ee)=>ee,dd:ki(f,_,b!==0),gd:null})}function au(l,f,_){function b(R){var P=(k(),ie)[R>>>2>>>0];return R=(k(),ie)[R+4>>>2>>>0],new C((k(),j).buffer,R,P)}var C=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][f];dt(l>>>=0,{name:_=at(_>>>0),Zc:b,dd:b},{Id:!0})}var ft=(l,f,_)=>{var b=(k(),J);if(f>>>=0,0<_){var C=f;_=f+_-1;for(var R=0;R<l.length;++R){var P=l.codePointAt(R);if(127>=P){if(f>=_)break;b[f++>>>0]=P}else if(2047>=P){if(f+1>=_)break;b[f++>>>0]=192|P>>6,b[f++>>>0]=128|63&P}else if(65535>=P){if(f+2>=_)break;b[f++>>>0]=224|P>>12,b[f++>>>0]=128|P>>6&63,b[f++>>>0]=128|63&P}else{if(f+3>=_)break;b[f++>>>0]=240|P>>18,b[f++>>>0]=128|P>>12&63,b[f++>>>0]=128|P>>6&63,b[f++>>>0]=128|63&P,R++}}b[f>>>0]=0,l=f-C}else l=0;return l},xt=l=>{for(var f=0,_=0;_<l.length;++_){var b=l.charCodeAt(_);127>=b?f++:2047>=b?f+=2:55296<=b&&57343>=b?(f+=4,++_):f+=3}return f};function su(l,f){dt(l>>>=0,{name:f=at(f>>>0),Zc(_){var b=(k(),ie)[_>>>2>>>0];return b=Ke(_+4,b,!0),Ot(_),b},ed(_,b){b instanceof ArrayBuffer&&(b=new Uint8Array(b));var C=typeof b=="string";if(!(C||ArrayBuffer.isView(b)&&b.BYTES_PER_ELEMENT==1))throw new Ct("Cannot pass non-string to std::string");var R=C?xt(b):b.length,P=Jr(4+R+1),H=P+4;return(k(),ie)[P>>>2>>>0]=R,C?ft(b,H,R+1):(k(),J).set(b,H>>>0),_!==null&&_.push(Ot,P),P},dd:Vr,gd(_){Ot(_)}})}var Ci=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,ou=(l,f,_)=>{if(l>>>=1,16<(f=ci((k(),q),l,f/2,_))-l&&Ci)return Ci.decode((k(),q).slice(l,f));for(_="";l<f;++l){var b=(k(),q)[l>>>0];_+=String.fromCharCode(b)}return _},uu=(l,f,_)=>{if(_??(_=2147483647),2>_)return 0;var b=f;_=(_-=2)<2*l.length?_/2:l.length;for(var C=0;C<_;++C){var R=l.charCodeAt(C);(k(),Y)[f>>>1>>>0]=R,f+=2}return(k(),Y)[f>>>1>>>0]=0,f-b},lu=l=>2*l.length,du=(l,f,_)=>{var b="";l>>>=2;for(var C=0;!(C>=f/4);C++){var R=(k(),ie)[l+C>>>0];if(!R&&!_)break;b+=String.fromCodePoint(R)}return b},pu=(l,f,_)=>{if(f>>>=0,_??(_=2147483647),4>_)return 0;var b=f;_=b+_-4;for(var C=0;C<l.length;++C){var R=l.codePointAt(C);if(65535<R&&C++,(k(),N)[f>>>2>>>0]=R,(f+=4)+4>_)break}return(k(),N)[f>>>2>>>0]=0,f-b},cu=l=>{for(var f=0,_=0;_<l.length;++_)65535<l.codePointAt(_)&&_++,f+=4;return f};function fu(l,f,_){if(l>>>=0,f>>>=0,_=at(_>>>=0),f===2)var b=ou,C=uu,R=lu;else b=du,C=pu,R=cu;dt(l,{name:_,Zc:P=>{var H=(k(),ie)[P>>>2>>>0];return H=b(P+4,H*f,!0),Ot(P),H},ed:(P,H)=>{if(typeof H!="string")throw new Ct(`Cannot pass non-string to C++ string type ${_}`);var ee=R(H),se=Jr(4+ee+f);return(k(),ie)[se>>>2>>>0]=ee/f,C(H,se+4,ee+f),P!==null&&P.push(Ot,se),se},dd:Vr,gd(P){Ot(P)}})}function hu(l,f){dt(l>>>=0,{Kd:!0,name:f=at(f>>>0),Zc:()=>{},ed:()=>{}})}function mu(l){ji(l>>>0,!n,1,!r,131072,!1),ai()}var ut=l=>{if(!D)try{if(l(),!(0<ye))try{i?Rn()&&Zi($):qe($)}catch(f){f instanceof _e||f=="unwind"||c(0,f)}}catch(f){f instanceof _e||f=="unwind"||c(0,f)}},gu=!Atomics.waitAsync||((Pn=globalThis.navigator)==null?void 0:Pn.userAgent)&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function Fr(l){l>>>=0,gu||(Atomics.waitAsync((k(),N),l>>>2,l).value.then(pr),l+=128,Atomics.store((k(),N),l>>>2,1))}var pr=()=>ut(()=>{var l=Rn();l&&(Fr(l),Ka())});function yu(l,f){(l>>>=0)==f>>>0?setTimeout(pr):i?postMessage({md:l,bd:"checkMailbox"}):(l=nr[l])&&l.postMessage({bd:"checkMailbox"})}var Hr=[];function wu(l,f,_,b,C){for(f>>>=0,C>>>=0,Hr.length=0,_=C>>>3,b=C+b>>>3;_<b;){var R;R=(k(),ne)[_++>>>0]?(k(),ne)[_++>>>0]:(k(),le)[_++>>>0],Hr.push(R)}return(f?sa[f]:il[l])(...Hr)}var bu=()=>{ye=0};function vu(l){l>>>=0,i?postMessage({bd:"cleanupThread",Yd:l}):ii(nr[l])}function _u(l){}var cr=l=>{try{l()}catch(f){Z(f)}};function $u(l){var f=(..._)=>{fr.push(l);try{return l(..._)}finally{D||(fr.pop(),st&&yt===1&&fr.length===0&&(yt=0,ye+=1,cr(Is),typeof Fibers<"u"&&Fibers.ne()))}};return zi.set(l,f),f}var yt=0,st=null,Ai=0,fr=[],jr=new Map,Oi=new Map,zi=new Map,xu=0,Kr=null,Tu=[],Bi=l=>(function(f){if(!D){if(yt===0){var _=!1,b=!1;f((C=0)=>{if(!D&&(Ai=C,_=!0,b)){yt=2,cr(()=>Cs(st)),typeof MainLoop<"u"&&MainLoop.Ed&&MainLoop.resume(),C=!1;try{var R=(function(){var ee=(k(),N)[st+8>>>2>>>0];return ee=Oi.get(ee),ee=zi.get(ee),--ye,ee()})()}catch(ee){R=ee,C=!0}var P=!1;if(!st){var H=Kr;H&&(Kr=null,(C?H.reject:H.resolve)(R),P=!0)}if(C&&!P)throw R}}),b=!0,_||(yt=1,st=(function(){var C=Jr(65548),R=C+12;if((k(),ie)[C>>>2>>>0]=R,(k(),ie)[C+4>>>2>>>0]=R+65536,R=fr[0],!jr.has(R)){var P=xu++;jr.set(R,P),Oi.set(P,R)}return R=jr.get(R),(k(),N)[C+8>>>2>>>0]=R,C})(),typeof MainLoop<"u"&&MainLoop.Ed&&MainLoop.pause(),cr(()=>ks(st)))}else yt===2?(yt=0,cr(As),Ot(st),st=null,Tu.forEach(ut)):Z(`invalid state: ${yt}`);return Ai}})(f=>{l().then(f)});function Su(l){return l>>>=0,Bi(async()=>{var f=await Qe(l);return tt(f)})}var Zr=[],Eu=l=>{var f=Zr.length;return Zr.push(l),f},ku=(l,f)=>{for(var _=Array(l),b=0;b<l;++b){var C=b,R=(k(),ie)[f+4*b>>>2>>>0],P=Gr[R];if(P===void 0)throw l=`parameter ${b}`,R=Hi(R),f=at(R),Ot(R),new Ct(`${l} has unknown type ${f}`);_[C]=P}return _},Iu=(l,f,_)=>{var b=[];return l=l(b,_),b.length&&((k(),ie)[f>>>2>>>0]=tt(b)),l},Cu={},hr=l=>{var f=Cu[l];return f===void 0?at(l):f};function Au(l,f,_){var[b,...C]=ku(l,f>>>0);f=b.ed.bind(b);var R=C.map(ee=>ee.dd.bind(ee));l--;var P={toValue:Qe};switch(l=R.map((ee,se)=>{var xe=`argFromPtr${se}`;return P[xe]=ee,`${xe}(args${se?"+"+8*se:""})`}),_){case 0:var H="toValue(handle)";break;case 2:H="new (toValue(handle))";break;case 3:H="";break;case 1:P.getStringOrSymbol=hr,H="toValue(handle)[getStringOrSymbol(methodName)]"}return H+=`(${l})`,b.Kd||(P.toReturnWire=f,P.emval_returnValue=Iu,H=`return emval_returnValue(toReturnWire, destructorsRef, ${H})`),H=`return function (handle, methodName, destructorsRef, args) {
  ${H}
  }`,_=new Function(Object.keys(P),H)(...Object.values(P)),H=`methodCaller<(${C.map(ee=>ee.name)}) => ${b.name}>`,Eu(Object.defineProperty(_,"name",{value:H}))}function Ou(l,f){return f>>>=0,(l=Qe(l>>>0))==Qe(f)}function zu(l){return(l>>>=0)?(l=hr(l),tt(globalThis[l])):tt(globalThis)}function Bu(l){return l=hr(l>>>0),tt(t[l])}function Ru(l,f){return f>>>=0,l=Qe(l>>>0),f=Qe(f),tt(l[f])}function Mu(l){9<(l>>>=0)&&(bt[l+1]+=1)}function Ri(l,f,_,b,C){return Zr[l>>>0](f>>>0,_>>>0,b>>>0,C>>>0)}function Nu(l,f,_,b,C){return Ri(l>>>0,f>>>0,_>>>0,b>>>0,C>>>0)}function Du(){return tt([])}function Uu(l){l=Qe(l>>>0);for(var f=Array(l.length),_=0;_<l.length;_++)f[_]=l[_];return tt(f)}function Lu(l){return tt(hr(l>>>0))}function Pu(){return tt({})}function Wu(l){for(var f=Qe(l>>>=0);f.length;){var _=f.pop();f.pop()(_)}qr(l)}function Gu(l,f,_){f>>>=0,_>>>=0,l=Qe(l>>>0),f=Qe(f),_=Qe(_),l[f]=_}function qu(l,f){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),f>>>=0,l=new Date(1e3*l),(k(),N)[f>>>2>>>0]=l.getUTCSeconds(),(k(),N)[f+4>>>2>>>0]=l.getUTCMinutes(),(k(),N)[f+8>>>2>>>0]=l.getUTCHours(),(k(),N)[f+12>>>2>>>0]=l.getUTCDate(),(k(),N)[f+16>>>2>>>0]=l.getUTCMonth(),(k(),N)[f+20>>>2>>>0]=l.getUTCFullYear()-1900,(k(),N)[f+24>>>2>>>0]=l.getUTCDay(),l=(l.getTime()-Date.UTC(l.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(k(),N)[f+28>>>2>>>0]=l}var Mi=l=>l%4==0&&(l%100!=0||l%400==0),Ni=[0,31,60,91,121,152,182,213,244,274,305,335],Di=[0,31,59,90,120,151,181,212,243,273,304,334];function Vu(l,f){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),f>>>=0,l=new Date(1e3*l),(k(),N)[f>>>2>>>0]=l.getSeconds(),(k(),N)[f+4>>>2>>>0]=l.getMinutes(),(k(),N)[f+8>>>2>>>0]=l.getHours(),(k(),N)[f+12>>>2>>>0]=l.getDate(),(k(),N)[f+16>>>2>>>0]=l.getMonth(),(k(),N)[f+20>>>2>>>0]=l.getFullYear()-1900,(k(),N)[f+24>>>2>>>0]=l.getDay();var _=(Mi(l.getFullYear())?Ni:Di)[l.getMonth()]+l.getDate()-1|0;(k(),N)[f+28>>>2>>>0]=_,(k(),N)[f+36>>>2>>>0]=-60*l.getTimezoneOffset(),_=new Date(l.getFullYear(),6,1).getTimezoneOffset();var b=new Date(l.getFullYear(),0,1).getTimezoneOffset();l=0|(_!=b&&l.getTimezoneOffset()==Math.min(b,_)),(k(),N)[f+32>>>2>>>0]=l}function Fu(l){l>>>=0;var f=new Date((k(),N)[l+20>>>2>>>0]+1900,(k(),N)[l+16>>>2>>>0],(k(),N)[l+12>>>2>>>0],(k(),N)[l+8>>>2>>>0],(k(),N)[l+4>>>2>>>0],(k(),N)[l>>>2>>>0],0),_=(k(),N)[l+32>>>2>>>0],b=f.getTimezoneOffset(),C=new Date(f.getFullYear(),6,1).getTimezoneOffset(),R=new Date(f.getFullYear(),0,1).getTimezoneOffset(),P=Math.min(R,C);return 0>_?(k(),N)[l+32>>>2>>>0]=+(C!=R&&P==b):0<_!=(P==b)&&(C=Math.max(R,C),f.setTime(f.getTime()+6e4*((0<_?P:C)-b))),(k(),N)[l+24>>>2>>>0]=f.getDay(),_=(Mi(f.getFullYear())?Ni:Di)[f.getMonth()]+f.getDate()-1|0,(k(),N)[l+28>>>2>>>0]=_,(k(),N)[l>>>2>>>0]=f.getSeconds(),(k(),N)[l+4>>>2>>>0]=f.getMinutes(),(k(),N)[l+8>>>2>>>0]=f.getHours(),(k(),N)[l+12>>>2>>>0]=f.getDate(),(k(),N)[l+16>>>2>>>0]=f.getMonth(),(k(),N)[l+20>>>2>>>0]=f.getYear(),l=f.getTime(),BigInt(isNaN(l)?-1:l/1e3)}function Ui(l,f,_,b,C,R,P){return i?ze(16,1,l,f,_,b,C,R,P):-52}function Li(l,f,_,b,C,R){if(i)return ze(17,1,l,f,_,b,C,R)}var Ht={},Hu=()=>performance.timeOrigin+performance.now();function Pi(l,f){if(i)return ze(18,1,l,f);if(Ht[l]&&(clearTimeout(Ht[l].id),delete Ht[l]),!f)return 0;var _=setTimeout(()=>{delete Ht[l],ut(()=>ja(l,performance.timeOrigin+performance.now()))},f);return Ht[l]={id:_,me:f},0}function ju(l,f,_,b){l>>>=0,f>>>=0,_>>>=0,b>>>=0;var C=new Date().getFullYear(),R=new Date(C,0,1).getTimezoneOffset();C=new Date(C,6,1).getTimezoneOffset();var P=Math.max(R,C);(k(),ie)[l>>>2>>>0]=60*P,(k(),N)[f>>>2>>>0]=+(R!=C),l=(f=H=>{var ee=Math.abs(H);return`UTC${0<=H?"-":"+"}${String(Math.floor(ee/60)).padStart(2,"0")}${String(ee%60).padStart(2,"0")}`})(R),f=f(C),C<R?(ft(l,_,17),ft(f,b,17)):(ft(l,b,17),ft(f,_,17))}var Ku=()=>Date.now();function Zu(l,f,_){return _>>>=0,0<=l&&3>=l?(l===0?l=Date.now():l=performance.timeOrigin+performance.now(),l=Math.round(1e6*l),(k(),ne)[_>>>3>>>0]=BigInt(l),0):28}var Yr=[],Wi=(l,f)=>{Yr.length=0;for(var _;_=(k(),J)[l++>>>0];){var b=_!=105;f+=(b&=_!=112)&&f%8?4:0,Yr.push(_==112?(k(),ie)[f>>>2>>>0]:_==106?(k(),ne)[f>>>3>>>0]:_==105?(k(),N)[f>>>2>>>0]:(k(),le)[f>>>3>>>0]),f+=b?8:4}return Yr};function Yu(l,f,_){return l>>>=0,f=Wi(f>>>0,_>>>0),sa[l](...f)}function Qu(l,f,_){return l>>>=0,f=Wi(f>>>0,_>>>0),sa[l](...f)}var Xu=()=>{};function Ju(l,f){return M(Ke(l>>>0,f>>>0))}var el=()=>{throw ye+=1,"unwind"};function tl(){return 4294901760}var rl=()=>navigator.hardwareConcurrency,mr={},Wt=l=>{var f;return(f=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(l))?+f[1]:(f=/:(\d+):\d+(?:\)|$)/.exec(l))?2147483648|+f[1]:0},Gi=l=>{for(var f of l)(l=Wt(f))&&(mr[l]=f)};function An(){var l=Error().stack.toString().split(`
`);return l[0]=="Error"&&l.shift(),Gi(l),mr.sd=Wt(l[3]),mr.Ud=l,mr.sd}function Qr(l){if(!(l=mr[l>>>0]))return 0;var f;if(f=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(l))l=f[1];else if(f=/^\s+at (.*) \(.*\)$/.exec(l))l=f[1];else{if(!(f=/^(.+?)@/.exec(l)))return 0;l=f[1]}Ot(Qr.td??0),f=xt(l)+1;var _=Jr(f);return _&&ft(l,_,f),Qr.td=_,Qr.td}function nl(l){l>>>=0;var f=(k(),J).length;if(l<=f||4294901760<l)return!1;for(var _=1;4>=_;_*=2){var b=f*(1+.2/_);b=Math.min(b,l+100663296);e:{b=(Math.min(4294901760,65536*Math.ceil(Math.max(l,b)/65536))-ir.buffer.byteLength+65535)/65536|0;try{ir.grow(b),re();var C=1;break e}catch{}C=void 0}if(C)return!0}return!1}function On(l,f,_){if(l>>>=0,f>>>=0,mr.sd==l)var b=mr.Ud;else(b=Error().stack.toString().split(`
`))[0]=="Error"&&b.shift(),Gi(b);for(var C=3;b[C]&&Wt(b[C])!=l;)++C;for(l=0;l<_&&b[l+C];++l)(k(),N)[f+4*l>>>2>>>0]=Wt(b[l+C]);return l}var qi,Vi={},At=()=>{var b;if(!qi){var l,f={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(((b=globalThis.navigator)==null?void 0:b.language)??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(l in Vi)Vi[l]===void 0?delete f[l]:f[l]=Vi[l];var _=[];for(l in f)_.push(`${l}=${f[l]}`);qi=_}return qi};function gr(l,f){if(i)return ze(19,1,l,f);l>>>=0,f>>>=0;var _,b=0,C=0;for(_ of At()){var R=f+b;(k(),ie)[l+C>>>2>>>0]=R,b+=ft(_,R,1/0)+1,C+=4}return 0}function lt(l,f){if(i)return ze(20,1,l,f);l>>>=0,f>>>=0;var _=At();for(var b of((k(),ie)[l>>>2>>>0]=_.length,l=0,_))l+=xt(b)+1;return(k(),ie)[f>>>2>>>0]=l,0}function Fi(l){return i?ze(21,1,l):52}function Gt(l,f,_,b,C){return i?ze(22,1,l,f,_,b,C):52}function Xr(l,f,_,b){return i?ze(23,1,l,f,_,b):52}function yr(l,f,_,b){return i?ze(24,1,l,f,_,b):70}var fe=[null,[],[]];function zn(l,f,_,b){if(i)return ze(25,1,l,f,_,b);f>>>=0,_>>>=0,b>>>=0;for(var C=0,R=0;R<_;R++){var P=(k(),ie)[f>>>2>>>0],H=(k(),ie)[f+4>>>2>>>0];f+=8;for(var ee=0;ee<H;ee++){var se=l,xe=(k(),J)[P+ee>>>0],Re=fe[se];xe===0||xe===10?((se===1?B:M)(fi(Re)),Re.length=0):Re.push(xe)}C+=H}return(k(),ie)[b>>>2>>>0]=C,0}function Bn(l){return l>>>0}i||(function(){for(var l=t.numThreads-1;l--;)Ft();Ye.push(async()=>{var f=(async function(){if(!i)return Promise.all(ot.map(si))})();wt++,await f,--wt==0&&Pt&&(f=Pt,Pt=null,f())})})(),i||(ir=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),re()),t.wasmBinary&&(g=t.wasmBinary),t.stackSave=()=>Ie(),t.stackRestore=l=>Ee(l),t.stackAlloc=l=>Mn(l),t.setValue=function(l,f,_="i8"){switch(_.endsWith("*")&&(_="*"),_){case"i1":case"i8":(k(),j)[l>>>0]=f;break;case"i16":(k(),Y)[l>>>1>>>0]=f;break;case"i32":(k(),N)[l>>>2>>>0]=f;break;case"i64":(k(),ne)[l>>>3>>>0]=BigInt(f);break;case"float":(k(),ue)[l>>>2>>>0]=f;break;case"double":(k(),le)[l>>>3>>>0]=f;break;case"*":(k(),ie)[l>>>2>>>0]=f;break;default:Z(`invalid type for setValue: ${_}`)}},t.getValue=function(l,f="i8"){switch(f.endsWith("*")&&(f="*"),f){case"i1":case"i8":return(k(),j)[l>>>0];case"i16":return(k(),Y)[l>>>1>>>0];case"i32":return(k(),N)[l>>>2>>>0];case"i64":return(k(),ne)[l>>>3>>>0];case"float":return(k(),ue)[l>>>2>>>0];case"double":return(k(),le)[l>>>3>>>0];case"*":return(k(),ie)[l>>>2>>>0];default:Z(`invalid type for getValue: ${f}`)}},t.UTF8ToString=Ke,t.stringToUTF8=ft,t.lengthBytesUTF8=xt;var Hi,Tt,Rn,Ot,Jr,ji,Fa,Ha,Ki,Zi,ja,Ka,Oe,Er,Za,Ee,Mn,Ie,Ya,Yi,Qa,Xa,Ja,Qi,es,ts,rs,ns,is,as,ss,os,Nn,Dn,Xi,Ji,ea,ta,ra,na,ia,us,aa,ls,ds,ps,cs,fs,hs,ms,gs,ys,ws,bs,vs,_s,$s,xs,Ts,Ss,Es,ks,Is,Cs,As,jt,il=[ke,be,li,hi,mi,gi,yi,wi,bi,vi,_i,$i,xi,Ti,Si,Ei,Ui,Li,Pi,gr,lt,Fi,Gt,Xr,yr,zn],sa={1124124:(l,f,_,b,C)=>{if(t===void 0||!t.jd)return 1;if((l=Ke(Number(l>>>0))).startsWith("./")&&(l=l.substring(2)),!(l=t.jd.get(l)))return 2;if(f=Number(f>>>0),_=Number(_>>>0),b=Number(b>>>0),f+_>l.byteLength)return 3;try{let R=l.subarray(f,f+_);switch(C){case 0:(k(),J).set(R,b>>>0);break;case 1:t.ae?t.ae(b,R):t.Td(b,R);break;default:return 4}return 0}catch{return 4}},1124948:()=>typeof navigator<"u"&&navigator.de?1:0,1125020:(l,f,_)=>{t.Dd(l,(k(),J).subarray(f>>>0,f+_>>>0))},1125084:()=>t.ce(),1125126:l=>{t.Cd(l)},1125163:()=>{t.Md()},1125194:()=>{t.Nd()},1125223:()=>{t.Rd()},1125248:l=>t.Ld(l),1125281:l=>t.Pd(l),1125313:(l,f,_)=>{t.rd(Number(l),Number(f),Number(_),!0)},1125376:(l,f,_)=>{t.rd(Number(l),Number(f),Number(_))},1125433:()=>typeof wasmOffsetConverter<"u",1125490:l=>{t.ic("Abs",l,void 0)},1125541:l=>{t.ic("Neg",l,void 0)},1125592:l=>{t.ic("Floor",l,void 0)},1125645:l=>{t.ic("Ceil",l,void 0)},1125697:l=>{t.ic("Reciprocal",l,void 0)},1125755:l=>{t.ic("Sqrt",l,void 0)},1125807:l=>{t.ic("Exp",l,void 0)},1125858:l=>{t.ic("Erf",l,void 0)},1125909:l=>{t.ic("Sigmoid",l,void 0)},1125964:(l,f,_)=>{t.ic("HardSigmoid",l,{alpha:f,beta:_})},1126043:l=>{t.ic("HardSwish",l,void 0)},1126100:l=>{t.ic("Log",l,void 0)},1126151:l=>{t.ic("Sin",l,void 0)},1126202:l=>{t.ic("Cos",l,void 0)},1126253:l=>{t.ic("Tan",l,void 0)},1126304:l=>{t.ic("Asin",l,void 0)},1126356:l=>{t.ic("Acos",l,void 0)},1126408:l=>{t.ic("Atan",l,void 0)},1126460:l=>{t.ic("Sinh",l,void 0)},1126512:l=>{t.ic("Cosh",l,void 0)},1126564:l=>{t.ic("Asinh",l,void 0)},1126617:l=>{t.ic("Acosh",l,void 0)},1126670:l=>{t.ic("Atanh",l,void 0)},1126723:l=>{t.ic("Tanh",l,void 0)},1126775:l=>{t.ic("Not",l,void 0)},1126826:(l,f,_)=>{t.ic("Clip",l,{min:f,max:_})},1126895:l=>{t.ic("Clip",l,void 0)},1126947:(l,f)=>{t.ic("Elu",l,{alpha:f})},1127005:l=>{t.ic("Gelu",l,void 0)},1127057:l=>{t.ic("Relu",l,void 0)},1127109:(l,f)=>{t.ic("LeakyRelu",l,{alpha:f})},1127173:(l,f)=>{t.ic("ThresholdedRelu",l,{alpha:f})},1127243:(l,f)=>{t.ic("Cast",l,{to:f})},1127301:l=>{t.ic("Add",l,void 0)},1127352:l=>{t.ic("Sub",l,void 0)},1127403:l=>{t.ic("Mul",l,void 0)},1127454:l=>{t.ic("Div",l,void 0)},1127505:l=>{t.ic("Pow",l,void 0)},1127556:l=>{t.ic("Equal",l,void 0)},1127609:l=>{t.ic("Greater",l,void 0)},1127664:l=>{t.ic("GreaterOrEqual",l,void 0)},1127726:l=>{t.ic("Less",l,void 0)},1127778:l=>{t.ic("LessOrEqual",l,void 0)},1127837:(l,f,_,b,C)=>{t.ic("ReduceMean",l,{keepDims:!!f,noopWithEmptyAxes:!!_,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1128012:(l,f,_,b,C)=>{t.ic("ReduceMax",l,{keepDims:!!f,noopWithEmptyAxes:!!_,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1128186:(l,f,_,b,C)=>{t.ic("ReduceMin",l,{keepDims:!!f,noopWithEmptyAxes:!!_,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1128360:(l,f,_,b,C)=>{t.ic("ReduceProd",l,{keepDims:!!f,noopWithEmptyAxes:!!_,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1128535:(l,f,_,b,C)=>{t.ic("ReduceSum",l,{keepDims:!!f,noopWithEmptyAxes:!!_,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1128709:(l,f,_,b,C)=>{t.ic("ReduceL1",l,{keepDims:!!f,noopWithEmptyAxes:!!_,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1128882:(l,f,_,b,C)=>{t.ic("ReduceL2",l,{keepDims:!!f,noopWithEmptyAxes:!!_,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1129055:(l,f,_,b,C)=>{t.ic("ReduceLogSum",l,{keepDims:!!f,noopWithEmptyAxes:!!_,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1129232:(l,f,_,b,C)=>{t.ic("ReduceSumSquare",l,{keepDims:!!f,noopWithEmptyAxes:!!_,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1129412:(l,f,_,b,C)=>{t.ic("ReduceLogSumExp",l,{keepDims:!!f,noopWithEmptyAxes:!!_,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1129592:l=>{t.ic("Where",l,void 0)},1129645:(l,f,_)=>{t.ic("Transpose",l,{perm:f?Array.from((k(),N).subarray(Number(f)>>>0,Number(_)>>>0)):[]})},1129769:(l,f,_,b)=>{t.ic("DepthToSpace",l,{blocksize:f,mode:Ke(_),format:b?"NHWC":"NCHW"})},1129902:(l,f,_,b)=>{t.ic("DepthToSpace",l,{blocksize:f,mode:Ke(_),format:b?"NHWC":"NCHW"})},1130035:(l,f,_,b)=>{t.ic("DFT",l,{axis:f,inverse:_,onesided:b})},1130127:(l,f,_,b,C,R,P,H,ee,se,xe,Re,Ve,Fe,Kt)=>{t.ic("ConvTranspose",l,{format:ee?"NHWC":"NCHW",autoPad:f,dilations:[_],group:b,kernelShape:[C],pads:[R,P],strides:[H],wIsConst:()=>!!(k(),j)[se>>>0],outputPadding:xe?Array.from((k(),N).subarray(Number(xe)>>>0,Number(Re)>>>0)):[],outputShape:Ve?Array.from((k(),N).subarray(Number(Ve)>>>0,Number(Fe)>>>0)):[],activation:Ke(Kt)})},1130560:(l,f,_,b,C,R,P,H,ee,se,xe,Re,Ve,Fe)=>{t.ic("ConvTranspose",l,{format:H?"NHWC":"NCHW",autoPad:f,dilations:Array.from((k(),N).subarray(Number(_)>>>0,(Number(_)>>>0)+2>>>0)),group:b,kernelShape:Array.from((k(),N).subarray(Number(C)>>>0,(Number(C)>>>0)+2>>>0)),pads:Array.from((k(),N).subarray(Number(R)>>>0,(Number(R)>>>0)+4>>>0)),strides:Array.from((k(),N).subarray(Number(P)>>>0,(Number(P)>>>0)+2>>>0)),wIsConst:()=>!!(k(),j)[ee>>>0],outputPadding:se?Array.from((k(),N).subarray(Number(se)>>>0,Number(xe)>>>0)):[],outputShape:Re?Array.from((k(),N).subarray(Number(Re)>>>0,Number(Ve)>>>0)):[],activation:Ke(Fe)})},1131221:(l,f,_,b,C,R,P,H,ee,se,xe,Re,Ve,Fe,Kt)=>{t.ic("ConvTranspose",l,{format:ee?"NHWC":"NCHW",autoPad:f,dilations:[_],group:b,kernelShape:[C],pads:[R,P],strides:[H],wIsConst:()=>!!(k(),j)[se>>>0],outputPadding:xe?Array.from((k(),N).subarray(Number(xe)>>>0,Number(Re)>>>0)):[],outputShape:Ve?Array.from((k(),N).subarray(Number(Ve)>>>0,Number(Fe)>>>0)):[],activation:Ke(Kt)})},1131654:(l,f,_,b,C,R,P,H,ee,se,xe,Re,Ve,Fe)=>{t.ic("ConvTranspose",l,{format:H?"NHWC":"NCHW",autoPad:f,dilations:Array.from((k(),N).subarray(Number(_)>>>0,(Number(_)>>>0)+2>>>0)),group:b,kernelShape:Array.from((k(),N).subarray(Number(C)>>>0,(Number(C)>>>0)+2>>>0)),pads:Array.from((k(),N).subarray(Number(R)>>>0,(Number(R)>>>0)+4>>>0)),strides:Array.from((k(),N).subarray(Number(P)>>>0,(Number(P)>>>0)+2>>>0)),wIsConst:()=>!!(k(),j)[ee>>>0],outputPadding:se?Array.from((k(),N).subarray(Number(se)>>>0,Number(xe)>>>0)):[],outputShape:Re?Array.from((k(),N).subarray(Number(Re)>>>0,Number(Ve)>>>0)):[],activation:Ke(Fe)})},1132315:(l,f)=>{t.ic("GlobalAveragePool",l,{format:f?"NHWC":"NCHW"})},1132406:(l,f,_,b,C,R,P,H,ee,se,xe,Re,Ve,Fe)=>{t.ic("AveragePool",l,{format:Fe?"NHWC":"NCHW",auto_pad:f,ceil_mode:_,count_include_pad:b,storage_order:C,dilations:R?Array.from((k(),N).subarray(Number(R)>>>0,Number(P)>>>0)):[],kernel_shape:H?Array.from((k(),N).subarray(Number(H)>>>0,Number(ee)>>>0)):[],pads:se?Array.from((k(),N).subarray(Number(se)>>>0,Number(xe)>>>0)):[],strides:Re?Array.from((k(),N).subarray(Number(Re)>>>0,Number(Ve)>>>0)):[]})},1132885:(l,f)=>{t.ic("GlobalAveragePool",l,{format:f?"NHWC":"NCHW"})},1132976:(l,f,_,b,C,R,P,H,ee,se,xe,Re,Ve,Fe)=>{t.ic("AveragePool",l,{format:Fe?"NHWC":"NCHW",auto_pad:f,ceil_mode:_,count_include_pad:b,storage_order:C,dilations:R?Array.from((k(),N).subarray(Number(R)>>>0,Number(P)>>>0)):[],kernel_shape:H?Array.from((k(),N).subarray(Number(H)>>>0,Number(ee)>>>0)):[],pads:se?Array.from((k(),N).subarray(Number(se)>>>0,Number(xe)>>>0)):[],strides:Re?Array.from((k(),N).subarray(Number(Re)>>>0,Number(Ve)>>>0)):[]})},1133455:(l,f)=>{t.ic("GlobalMaxPool",l,{format:f?"NHWC":"NCHW"})},1133542:(l,f,_,b,C,R,P,H,ee,se,xe,Re,Ve,Fe)=>{t.ic("MaxPool",l,{format:Fe?"NHWC":"NCHW",auto_pad:f,ceil_mode:_,count_include_pad:b,storage_order:C,dilations:R?Array.from((k(),N).subarray(Number(R)>>>0,Number(P)>>>0)):[],kernel_shape:H?Array.from((k(),N).subarray(Number(H)>>>0,Number(ee)>>>0)):[],pads:se?Array.from((k(),N).subarray(Number(se)>>>0,Number(xe)>>>0)):[],strides:Re?Array.from((k(),N).subarray(Number(Re)>>>0,Number(Ve)>>>0)):[]})},1134017:(l,f)=>{t.ic("GlobalMaxPool",l,{format:f?"NHWC":"NCHW"})},1134104:(l,f,_,b,C,R,P,H,ee,se,xe,Re,Ve,Fe)=>{t.ic("MaxPool",l,{format:Fe?"NHWC":"NCHW",auto_pad:f,ceil_mode:_,count_include_pad:b,storage_order:C,dilations:R?Array.from((k(),N).subarray(Number(R)>>>0,Number(P)>>>0)):[],kernel_shape:H?Array.from((k(),N).subarray(Number(H)>>>0,Number(ee)>>>0)):[],pads:se?Array.from((k(),N).subarray(Number(se)>>>0,Number(xe)>>>0)):[],strides:Re?Array.from((k(),N).subarray(Number(Re)>>>0,Number(Ve)>>>0)):[]})},1134579:(l,f,_,b,C)=>{t.ic("Gemm",l,{alpha:f,beta:_,transA:b,transB:C})},1134683:l=>{t.ic("MatMul",l,void 0)},1134737:(l,f,_,b)=>{t.ic("ArgMax",l,{keepDims:!!f,selectLastIndex:!!_,axis:b})},1134845:(l,f,_,b)=>{t.ic("ArgMin",l,{keepDims:!!f,selectLastIndex:!!_,axis:b})},1134953:(l,f)=>{t.ic("Softmax",l,{axis:f})},1135016:(l,f)=>{t.ic("Concat",l,{axis:f})},1135076:(l,f,_,b,C)=>{t.ic("Split",l,{axis:f,numOutputs:_,splitSizes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1135232:l=>{t.ic("Expand",l,void 0)},1135286:(l,f)=>{t.ic("Gather",l,{axis:Number(f)})},1135357:(l,f)=>{t.ic("GatherElements",l,{axis:Number(f)})},1135436:(l,f)=>{t.ic("GatherND",l,{batch_dims:Number(f)})},1135515:(l,f,_,b,C,R,P,H,ee,se,xe)=>{t.ic("Resize",l,{antialias:f,axes:_?Array.from((k(),N).subarray(Number(_)>>>0,Number(b)>>>0)):[],coordinateTransformMode:Ke(C),cubicCoeffA:R,excludeOutside:P,extrapolationValue:H,keepAspectRatioPolicy:Ke(ee),mode:Ke(se),nearestMode:Ke(xe)})},1135877:(l,f,_,b,C,R,P)=>{t.ic("Slice",l,{starts:f?Array.from((k(),N).subarray(Number(f)>>>0,Number(_)>>>0)):[],ends:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[],axes:R?Array.from((k(),N).subarray(Number(R)>>>0,Number(P)>>>0)):[]})},1136141:l=>{t.ic("Tile",l,void 0)},1136193:(l,f,_)=>{t.ic("InstanceNormalization",l,{epsilon:f,format:_?"NHWC":"NCHW"})},1136307:(l,f,_)=>{t.ic("InstanceNormalization",l,{epsilon:f,format:_?"NHWC":"NCHW"})},1136421:l=>{t.ic("Range",l,void 0)},1136474:(l,f)=>{t.ic("Einsum",l,{equation:Ke(f)})},1136555:(l,f,_,b,C)=>{t.ic("Pad",l,{mode:f,value:_,pads:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1136698:(l,f,_,b,C,R)=>{t.ic("BatchNormalization",l,{epsilon:f,momentum:_,spatial:!!C,trainingMode:!!b,format:R?"NHWC":"NCHW"})},1136867:(l,f,_,b,C,R)=>{t.ic("BatchNormalization",l,{epsilon:f,momentum:_,spatial:!!C,trainingMode:!!b,format:R?"NHWC":"NCHW"})},1137036:(l,f,_)=>{t.ic("CumSum",l,{exclusive:Number(f),reverse:Number(_)})},1137133:(l,f,_)=>{t.ic("DequantizeLinear",l,{axis:f,blockSize:_})},1137223:(l,f,_,b,C)=>{t.ic("GridSample",l,{align_corners:f,mode:Ke(_),padding_mode:Ke(b),format:C?"NHWC":"NCHW"})},1137393:(l,f,_,b,C)=>{t.ic("GridSample",l,{align_corners:f,mode:Ke(_),padding_mode:Ke(b),format:C?"NHWC":"NCHW"})},1137563:(l,f)=>{t.ic("ScatterND",l,{reduction:Ke(f)})},1137648:(l,f,_,b,C,R,P,H,ee)=>{t.ic("Attention",l,{numHeads:f,isUnidirectional:_,maskFilterValue:b,scale:C,doRotary:R,qkvHiddenSizes:P?Array.from((k(),N).subarray(Number(H)>>>0,Number(H)+P>>>0)):[],pastPresentShareBuffer:!!ee})},1137920:l=>{t.ic("BiasAdd",l,void 0)},1137975:l=>{t.ic("BiasSplitGelu",l,void 0)},1138036:l=>{t.ic("FastGelu",l,void 0)},1138092:(l,f,_,b,C,R,P,H,ee,se,xe,Re,Ve,Fe,Kt,Wn)=>{t.ic("Conv",l,{format:Re?"NHWC":"NCHW",auto_pad:f,dilations:_?Array.from((k(),N).subarray(Number(_)>>>0,Number(b)>>>0)):[],group:C,kernel_shape:R?Array.from((k(),N).subarray(Number(R)>>>0,Number(P)>>>0)):[],pads:H?Array.from((k(),N).subarray(Number(H)>>>0,Number(ee)>>>0)):[],strides:se?Array.from((k(),N).subarray(Number(se)>>>0,Number(xe)>>>0)):[],w_is_const:()=>!!(k(),j)[Number(Ve)>>>0],activation:Ke(Fe),activation_params:Kt?Array.from((k(),ue).subarray(Number(Kt)>>>0,Number(Wn)>>>0)):[]})},1138676:l=>{t.ic("Gelu",l,void 0)},1138728:(l,f,_,b,C,R,P,H,ee)=>{t.ic("GroupQueryAttention",l,{numHeads:f,kvNumHeads:_,scale:b,softcap:C,doRotary:R,rotaryInterleaved:P,smoothSoftmax:H,localWindowSize:ee})},1138945:(l,f,_,b)=>{t.ic("LayerNormalization",l,{axis:f,epsilon:_,simplified:!!b})},1139056:(l,f,_,b)=>{t.ic("LayerNormalization",l,{axis:f,epsilon:_,simplified:!!b})},1139167:(l,f,_,b,C,R)=>{t.ic("MatMulNBits",l,{k:f,n:_,accuracyLevel:b,bits:C,blockSize:R})},1139294:(l,f,_,b,C,R)=>{t.ic("MultiHeadAttention",l,{numHeads:f,isUnidirectional:_,maskFilterValue:b,scale:C,doRotary:R})},1139453:(l,f)=>{t.ic("QuickGelu",l,{alpha:f})},1139517:(l,f,_,b,C)=>{t.ic("RotaryEmbedding",l,{interleaved:!!f,numHeads:_,rotaryEmbeddingDim:b,scale:C})},1139656:(l,f,_)=>{t.ic("SkipLayerNormalization",l,{epsilon:f,simplified:!!_})},1139758:(l,f,_)=>{t.ic("SkipLayerNormalization",l,{epsilon:f,simplified:!!_})},1139860:(l,f,_,b)=>{t.ic("GatherBlockQuantized",l,{gatherAxis:f,quantizeAxis:_,blockSize:b})},1139981:l=>{t.Qd(l)},1140015:(l,f)=>t.Sd(Number(l),Number(f),t.hd.Vd,t.hd.errors)};function al(l,f,_){return Bi(async()=>{await t.Od(Number(l),Number(f),Number(_))})}function sl(){return typeof wasmOffsetConverter<"u"}function ol(l,f,_,b){var C=Ie();try{return Nn(l,f,_,b)}catch(R){if(Ee(C),R!==R+0)throw R;Oe(1,0)}}function Os(l,f,_){var b=Ie();try{return ss(l,f,_)}catch(C){if(Ee(b),C!==C+0)throw C;Oe(1,0)}}function zs(l){var f=Ie();try{is(l)}catch(_){if(Ee(f),_!==_+0)throw _;Oe(1,0)}}function Bs(l,f){var _=Ie();try{return Qi(l,f)}catch(b){if(Ee(_),b!==b+0)throw b;Oe(1,0)}}function oa(l,f,_){var b=Ie();try{Ja(l,f,_)}catch(C){if(Ee(b),C!==C+0)throw C;Oe(1,0)}}function Un(l,f,_,b){var C=Ie();try{return ta(l,f,_,b)}catch(R){if(Ee(C),R!==R+0)throw R;Oe(1,0)}}function St(l,f){var _=Ie();try{Dn(l,f)}catch(b){if(Ee(_),b!==b+0)throw b;Oe(1,0)}}function wr(l,f,_,b,C,R,P){var H=Ie();try{return os(l,f,_,b,C,R,P)}catch(ee){if(Ee(H),ee!==ee+0)throw ee;Oe(1,0)}}function Rs(l,f,_,b,C,R){var P=Ie();try{es(l,f,_,b,C,R)}catch(H){if(Ee(P),H!==H+0)throw H;Oe(1,0)}}function Ms(l,f,_,b){var C=Ie();try{rs(l,f,_,b)}catch(R){if(Ee(C),R!==R+0)throw R;Oe(1,0)}}function Ns(l,f,_,b,C){var R=Ie();try{as(l,f,_,b,C)}catch(P){if(Ee(R),P!==P+0)throw P;Oe(1,0)}}function Ds(l,f,_,b,C,R,P){var H=Ie();try{Ji(l,f,_,b,C,R,P)}catch(ee){if(Ee(H),ee!==ee+0)throw ee;Oe(1,0)}}function Us(l,f,_,b,C,R,P){var H=Ie();try{ea(l,f,_,b,C,R,P)}catch(ee){if(Ee(H),ee!==ee+0)throw ee;Oe(1,0)}}function Ls(l,f,_,b,C,R,P,H){var ee=Ie();try{us(l,f,_,b,C,R,P,H)}catch(se){if(Ee(ee),se!==se+0)throw se;Oe(1,0)}}function Ps(l,f,_,b,C){var R=Ie();try{return Xi(l,f,_,b,C)}catch(P){if(Ee(R),P!==P+0)throw P;Oe(1,0)}}function Ws(l,f,_){var b=Ie();try{return ns(l,f,_)}catch(C){if(Ee(b),C!==C+0)throw C;Oe(1,0)}}function Gs(l,f,_,b,C,R,P,H){var ee=Ie();try{aa(l,f,_,b,C,R,P,H)}catch(se){if(Ee(ee),se!==se+0)throw se;Oe(1,0)}}function qs(l,f,_,b,C,R,P,H,ee,se,xe,Re){var Ve=Ie();try{ra(l,f,_,b,C,R,P,H,ee,se,xe,Re)}catch(Fe){if(Ee(Ve),Fe!==Fe+0)throw Fe;Oe(1,0)}}function Vs(l,f,_){var b=Ie();try{return ls(l,f,_)}catch(C){if(Ee(b),C!==C+0)throw C;return Oe(1,0),0n}}function ua(l,f,_,b,C,R,P,H,ee){var se=Ie();try{ts(l,f,_,b,C,R,P,H,ee)}catch(xe){if(Ee(se),xe!==xe+0)throw xe;Oe(1,0)}}function la(l){var f=Ie();try{return ds(l)}catch(_){if(Ee(f),_!==_+0)throw _;Oe(1,0)}}function da(l,f){var _=Ie();try{return Ss(l,f)}catch(b){if(Ee(_),b!==b+0)throw b;return Oe(1,0),0n}}function pa(l,f,_,b){var C=Ie();try{return ps(l,f,_,b)}catch(R){if(Ee(C),R!==R+0)throw R;Oe(1,0)}}function en(l,f,_,b,C,R,P){var H=Ie();try{Es(l,f,_,b,C,R,P)}catch(ee){if(Ee(H),ee!==ee+0)throw ee;Oe(1,0)}}function ca(l){var f=Ie();try{return cs(l)}catch(_){if(Ee(f),_!==_+0)throw _;return Oe(1,0),0n}}function Fs(l,f,_,b,C){var R=Ie();try{return ws(l,f,_,b,C)}catch(P){if(Ee(R),P!==P+0)throw P;Oe(1,0)}}function fa(l,f,_,b,C,R){var P=Ie();try{return bs(l,f,_,b,C,R)}catch(H){if(Ee(P),H!==H+0)throw H;Oe(1,0)}}function Hs(l,f,_,b,C,R){var P=Ie();try{return na(l,f,_,b,C,R)}catch(H){if(Ee(P),H!==H+0)throw H;Oe(1,0)}}function js(l,f,_,b,C,R){var P=Ie();try{return vs(l,f,_,b,C,R)}catch(H){if(Ee(P),H!==H+0)throw H;Oe(1,0)}}function Ks(l,f,_,b,C,R,P,H){var ee=Ie();try{return ia(l,f,_,b,C,R,P,H)}catch(se){if(Ee(ee),se!==se+0)throw se;Oe(1,0)}}function ha(l,f,_,b,C){var R=Ie();try{return _s(l,f,_,b,C)}catch(P){if(Ee(R),P!==P+0)throw P;return Oe(1,0),0n}}function Zs(l,f,_,b){var C=Ie();try{return $s(l,f,_,b)}catch(R){if(Ee(C),R!==R+0)throw R;Oe(1,0)}}function Ys(l,f,_,b){var C=Ie();try{return xs(l,f,_,b)}catch(R){if(Ee(C),R!==R+0)throw R;Oe(1,0)}}function ma(l,f,_,b,C,R,P,H,ee,se,xe,Re){var Ve=Ie();try{return Ts(l,f,_,b,C,R,P,H,ee,se,xe,Re)}catch(Fe){if(Ee(Ve),Fe!==Fe+0)throw Fe;Oe(1,0)}}function Ce(l,f,_,b,C,R,P,H,ee,se,xe){var Re=Ie();try{gs(l,f,_,b,C,R,P,H,ee,se,xe)}catch(Ve){if(Ee(Re),Ve!==Ve+0)throw Ve;Oe(1,0)}}function tn(l,f,_,b,C,R,P,H,ee,se,xe,Re,Ve,Fe,Kt,Wn){var Xs=Ie();try{ys(l,f,_,b,C,R,P,H,ee,se,xe,Re,Ve,Fe,Kt,Wn)}catch(Gn){if(Ee(Xs),Gn!==Gn+0)throw Gn;Oe(1,0)}}function Qs(l,f,_){var b=Ie();try{return fs(l,f,_)}catch(C){if(Ee(b),C!==C+0)throw C;Oe(1,0)}}function me(l,f,_){var b=Ie();try{return hs(l,f,_)}catch(C){if(Ee(b),C!==C+0)throw C;Oe(1,0)}}function Ln(l,f,_,b){var C=Ie();try{ms(l,f,_,b)}catch(R){if(Ee(C),R!==R+0)throw R;Oe(1,0)}}function he(){if(0<wt)Pt=he;else if(i)E==null||E(t),oe();else{for(var l=Ye;0<l.length;)l.shift()(t);0<wt?Pt=he:(t.calledRun=!0,D||(oe(),E==null||E(t)))}}return i||(jt=await ve(),he()),t.PTR_SIZE=4,W?t:new Promise((l,f)=>{E=l,A=f})}var yy,cf,O_=Q(()=>{"use strict";var e,t;yy=pf,cf=(t=(e=globalThis.self)==null?void 0:e.name)==null?void 0:t.startsWith("em-pthread"),cf&&pf()}),Wl,Gd,ff,Bt,wy,so,hf,mf,Gl,gf,ql,by,Vl,vy,Op=Q(()=>{"use strict";Ap(),Wl=typeof location>"u"?void 0:location.origin,Gd=import.meta.url>"file:"&&import.meta.url<"file;",ff=()=>{if(Gd){let e=URL;return new URL(new e("ort.bundle.min.mjs",import.meta.url).href,Wl).href}return import.meta.url},Bt=ff(),wy=()=>{if(Bt&&!Bt.startsWith("blob:"))return Bt.substring(0,Bt.lastIndexOf("/")+1)},so=(e,t)=>{try{let r=t??Bt;return(r?new URL(e,r):new URL(e)).origin===Wl}catch{return!1}},hf=(e,t)=>{let r=t??Bt;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},mf=(e,t)=>`${t??"./"}${e}`,Gl=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},gf=async e=>(await import(e)).default,ql=(A_(),Ga(hy)).default,by=async()=>{if(!Bt)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(so(Bt))return[void 0,ql()];let e=await Gl(Bt);return[e,ql(e)]},Vl=(O_(),Ga(gy)).default,vy=async(e,t,r,n)=>{let i=Vl&&!(e||t);if(i)if(Bt)i=so(Bt)||n&&!r;else if(n&&!r)i=!0;else throw new Error("cannot determine the script source URL.");if(i)return[void 0,Vl];{let a="ort-wasm-simd-threaded.jsep.mjs",s=e??hf(a,t),o=r&&s&&!so(s,t),u=o?await Gl(s):s??mf(a,t);return[o?u:void 0,await gf(u)]}}}),Fl,oo,xa,Hl,yf,wf,bf,zp,He,kn=Q(()=>{"use strict";Op(),oo=!1,xa=!1,Hl=!1,yf=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},wf=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},bf=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},zp=async e=>{if(oo)return Promise.resolve();if(xa)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(Hl)throw new Error("previous call to 'initializeWebAssembly()' failed.");xa=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!bf())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!wf())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let n=yf();r>1&&!n&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let i=e.wasmPaths,a=typeof i=="string"?i:void 0,s=i==null?void 0:i.mjs,o=(s==null?void 0:s.href)??s,u=i==null?void 0:i.wasm,c=(u==null?void 0:u.href)??u,h=e.wasmBinary,[m,g]=await vy(o,a,r>1,!!h||!!c),v=!1,$=[];if(t>0&&$.push(new Promise(E=>{setTimeout(()=>{v=!0,E()},t)})),$.push(new Promise((E,A)=>{let T={numThreads:r};if(h)T.wasmBinary=h,T.locateFile=x=>x;else if(c||a)T.locateFile=x=>c??a+x;else if(o&&o.indexOf("blob:")!==0)T.locateFile=x=>new URL(x,o).href;else if(m){let x=wy();x&&(T.locateFile=O=>x+O)}g(T).then(x=>{xa=!1,oo=!0,Fl=x,E(),m&&URL.revokeObjectURL(m)},x=>{xa=!1,Hl=!0,A(x)})})),await Promise.race($),v)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},He=()=>{if(oo&&Fl)return Fl;throw new Error("WebAssembly is not initialized yet.")}}),er,Co,We,Bp=Q(()=>{"use strict";kn(),er=(e,t)=>{let r=He(),n=r.lengthBytesUTF8(e)+1,i=r._malloc(n);return r.stringToUTF8(e,i,n),t.push(i),i},Co=(e,t,r,n)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([i,a])=>{let s=t?t+i:i;if(typeof a=="object")Co(a,s+".",r,n);else if(typeof a=="string"||typeof a=="number")n(s,a.toString());else if(typeof a=="boolean")n(s,a?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof a}`)})},We=e=>{let t=He(),r=t.stackSave();try{let n=t.PTR_SIZE,i=t.stackAlloc(2*n);t._OrtGetLastError(i,i+n);let a=Number(t.getValue(i,n===4?"i32":"i64")),s=t.getValue(i+n,"*"),o=s?t.UTF8ToString(s):"";throw new Error(`${e} ERROR_CODE: ${a}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(r)}}}),_y,z_=Q(()=>{"use strict";kn(),Bp(),_y=(e,t)=>{let r=He(),n=0,i=[],a=e||{};try{if((e==null?void 0:e.logSeverityLevel)===void 0)a.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if((e==null?void 0:e.logVerbosityLevel)===void 0)a.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);(e==null?void 0:e.terminate)===void 0&&(a.terminate=!1);let s=0;(e==null?void 0:e.tag)!==void 0&&(s=er(e.tag,i)),n=r._OrtCreateRunOptions(a.logSeverityLevel,a.logVerbosityLevel,!!a.terminate,s),n===0&&We("Can't create run options."),(e==null?void 0:e.extra)!==void 0&&Co(e.extra,"",new WeakSet,(o,u)=>{let c=er(o,i),h=er(u,i);r._OrtAddRunConfigEntry(n,c,h)!==0&&We(`Can't set a run config entry: ${o} - ${u}.`)});for(let o of t)r._OrtRunOptionsAddActiveLoraAdapter(n,o)!==0&&We("Can't add an active LoRA adapter.");return[n,i]}catch(s){throw n!==0&&r._OrtReleaseRunOptions(n),i.forEach(o=>r._free(o)),s}}}),vf,_f,$f,on,xf,$y,B_=Q(()=>{"use strict";kn(),Bp(),vf=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},_f=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},$f=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},on=(e,t,r,n)=>{let i=er(t,n),a=er(r,n);He()._OrtAddSessionConfigEntry(e,i,a)!==0&&We(`Can't set a session config entry: ${t} - ${r}.`)},xf=async(e,t,r)=>{let n=t.executionProviders;for(let i of n){let a=typeof i=="string"?i:i.name,s=[],o;switch(a){case"webnn":if(a="WEBNN",on(e,"session.disable_quant_qdq","1",r),on(e,"session.disable_qdq_constant_folding","1",r),typeof i!="string"){let g=i==null?void 0:i.deviceType;g&&on(e,"deviceType",g,r)}break;case"webgpu":if(a="JS",typeof i!="string"){let g=i;if(g!=null&&g.preferredLayout){if(g.preferredLayout!=="NCHW"&&g.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${g.preferredLayout}`);on(e,"preferredLayout",g.preferredLayout,r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${a}`)}let u=s.length,c=0,h=0;if(u>0){c=He()._malloc(u*He().PTR_SIZE),r.push(c),h=He()._malloc(u*He().PTR_SIZE),r.push(h);for(let g=0;g<u;g++)He().setValue(c+g*He().PTR_SIZE,s[g][0],"*"),He().setValue(h+g*He().PTR_SIZE,s[g][1],"*")}let m;if(o===void 0){let g=er(a,r);m=await He()._OrtAppendExecutionProvider(e,g,c,h,u)}m!==0&&We(`Can't append execution provider: ${a}.`)}},$y=async e=>{let t=He(),r=0,n=[],i=e||{};$f(i);try{let a=vf(i.graphOptimizationLevel??"all"),s=_f(i.executionMode??"sequential"),o=typeof i.logId=="string"?er(i.logId,n):0,u=i.logSeverityLevel??2;if(!Number.isInteger(u)||u<0||u>4)throw new Error(`log severity level is not valid: ${u}`);let c=i.logVerbosityLevel??0;if(!Number.isInteger(c)||c<0||c>4)throw new Error(`log verbosity level is not valid: ${c}`);let h=typeof i.optimizedModelFilePath=="string"?er(i.optimizedModelFilePath,n):0;if(r=t._OrtCreateSessionOptions(a,!!i.enableCpuMemArena,!!i.enableMemPattern,s,!!i.enableProfiling,0,o,u,c,h),r===0&&We("Can't create session options."),i.executionProviders&&await xf(r,i,n),i.enableGraphCapture!==void 0){if(typeof i.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${i.enableGraphCapture}`);on(r,"enableGraphCapture",i.enableGraphCapture.toString(),n)}if(i.freeDimensionOverrides)for(let[m,g]of Object.entries(i.freeDimensionOverrides)){if(typeof m!="string")throw new Error(`free dimension override name must be a string: ${m}`);if(typeof g!="number"||!Number.isInteger(g)||g<0)throw new Error(`free dimension override value must be a non-negative integer: ${g}`);let v=er(m,n);t._OrtAddFreeDimensionOverride(r,v,g)!==0&&We(`Can't set a free dimension override: ${m} - ${g}.`)}return i.extra!==void 0&&Co(i.extra,"",new WeakSet,(m,g)=>{on(r,m,g,n)}),[r,n]}catch(a){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&We("Can't release session options."),n.forEach(s=>t._free(s)),a}}}),gn,Tr,yn,Lo,Ao,Rp,Mp,qd,ge=Q(()=>{"use strict";gn=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},Tr=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},yn=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],n=typeof t=="number"?t:t.reduce((i,a)=>i*a,1);return r>0?Math.ceil(n*r):void 0},Lo=e=>{switch(e){case"float16":return typeof Float16Array<"u"?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},Ao=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},Rp=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Mp=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",qd=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),Po,Np=Q(()=>{"use strict";Ap(),Po=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),n=r?parseInt(r,10):0;if(n<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let i=t.body.getReader(),a;try{a=new ArrayBuffer(n)}catch(o){if(o instanceof RangeError){let u=Math.ceil(n/65536);a=new WebAssembly.Memory({initial:u,maximum:u}).buffer}else throw o}let s=0;for(;;){let{done:o,value:u}=await i.read();if(o)break;let c=u.byteLength;new Uint8Array(a,s,c).set(u),s+=c}return new Uint8Array(a,0,n)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),Tf,Sf,Ef,kf,Dp,If,Ue,Sr=Q(()=>{"use strict";ge(),Tf=["V","I","W","E","F"],Sf=(e,t)=>{console.log(`[${Tf[e]},${new Date().toISOString()}]${t}`)},Dp=(e,t)=>{Ef=e,kf=t},If=(e,t)=>{let r=Ao(e),n=Ao(Ef);r>=n&&Sf(r,typeof t=="function"?t():t)},Ue=(...e)=>{kf&&If(...e)}}),Cf,ei,F,Oo,xy,Ty,Sy,$e=Q(()=>{"use strict";Cf=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},ei=class{static calcShape(e,t,r=!1){let n=e.length,i=t.length;if(n===0)return t;if(i===0)return e;let a=Math.max(e.length,t.length),s=new Array(a);if(r){if(n<2||i<2)return;let o=Cf.calcMatMulShape([e[n-2],e[n-1]],[t[i-2],t[i-1]]);if(o===void 0)return;[s[a-2],s[a-1]]=o}for(let o=r?3:1;o<=a;o++){let u=n-o<0?1:e[n-o],c=i-o<0?1:t[i-o];if(u!==c&&u>1&&c>1)return;let h=Math.max(u,c);if(u&&c)s[a-o]=Math.max(u,c);else{if(h>1)return;s[a-o]=0}}return s}static isValidBroadcast(e,t){let r=e.length,n=t.length;if(r>n)return!1;for(let i=1;i<=r;i++)if(e[r-i]!==1&&e[r-i]!==t[n-i])return!1;return!0}},F=class _o{static size(t){return _o.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let n=t.length;if(n===0)return[];let i=new Array(n),a=n-1;for(;a>=0;){if(t[a]%r===0){i[a]=t[a]/r;break}if(r%t[a]!==0)throw new Error("cannot convert shape");i[a]=1,r/=t[a],a--}for(a--;a>=0;a--)i[a]=t[a];return i}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return _o.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return _o.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,n){let i=1;for(let a=r;a<n;a++){if(t[a]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");i*=Number(t[a])}return i}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let n=new Array(r);n[r-1]=1,n[r-2]=t[r-1];for(let i=r-3;i>=0;--i)n[i]=n[i+1]*t[i+1];return n}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(n=>this.normalizeAxis(n,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(n=>t[n]):t.slice().reverse()}static padShape(t,r){let n=t.length;return t.map((i,a)=>i+r[a]+r[a+n])}static areEqual(t,r){return t.length!==r.length?!1:t.every((n,i)=>n===r[i])}},Oo=class Or{static adjustPoolAttributes(t,r,n,i,a,s){if(!t&&n.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let o=0;o<r.length-2;o++)o>=n.length?n.push(r[o+2]):n[o]=r[o+2];for(let o=0;o<n.length;o++)if(o<i.length){if(i[o]<0)throw new Error("strides should be greater than or equal to 1")}else i.push(1);for(let o=0;o<n.length;o++)if(o<a.length){if(a[o]<0)throw new Error("dilations should be greater than or equal to 1")}else a.push(1);for(let o=0;o<n.length*2;o++)if(o<s.length){if(s[o]<0)throw new Error("pad should be greater than or equal to 1")}else s.push(0);for(let o=0;o<n.length;o++){if(n[o]<=0)throw new Error("kernel shapes need to be greater than 0");if(s[o]>=n[o]||s[o+n.length]>=n[o])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,n,i,a,s,o){if(o){if(a.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(i.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let u=0;u<t.length-2;u++)Or.adjustPadAndReturnShape(t[u+(s?1:2)],r[u],n[u],i[u],a,u,u+t.length-2,o)}}static computePoolOutputShape(t,r,n,i,a,s,o,u=0){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let c=[r[0],r[1]];return Or.computeShapeHelper(t,r,c,n,i,a,s,o,u),c}static computeConvOutputShape(t,r,n,i,a,s,o){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let u=[t[0],r[0]];return Or.computeShapeHelper(!1,t,u,n,i,a,s,o),u}static computeShapeHelper(t,r,n,i,a,s,o,u,c=0){if(t)for(let h=0;h<r.length-2;h++)n.push(1);else for(let h=0;h<r.length-2;h++)n.push(Or.adjustPadAndReturnShape(r[h+2],i[h],a[h],s[h],o,h,h+r.length-2,u,c))}static computeOutputSize(t,r,n,i,a){let s=Math.floor(t/r)+1;return a===1&&(s=Math.ceil(t/r)+1,(s-1)*r>=n+i&&(s-=1)),s}static adjustPadAndReturnShape(t,r,n,i,a,s,o,u,c=0){let h=n*(i-1)+1;if(u&&u!=="NOTSET")switch(u){case"VALID":return a[s]=0,a[o]=0,Or.computeOutputSize(t-h,r,t,0,c);case"SAME_LOWER":case"SAME_UPPER":if(n!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let m=(Math.floor((t+r-1)/r)-1)*r+i-t;return a[s]=Math.floor(u==="SAME_LOWER"?(m+1)/2:m/2),a[o]=m-a[s],Or.computeOutputSize(t+a[s]+a[o]-h,r,t,a[s],c)}default:throw new Error("Unsupported AutoPad type")}else return Or.computeOutputSize(t+a[s]+a[o]-h,r,t,a[s],c)}},xy=class{static getShapeOfGemmResult(e,t,r,n,i){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let a,s,o;t?(a=e[1],s=e[0]):(a=e[0],s=e[1]);let u=-1;if(n?(o=r[0],u=1):(o=r[1],u=0),r[u]!==s)throw new Error("dimension mismatch");if(a<=0||o<=0||s<=0)throw new Error("invalid shape specified");if(i&&!ei.isValidBroadcast(i,[a,o]))throw new Error("gemm: invalid bias shape for broadcast");return[a,o,s]}},Ty=-34028234663852886e22,Sy=34028234663852886e22}),Up,Ey=Q(()=>{"use strict";ge(),Up=(e,t)=>new(Lo(t))(e)}),jl,Af,Kl,Of,Zl,zf,Yl,Ql,Xl,Bf,ky,R_=Q(()=>{"use strict";ge(),Sr(),jl=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),Af=(e,t)=>{if(t==="int32")return e;let r=jl.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let n=r/8;if(e.byteLength%n!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${n}.`);let i=e.byteLength/n,a=new(Lo(t))(e.buffer,e.byteOffset,i);switch(t){case"int64":case"uint64":{let s=new Int32Array(i);for(let o=0;o<i;o++){let u=a[o];if(u>2147483647n||u<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");s[o]=Number(u)}return new Uint8Array(s.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&a.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let s=Int32Array.from(a,Number);return new Uint8Array(s.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},Kl=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,n=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let i=BigInt64Array.from(n,BigInt);return new Uint8Array(i.buffer)}case"uint64":{if(n.some(a=>a<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let i=BigUint64Array.from(n,BigInt);return new Uint8Array(i.buffer)}case"int8":{if(n.some(a=>a<-128||a>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let i=Int8Array.from(n,Number);return new Uint8Array(i.buffer)}case"uint8":{if(n.some(i=>i<0||i>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(n,Number)}case"uint32":{if(n.some(a=>a<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let i=Uint32Array.from(n,Number);return new Uint8Array(i.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},Of=1,Zl=()=>Of++,zf=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),Yl=(e,t)=>{let r=jl.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((n,i)=>n*i)*r/8):0},Ql=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:n,dataType:i,shape:a,fallbackDataType:s}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=n,this.dataType=i,this.tensorShape=a,this.fallbackDataType=s}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Yl(this.dataType,this.tensorShape)}destroy(){Ue("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=Kl(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return new Uint8Array(r).buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((n,i)=>n===r[i])}setIsDataConverted(e){this.isDataConverted=e}},Xl=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,n){let i=this.tensorManager.getMLContext(e),a=this.tensorManager.getMLOpSupportLimits(e),s;if(!(a!=null&&a.input.dataTypes.includes(t))){if(s=zf.get(t),!s||!(a!=null&&a.input.dataTypes.includes(s)))throw new Error(`WebNN backend does not support data type: ${t}`);Ue("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${s}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(i,t,r))return this.wrapper.tensor;if(n){if(this.wrapper.byteLength!==Yl(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,o,!0,!0,s),n&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=Af(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else Ue("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){var t,r;if(this.activeUpload){let n=(t=this.wrapper)!=null&&t.isDataConverted?Kl(this.activeUpload,(r=this.wrapper)==null?void 0:r.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(n):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(n);return}else return n.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},Bf=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=Zl();return this.tensorTrackersById.set(e,new Xl(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,n,i){Ue("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${n}, copyOld: ${i}}`);let a=this.tensorTrackersById.get(t);if(!a)throw new Error("Tensor not found.");return a.ensureTensor(e,r,n,i)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){Ue("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t==null?void 0:t.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,n){let i=this.getMLContext(e),a=Zl(),s=new Ql({sessionId:e,context:i,tensor:t,dataType:r,shape:n});return this.tensorTrackersById.set(a,new Xl(this,s)),this.externalTensors.add(s),a}async getCachedTensor(e,t,r,n,i,a,s){let o=this.getMLContext(e);for(let[c,h]of this.freeTensors.entries())if(h.canReuseTensor(o,t,r)){Ue("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}`);let m=this.freeTensors.splice(c,1)[0];return m.sessionId=e,m}Ue("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}}`);let u=await o.createTensor({dataType:s??t,shape:r,dimensions:r,usage:n,writable:i,readable:a});return new Ql({sessionId:e,context:o,tensor:u,dataType:t,shape:r,fallbackDataType:s})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},ky=(...e)=>new Bf(...e)}),Ta,Rf,Iy,M_=Q(()=>{"use strict";ge(),kn(),Ey(),R_(),Sr(),Ta=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),Rf=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),n=Object.keys(t).sort();return r.length===n.length&&r.every((i,a)=>i===n[a]&&e[i]===t[i])},Iy=class{constructor(e){this.tensorManager=ky(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,Dp(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){Ue("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){Ue("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)Ue("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(n=>n.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let n=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:n}),n}}else if(e===void 0){let r=this.mlContextCache.findIndex(n=>n.options===void 0&&n.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let n=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:n}),n}}let t=this.mlContextCache.findIndex(r=>Rf(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let n=this.mlContextCache.findIndex(i=>i.mlContext===t);n!==-1&&this.mlContextCache.splice(n,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){Ue("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,n,i){let a=Ta.get(r);if(!a)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,a,n,i)}async createTemporaryTensor(e,t,r){Ue("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let n=Ta.get(t);if(!n)throw new Error(`Unsupported ONNX data type: ${t}`);let i=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,i,n,r,!1);let a=this.temporarySessionTensorIds.get(e);return a?a.push(i):this.temporarySessionTensorIds.set(e,[i]),i}uploadTensor(e,t){if(!He().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");Ue("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return Up(r,t)}}registerMLTensor(e,t,r,n){let i=Ta.get(r);if(!i)throw new Error(`Unsupported ONNX data type: ${r}`);let a=this.tensorManager.registerTensor(e,t,i,n);return Ue("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${i}, dimensions: ${n}} -> {tensorId: ${a}}`),a}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let n=Ta.get(gn(t)),i=this.mlOpSupportLimitsBySessionId.get(e);return typeof n>"u"?!1:r?!!(i!=null&&i.input.dataTypes.includes(n)):!!(i!=null&&i.output.dataTypes.includes(n))}flush(){}}}),Lp=Q(()=>{"use strict"}),Jl,uo,lo,Mf,Nf,ed,Vd,Df,Cy,N_=Q(()=>{"use strict";Sr(),Lp(),Jl=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),uo=[],lo=e=>Math.ceil(Number(e)/16)*16,Mf=e=>{for(let t=0;t<uo.length;t++){let r=uo[t];if(e<=r)return r}return Math.ceil(e/16)*16},Nf=1,ed=()=>Nf++,Vd=async(e,t,r,n)=>{let i=lo(r),a=e.device.createBuffer({size:i,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let s=e.getCommandEncoder();e.endComputePass(),s.copyBufferToBuffer(t,0,a,0,i),e.flush(),await a.mapAsync(GPUMapMode.READ);let o=a.getMappedRange();if(n){let u=n();return u.set(new Uint8Array(o,0,r)),u}else return new Uint8Array(o.slice(0,r))}finally{a.destroy()}},Df=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of Jl)uo.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let r=t.buffer,n=t.byteOffset,i=t.byteLength,a=lo(i),s=this.storageCache.get(e);if(!s)throw new Error("gpu data for uploading does not exist");if(Number(s.originalSize)!==i)throw new Error(`inconsistent data size. gpu data size=${s.originalSize}, data size=${i}`);if(a===i&&n%4===0)this.backend.device.queue.writeBuffer(s.gpuData.buffer,0,r,n,i);else{let o=new Uint8Array(a);o.set(t),this.backend.device.queue.writeBuffer(s.gpuData.buffer,0,o,0,a)}Ue("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let n=this.storageCache.get(t);if(!n)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==n.originalSize)throw new Error("inconsistent source and destination gpu data size");let i=lo(r.originalSize),a=this.backend.getCommandEncoder();this.backend.endComputePass(),a.copyBufferToBuffer(r.gpuData.buffer,0,n.gpuData.buffer,0,i)}registerExternalBuffer(e,t,r){let n;if(r){if(n=r[0],e===r[1])return Ue("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${n}, buffer is the same, skip.`),n;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else n=ed();return this.storageCache.set(n,{gpuData:{id:n,type:0,buffer:e},originalSize:t}),Ue("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${n}, registered.`),n}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),Ue("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=Mf(e),n,i=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,a=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(i||a){let o=(i?this.freeBuffers:this.freeUniformBuffers).get(r);o?o.length>0?n=o.pop():n=this.backend.device.createBuffer({size:r,usage:t}):n=this.backend.device.createBuffer({size:r,usage:t})}else n=this.backend.device.createBuffer({size:r,usage:t});let s={id:ed(),type:0,buffer:n};return this.storageCache.set(s.id,{gpuData:s,originalSize:Number(e)}),Ue("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${s.id}`),s}get(e){var t;return(t=this.storageCache.get(e))==null?void 0:t.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,r=this.storageCache.get(t);if(!r){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return Ue("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(r.gpuData.buffer),r.originalSize}async download(e,t){let r=this.storageCache.get(Number(e));if(!r)throw new Error("data does not exist");await Vd(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=Jl.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(Ue("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(r=>{r.gpuData.buffer.destroy()}),this.storageCache=new Map)}},Cy=(...e)=>new Df(...e)}),Uf,Ge,et=Q(()=>{"use strict";Uf=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},Ge=e=>new Uf(e)}),ti,po,ct,pt,ce,Je,Fd,Xn,Mr,pe,Sa,K,de,Ay,Pp,Lf,Oy,Te=Q(()=>{"use strict";ge(),$e(),ti=64,po=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},ct=(e,t=1)=>{let r=po(e,t);return typeof r=="string"?r:r[0]},pt=(e,t=1)=>{let r=po(e,t);return typeof r=="string"?r:r[1]},ce=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:F.computeStrides(r)})}),t},Je=e=>e%4===0?4:e%2===0?2:1,Fd=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,Xn=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,Mr=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,pe=(e,t,r,n)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?n==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:n==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,Sa=(e,t,r,n,i)=>{let a=typeof r=="number",s=a?r:r.length,o=[...new Array(s).keys()],u=s<2?"u32":s<=4?`vec${s}<u32>`:`array<u32, ${s}>`,c=po(t,i),h=typeof c=="string"?c:c[1],m=typeof c=="string"?c:c[0],g={indices:u,value:h,storage:m,tensor:t},v=W=>typeof W=="string"?W:`${W}u`,$={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},E=a?"uniforms.":"",A=`${E}${e}_shape`,T=`${E}${e}_strides`,x="";for(let W=0;W<s-1;W++)x+=`
    let dim${W} = current / ${pe(T,W,s)};
    let rest${W} = current % ${pe(T,W,s)};
    indices[${W}] = dim${W};
    current = rest${W};
    `;x+=`indices[${s-1}] = current;`;let O=s<2?"":`
  fn o2i_${e}(offset: u32) -> ${g.indices} {
    var indices: ${g.indices};
    var current = offset;
    ${x}
    return indices;
  }`,B=W=>($.offsetToIndices=!0,s<2?W:`o2i_${e}(${W})`),M=[];if(s>=2)for(let W=s-1;W>=0;W--)M.push(`${pe(T,W,s)} * (indices[${W}])`);let D=s<2?"":`
  fn i2o_${e}(indices: ${g.indices}) -> u32 {
    return ${M.join("+")};
  }`,S=W=>($.indicesToOffset=!0,s<2?W:`i2o_${e}(${W})`),k=(...W)=>s===0?"0u":`${g.indices}(${W.map(v).join(",")})`,G=(W,re)=>s<2?`${W}`:`${pe(W,re,s)}`,j=(W,re,oe)=>s<2?`${W}=${oe};`:`${pe(W,re,s)}=${oe};`,J={},Y=(W,re)=>{$.broadcastedIndicesToOffset=!0;let oe=`${re.name}broadcastedIndicesTo${e}Offset`;if(oe in J)return`${oe}(${W})`;let Z=[];for(let Ae=s-1;Ae>=0;Ae--){let ve=re.indicesGet("outputIndices",Ae+re.rank-s);Z.push(`${G(T,Ae)} * (${ve} % ${G(A,Ae)})`)}return J[oe]=`fn ${oe}(outputIndices: ${re.type.indices}) -> u32 {
             return ${Z.length>0?Z.join("+"):"0u"};
           }`,`${oe}(${W})`},q=(W,re)=>(()=>{if(g.storage===g.value)return`${e}[${W}]=${re};`;if(g.storage==="vec2<u32>"&&g.value==="i32")return`${e}[${W}]=vec2<u32>(u32(${re}), select(0u, 0xFFFFFFFFu, ${re} < 0));`;if(g.storage==="vec2<u32>"&&g.value==="u32")return`${e}[${W}]=vec2<u32>(u32(${re}), 0u);`;if(g.storage==="u32"&&g.value==="vec4<bool>")return`${e}[${W}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${re}));`;throw new Error(`not supported combination of storage type ${g.storage} and value type ${g.value} yet`)})(),N=W=>(()=>{if(g.storage===g.value)return`${e}[${W}]`;if(g.storage==="vec2<u32>"&&g.value==="i32")return`i32(${e}[${W}].x)`;if(g.storage==="vec2<u32>"&&g.value==="u32")return`u32(${e}[${W}].x)`;if(g.storage==="u32"&&g.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${W}] & 0xFFu), bool(${e}[${W}] & 0xFF00u), bool(${e}[${W}] & 0xFF0000u), bool(${e}[${W}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${g.storage} and value type ${g.value} yet`)})(),ie=s<2?"":`
  fn get_${e}ByIndices(indices: ${g.indices}) -> ${h} {
    return ${N(`i2o_${e}(indices)`)};
  }`,ue=s<2?"":(()=>{let W=o.map(oe=>`d${oe}: u32`).join(", "),re=o.map(oe=>`d${oe}`).join(", ");return`
  fn get_${e}(${W}) -> ${h} {
    return get_${e}ByIndices(${k(re)});
  }`})(),le=(...W)=>{if(W.length!==s)throw new Error(`indices length must be ${s}`);let re=W.map(v).join(",");return s===0?N("0u"):s===1?N(re[0]):($.get=!0,$.getByIndices=!0,$.indicesToOffset=!0,`get_${e}(${re})`)},ne=W=>s<2?N(W):($.getByIndices=!0,$.indicesToOffset=!0,`get_${e}ByIndices(${W})`),ae=s<2?"":`
  fn set_${e}ByIndices(indices: ${g.indices}, value: ${h}) {
    ${q(`i2o_${e}(indices)`,"value")}
  }`,Le=s<2?"":(()=>{let W=o.map(oe=>`d${oe}: u32`).join(", "),re=o.map(oe=>`d${oe}`).join(", ");return`
  fn set_${e}(${W}, value: ${h}) {
    set_${e}ByIndices(${k(re)}, value);
  }`})();return{impl:()=>{let W=[],re=!1;return $.offsetToIndices&&(W.push(O),re=!0),$.indicesToOffset&&(W.push(D),re=!0),$.broadcastedIndicesToOffset&&(Object.values(J).forEach(oe=>W.push(oe)),re=!0),$.set&&(W.push(Le),re=!0),$.setByIndices&&(W.push(ae),re=!0),$.get&&(W.push(ue),re=!0),$.getByIndices&&(W.push(ie),re=!0),!a&&re&&W.unshift(`const ${A} = ${g.indices}(${r.join(",")});`,`const ${T} = ${g.indices}(${F.computeStrides(r).join(",")});`),W.join(`
`)},type:g,offsetToIndices:B,indicesToOffset:S,broadcastedIndicesToOffset:Y,indices:k,indicesGet:G,indicesSet:j,set:(...W)=>{if(W.length!==s+1)throw new Error(`indices length must be ${s}`);let re=W[s];if(typeof re!="string")throw new Error("value must be string");let oe=W.slice(0,s).map(v).join(",");return s===0?q("0u",re):s===1?q(oe[0],re):($.set=!0,$.setByIndices=!0,$.indicesToOffset=!0,`set_${e}(${oe}, ${re})`)},setByOffset:q,setByIndices:(W,re)=>s<2?q(W,re):($.setByIndices=!0,$.indicesToOffset=!0,`set_${e}ByIndices(${W}, ${re});`),get:le,getByOffset:N,getByIndices:ne,usage:n,name:e,strides:T,shape:A,rank:s}},K=(e,t,r,n=1)=>Sa(e,t,r,"input",n),de=(e,t,r,n=1)=>Sa(e,t,r,"output",n),Ay=(e,t,r)=>Sa(e,t,r,"atomicOutput",1),Pp=(e,t,r,n=1)=>Sa(e,t,r,"internal",n),Lf=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=ti){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],n=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||n>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${n}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*n>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${n}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let i=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,a=i?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,s=i?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*r*n}u + local_idx;`;return`@compute @workgroup_size(${t}, ${r}, ${n})
  fn main(${a}) {
    ${s}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let r=e.usage==="input"?"read":"read_write",n=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${r}> ${e.name}: array<${n}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,r=1){return this.uniforms.push({name:e,type:t,length:r}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:r,length:n}of this.uniforms)if(n&&n>4)r==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${r}>, ${Math.ceil(n/8)}>`):e.push(`${t}:array<vec4<${r}>, ${Math.ceil(n/4)}>`);else{let i=n==null||n===1?r:`vec${n}<${r}>`;e.push(`${t}:${i}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},Oy=(e,t)=>new Lf(e,t)}),Pf,td,Wf,Gf,qf,Vf,Ut,zy,By,Ur=Q(()=>{"use strict";ge(),$e(),et(),Te(),Pf=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},td=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),Wf=(e,t)=>F.sortBasedOnPerm(e,td(e.length,t)),Gf=(e,t,r,n)=>{let i=`fn perm(i: ${n.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let a=0;a<t;++a)i+=`a[${e[a]}]=i[${a}];`;return i+="return a;}"},qf=(e,t)=>{let r=[],n=[];for(let i=0;i<e.length;++i)e[i]!==1&&r.push(e[i]),e[t[i]]!==1&&n.push(t[i]);return{newShape:r,newPerm:n}},Vf=(e,t)=>{let r=0;for(let n=0;n<e.length;++n)if(t[e[n]]!==1){if(e[n]<r)return!1;r=e[n]}return!0},Ut=(e,t)=>{let r=e.dataType,n=e.dims.length,i=td(n,t),a=Wf(e.dims,i),s=e.dims,o=a,u=n<2||Vf(i,e.dims),c;if(u)return c=$=>{let E=K("input",r,s,4),A=de("output",r,o,4);return`
  ${$.registerUniform("output_size","u32").declareVariables(E,A)}
  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let $=F.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil($/64/4)},programUniforms:[{type:12,data:Math.ceil($/4)}]}},getShaderSource:c};let{newShape:h,newPerm:m}=qf(e.dims,i),g=F.areEqual(m,[2,3,1]),v=F.areEqual(m,[3,1,2]);if(h.length===2||g||v){s=g?[h[0],h[1]*h[2]]:v?[h[0]*h[1],h[2]]:h,o=[s[1],s[0]];let $=16;return c=E=>{let A=K("a",r,s.length),T=de("output",r,o.length);return`
  ${E.registerUniform("output_size","u32").declareVariables(A,T)}
  var<workgroup> tile : array<array<${T.type.value}, ${$+1}>, ${$}>;
  ${E.mainStart([$,$,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${$} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${$}u + local_id.x;
    let input_row = workgroup_id_x * ${$}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${A.getByIndices(`${A.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${$}u + local_id.x;
    let output_row = workgroup_id_y * ${$}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${T.setByIndices(`${T.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let E=F.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(o[1]/$),y:Math.ceil(o[0]/$)},programUniforms:[{type:12,data:E},...ce(s,o)]}},getShaderSource:c}}return c=$=>{let E=K("a",r,s.length),A=de("output",r,o.length);return`
  ${$.registerUniform("output_size","u32").declareVariables(E,A)}

  ${Gf(i,n,E,A)}

  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${A.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${A.setByOffset("global_idx",E.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let $=F.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil($/64)},programUniforms:[{type:12,data:$},...ce(s,o)]}},getShaderSource:c}},zy=(e,t)=>{Pf(e.inputs,t.perm),e.compute(Ut(e.inputs[0],t.perm))},By=e=>Ge({perm:e.perm})}),Ff,Hf,jf,Kf,Zf,Yf,Qf,Xf,Jf,eh,Zt,Ry,My,Ny,Dy,Uy,Ly,Py,Wy,Gy,qy,D_=Q(()=>{"use strict";ge(),$e(),Te(),Wp(),Ur(),Ff={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},Hf={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},jf={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},Kf={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},Zf=(e,t)=>{let r=[];for(let n=t-e;n<t;++n)r.push(n);return r},Yf=(e,t)=>{let r=[],n=e.length;for(let a=0;a<n;a++)t.indexOf(a)===-1&&r.push(e[a]);let i=t.map(a=>e[a]);return[r,i]},Qf=(e,t)=>{let r=e.length+t.length,n=[],i=0;for(let a=0;a<r;a++)t.indexOf(a)===-1?n.push(e[i++]):n.push(1);return n},Xf=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},Jf=(e,t)=>{let r=[];if(!Xf(e,t)){for(let n=0;n<t;++n)e.indexOf(n)===-1&&r.push(n);e.forEach(n=>r.push(n))}return r},eh=(e,t,r,n,i,a,s)=>{let o=r[0].dims,u=F.size(a),c=F.size(s),h=K("_A",r[0].dataType,o),m=de("output",i,a),g=64;u===1&&(g=256);let v=`
          var<workgroup> aBestValues : array<f32, ${g}>;
       `,$=E=>`
        ${E.registerUniform("reduceSize","u32").declareVariables(h,m)}
        ${v}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${E.mainStart(g)}

          let outputIndex = global_idx / ${g};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${jf[n]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${g}) {
           let candidate = f32(${h.getByOffset("offset + k")});
           bestValue = ${Ff[n]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${g}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${Hf[n]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${m.setByOffset("outputIndex",`${n==="mean"?`${m.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${m.type.storage}(${Kf[n]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${g}`,inputDependencies:["type"]},getShaderSource:$,getRunData:()=>({outputs:[{dims:a,dataType:i}],dispatchGroup:{x:u},programUniforms:[{type:12,data:c}]})}},Zt=(e,t,r,n)=>{let i=e.inputs.length===1?r:Hd(e.inputs,r),a=i.axes;a.length===0&&!i.noopWithEmptyAxes&&(a=e.inputs[0].dims.map((v,$)=>$));let s=F.normalizeAxes(a,e.inputs[0].dims.length),o=s,u=e.inputs[0],c=Jf(o,e.inputs[0].dims.length);c.length>0&&(u=e.compute(Ut(e.inputs[0],c),{inputs:[0],outputs:[-1]})[0],o=Zf(o.length,u.dims.length));let[h,m]=Yf(u.dims,o),g=h;i.keepDims&&(g=Qf(h,s)),e.compute(eh(t,i.cacheKey,[u],n,e.inputs[0].dataType,g,m),{inputs:[u]})},Ry=(e,t)=>{Zt(e,"ReduceMeanShared",t,"mean")},My=(e,t)=>{Zt(e,"ReduceL1Shared",t,"l1")},Ny=(e,t)=>{Zt(e,"ReduceL2Shared",t,"l2")},Dy=(e,t)=>{Zt(e,"ReduceLogSumExpShared",t,"logSumExp")},Uy=(e,t)=>{Zt(e,"ReduceMaxShared",t,"max")},Ly=(e,t)=>{Zt(e,"ReduceMinShared",t,"min")},Py=(e,t)=>{Zt(e,"ReduceProdShared",t,"prod")},Wy=(e,t)=>{Zt(e,"ReduceSumShared",t,"sum")},Gy=(e,t)=>{Zt(e,"ReduceSumSquareShared",t,"sumSquare")},qy=(e,t)=>{Zt(e,"ReduceLogSumShared",t,"logSum")}}),Yt,th,zo,Hd,Qt,rh,nh,ih,ah,sh,oh,uh,lh,dh,ph,Xt,Vy,Fy,Hy,jy,Ky,Zy,Yy,Qy,Xy,Jy,Wp=Q(()=>{"use strict";ge(),$e(),et(),Te(),D_(),Yt=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},th=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],zo=(e,t,r,n,i,a,s=!1,o=!1)=>{let u=[],c=r[0].dims,h=c.length,m=F.normalizeAxes(i,h),g=!o&&m.length===0;c.forEach((E,A)=>{g||m.indexOf(A)>=0?s&&u.push(1):u.push(E)});let v=u.length,$=F.size(u);return{name:e,shaderCache:t,getShaderSource:E=>{let A=[],T=K("_A",r[0].dataType,h),x=de("output",a,v),O=n(T,x,m),B=O[2];for(let M=0,D=0;M<h;M++)g||m.indexOf(M)>=0?(s&&D++,B=`for(var j${M}: u32 = 0; j${M} < ${c[M]}; j${M}++) {
                  ${O[2].includes("last_index")?`let last_index = j${M};`:""}
                  ${T.indicesSet("input_indices",M,`j${M}`)}
                  ${B}
                }`):(A.push(`${T.indicesSet("input_indices",M,x.indicesGet("output_indices",D))};`),D++);return`

        ${E.registerUniform("output_size","u32").declareVariables(T,x)}

        ${E.mainStart()}
          ${E.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${T.type.indices};
          let output_indices = ${x.offsetToIndices("global_idx")};

          ${A.join(`
`)}
          ${O[0]}       // init ops for reduce max/min
          ${O[1]}
          ${B}
          ${O[3]}
          ${O.length===4?x.setByOffset("global_idx","value"):O.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:u,dataType:a}],dispatchGroup:{x:Math.ceil($/64)},programUniforms:[{type:12,data:$},...ce(c,u)]})}},Hd=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(n=>r.push(Number(n))),Ge({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},Qt=(e,t,r,n)=>{let i=e.inputs,a=i.length===1?r:Hd(i,r);e.compute(zo(t,{hint:a.cacheKey,inputDependencies:["rank"]},[i[0]],a.noopWithEmptyAxes&&a.axes.length===0?th:n,a.axes,i[0].dataType,a.keepDims,a.noopWithEmptyAxes),{inputs:[0]})},rh=(e,t)=>{Yt(e.inputs),Qt(e,"ReduceLogSum",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},nh=(e,t)=>{Yt(e.inputs),Qt(e,"ReduceL1",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},ih=(e,t)=>{Yt(e.inputs),Qt(e,"ReduceL2",t,(r,n)=>[`var t = ${n.type.value}(0); var value = ${n.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},ah=(e,t)=>{Yt(e.inputs),Qt(e,"ReduceLogSumExp",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},sh=(e,t)=>{Yt(e.inputs),Qt(e,"ReduceMax",t,(r,n,i)=>{let a=[];for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&a.push(r.indicesSet("input_indices",s,0));return[`${a.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},oh=(e,t)=>{Yt(e.inputs),Qt(e,"ReduceMean",t,(r,n,i)=>{let a=1;for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&(a*=e.inputs[0].dims[s]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${n.type.value}(sum / ${a});`]})},uh=(e,t)=>{Yt(e.inputs),Qt(e,"ReduceMin",t,(r,n,i)=>{let a=[];for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&a.push(`input_indices[${s}] = 0;`);return[`${a.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},lh=(e,t)=>{Yt(e.inputs),Qt(e,"ReduceProd",t,(r,n)=>[`var value = ${n.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},dh=(e,t)=>{Yt(e.inputs),Qt(e,"ReduceSum",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},ph=(e,t)=>{Yt(e.inputs),Qt(e,"ReduceSumSquare",t,(r,n)=>[`var t = ${n.type.value}(0); var value = ${n.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},Xt=(e,t,r)=>{if(t.length===0)return r;let n=1,i=1;for(let a=0;a<t.length;a++)t.indexOf(a)===-1?n*=e[a]:i*=e[a];return i<32&&n>1024},Vy=(e,t)=>{Xt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?oh(e,t):Ry(e,t)},Fy=(e,t)=>{Xt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?nh(e,t):My(e,t)},Hy=(e,t)=>{Xt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ih(e,t):Ny(e,t)},jy=(e,t)=>{Xt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ah(e,t):Dy(e,t)},Ky=(e,t)=>{Xt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?sh(e,t):Uy(e,t)},Zy=(e,t)=>{Xt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?uh(e,t):Ly(e,t)},Yy=(e,t)=>{Xt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?lh(e,t):Py(e,t)},Qy=(e,t)=>{Xt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?dh(e,t):Wy(e,t)},Xy=(e,t)=>{Xt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ph(e,t):Gy(e,t)},Jy=(e,t)=>{Xt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?rh(e,t):qy(e,t)}}),rd,ew,tw,jd,U_=Q(()=>{"use strict";ge(),et(),Wp(),rd=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},ew=(e,t)=>{rd(e.inputs);let r=(n,i,a)=>{let s=[];for(let o=0;o<n.rank;o++)(a.indexOf(o)>=0||a.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${n.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${n.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",i.setByOffset("global_idx","best_index")]};e.compute(zo("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},tw=(e,t)=>{rd(e.inputs);let r=(n,i,a)=>{let s=[];for(let o=0;o<n.rank;o++)(a.indexOf(o)>=0||a.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${n.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${n.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",i.setByOffset("global_idx","best_index")]};e.compute(zo("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},jd=e=>Ge(e)}),ch,co,fh,hh,mh,qa,gh,rw,Gp=Q(()=>{"use strict";ge(),$e(),Lp(),Te(),ch=(e,t)=>{let r=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5];if(s&&o)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let u=r.dims[0],c=r.dims[1],h=r.dims[2];if(i.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(n.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(n.dims[0]!==h)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(i.dims[0]!==n.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let m=i.dims[0]/3,g=m,v=g;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let O of t.qkvHiddenSizes)if(O%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");m=t.qkvHiddenSizes[0],g=t.qkvHiddenSizes[1],v=t.qkvHiddenSizes[2]}let $=c;if(m!==g)throw new Error("qkv_hidden_sizes first element should be same as the second");if(i.dims[0]!==m+g+v)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let E=0;if(s){if(g!==v)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(s.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(s.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(s.dims[1]!==u)throw new Error('Input "past" second dimension must be batch_size');if(s.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(s.dims[4]!==g/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(E=s.dims[3])}let A=$+E,T=-1,x=0;if(a)throw new Error("Mask not supported");if(s)throw new Error("past is not supported");if(o){if(o.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(o.dims[0]!==u||o.dims[1]!==t.numHeads||o.dims[2]!==c||o.dims[3]!==A)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:u,sequenceLength:c,pastSequenceLength:E,kvSequenceLength:$,totalSequenceLength:A,maxSequenceLength:T,inputHiddenSize:h,hiddenSize:m,vHiddenSize:v,headSize:Math.floor(m/t.numHeads),vHeadSize:Math.floor(v/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:x,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},co=(e,t,r)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e==null?void 0:e.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${r?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,fh=(e,t,r,n,i,a,s,o)=>{let u=Je(s?1:a),c=64,h=a/u;h<c&&(c=32);let m=Math.ceil(a/u/c),g=[{type:12,data:t},{type:12,data:r},{type:12,data:n},{type:12,data:i},{type:12,data:h},{type:12,data:m}],v=ct(e.dataType,u),$=pt(1,u),E=["type"];s&&E.push("type"),o&&E.push("type");let A=T=>{let x=de("x",e.dataType,e.dims,u),O=[x],B=s?K("seq_lens",s.dataType,s.dims):void 0;B&&O.push(B);let M=o?K("total_sequence_length_input",o.dataType,o.dims):void 0;M&&O.push(M);let D=pt(e.dataType),S=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${c}>;
  var<workgroup> thread_sum: array<f32, ${c}>;
  ${T.registerUniforms(S).declareVariables(...O)}
  ${T.mainStart([c,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${co(B,M,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${c}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${s?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${$}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${$}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(u){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${c}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${$}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${$}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(u){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${c}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${x.type.value}(${D}(1.0) / ${D}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${$}(x[offset + i]);
        x[offset + i] = ${x.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${s?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${x.type.value}(${D}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${c};${v};${u}`,inputDependencies:E},getShaderSource:A,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:i,z:t*r},programUniforms:g})}},hh=(e,t,r,n,i,a,s,o,u)=>{let c=s+a.kvSequenceLength,h=[a.batchSize,a.numHeads,a.sequenceLength,c],m=e>1&&n,g=a.kvNumHeads?a.kvNumHeads:a.numHeads,v=m?[a.batchSize,g,c,a.headSize]:void 0,$=a.nReps?a.nReps:1,E=a.scale===0?1/Math.sqrt(a.headSize):a.scale,A=Je(a.headSize),T=a.headSize/A,x=12,O={x:Math.ceil(c/x),y:Math.ceil(a.sequenceLength/x),z:a.batchSize*a.numHeads},B=[{type:12,data:a.sequenceLength},{type:12,data:T},{type:12,data:c},{type:12,data:a.numHeads},{type:12,data:a.headSize},{type:1,data:E},{type:12,data:s},{type:12,data:a.kvSequenceLength},{type:12,data:$}],M=m&&n&&F.size(n.dims)>0,D=["type","type"];M&&D.push("type"),i&&D.push("type"),o&&D.push("type"),u&&D.push("type");let S=[{dims:h,dataType:t.dataType,gpuDataType:0}];m&&S.push({dims:v,dataType:t.dataType,gpuDataType:0});let k=G=>{let j=K("q",t.dataType,t.dims,A),J=K("key",r.dataType,r.dims,A),Y=[j,J];if(M){let ae=K("past_key",n.dataType,n.dims,A);Y.push(ae)}i&&Y.push(K("attention_bias",i.dataType,i.dims));let q=o?K("seq_lens",o.dataType,o.dims):void 0;q&&Y.push(q);let N=u?K("total_sequence_length_input",u.dataType,u.dims):void 0;N&&Y.push(N);let ie=de("output",t.dataType,h),ue=[ie];m&&ue.push(de("present_key",t.dataType,v,A));let le=pt(1,A),ne=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${x}u;

  var<workgroup> tileQ: array<${j.type.storage}, ${x*x}>;
  var<workgroup> tileK: array<${j.type.storage}, ${x*x}>;
  ${G.registerUniforms(ne).declareVariables(...Y,...ue)}
  ${G.mainStart([x,x,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${$===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${$===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${co(q,N,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${M&&m?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${m?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${le}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${M&&m?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${m?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${le}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(A){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${A}`)}})()};
        output[outputIdx] = ${ie.type.value} (sum * uniforms.alpha) + ${i?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${A};${i!==void 0};${n!==void 0};${e}`,inputDependencies:D},getRunData:()=>({outputs:S,dispatchGroup:O,programUniforms:B}),getShaderSource:k}},mh=(e,t,r,n,i,a,s=void 0,o=void 0)=>{let u=a+i.kvSequenceLength,c=i.nReps?i.nReps:1,h=i.vHiddenSize*c,m=e>1&&n,g=i.kvNumHeads?i.kvNumHeads:i.numHeads,v=m?[i.batchSize,g,u,i.headSize]:void 0,$=[i.batchSize,i.sequenceLength,h],E=12,A={x:Math.ceil(i.vHeadSize/E),y:Math.ceil(i.sequenceLength/E),z:i.batchSize*i.numHeads},T=[{type:12,data:i.sequenceLength},{type:12,data:u},{type:12,data:i.vHeadSize},{type:12,data:i.numHeads},{type:12,data:i.headSize},{type:12,data:h},{type:12,data:a},{type:12,data:i.kvSequenceLength},{type:12,data:c}],x=m&&n&&F.size(n.dims)>0,O=["type","type"];x&&O.push("type"),s&&O.push("type"),o&&O.push("type");let B=[{dims:$,dataType:t.dataType,gpuDataType:0}];m&&B.push({dims:v,dataType:t.dataType,gpuDataType:0});let M=D=>{let S=K("probs",t.dataType,t.dims),k=K("v",r.dataType,r.dims),G=[S,k];x&&G.push(K("past_value",n.dataType,n.dims));let j=s?K("seq_lens",s.dataType,s.dims):void 0;s&&G.push(j);let J=o?K("total_sequence_length_input",o.dataType,o.dims):void 0;o&&G.push(J);let Y=[de("output",t.dataType,$)];m&&Y.push(de("present_value",t.dataType,v));let q=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${E}u;
  var<workgroup> tileQ: array<${S.type.value}, ${E*E}>;
  var<workgroup> tileV: array<${S.type.value}, ${E*E}>;
  ${D.registerUniforms(q).declareVariables(...G,...Y)}
  ${D.mainStart([E,E,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${c===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${c===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${co(j,J,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${x&&m?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${m?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${S.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${x&&m?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${m?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${n!==void 0};${e}`,inputDependencies:O},getRunData:()=>({outputs:B,dispatchGroup:A,programUniforms:T}),getShaderSource:M}},qa=(e,t,r,n,i,a,s,o,u,c,h=void 0,m=void 0)=>{let g=Math.min(e.outputCount,1+(s?1:0)+(o?1:0)),v=g>1?s:void 0,$=g>1?o:void 0,E=g>1?c.pastSequenceLength:0,A=E+c.kvSequenceLength,T=u&&F.size(u.dims)>0?u:void 0,x=[t,r];v&&F.size(v.dims)>0&&x.push(v),T&&x.push(T),h&&x.push(h),m&&x.push(m);let O=e.compute(hh(g,t,r,v,T,c,E,h,m),{inputs:x,outputs:g>1?[-1,1]:[-1]})[0];e.compute(fh(O,c.batchSize,c.numHeads,E,c.sequenceLength,A,h,m),{inputs:h&&m?[O,h,m]:[O],outputs:[]});let B=[O,n];$&&F.size($.dims)>0&&B.push($),h&&B.push(h),m&&B.push(m),e.compute(mh(g,O,n,$,c,E,h,m),{inputs:B,outputs:g>1?[0,2]:[0]})},gh=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],n=t.sequenceLength,i=t.inputHiddenSize,a=t.headSize,s=12,o={x:Math.ceil(t.headSize/s),y:Math.ceil(t.sequenceLength/s),z:t.batchSize*t.numHeads},u=[e.inputs[0],e.inputs[1],e.inputs[2]],c=[{type:12,data:n},{type:12,data:i},{type:12,data:a},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],h=m=>{let g=de("output_q",u[0].dataType,r),v=de("output_k",u[0].dataType,r),$=de("output_v",u[0].dataType,r),E=K("input",u[0].dataType,u[0].dims),A=K("weight",u[1].dataType,u[1].dims),T=K("bias",u[2].dataType,u[2].dims),x=E.type.storage,O=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${s}u;
  var<workgroup> tileInput: array<${x}, ${s*s}>;
  var<workgroup> tileWeightQ: array<${x}, ${s*s}>;
  var<workgroup> tileWeightK: array<${x}, ${s*s}>;
  var<workgroup> tileWeightV: array<${x}, ${s*s}>;
  ${m.registerUniforms(O).declareVariables(E,A,T,g,v,$)}
  ${m.mainStart([s,s,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${x}(0);
    var valueK = ${x}(0);
    var valueV = ${x}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:o,programUniforms:c}),getShaderSource:h},{inputs:u,outputs:[-1,-1,-1]})},rw=(e,t)=>{let r=ch(e.inputs,t),[n,i,a]=gh(e,r);return qa(e,n,i,a,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r)}}),yh,wh,bh,nw,L_=Q(()=>{"use strict";Lt(),ge(),$e(),et(),Te(),yh=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(n,i,a)=>{let s=i.length;if(s!==n.length)throw new Error(`${a}: num dimensions != ${s}`);i.forEach((o,u)=>{if(o!==n[u])throw new Error(`${a}: dim[${u}] do not match`)})};if(e[0].dims.length>1){let n=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,n,"Invalid input scale"),r(e[2].dims,n,"Invalid input B"),r(e[3].dims,n,"Invalid input mean"),r(e[4].dims,n,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},wh=(e,t)=>{let{epsilon:r,spatial:n,format:i}=t,a=e[0].dims,s=n?Je(a[a.length-1]):1,o=i==="NHWC"&&a.length>1?s:1,u=F.size(a)/s,c=n,h=c?a.length:a,m=K("x",e[0].dataType,e[0].dims,s),g=K("scale",e[1].dataType,e[1].dims,o),v=K("bias",e[2].dataType,e[2].dims,o),$=K("inputMean",e[3].dataType,e[3].dims,o),E=K("inputVar",e[4].dataType,e[4].dims,o),A=de("y",e[0].dataType,h,s),T=()=>{let O="";if(n)O=`let cOffset = ${a.length===1?"0u":i==="NHWC"?`outputIndices[${a.length-1}] / ${s}`:"outputIndices[1]"};`;else if(i==="NCHW")O=`
            ${A.indicesSet("outputIndices","0","0")}
            let cOffset = ${A.indicesToOffset("outputIndices")};`;else{O=`var cIndices = ${g.type.indices}(0);
                       cIndices[0] = outputIndices[${a.length-1}];`;for(let B=1;B<g.rank;B++)O+=`cIndices[${B}] = outputIndices[${B}];`;O+=`let cOffset = ${g.indicesToOffset("cIndices")};`}return O},x=O=>`
  const epsilon = ${r};
  ${O.registerUniform("outputSize","u32").declareVariables(m,g,v,$,E,A)}
  ${O.mainStart()}
  ${O.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${A.offsetToIndices(`global_idx * ${s}`)};
    ${T()}
    let scale = ${g.getByOffset("cOffset")};
    let bias = ${v.getByOffset("cOffset")};
    let inputMean = ${$.getByOffset("cOffset")};
    let inputVar = ${E.getByOffset("cOffset")};
    let x = ${m.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${A.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${n}_${s}`,inputDependencies:c?["rank","type","type","type","type"]:void 0},getShaderSource:x,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:c?[{type:12,data:u},...ce(a)]:[{type:12,data:u}]})}},bh=e=>Ge(e),nw=(e,t)=>{let{inputs:r,outputCount:n}=e,i=bh({...t,outputCount:n});if(Ze.webgpu.validateInputContent&&yh(r,i),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(wh(r,i))}}),vh,_h,iw,P_=Q(()=>{"use strict";$e(),Te(),vh=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},_h=e=>{let t=e[0].dims,r=e[0].dims[2],n=F.size(t)/4,i=e[0].dataType,a=K("input",i,t,4),s=K("bias",i,[r],4),o=K("residual",i,t,4),u=de("output",i,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(n/64)}}),getShaderSource:c=>`
  const channels = ${r}u / 4;
  ${c.declareVariables(a,s,o,u)}

  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes(n)}
    let value = ${a.getByOffset("global_idx")}
      + ${s.getByOffset("global_idx % channels")} + ${o.getByOffset("global_idx")};
    ${u.setByOffset("global_idx","value")}
  }`}},iw=e=>{vh(e.inputs),e.compute(_h(e.inputs))}}),$h,Pe,aw,sw,ow,uw,lw,dw,pw,cw,fw,xh,hw,mw,gw,yw,Na,ww,$o,bw,vw,_w,$w,xw,Tw,Sw,Ew,kw,Iw,Cw,Aw,Ow,zw,Bw,Rw,Mw,nd,Nw,Kd,Zd,Dw,Uw,Lw,Th,Sh,Pw,qp=Q(()=>{"use strict";ge(),$e(),et(),Te(),$h=(e,t,r,n,i,a,s)=>{let o=Math.ceil(t/4),u="";typeof i=="string"?u=`${i}(a)`:u=i("a");let c=K("inputData",r,[o],4),h=de("outputData",n,[o],4),m=[{name:"vec_size",type:"u32"}];return s&&m.push(...s),`
      ${e.registerUniforms(m).declareVariables(c,h)}

  ${a??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${c.getByOffset("global_idx")};
    ${h.setByOffset("global_idx",u)}
  }`},Pe=(e,t,r,n,i,a=e.dataType,s,o)=>{let u=[{type:12,data:Math.ceil(F.size(e.dims)/4)}];return s&&u.push(...s),{name:t,shaderCache:{hint:i,inputDependencies:["type"]},getShaderSource:c=>$h(c,F.size(e.dims),e.dataType,a,r,n,o),getRunData:c=>({outputs:[{dims:e.dims,dataType:a}],dispatchGroup:{x:Math.ceil(F.size(c[0].dims)/64/4)},programUniforms:u})}},aw=e=>{e.compute(Pe(e.inputs[0],"Abs","abs"))},sw=e=>{e.compute(Pe(e.inputs[0],"Acos","acos"))},ow=e=>{e.compute(Pe(e.inputs[0],"Acosh","acosh"))},uw=e=>{e.compute(Pe(e.inputs[0],"Asin","asin"))},lw=e=>{e.compute(Pe(e.inputs[0],"Asinh","asinh"))},dw=e=>{e.compute(Pe(e.inputs[0],"Atan","atan"))},pw=e=>{e.compute(Pe(e.inputs[0],"Atanh","atanh"))},cw=e=>Ge(e),fw=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(Pe(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},xh=e=>{let t,r,n=e.length>=2&&e[1].data!==0,i=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=n?e[1].getFloat32Array()[0]:-34028234663852886e22,r=i?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=n?e[1].getUint16Array()[0]:64511,r=i?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return Ge({min:t,max:r})},hw=(e,t)=>{let r=t||xh(e.inputs),n=pt(e.inputs[0].dataType);e.compute(Pe(e.inputs[0],"Clip",i=>`clamp(${i}, vec4<${n}>(uniforms.min), vec4<${n}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:n},{name:"max",type:n}]),{inputs:[0]})},mw=e=>{e.compute(Pe(e.inputs[0],"Ceil","ceil"))},gw=e=>{e.compute(Pe(e.inputs[0],"Cos","cos"))},yw=e=>{e.compute(Pe(e.inputs[0],"Cosh","cosh"))},Na=e=>Ge(e),ww=(e,t)=>{let r=pt(e.inputs[0].dataType);e.compute(Pe(e.inputs[0],"Elu",n=>`elu_vf32(${n})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},$o=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,bw=e=>{let t=pt(e.inputs[0].dataType);e.compute(Pe(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,$o(t)))},vw=e=>{e.compute(Pe(e.inputs[0],"Exp","exp"))},_w=e=>{e.compute(Pe(e.inputs[0],"Floor","floor"))},$w=e=>{let t=pt(e.inputs[0].dataType);e.compute(Pe(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,$o(t)))},xw=(e,t)=>{let r=pt(e.inputs[0].dataType);e.compute(Pe(e.inputs[0],"LeakyRelu",n=>`select(leaky_relu_alpha_ * ${n}, ${n}, ${n} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},Tw=e=>{e.compute(Pe(e.inputs[0],"Not",t=>`!${t}`))},Sw=e=>{e.compute(Pe(e.inputs[0],"Neg",t=>`-${t}`))},Ew=e=>{e.compute(Pe(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},kw=e=>{let t=pt(e.inputs[0].dataType);e.compute(Pe(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},Iw=e=>{e.compute(Pe(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},Cw=e=>Ge(e),Aw=(e,t)=>{let r=pt(e.inputs[0].dataType);e.compute(Pe(e.inputs[0],"HardSigmoid",n=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${n} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},Ow=e=>{let t=pt(e.inputs[0].dataType);e.compute(Pe(e.inputs[0],"HardSwish",r=>`${r} * max(vec4<${t}>(0.0), min(vec4<${t}>(1.0), vec4<${t}>(${t}(1.0 / 6.0)) * ${r} + vec4<${t}>(0.5)))`))},zw=e=>{e.compute(Pe(e.inputs[0],"Sin","sin"))},Bw=e=>{e.compute(Pe(e.inputs[0],"Sinh","sinh"))},Rw=e=>{e.compute(Pe(e.inputs[0],"Sqrt","sqrt"))},Mw=e=>{e.compute(Pe(e.inputs[0],"Tan","tan"))},nd=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,Nw=e=>{e.compute(Pe(e.inputs[0],"Tanh",nd))},Kd=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${nd("v")};
}
`,Zd=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,Dw=e=>{let t=pt(e.inputs[0].dataType);e.compute(Pe(e.inputs[0],"FastGelu",Zd,Kd(t),void 0,e.inputs[0].dataType))},Uw=(e,t)=>{let r=pt(e.inputs[0].dataType);return e.compute(Pe(e.inputs[0],"ThresholdedRelu",n=>`select(vec4<${r}>(0.0), ${n}, ${n} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},Lw=e=>{e.compute(Pe(e.inputs[0],"Log","log"))},Th=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,Sh=e=>`quick_gelu_impl(${e})`,Pw=(e,t)=>{let r=pt(e.inputs[0].dataType);e.compute(Pe(e.inputs[0],"QuickGelu",Sh,Th(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),Eh,kh,Ww,W_=Q(()=>{"use strict";$e(),Te(),qp(),Eh=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},kh=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=K("input",e[0].dataType,e[0].dims,4),n=K("bias",e[0].dataType,[e[0].dims[2]],4),i=de("output",e[0].dataType,t,4),a=F.size(t)/4,s=ct(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)}}),getShaderSource:o=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${o.declareVariables(r,n,i)}

  ${$o(s)}

  ${o.mainStart()}
    ${o.guardAgainstOutOfBoundsWorkgroupSizes(a)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${i.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},Ww=e=>{Eh(e.inputs),e.compute(kh(e.inputs))}}),Ih,Ch,Jt,Gw,qw,Vw,Fw,Hw,jw,Kw,Zw,Yw,Qw,G_=Q(()=>{"use strict";ge(),$e(),Te(),Ih=(e,t,r,n,i,a,s,o,u,c,h,m)=>{let g,v;typeof o=="string"?g=v=(x,O)=>`${o}((${x}),(${O}))`:typeof o=="function"?g=v=o:(g=o.scalar,v=o.vector);let $=de("outputData",h,n.length,4),E=K("aData",u,t.length,4),A=K("bData",c,r.length,4),T;if(i)if(a){let x=F.size(t)===1,O=F.size(r)===1,B=t.length>0&&t[t.length-1]%4===0,M=r.length>0&&r[r.length-1]%4===0;x||O?T=$.setByOffset("global_idx",v(x?`${E.type.value}(${E.getByOffset("0")}.x)`:E.getByOffset("global_idx"),O?`${A.type.value}(${A.getByOffset("0")}.x)`:A.getByOffset("global_idx"))):T=`
            let outputIndices = ${$.offsetToIndices("global_idx * 4u")};
            let offsetA = ${E.broadcastedIndicesToOffset("outputIndices",$)};
            let offsetB = ${A.broadcastedIndicesToOffset("outputIndices",$)};
            ${$.setByOffset("global_idx",v(s||B?E.getByOffset("offsetA / 4u"):`${E.type.value}(${E.getByOffset("offsetA / 4u")}[offsetA % 4u])`,s||M?A.getByOffset("offsetB / 4u"):`${A.type.value}(${A.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else T=$.setByOffset("global_idx",v(E.getByOffset("global_idx"),A.getByOffset("global_idx")));else{if(!a)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let x=(O,B,M="")=>{let D=`aData[indexA${B}][componentA${B}]`,S=`bData[indexB${B}][componentB${B}]`;return`
            let outputIndices${B} = ${$.offsetToIndices(`global_idx * 4u + ${B}u`)};
            let offsetA${B} = ${E.broadcastedIndicesToOffset(`outputIndices${B}`,$)};
            let offsetB${B} = ${A.broadcastedIndicesToOffset(`outputIndices${B}`,$)};
            let indexA${B} = offsetA${B} / 4u;
            let indexB${B} = offsetB${B} / 4u;
            let componentA${B} = offsetA${B} % 4u;
            let componentB${B} = offsetB${B} % 4u;
            ${O}[${B}] = ${M}(${g(D,S)});
          `};h===9?T=`
            var data = vec4<u32>(0);
            ${x("data",0,"u32")}
            ${x("data",1,"u32")}
            ${x("data",2,"u32")}
            ${x("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:T=`
            ${x("outputData[global_idx]",0)}
            ${x("outputData[global_idx]",1)}
            ${x("outputData[global_idx]",2)}
            ${x("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(E,A,$)}

        ${m??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${T}
      }`},Ch=(e,t,r,n,i,a,s=r.dataType)=>{let o=r.dims.map(Number),u=n.dims.map(Number),c=!F.areEqual(o,u),h=o,m=F.size(o),g=!1,v=!1,$=[c];if(c){let E=ei.calcShape(o,u,!1);if(!E)throw new Error("Can't perform binary op on the given tensors");h=E.slice(),m=F.size(h);let A=F.size(o)===1,T=F.size(u)===1,x=o.length>0&&o[o.length-1]%4===0,O=u.length>0&&u[u.length-1]%4===0;$.push(A),$.push(T),$.push(x),$.push(O);let B=1;for(let M=1;M<h.length;M++){let D=o[o.length-M],S=u[u.length-M];if(D===S)B*=D;else break}B%4===0?(v=!0,g=!0):(A||T||x||O)&&(g=!0)}else g=!0;return $.push(g),{name:e,shaderCache:{hint:t+$.map(E=>E.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:E=>Ih(E,o,u,h,g,c,v,i,r.dataType,n.dataType,s,a),getRunData:()=>({outputs:[{dims:h,dataType:s}],dispatchGroup:{x:Math.ceil(m/64/4)},programUniforms:[{type:12,data:Math.ceil(F.size(h)/4)},...ce(o,u,h)]})}},Jt=(e,t,r,n,i,a)=>{e.compute(Ch(t,i??"",e.inputs[0],e.inputs[1],r,n,a))},Gw=e=>{Jt(e,"Add",(t,r)=>`${t}+${r}`)},qw=e=>{Jt(e,"Div",(t,r)=>`${t}/${r}`)},Vw=e=>{Jt(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},Fw=e=>{Jt(e,"Mul",(t,r)=>`${t}*${r}`)},Hw=e=>{let t=K("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;Jt(e,"Pow",{scalar:(r,n)=>`pow_custom(${r},${n})`,vector:(r,n)=>`pow_vector_custom(${r},${n})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},jw=e=>{Jt(e,"Sub",(t,r)=>`${t}-${r}`)},Kw=e=>{Jt(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},Zw=e=>{Jt(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},Yw=e=>{Jt(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},Qw=e=>{Jt(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),Ah,Oh,Xw,Jw,q_=Q(()=>{"use strict";ge(),$e(),et(),Te(),Ah=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,n=e[r],i=n.dataType,a=n.dims.length;e.forEach((s,o)=>{if(o!==r){if(s.dataType!==i)throw new Error("input tensors should be one type");if(s.dims.length!==a)throw new Error("input tensors should have the same shape");s.dims.forEach((u,c)=>{if(c!==t&&u!==n.dims[c])throw new Error("non concat dimensions must match")})}})},Oh=(e,t,r,n,i=0)=>{let a=e.reduce((T,x)=>T+F.size(x.dims),0),s=new Array(e.length),o=new Array(e.length),u=new Array(e.length),c=0,h=i,m=[],g=[],v=[{type:12,data:a}];for(let T=0;T<e.length;++T)s[T]=c,o[T]=h,c+=F.size(e[T].dims),h+=e[T].dims[t],g.push(e[T].dims.length),u[T]=K(`input${T}`,n,g[T]),m.push("rank"),v.push({type:12,data:s[T]}),v.push({type:12,data:o[T]});for(let T=0;T<e.length;++T)v.push(...ce(e[T].dims));v.push(...ce(r));let $=de("output",n,r.length),E=u.map((T,x)=>{let O=`
        let inputOffset = ${`global_idx - uniforms.inputOffset${x}`};
        var outputIndices = ${T.offsetToIndices("inputOffset")};
        ${$.indicesGet("outputIndices",t)} += uniforms.outputAxisOffset${x};
        ${$.setByIndices("outputIndices",T.getByOffset("inputOffset"))}`;return e.length===1?O:x===0?`if (inputIndex == 0u) {${O}}`:x===e.length-1?`else {${O}}`:`else if (inputIndex == ${x}u) {${O}}`}).join(`
`),A=T=>`

  ${(()=>{T.registerUniform("outputSize","u32");for(let x=0;x<e.length;x++)T.registerUniform(`inputOffset${x}`,"u32"),T.registerUniform(`outputAxisOffset${x}`,"u32");return T.declareVariables(...u,$)})()}

  fn calculateInputIndex(global_idx: u32) -> u32 {
    ${u.slice(1).map((x,O)=>`if (global_idx < uniforms.inputOffset${O+1}) {
      return ${O}u;
    }`).join(`
`)}
    return ${e.length-1}u;
  }

  ${T.mainStart()}
    ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    let inputIndex = calculateInputIndex(global_idx);
    ${E}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:r,dataType:n}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:v}),getShaderSource:A}},Xw=(e,t)=>{let r=e.inputs,n=r[0].dims,i=F.normalizeAxis(t.axis,n.length);Ah(r,i);let a=n.slice();a[i]=r.reduce((c,h)=>c+(h.dims.length>i?h.dims[i]:0),0);let s=r.filter(c=>F.size(c.dims)>0);if(s.length===0){e.output(0,a);return}let o=e.deviceLimits.maxStorageBuffersPerShaderStage-1,u=0;for(let c=0;c<s.length;c+=o){let h=s.slice(c,c+o);e.compute(Oh(h,i,a,r[0].dataType,u),{inputs:h,outputs:[0]}),u+=h.reduce((m,g)=>m+g.dims[i],0)}},Jw=e=>Ge({axis:e.axis})}),xn,Tn,Sn,Vp,In=Q(()=>{"use strict";ge(),$e(),xn=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},Tn=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},Sn=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},Vp=e=>{let t=(e==null?void 0:e.activation)||"";if(t==="HardSigmoid"){let[r,n]=(e==null?void 0:e.activation_params)||[.2,.5];return{activation:t,alpha:r,beta:n}}else if(t==="Clip"){let[r,n]=(e==null?void 0:e.activation_params)||[Ty,Sy];return{activation:t,clipMax:n,clipMin:r}}else if(t==="LeakyRelu"){let[r]=(e==null?void 0:e.activation_params)||[.01];return{activation:t,alpha:r}}return{activation:t}}}),gt,eb,Fp=Q(()=>{"use strict";gt=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},eb=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),tb,V_=Q(()=>{"use strict";tb=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),La,Hp,jp=Q(()=>{"use strict";ge(),$e(),Te(),In(),La=(e,t,r,n,i)=>{let a=n-r;return`
      ${Array.from({length:r}).map((s,o)=>`
      if (${pe(t.shape,o,t.rank)} != 1) {
        ${t.indicesSet(e,o,pe(i,o+a,n))}
      } else {
        ${t.indicesSet(e,o,0)}
      }`).join("")}
`},Hp=(e,t,r,n,i=!1,a)=>{let s=e[0].dims,o=e[1].dims,u=s[s.length-2],c=o[o.length-1],h=s[s.length-1],m=Je(c),g=Je(h),v=Je(u),$=F.size(r)/m/v,E=e.length>2,A=n?n.slice(0,-2):r.slice(0,-2),T=[F.size(A),u,c],x=[{type:12,data:$},{type:12,data:u},{type:12,data:c},{type:12,data:h}];Tn(t,x),x.push(...ce(A,s,o)),E&&x.push(...ce(e[2].dims)),x.push(...ce(T));let O=B=>{let M=Pp("batch_dims",e[0].dataType,A.length),D=K("a",e[0].dataType,s.length,g),S=K("b",e[1].dataType,o.length,m),k=de("output",e[0].dataType,T.length,m),G=ct(k.type.tensor),j=xn(t,k.type.value,G),J=[D,S],Y="";if(E){let ie=i?m:1;J.push(K("bias",e[2].dataType,e[2].dims.length,ie)),Y=`${i?`value += bias[col / ${ie}];`:`value += ${k.type.value}(bias[row + i]);`}`}let q=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];Sn(t,q);let N=()=>{let ie=`var a_data: ${D.type.value};`;for(let ue=0;ue<g;ue++)ie+=`
              let b_data${ue} = b[(b_offset + (k + ${ue}) * uniforms.N + col) / ${m}];`;for(let ue=0;ue<v;ue++){ie+=`a_data = a[(a_offset + (row + ${ue}) * uniforms.K + k) / ${g}];`;for(let le=0;le<g;le++)ie+=`
            values[${ue}] = fma(${S.type.value}(a_data${g===1?"":`[${le}]`}), b_data${le}, values[${ue}]);
`}return ie};return`
  ${B.registerUniforms(q).registerInternalVariables(M).declareVariables(...J,k)}
  ${B.mainStart()}
    ${B.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${m})) * ${m};
    var index1 = global_idx / (uniforms.N / ${m});
    let stride1 = uniforms.M / ${v};
    let row = (index1 % stride1) * ${v};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${M.offsetToIndices("batch")};`}

    var a_indices: ${D.type.indices};
    ${La("a_indices",D,D.rank-2,M.rank,"batch_indices")}
    ${D.indicesSet("a_indices",D.rank-2,0)}
    ${D.indicesSet("a_indices",D.rank-1,0)}
    let a_offset = ${D.indicesToOffset("a_indices")};

    var b_indices: ${S.type.indices};
    ${La("b_indices",S,S.rank-2,M.rank,"batch_indices")}
    ${S.indicesSet("b_indices",S.rank-2,0)}
    ${S.indicesSet("b_indices",S.rank-1,0)}
    let b_offset = ${S.indicesToOffset("b_indices")};
    var values: array<${k.type.value}, ${v}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${g}) {
      ${N()}
    }
    for (var i = 0u; i < ${v}u; i++) {
      var value = values[i];
      ${Y}
      ${j}
      let cur_indices = ${k.type.indices}(batch, row + i, col);
      let offset = ${k.indicesToOffset("cur_indices")};
      ${k.setByOffset(`offset / ${m}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${m};${g};${v};${i}`,inputDependencies:E?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil($/64)},programUniforms:x}),getShaderSource:O}}}),zh,Bh,Yd,id,Rh,Qd,Mh,Bo,Kp=Q(()=>{"use strict";ge(),$e(),Te(),In(),jp(),Fp(),zh=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,Bh=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,Yd=(e,t,r="f32",n,i=!1,a=32,s=!1,o=32)=>{let u=t[1]*e[1],c=t[0]*e[0],h=i?u:a,m=i?a:u,g=h/t[0],v=a/t[1];if(!((i&&g===4&&e[1]===4||!i&&(g===3||g===4))&&h%t[0]===0&&a%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${i} is true, innerElementSize ${g} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${g} must be 3 or 4.
  tileAWidth ${h} must be divisible by workgroupSize[0]${t[0]}. tileInner ${a} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${g}<${r}>, ${h/g}>, ${m}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${c/e[0]}>, ${a}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${g};
const tileInner = ${a};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${s?"0":"i32(globalId.z)"};
  ${n?`let batchIndices = ${n.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${u};

  let num_tiles = ${s?`${Math.ceil(o/a)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${s?`i32(globalId.z) * ${o}`:"0"};

  var acc: array<vec4<${r}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${v};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${zh(i,n)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${v}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${n?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${g===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${Bh(i,g)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},id=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,Rh=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",Qd=(e,t,r="f32",n,i=!1,a=32,s=!1,o=32,u=!1)=>{let c=e[1]*t[1],h=e[0]*t[0],m=i?c:a,g=i?a:c;if(!(g%t[1]===0&&m%t[0]===0&&a%t[1]===0))throw new Error(`tileAHight ${g} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${m} must be divisible by workgroupSize[0]${t[0]}, tileInner ${a} must be divisible by workgroupSize[1]${t[1]}`);let v=g/t[1],$=m/t[0],E=a/t[1],A=u?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${c};
    let globalColStart = i32(workgroupId.x) * ${h};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${g}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${m}; inputCol = inputCol + ${t[0]}) {
          ${id(i,n)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${a}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${h}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${n?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${r}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${i?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${c};

let tileRowA = i32(localId.y) * ${v};
let tileColA = i32(localId.x) * ${$};
let tileRowB = i32(localId.y) * ${E};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${v}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${$}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${id(i,n)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${E}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${n?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${r}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${Rh(i)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${r}, ${m}>, ${g}>;
  var<workgroup> mm_Bsub : array<array<${r}, ${h}>, ${a}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${a};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${s?"0":"i32(globalId.z)"};
    ${n?`let batchIndices = ${n.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${s?`${Math.ceil(o/a)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${s?`i32(globalId.z) * ${o}`:"0"};

    var acc : array<array<${r}, colPerThread>, rowPerThread>;
    ${A}
  }
`},Mh=(e,t,r,n,i=!1)=>{let[a,s,o,u]=n,c=ct(n[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${gt(e,c)} {
      var value = ${gt(e,c)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${s.type.indices};
        ${La("aIndices",s,s.rank-2,a.rank,"batchIndices")}
        ${s.indicesSet("aIndices",s.rank-2,"u32(row)")}
        ${s.indicesSet("aIndices",s.rank-1,"u32(colIn)")}
        value = ${s.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${gt(e,c)} {
      var value = ${gt(e,c)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${o.type.indices};
        ${La("bIndices",o,o.rank-2,a.rank,"batchIndices")}
        ${o.indicesSet("bIndices",o.rank-2,"u32(row)")}
        ${o.indicesSet("bIndices",o.rank-1,"u32(colIn)")}
        value = ${o.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${gt(e,c)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${i?"bias[colIn]":`${gt(e,c)}(bias[row])`};`:""}
        ${r}
        ${u.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},Bo=(e,t,r,n,i=!1,a)=>{let s=e[0].dims,o=e[1].dims,u=s.slice(0,-2),c=o.slice(0,-2),h=n?n.slice(0,-2):r.slice(0,-2),m=F.size(h),g=s[s.length-2],v=s[s.length-1],$=o[o.length-1],E=v%4===0&&$%4===0,A=g<=8?[4,1,1]:[4,4,1],T=[8,8,1],x=[Math.ceil($/T[0]/A[0]),Math.ceil(g/T[1]/A[1]),Math.ceil(m/T[2]/A[2])],O=E?4:1,B=[...u,g,v/O],M=B.length,D=[...c,v,$/O],S=D.length,k=[m,g,$/O],G=[{type:6,data:g},{type:6,data:$},{type:6,data:v}];Tn(t,G),G.push(...ce(h,B,D));let j=["rank","rank"],J=e.length>2;J&&(G.push(...ce(e[2].dims)),j.push("rank")),G.push(...ce(k));let Y=q=>{let N=h.length,ie=Pp("batchDims",e[0].dataType,N,1),ue=ct(e[0].dataType),le=K("a",e[0].dataType,M,O),ne=K("b",e[1].dataType,S,O),ae=de("result",e[0].dataType,k.length,O),Le=[le,ne];if(J){let Ae=i?O:1;Le.push(K("bias",e[2].dataType,e[2].dims.length,Ae))}let W=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];Sn(t,W);let re=ct(ae.type.tensor),oe=xn(t,ae.type.value,re),Z=Mh(O,J,oe,[ie,le,ne,ae],i);return`
  ${q.registerUniforms(W).registerInternalVariables(ie).declareVariables(...Le,ae)}
  ${Z}
  ${E?Yd(A,T,ue,ie):Qd(A,T,ue,ie)}
                   `};return{name:"MatMul",shaderCache:{hint:`${A};${t.activation};${E};${i}`,inputDependencies:j},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:x[0],y:x[1],z:x[2]},programUniforms:G}),getShaderSource:Y}}}),Nh,rb,F_=Q(()=>{"use strict";ge(),Sr(),Te(),In(),Fp(),V_(),Kp(),Nh=(e,t,r,n,i=!1,a,s=4,o=4,u=4,c="f32")=>{let h=G=>{switch(G){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${c}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${G} is not supported.`)}},m=G=>{switch(G){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${G} is not supported.`)}},g=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,v=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,$=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",E=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",A=e?"row":"col",T=e?"col":"row",x=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${A} / outWidth;
    let outCol = ${A} % outWidth;

    let WRow = ${T} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${T} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${T} % inChannels;
    var resData = ${gt(s,c)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${$} && xCol >= 0 && xCol < ${E}) {
      ${g}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${h(s)}
    }
    return resData;`,O=e?t&&n?`
    let col = colIn * ${s};
    ${x}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${x}
    }
    return ${gt(s,c)}(0.0);`:n&&r?`
    let col = colIn * ${s};
    ${x}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${x}
    }
    return ${gt(s,c)}(0.0);`,B=e?n&&r?m(o):`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${m(o)}
    }
    return ${gt(o,c)}(0.0);`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${m(o)}
    }
    return ${gt(o,c)}(0.0);`,M=gt(u,c),D=gt(e?s:o,c),S=gt(e?o:s,c),k=xn(a,M,c);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${D} {
      ${e?O:B}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${S} {
      ${e?B:O}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${M}) {
      let col = colIn * ${u};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${v}
      ${eb(i)}
      ${k}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},rb=(e,t,r,n,i,a,s,o,u)=>{let c=t.format==="NHWC",h=c?e[0].dims[3]:e[0].dims[1],m=r[0],g=c?r[2]:r[3],v=c?r[1]:r[2],$=c?r[3]:r[1],E=c&&(h%4===0||h%3===0)&&$%4===0,A=c?$:g*v,T=c?g*v:$,x=[8,8,1],O=n<=8?[4,1,1]:[4,4,1],B=[Math.ceil(A/x[0]/O[0]),Math.ceil(T/x[1]/O[1]),Math.ceil(m/x[2]/O[2])];Ue("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${B}`);let M=E?c&&h%4!==0?3:4:1,D=x[1]*O[1],S=x[0]*O[0],k=Math.max(x[0]*M,x[1]),G=n%D===0,j=i%S===0,J=a%k===0,Y=E?[M,4,4]:[1,1,1],q=[{type:6,data:n},{type:6,data:i},{type:6,data:a},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];Tn(t,q),q.push(...ce(e[0].dims,e[1].dims));let N=["rank","rank"];s&&(q.push(...ce(e[2].dims)),N.push("rank")),q.push(...ce(r));let ie=ue=>{let le=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];Sn(t,le);let ne=E?4:1,ae=ct(e[0].dataType),Le=`
      fn setOutputAtIndex(flatIndex : i32, value : ${E?`vec4<${ae}>`:ae}) {
        result[flatIndex] = ${E?`vec4<${ae}>`:ae}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${E?`vec4<${ae}>`:ae}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${E?"/ 4":""}, value);
      }`,W=K("x",e[0].dataType,e[0].dims.length,M===3?1:M),re=K("w",e[1].dataType,e[1].dims.length,ne),oe=[W,re],Z=de("result",e[0].dataType,r.length,ne);if(s){let Ae=K("bias",e[2].dataType,e[2].dims.length,ne);oe.push(Ae),Le+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${E?`vec4<${ae}>`:ae} {
          return bias[coords.${c?"w":"y"}${E?"/ 4":""}];
        }`}return`
        ${tb("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${ue.registerUniforms(le).declareVariables(...oe,Z)}
        ${Le}
        ${Nh(c,G,j,J,s,t,Y[0],Y[1],Y[2],ae)}
        ${E?Yd(O,x,ae,void 0,!c,k):Qd(O,x,ae,void 0,!c,k,!1,void 0,o)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${M};${E};${G};${j};${J};${D};${S};${k}`,inputDependencies:N},getRunData:()=>({outputs:[{dims:u?u(r):r,dataType:e[0].dataType}],dispatchGroup:{x:B[0],y:B[1],z:B[2]},programUniforms:q}),getShaderSource:ie}}}),Dh,ad,Ea,Uh,sd,Lh,nb,ib,H_=Q(()=>{"use strict";ge(),Sr(),$e(),Te(),In(),Fp(),Dh=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},ad=e=>typeof e=="number"?[e,e,e]:e,Ea=(e,t)=>t<=1?e:e+(e-1)*(t-1),Uh=(e,t,r,n=1)=>{let i=Ea(t,n);return Math.floor((e[0]*(r-1)-r+i)/2)},sd=(e,t,r,n,i)=>{i==null&&(i=Uh(e,t[0],n[0]));let a=[0,0,0,r];for(let s=0;s<3;s++)e[s]+2*i>=t[s]&&(a[s]=Math.trunc((e[s]-t[s]+2*i)/n[s]+1));return a},Lh=(e,t,r,n,i,a,s,o,u,c)=>{let h,m,g,v;if(e==="VALID"&&(e=0),typeof e=="number"){h={top:e,bottom:e,left:e,right:e,front:e,back:e};let $=sd([t,r,n,1],[o,u,c],1,[i,a,s],e);m=$[0],g=$[1],v=$[2]}else if(Array.isArray(e)){if(!e.every((E,A,T)=>E===T[0]))throw Error(`Unsupported padding parameter: ${e}`);h={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let $=sd([t,r,n,1],[o,u,c],1,[i,a,s],e[0]);m=$[0],g=$[1],v=$[2]}else if(e==="SAME_UPPER"){m=Math.ceil(t/i),g=Math.ceil(r/a),v=Math.ceil(n/s);let $=(m-1)*i+o-t,E=(g-1)*a+u-r,A=(v-1)*s+c-n,T=Math.floor($/2),x=$-T,O=Math.floor(E/2),B=E-O,M=Math.floor(A/2),D=A-M;h={top:O,bottom:B,left:M,right:D,front:T,back:x}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:h,outDepth:m,outHeight:g,outWidth:v}},nb=(e,t,r,n,i,a=!1,s="channelsLast")=>{let o,u,c,h,m;if(s==="channelsLast")[o,u,c,h,m]=e;else if(s==="channelsFirst")[o,m,u,c,h]=e;else throw new Error(`Unknown dataFormat ${s}`);let[g,,v,$,E]=t,[A,T,x]=ad(r),[O,B,M]=ad(n),D=Ea(v,O),S=Ea($,B),k=Ea(E,M),{padInfo:G,outDepth:j,outHeight:J,outWidth:Y}=Lh(i,u,c,h,A,T,x,D,S,k),q=a?g*m:g,N=[0,0,0,0,0];return s==="channelsFirst"?N=[o,q,j,J,Y]:s==="channelsLast"&&(N=[o,j,J,Y,q]),{batchSize:o,dataFormat:s,inDepth:u,inHeight:c,inWidth:h,inChannels:m,outDepth:j,outHeight:J,outWidth:Y,outChannels:q,padInfo:G,strideDepth:A,strideHeight:T,strideWidth:x,filterDepth:v,filterHeight:$,filterWidth:E,effectiveFilterDepth:D,effectiveFilterHeight:S,effectiveFilterWidth:k,dilationDepth:O,dilationHeight:B,dilationWidth:M,inShape:e,outShape:N,filterShape:t}},ib=(e,t,r,n,i,a)=>{let s=a==="channelsLast",o=s?e[0].dims[3]:e[0].dims[1],u=!1,c=[64,1,1],h={x:r.map((x,O)=>O)},m=[Math.ceil(Dh(h.x.map(x=>r[x]))/c[0]),1,1];Ue("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${m}`);let g=u?s&&o%4!==0?3:4:1,v=F.size(r),$=[{type:12,data:v},{type:12,data:n},{type:12,data:i},{type:12,data:t.strides},{type:12,data:t.dilations}];Tn(t,$),$.push(...ce(e[0].dims,e[1].dims));let E=["rank","rank"],A=e.length===3;A&&($.push(...ce(e[2].dims)),E.push("rank")),$.push(...ce(r));let T=x=>{let O=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:n.length},{name:"pads",type:"u32",length:i.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];Sn(t,O);let B=u?4:1,M=ct(e[0].dataType),D=K("x",e[0].dataType,e[0].dims.length,g===3?1:g),S=K("W",e[1].dataType,e[1].dims.length,B),k=[D,S],G=de("result",e[0].dataType,r.length,B),j="";if(A){let q=K("bias",e[2].dataType,e[2].dims.length,B);k.push(q),j+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${u?`vec4<${M}>`:M} {
          return bias[${s?pe("coords",4,5):pe("coords",1,5)}${u?"/ 4":""}];
        }`}let J=gt(g,M),Y=xn(t,J,M);return`
            ${j}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${M} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${D.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${M} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${S.getByIndices("aIndices")};
            }
          ${x.registerUniforms(O).declareVariables(...k,G)}
          ${x.mainStart()}
          ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${G.offsetToIndices("global_idx")};
              let batch = ${pe("coords",0,D.rank)};
              let d2 = ${s?pe("coords",D.rank-1,D.rank):pe("coords",1,D.rank)};
              let xFRCCorner = vec3<u32>(${s?pe("coords",1,D.rank):pe("coords",2,D.rank)},
              ${s?pe("coords",2,D.rank):pe("coords",3,D.rank)},
              ${s?pe("coords",3,D.rank):pe("coords",4,D.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${s?pe("uniforms.x_shape",1,D.rank):pe("uniforms.x_shape",2,D.rank)};
              let xShapeZ = ${s?pe("uniforms.x_shape",2,D.rank):pe("uniforms.x_shape",3,D.rank)};
              let xShapeW = ${s?pe("uniforms.x_shape",3,D.rank):pe("uniforms.x_shape",4,D.rank)};
              let xShapeU = ${s?pe("uniforms.x_shape",4,D.rank):pe("uniforms.x_shape",1,D.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = ${M}(0);
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${s?`let xValues = vec4<${M}>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<${M}>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<${M}>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${s?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${s?`let xValues = vec2<${M}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<${M}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<${M}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${s?`let xValues = vec3<${M}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<${M}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<${M}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${A?"value = value + getBiasByOutputCoords(coords)":""};
              ${Y}
              result[global_idx] = ${M}(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${s};${g};${A}`,inputDependencies:E},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:m[0],y:m[1],z:m[2]},programUniforms:$}),getShaderSource:T}}}),ab,sb,j_=Q(()=>{"use strict";ge(),$e(),Te(),In(),ab=(e,t,r,n)=>{let i=e.length>2,a=i?"value += b[output_channel];":"",s=e[0].dims,o=e[1].dims,u=t.format==="NHWC",c=u?r[3]:r[1],h=c/t.group,m=u&&h>=4?Je(c):1,g=F.size(r)/m,v=[{type:12,data:g},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:h}];Tn(t,v),v.push(...ce(s,[o[0],o[1],o[2],o[3]/m]));let $=i?["rank","rank","rank"]:["rank","rank"];v.push(...ce([r[0],r[1],r[2],r[3]/m]));let E=A=>{let T=de("output",e[0].dataType,r.length,m),x=ct(T.type.tensor),O=xn(t,T.type.value,x),B=K("x",e[0].dataType,s.length),M=K("w",e[1].dataType,o.length,m),D=[B,M];i&&D.push(K("b",e[2].dataType,e[2].dims,m));let S=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];Sn(t,S);let k=u?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${B.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${M.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${B.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${M.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${A.registerUniforms(S).declareVariables(...D,T)}

  ${A.mainStart()}
    ${A.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${T.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${u?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${u?1:2}], outputIndices[${u?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${m} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${u?2:1}];

    var value: ${T.type.value} = ${T.type.value}(0);
    ${k}
    ${a}
    ${O}
    ${T.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${m}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:v}),getShaderSource:E}},sb=(e,t,r,n)=>{let i=e.length>2,a=Je(r[3]),s=Je(r[2]),o=F.size(r)/a/s,u=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/a],c=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/a],h=[r[0],r[1],r[2],r[3]/a],m=[{type:12,data:o},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];Tn(t,m),m.push(...ce(u,c,h));let g=(s-1)*t.strides[1]+c[1],v=$=>{let E=de("output",e[0].dataType,h.length,a),A=ct(E.type.tensor),T=xn(t,E.type.value,A),x=K("x",e[0].dataType,u.length,a),O=K("w",e[1].dataType,c.length,a),B=[x,O];i&&B.push(K("b",e[2].dataType,e[2].dims,a));let M=i?"value += b[output_channel];":"",D=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return Sn(t,D),`
  ${$.registerUniforms(D).declareVariables(...B,E)}
  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${s}u;
    let col = (index1 % width1) * ${s}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${x.type.value}, ${g}>;
    var values: array<${E.type.value}, ${s}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${c[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${g}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${x.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${x.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${c[1]}; w_width++) {
          let w_val = ${O.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${s}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${s}u; i++) {
      var value = values[i];
      ${M}
      ${T}
      ${E.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${a};${s};${g};${c[0]};${c[1]}`,inputDependencies:i?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:m}),getShaderSource:v}}}),Ph,fo,Wh,ho,Xd,od,Gh,qh,Jd,K_=Q(()=>{"use strict";$e(),F_(),H_(),Kp(),j_(),In(),jp(),Ur(),Ph=(e,t,r,n,i,a)=>{let s=e[0],o=e.slice(a?1:2,a?3:4),u=o.length,c=t[0],h=t.slice(2).map((g,v)=>g+(g-1)*(r[v]-1)),m=o.map((g,v)=>g+n[v]+n[v+u]).map((g,v)=>Math.floor((g-h[v]+i[v])/i[v]));return m.splice(0,0,s),m.splice(a?3:1,0,c),m},fo=[2,3,1,0],Wh=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],n=e[1].dims[1]*t.group;if(r!==n)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let i=e[0].dims.length-2;if(t.dilations.length!==i)throw new Error(`dilations should be ${i}D`);if(t.strides.length!==i)throw new Error(`strides should be ${i}D`);if(t.pads.length!==i*2)throw new Error(`pads should be ${i*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},ho=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let a=2;a<t[1].dims.length;++a)r[a-2]===0&&(r[a-2]=t[1].dims[a]);let n=e.pads.slice();Oo.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,n,e.format==="NHWC",e.autoPad);let i=Object.assign({},e);return Object.assign(i,{kernelShape:r,pads:n}),i},Xd=e=>{let t=Vp(e),r=e.format,n=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],i=e.dilations,a=e.group,s=e.kernel_shape,o=e.pads,u=e.strides,c=e.w_is_const();return{autoPad:n,format:r,dilations:i,group:a,kernelShape:s,pads:o,strides:u,wIsConst:c,...t,cacheKey:`${e.format};${t.activation};`}},od=(e,t,r,n)=>{let i=r.format==="NHWC",a=Ph(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,i);if(r.group!==1){let D=[t[0]];if(i){let S=e.kernelCustomData.wT??e.compute(Ut(t[1],fo),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=S),D.push(S)}else D.push(t[1]);t.length===3&&D.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&i&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(sb(D,r,a,n),{inputs:D}):e.compute(ab(D,r,a,n),{inputs:D});return}let s=t.length===3,o=t[0].dims[i?1:2],u=t[0].dims[i?2:3],c=t[0].dims[i?3:1],h=t[1].dims[2],m=t[1].dims[3],g=a[i?1:2],v=a[i?2:3],$=a[i?3:1],E=i&&h===o&&m===u&&r.pads[0]===0&&r.pads[1]===0;if(E||h===1&&m===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let D=a[0],S,k,G,j=[];if(i){let q=e.kernelCustomData.wT??e.compute(Ut(t[1],fo),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=q),E){let N=o*u*c;S=t[0].reshape([1,D,N]),k=q.reshape([1,N,$]),G=[1,D,$]}else S=t[0].reshape([D,o*u,c]),k=q.reshape([1,c,$]),G=[D,g*v,$];j.push(S),j.push(k)}else S=t[0].reshape([D,c,o*u]),k=t[1].reshape([1,$,c]),G=[D,$,g*v],j.push(k),j.push(S);s&&j.push(t[2]);let J=G[2],Y=j[0].dims[j[0].dims.length-1];J<8&&Y<8?e.compute(Hp(j,r,a,G,i,n),{inputs:j}):e.compute(Bo(j,r,a,G,i,n),{inputs:j});return}let A=!0,T=e.kernelCustomData.wT??e.compute(Ut(t[1],fo),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=T);let x=[t[0],T];s&&x.push(t[2]);let O=i?g*v:$,B=i?$:g*v,M=h*m*c;e.compute(rb(x,r,a,O,B,M,s,A,n),{inputs:x})},Gh=(e,t)=>{let r=t.format==="NHWC",n=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&n.push(e.inputs[2]);let i=[0,t.pads[0],0,t.pads[1]],a=[1].concat(t.strides),s=[1].concat(t.dilations),o=[1].concat(t.kernelShape),u=ho({...t,pads:i,strides:a,dilations:s,kernelShape:o},n);od(e,n,u,c=>r?[c[0],c[2],c[3]]:[c[0],c[1],c[3]])},qh=(e,t,r)=>{let n=r.format==="NHWC"?"channelsLast":"channelsFirst",i=ho(r,t),a=r.autoPad==="NOTSET"?r.pads:r.autoPad,s=nb(t[0].dims,t[1].dims,r.strides,r.dilations,a,!1,n);e.compute(ib(t,i,s.outShape,[s.filterDepth,s.filterHeight,s.filterWidth],[s.padInfo.front,s.padInfo.top,s.padInfo.left],n))},Jd=(e,t)=>{if(Wh(e.inputs,t),e.inputs[0].dims.length===3)Gh(e,t);else if(e.inputs[0].dims.length===5)qh(e,e.inputs,t);else{let r=ho(t,e.inputs);od(e,e.inputs,r)}}}),ob,Z_=Q(()=>{"use strict";ge(),Sr(),$e(),Te(),ob=(e,t,r)=>{let n=e.length>2,i=t.outputShape,a=t.format==="NHWC",s=t.group,o=e[1].dims,u=o[2]/s,c=o[3],h=a?Je(u):1,m=a&&c===1&&u>=4,g=m?Math.floor(u/4)*4:Math.floor(u/h)*h,v=u-g,$=a?Je(c):1,E=a?c===1?h:$:1,A=F.size(i)/$,T=[Math.ceil(A/64),1,1];Ue("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${T}`);let x=["rank","rank"],O=[t.strides[0],t.strides[1]],B=[t.kernelShape[a?1:2],t.kernelShape[a?2:3]],M=[t.dilations[0],t.dilations[1]],D=[B[0]+(t.dilations[0]<=1?0:(t.kernelShape[a?1:2]-1)*(t.dilations[0]-1)),B[1]+(t.dilations[1]<=1?0:(t.kernelShape[a?2:3]-1)*(t.dilations[1]-1))],S=[D[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),D[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],k=[{type:12,data:A},{type:12,data:O},{type:12,data:B},{type:12,data:M},{type:12,data:D},{type:6,data:S},{type:12,data:g},{type:12,data:u},{type:12,data:c},...ce(e[0].dims,e[1].dims)];n&&(k.push(...ce(e[2].dims)),x.push("rank")),k.push(...ce(i));let G=j=>{let J=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:O.length},{name:"filter_dims",type:"u32",length:B.length},{name:"dilations",type:"u32",length:B.length},{name:"effective_filter_dims",type:"u32",length:D.length},{name:"pads",type:"i32",length:S.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],Y=ct(e[0].dataType),q=a?1:2,N=a?2:3,ie=a?3:1,ue=K("W",e[1].dataType,e[1].dims.length,E),le=K("Dy",e[0].dataType,e[0].dims.length,h),ne=[le,ue];n&&ne.push(K("bias",e[2].dataType,[i[ie]].length,$));let ae=de("result",e[0].dataType,i.length,$),Le=()=>{let oe="";if(m)h===4?oe+=`
        let xValue = ${le.getByOffset("x_offset")};
        let wValue = ${ue.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:h===2?oe+=`
          dotProd = dotProd + dot(vec4<${Y}>(${le.getByOffset("x_offset")}, ${le.getByOffset("x_offset + 1u")}), vec4<${Y}>(${ue.getByOffset("w_offset")}, ${ue.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:h===1&&(oe+=`
          dotProd = dotProd + dot(vec4<${Y}>(${le.getByOffset("x_offset")}, ${le.getByOffset("x_offset + 1u")}, ${le.getByOffset("x_offset + 2u")}, ${le.getByOffset("x_offset + 3u")}), vec4<${Y}>(${ue.getByOffset("w_offset")}, ${ue.getByOffset("w_offset + 1u")}, ${ue.getByOffset("w_offset + 2u")}, ${ue.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(oe+=`
                  let xValue = ${a?le.getByOffset(`${le.indicesToOffset(`${le.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${h}`):le.get("batch","inputChannel","idyR","idyC")};
        `,h===1)oe+=`
          let w_offset = ${ue.indicesToOffset(`${ue.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${ue.getByOffset(`w_offset / ${E}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let Z=0;Z<h;Z++)oe+=`
            let wValue${Z} = ${ue.getByOffset(`${ue.indicesToOffset(`${ue.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${Z}, wOutChannel)`)} / ${E}`)};
            dotProd = dotProd + xValue[${Z}] * wValue${Z};`;return oe},W=()=>{if(v===0)return"";if(!m)throw new Error(`packInputAs4 ${m} is not true.`);let oe="";if(h===1){oe+="dotProd = dotProd";for(let Z=0;Z<v;Z++)oe+=`
            + ${le.getByOffset(`x_offset + ${Z}`)} * ${ue.getByOffset(`w_offset + ${Z}`)}`;oe+=";"}else if(h===2){if(v!==2)throw new Error(`Invalid inputChannelsRemainder ${v}.`);oe+=`
          let xValue = ${le.getByOffset("x_offset")};
          let wValue = ${ue.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return oe},re=`
            let outputIndices = ${ae.offsetToIndices(`global_idx * ${$}`)};
            let batch = ${ae.indicesGet("outputIndices",0)};
            let d1 = ${ae.indicesGet("outputIndices",ie)};
            let r = ${ae.indicesGet("outputIndices",q)};
            let c = ${ae.indicesGet("outputIndices",N)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${ae.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${Y}(dyRCorner) + ${Y}(wR)) / ${Y}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${Y}(uniforms.Dy_shape[${q}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${Y}(dyCCorner) + ${Y}(wC)) / ${Y}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${Y}(uniforms.Dy_shape[${N}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${m?`
                var x_offset = ${le.indicesToOffset(`${le.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${h};
                var w_offset = ${ue.indicesToOffset(`${ue.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${E};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${m?4:h}) {
                  ${Le()}
                  inputChannel = inputChannel + ${m?4:h};
                }
                ${W()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${n?` + bias[d1 / ${$}]`:""};
            ${ae.setByOffset("global_idx","value")};
          `;return`
    ${j.registerUniforms(J).declareVariables(...ne,ae)}
      ${j.mainStart()}
      ${j.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${re}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${h}${E}${$}${m}${v}`,inputDependencies:x},getRunData:()=>({dispatchGroup:{x:T[0],y:T[1],z:T[2]},outputs:[{dims:r?r(i):i,dataType:e[0].dataType}],programUniforms:k}),getShaderSource:G}}}),Vh,Fh,Hh,ud,ub,jh,ld,Kh,lb,Y_=Q(()=>{"use strict";Z_(),In(),Ur(),Vh=(e,t,r,n,i,a)=>(e-1)*t+r+(n-1)*i+1-a,Fh=(e,t,r,n,i)=>{let a=Math.floor(e/2);t==="SAME_UPPER"?(r[n]=a,r[i]=e-a):t==="SAME_LOWER"&&(r[n]=e-a,r[i]=a)},Hh=(e,t,r,n,i,a,s,o,u,c)=>{let h=e.length-2,m=c.length===0;u.length<h&&u.push(...Array(h-u.length).fill(0));let g=e[0],v=t[o?3:1]*i;for(let $=0,E=e.length-h-(o?1:0);$<h;++$,++E){let A=e[E],T=m?A*s[$]:c[$],x=Vh(A,s[$],a[$],t[E],r[$],T);Fh(x,n,a,$,$+h),m&&c.push(s[$]*(A-1)+u[$]+(t[E]-1)*r[$]+1-a[$]-a[$+h])}c.splice(0,0,g),c.splice(o?3:1,0,v)},ud=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((m,g)=>m*g,1)===0){r.length=0;for(let m=2;m<t[1].dims.length;++m)r.push(t[1].dims[m])}let n=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(n?3:1,0,t[1].dims[1]);let i=e.pads.slice(),a=e.outputShape.slice(),s=e.outputPadding.slice(),o=t[0].dims,u=e.dilations.slice();if(u.reduce((m,g)=>m+g,0)===0){let m=t[0].dims.length-2;u=new Array(m).fill(1)}let c=e.strides.slice();if(c.reduce((m,g)=>m+g,0)===0){let m=t[0].dims.length-2;c=new Array(m).fill(1)}Hh(o,r,u,e.autoPad,e.group,i,c,n,s,a);let h=Object.assign({},e);return Object.assign(h,{kernelShape:r,pads:i,outputPadding:s,outputShape:a,dilations:u,strides:c}),h},ub=e=>{let t=Vp(e),r=e.format,n=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],i=e.dilations,a=e.group??1,s=e.kernelShape,o=e.pads,u=e.strides,c=e.wIsConst(),h=e.outputPadding,m=e.outputShape;return{autoPad:n,format:r,dilations:i,group:a,kernelShape:s,outputPadding:h,outputShape:m,pads:o,strides:u,wIsConst:c,...t,cacheKey:`${e.format};${t.activation};`}},jh=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],n=e[1].dims[0];if(r!==n)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let i=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==i))throw new Error("invalid bias");let a=e[0].dims.length-2;if(t.dilations.reduce((s,o)=>s+o,0)>0&&t.dilations.length!==a)throw new Error(`dilations should be ${a}D`);if(t.strides.reduce((s,o)=>s+o,0)>0&&t.strides.length!==a)throw new Error(`strides should be ${a}D`);if(t.pads.reduce((s,o)=>s+o,0)>0&&t.pads.length!==a*2)throw new Error(`pads should be ${a*2}D`);if(t.outputPadding.length!==a&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${a}D`);if(t.kernelShape.reduce((s,o)=>s+o,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},ld=(e,t,r,n)=>{let i=e.kernelCustomData.wT??e.compute(Ut(t[1],[2,3,0,1]),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=i);let a=[t[0],i];t.length===3&&a.push(t[2]),e.compute(ob(a,r,n),{inputs:a})},Kh=(e,t)=>{let r=t.format==="NHWC",n=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&n.push(e.inputs[2]);let i=t.kernelShape;(i.length===0||i[0]===0)&&(i=[e.inputs[1].dims[2]]);let a=t.dilations;(a.length===0||a[0]===0)&&(a=[1]);let s=t.strides;(s.length===0||s[0]===0)&&(s=[1]);let o=t.pads;o.length===0&&(o=[0,0]),o=[0,o[0],0,o[1]],s=[1].concat(s),a=[1].concat(a),i=[1].concat(i);let u=t.outputPadding;u=[0].concat(u);let c=ud({...t,pads:o,strides:s,dilations:a,kernelShape:i,outputPadding:u},n);ld(e,n,c,h=>r?[h[0],h[2],h[3]]:[h[0],h[1],h[3]])},lb=(e,t)=>{if(jh(e.inputs,t),e.inputs[0].dims.length===3)Kh(e,t);else{let r=ud(t,e.inputs);ld(e,e.inputs,r)}}}),Zh,db,pb,Q_=Q(()=>{"use strict";ge(),$e(),et(),Te(),Zh=(e,t,r,n)=>{let i=F.size(t),a=t.length,s=K("input",e,a),o=de("output",e,a),u=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),c=F.normalizeAxis(u,a),h=m=>{let g=` i32(${s.indicesGet("inputIndices","uniforms.axis")}) `,v=pe("uniforms.input_shape","uniforms.axis",a),$=n.reverse?g+(n.exclusive?" + 1":""):"0",E=n.reverse?v:g+(n.exclusive?"":" + 1");return`
                ${m.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(s,o)}
                ${m.mainStart()}
                  ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${o.offsetToIndices("global_idx")};
                  var sum = ${o.type.value}(0);
                  let first : i32 = ${$};
                  let last : i32 = ${E};
                  for (var i : i32 = first; i < last; i++) {
                    ${s.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${s.getByIndices("inputIndices")};
                  }
                  ${o.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:n.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:[{type:12,data:i},{type:12,data:c},...ce(t,t)]}),getShaderSource:h}},db=(e,t)=>{let r=e.inputs[0].dims,n=e.inputs[0].dataType,i=e.inputs[1];e.compute(Zh(n,r,i,t),{inputs:[0]})},pb=e=>{let t=e.exclusive===1,r=e.reverse===1;return Ge({exclusive:t,reverse:r})}}),Yh,Qh,Xh,cb,fb,X_=Q(()=>{"use strict";ge(),$e(),et(),Te(),Yh=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},Qh=(e,t,r,n)=>{let i=[];i.push(`fn perm(i: ${n.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let a=0;a<t;++a)i.push(r.indicesSet("a",e[a],`i[${a}]`));return i.push("return a;}"),i.join(`
`)},Xh=(e,t)=>{let r,n,i,a,s,o,u=t.format==="NHWC",c=t.blocksize,h=t.mode==="DCR";u?([r,n,i,a]=e.dims,s=h?[r,n,i,c,c,a/c**2]:[r,n,i,a/c**2,c,c],o=h?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,n,i,a]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],s=h?[r,c,c,a/c**2,n,i]:[r,a/c**2,c,c,n,i],o=h?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let m=e.reshape(s),g=m.dims.length,v=e.dataType,$=K("a",v,g),E=de("output",v,g),A=T=>`
  ${T.registerUniform("output_size","u32").declareVariables($,E)}

  ${Qh(o,g,$,E)}

  ${T.mainStart()}
    ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${E.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${E.setByOffset("global_idx",$.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:T=>{let x=u?[r,n*c,i*c,a/c**2]:[r,a/c**2,n*c,i*c],O=F.size(x),B=m.dims,M=F.sortBasedOnPerm(B,o);return{outputs:[{dims:x,dataType:T[0].dataType}],dispatchGroup:{x:Math.ceil(O/64)},programUniforms:[{type:12,data:O},...ce(B,M)]}},getShaderSource:A}},cb=(e,t)=>{Yh(e.inputs),e.compute(Xh(e.inputs[0],t))},fb=e=>Ge({blocksize:e.blocksize,mode:e.mode,format:e.format})}),$r,ka,mo,dd,Ir,Jh,em,tm,pd,cd,fd,rm,nm,hd,im,hb,mb,J_=Q(()=>{"use strict";ge(),$e(),et(),Te(),$r=256,ka=512,mo=2*Math.PI,dd=e=>{let t=[],r=e;for(let n of[4,2,3,5])for(;r%n===0;)t.push(n),r/=n;return r===1?t:void 0},Ir=e=>{let t=e.toPrecision(9);return/[.eE]/.test(t)?t:`${t}.0`},Jh=(e,t,r,n,i)=>{let a=r/e,s=ka-n,o=c=>`smem[${s}u + base + ${c*t}u]`,u=`  for (var t = local_idx; t < ${a}u; t += ${$r}u) {
`;u+=`    let twiddleIndex = t % ${t}u;
    let angleUnit = f32(twiddleIndex);
`,u+=`    var leg: array<vec2<f32>, 5>;
`;for(let c=0;c<e;c++){let h=`${n}u + t + ${c*a}u`;if(c===0)u+=`    leg[0] = smem[${h}];
`;else{let m=i*mo*c/(e*t);u+=`    { let a = ${Ir(m)} * angleUnit; leg[${c}] = cmul(smem[${h}], vec2<f32>(cos(a), sin(a))); }
`}}if(u+=`    let base = (t / ${t}u) * ${t*e}u + twiddleIndex;
`,e===2)u+=`    ${o(0)} = leg[0] + leg[1];
    ${o(1)} = leg[0] - leg[1];
`;else if(e===4){let c=i<0?"vec2<f32>(oddDiff.y, -oddDiff.x)":"vec2<f32>(-oddDiff.y, oddDiff.x)";u+=`    let evenSum = leg[0] + leg[2]; let evenDiff = leg[0] - leg[2];
`,u+=`    let oddSum = leg[1] + leg[3]; let oddDiff = leg[1] - leg[3];
`,u+=`    let oddRot = ${c};
`,u+=`    ${o(0)} = evenSum + oddSum;
    ${o(1)} = evenDiff + oddRot;
`,u+=`    ${o(2)} = evenSum - oddSum;
    ${o(3)} = evenDiff - oddRot;
`}else for(let c=0;c<e;c++){let h=["leg[0]"];for(let m=1;m<e;m++){let g=i*mo*(m*c)/e,v=Ir(Math.cos(g)),$=Ir(Math.sin(g));h.push(`vec2<f32>(leg[${m}].x*${v} - leg[${m}].y*${$}, leg[${m}].x*${$} + leg[${m}].y*${v})`)}u+=`    ${o(c)} = ${h.join(" + ")};
`}return`${u}  }
  workgroupBarrier();
`},em=(e,t,r)=>{let n="",i=1,a=0;for(let s of e)n+=Jh(s,i,t,a,r),i*=s,a=ka-a;return{code:n,resultOffset:a}},tm=(e,t,r,n,i)=>{let a=e.dims,s=a.length,o=a[s-1],u=a[t],c=r&&n?(u-1)*2:u;i!==void 0&&(c=i);let h=r&&n?1:2,m=n&&!r?Math.floor(c/2)+1:c,g=a.slice();g[t]=m,g[s-1]=h;let v=1;for(let E=t+1;E<s-1;E++)v*=a[E];let $=F.size(a)/o/u;return{dataType:e.dataType,outputDims:g,length:c,signalLength:u,inner:v,batch:$,inputComponents:o,outputComponents:h,outputLength:m,inverse:r,onesided:n}},pd=(e,t)=>[t,e.length,e.inputComponents,e.outputComponents,e.inverse,e.onesided].join(";"),cd=e=>[{type:12,data:e.batch},{type:12,data:e.signalLength},{type:12,data:e.inner},{type:12,data:e.outputLength}],fd=(e,t,r)=>e.registerUniform("batch","u32").registerUniform("signalLength","u32").registerUniform("inner","u32").registerUniform("outputLength","u32").declareVariables(t,r),rm=e=>{let{dataType:t,length:r,inputComponents:n,outputComponents:i,inverse:a,onesided:s}=e,o=pt(t),u=a?1:-1,c=a?1/r:1,h=dd(r),m=g=>{let v=K("x",t,[1]),$=de("y",t,[1]),E=M=>{let D=`inBase + (${M}) * uniforms.inner * ${n}u`,S=`f32(${v.getByOffset(D)})`,k=n===2?`f32(${v.getByOffset(`${D} + 1u`)})`:"0.0";return`vec2<f32>(${S}, ${k})`},A;if(a&&s){let M=Math.floor(r/2)+1,D=r%2===0?`select(provided, provided - 1u, provided == ${M}u)`:"provided";A=`
    let provided = min(uniforms.signalLength, ${M}u);
    for (var i = local_idx; i < ${r}u; i += ${$r}u) {
      if (i < provided) { smem[i] = ${E("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();
    for (var k = local_idx + 1u; k < ${D}; k += ${$r}u) {
      let h = smem[k];
      smem[${r}u - k] = vec2<f32>(h.x, -h.y);
    }
    workgroupBarrier();`}else A=`
    let loadCount = min(uniforms.signalLength, ${r}u);
    for (var i = local_idx; i < ${r}u; i += ${$r}u) {
      if (i < loadCount) { smem[i] = ${E("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();`;let{code:T,resultOffset:x}=em(h,r,u),O=c===1?`smem[${x}u + i]`:`smem[${x}u + i] * ${Ir(c)}`,B=i===2?$.setByOffset("off + 1u",`${o}(v.y)`):"";return`
  ${fd(g,v,$)}
  var<workgroup> smem: array<vec2<f32>, ${2*ka}>;
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${g.mainStart($r)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${n}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${i}u;
    ${A}
${T}    for (var i = local_idx; i < uniforms.outputLength; i += ${$r}u) {
      let v = ${O};
      let off = outBase + i * uniforms.inner * ${i}u;
      ${$.setByOffset("off",`${o}(v.x)`)}
      ${B}
    }
  }`};return{name:"DFT",shaderCache:{hint:pd(e,"fft"),inputDependencies:["type"]},getShaderSource:m,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:cd(e),dispatchGroup:{x:e.batch}})}},nm=e=>{let{dataType:t,length:r,inputComponents:n,outputComponents:i,inverse:a,onesided:s}=e,o=pt(t),u=a?1:-1,c=a?1/r:1,h=m=>{let g=K("x",t,[1]),v=de("y",t,[1]),$=O=>{let B=`inBase + (${O}) * uniforms.inner * ${n}u`,M=`f32(${g.getByOffset(B)})`,D=n===2?`f32(${g.getByOffset(`${B} + 1u`)})`:"0.0";return`vec2<f32>(${M}, ${D})`},E=a&&s?`fn spectrum(inBase: u32, k: u32) -> vec2<f32> {
    let provided = min(uniforms.signalLength, ${Math.floor(r/2)+1}u);
    if (k < provided) { return ${$("k")}; }
    let m = ${r}u - k;
    if (m < provided) {
      let h = ${$("m")};
      return vec2<f32>(h.x, -h.y);
    }
    return vec2<f32>(0.0, 0.0);
  }`:`fn spectrum(inBase: u32, n: u32) -> vec2<f32> {
    if (n < uniforms.signalLength) { return ${$("n")}; }
    return vec2<f32>(0.0, 0.0);
  }`,A=`
      let angle = ${Ir(u*mo)} * f32(knMod) / ${Ir(r)};
      acc += cmul(spectrum(inBase, n), vec2<f32>(cos(angle), sin(angle)));
      knMod += k;
      if (knMod >= ${r}u) { knMod -= ${r}u; }`,T=i===2?v.setByOffset("off + 1u",`${o}(v.y)`):"",x=c===1?"acc":`acc * ${Ir(c)}`;return`
  ${fd(m,g,v)}
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${E}
  ${m.mainStart($r)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${n}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${i}u;
    for (var k = local_idx; k < uniforms.outputLength; k += ${$r}u) {
      var acc = vec2<f32>(0.0, 0.0);
      var knMod = 0u;
      for (var n = 0u; n < ${r}u; n++) {${A}
      }
      let v = ${x};
      let off = outBase + k * uniforms.inner * ${i}u;
      ${v.setByOffset("off",`${o}(v.x)`)}
      ${T}
    }
  }`};return{name:"DFT",shaderCache:{hint:pd(e,"direct"),inputDependencies:["type"]},getShaderSource:h,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:cd(e),dispatchGroup:{x:e.batch}})}},hd=e=>{if(!e||e.dataType===0)return;if(F.size(e.dims)!==1)throw new Error("DFT optional scalar inputs must have exactly 1 element.");if(e.dataType===6)return e.getInt32Array()[0];let t=Number(e.getBigInt64Array()[0]);if(!Number.isSafeInteger(t))throw new Error("DFT optional scalar inputs are out of JavaScript safe integer range.");return t},im=e=>{if(!e||e.length<1)throw new Error("DFT requires at least 1 input.");let t=e[0].dims;if(t.length<2)throw new Error("DFT input must have at least 2 dimensions.");let r=t[t.length-1];if(r!==1&&r!==2)throw new Error("DFT input's innermost dimension must be 1 (real) or 2 (complex).")},hb=(e,t)=>{im(e.inputs);let r=e.inputs[0],n=r.dims.length,i=t.inverse!==0,a=t.onesided!==0,s=hd(e.inputs[1]);if(s!==void 0&&s<=0)throw new Error("dft_length must be greater than zero.");let o=F.normalizeAxis(hd(e.inputs[2])??t.axis,n);if(o===n-1)throw new Error("DFT axis must refer to a signal dimension, not the innermost (real/imaginary) dimension.");if(i&&a&&r.dims[n-1]!==2)throw new Error("Inverse one-sided DFT (IRFFT) requires complex-valued input (innermost dimension 2).");let u=tm(r,o,i,a,s);if(u.length<=0)throw new Error(`Invalid DFT length: ${u.length}`);let c=u.length<=ka&&dd(u.length)!==void 0?rm(u):nm(u);e.compute(c,{inputs:[0]})},mb=e=>Ge({axis:e.axis??1,inverse:e.inverse??0,onesided:e.onesided??0})}),go,Ia,md,am,sm,om,um,gd,lm,gb,yb,e$=Q(()=>{"use strict";ge(),$e(),et(),Te(),go="[a-zA-Z]|\\.\\.\\.",Ia="("+go+")+",md="^"+Ia+"$",am="("+Ia+",)*"+Ia,sm="^"+am+"$",om=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},um=class{constructor(e,t){var i;this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,n]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(sm)))throw new Error("Invalid LHS term");if(r.split(",").forEach((a,s)=>{let o=e[s].dims.slice();if(!a.match(RegExp(md)))throw new Error("Invalid LHS term");let u=this.processTerm(a,!0,o,s);this.lhs.push(u)}),n==="")n+=[...this.symbolToInfo.entries()].filter(([a,s])=>s.count===1||a==="...").map(([a])=>a).join("");else if(!n.match(RegExp(Ia)))throw new Error("Invalid RHS");(i=n.match(RegExp(go,"g")))==null||i.forEach(a=>{if(a==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let s=this.symbolToInfo.get(a);if(s===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(s.dimValue)}}),this.rhs=this.processTerm(n,!1,this.outputDims)}addSymbol(e,t,r){let n=this.symbolToInfo.get(e);if(n!==void 0){if(n.dimValue!==t&&n.count!==1)throw new Error("Dimension mismatch");n.count++,n.inputIndices.push(r)}else n={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,n)}processTerm(e,t,r,n=-1){let i=r.length,a=!1,s=[],o=0;if(!e.match(RegExp(md))&&!t&&e!=="")throw new Error("Invalid LHS term");let u=e.match(RegExp(go,"g")),c=new om(n);return u==null||u.forEach((h,m)=>{if(h==="..."){if(a)throw new Error("Only one ellipsis is allowed per input term");a=!0;let g=i-u.length+1;if(g<0)throw new Error("Ellipsis out of bounds");if(s=r.slice(o,o+g),this.hasEllipsis){if(this.ellipsisDims.length!==s.length||this.ellipsisDims.toString()!==s.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=s;else throw new Error("Ellipsis must be specified in the LHS");for(let v=0;v<s.length;v++){let $=String.fromCharCode(48+v);c.addSymbol($,m+v),this.addSymbol($,r[o++],n)}}else c.addSymbol(h,m+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(h,r[o++],n)}),c}},gd=e=>e+"_max",lm=(e,t,r,n)=>{let i=e.map(c=>c.length).map((c,h)=>K(`input${h}`,t,c)),a=F.size(n),s=de("output",t,n.length),o=[...r.symbolToInfo.keys()].filter(c=>!r.rhs.symbolToIndices.has(c)),u=c=>{let h=[],m="var prod = 1.0;",g="var sum = 0.0;",v="sum += prod;",$=[],E=[],A=[],T=[],x=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((B,M)=>{var D;if(r.rhs.symbolToIndices.has(M)){let S=(D=r.rhs.symbolToIndices.get(M))==null?void 0:D[0];S!==void 0&&r.lhs.forEach((k,G)=>{if(B.inputIndices.includes(G)){let j=k.symbolToIndices.get(M);if(j===void 0)throw new Error("Invalid symbol error");j.forEach(J=>{h.push(`${i[G].indicesSet(`input${G}Indices`,J,s.indicesGet("outputIndices",S))}`)})}})}else r.lhs.forEach((S,k)=>{if(B.inputIndices.includes(k)){let G=S.symbolToIndices.get(M);if(G===void 0)throw new Error("Invalid symbol error");G.forEach(j=>{$.push(`${i[k].indicesSet(`input${k}Indices`,j,`${M}`)}`)}),T.push(`prod *= ${i[k].getByIndices(`input${k}Indices`)};`)}}),E.push(`for(var ${M}: u32 = 0; ${M} < uniforms.${gd(M)}; ${M}++) {`),A.push("}")});let O=x?[...h,`let sum = ${i.map((B,M)=>B.getByIndices(`input${M}Indices`)).join(" * ")};`]:[...h,g,...E,...$,m,...T,v,...A];return`
            ${c.registerUniforms(o.map(B=>({name:`${gd(B)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...i,s)}

            ${c.mainStart()}
            ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${s.offsetToIndices("global_idx")};
            ${i.map((B,M)=>`var input${M}Indices: ${i[M].type.indices};`).join(`
`)}
            ${O.join(`
`)};
            ${s.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let c=o.filter(m=>r.symbolToInfo.has(m)).map(m=>{var g;return{type:12,data:((g=r.symbolToInfo.get(m))==null?void 0:g.dimValue)||0}});c.push({type:12,data:a});let h=e.map((m,g)=>[...ce(m)]).reduce((m,g)=>m.concat(g),c);return h.push(...ce(n)),{outputs:[{dims:n,dataType:t}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:h}},getShaderSource:u}},gb=(e,t)=>{let r=new um(e.inputs,t.equation),n=r.outputDims,i=e.inputs.map((a,s)=>a.dims);e.compute(lm(i,e.inputs[0].dataType,r,n))},yb=e=>{let t=e.equation.replace(/\s+/g,"");return Ge({equation:t})}}),dm,yd,pm,cm,wb,t$=Q(()=>{"use strict";ge(),$e(),Te(),dm=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),n=r.length<t.length?0:r.length-t.length,i=t.length<r.length?0:t.length-r.length;for(;n<r.length&&i<t.length;++n,++i)if(r[n]!==t[i]&&r[n]!==1&&t[i]!==1)throw new Error("Expand requires shape to be broadcastable to input")},yd=(e,t)=>{let r=e.length-t.length,n=[];for(let i=0;i<r;++i)n.push(e[i]);for(let i=0;i<t.length;++i)n.push(t[i]===1?e[i+r]:t[i]);return n},pm=(e,t)=>e.length>t.length?yd(e,t):yd(t,e),cm=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),n=pm(t,r),i=e[0].dataType,a=i===9||F.size(t)===1,s=i===9||t.length>0&&t[t.length-1]%4===0?4:1,o=a||n.length>0&&n[n.length-1]%4===0?4:1,u=Math.ceil(F.size(n)/o),c=m=>{let g=K("input",i,t.length,s),v=de("output",i,n.length,o),$;if(i===9){let E=(A,T,x="")=>`
          let outputIndices${T} = ${v.offsetToIndices(`outputOffset + ${T}u`)};
          let offset${T} = ${g.broadcastedIndicesToOffset(`outputIndices${T}`,v)};
          let index${T} = offset${T} / 4u;
          let component${T} = offset${T} % 4u;
          ${A}[${T}] = ${x}(${g.getByOffset(`index${T}`)}[component${T}]);
        `;$=`
        let outputOffset = global_idx * ${o};
        var data = vec4<u32>(0);
        ${E("data",0,"u32")}
        ${E("data",1,"u32")}
        ${E("data",2,"u32")}
        ${E("data",3,"u32")}
        ${v.setByOffset("global_idx","data")}
      }`}else $=`
        let outputIndices = ${v.offsetToIndices(`global_idx * ${o}`)};
        let inputOffset = ${g.broadcastedIndicesToOffset("outputIndices",v)};
        let data = ${v.type.value}(${g.getByOffset(`inputOffset / ${s}`)});
        ${v.setByOffset("global_idx","data")}
      }`;return`
    ${m.registerUniform("vec_size","u32").declareVariables(g,v)}
    ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${$}`},h=[{type:12,data:u},...ce(t,n)];return{name:"Expand",shaderCache:{hint:`${n.length};${s}${o}`,inputDependencies:["rank"]},getShaderSource:c,getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:h})}},wb=e=>{dm(e.inputs),e.compute(cm(e.inputs),{inputs:[0]})}}),fm,bb,r$=Q(()=>{"use strict";ge(),$e(),Te(),qp(),fm=e=>{let t=e[0].dataType,r=F.size(e[0].dims),n=F.size(e[1].dims),i=n%4===0,a=s=>{let o=K("x",t,[1],4),u=K("bias",t,[1],4),c=de("y",t,[1],4),h=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],m=v=>`
      let bias${v}_offset: u32 = (global_idx * 4 + ${v}) % uniforms.bias_size;
      let bias${v} = ${u.getByOffset(`bias${v}_offset / 4`)}[bias${v}_offset % 4];`,g=i?`
      let bias = ${u.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${m(0)}${m(1)}${m(2)}${m(3)}
      let bias = ${o.type.value}(bias0, bias1, bias2, bias3);`;return`${s.registerUniforms(h).declareVariables(o,u,c)}

    ${Kd(pt(t))}

    ${s.mainStart(ti)}
      ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${o.getByOffset("global_idx")};
      ${g}
      let x_in = x + bias;
      ${c.setByOffset("global_idx",Zd("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${i}`,inputDependencies:["type","type"]},getShaderSource:a,getRunData:s=>({outputs:[{dims:s[0].dims,dataType:s[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:n}],dispatchGroup:{x:Math.ceil(r/ti/4)}})}},bb=e=>{e.inputs.length<2||F.size(e.inputs[1].dims)===0?Dw(e):e.compute(fm(e.inputs))}}),hm,mm,vb,_b,n$=Q(()=>{"use strict";ge(),$e(),et(),Te(),hm=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},mm=(e,t)=>{let r=e[0].dims,n=e[1].dims,i=r.length,a=F.normalizeAxis(t.axis,i),s=r.slice(0);s.splice(a,1,...n);let o=r[a],u=e[0].dataType===9?4:1,c=Math.ceil(F.size(s)/u),h=[{type:12,data:c},{type:6,data:o},{type:12,data:a},...ce(e[0].dims,e[1].dims,s)],m=g=>{let v=K("data",e[0].dataType,e[0].dims.length,u),$=K("inputIndices",e[1].dataType,e[1].dims.length),E=de("output",e[0].dataType,s.length,u),A=x=>{let O=n.length,B=`var indicesIndices${x}  = ${$.type.indices}(0);`;for(let M=0;M<O;M++)B+=`${O>1?`indicesIndices${x}[${M}]`:`indicesIndices${x}`} = ${s.length>1?`outputIndices${x}[uniforms.axis + ${M}]`:`outputIndices${x}`};`;B+=`
          var idx${x} = ${$.getByIndices(`indicesIndices${x}`)};
          if (idx${x} < 0) {
            idx${x} = idx${x} + uniforms.axisDimLimit;
          }
          var dataIndices${x} : ${v.type.indices};
        `;for(let M=0,D=0;M<i;M++)M===a?(B+=`${i>1?`dataIndices${x}[${M}]`:`dataIndices${x}`} = u32(idx${x});`,D+=O):(B+=`${i>1?`dataIndices${x}[${M}]`:`dataIndices${x}`} = ${s.length>1?`outputIndices${x}[${D}]`:`outputIndices${x}`};`,D++);return B},T;if(e[0].dataType===9){let x=(O,B,M="")=>`
          let outputIndices${B} = ${E.offsetToIndices(`outputOffset + ${B}u`)};
          ${A(B)};
          let offset${B} = ${v.indicesToOffset(`dataIndices${B}`)};
          let index${B} = offset${B} / 4u;
          let component${B} = offset${B} % 4u;
          ${O}[${B}] = ${M}(${v.getByOffset(`index${B}`)}[component${B}]);
        `;T=`
        let outputOffset = global_idx * ${u};
        var value = vec4<u32>(0);
        ${x("value",0,"u32")}
        ${x("value",1,"u32")}
        ${x("value",2,"u32")}
        ${x("value",3,"u32")}
        ${E.setByOffset("global_idx","value")}
      `}else T=`
      let outputIndices = ${E.offsetToIndices("global_idx")};
      ${A("")};
      let value = ${v.getByIndices("dataIndices")};
      ${E.setByOffset("global_idx","value")};
      `;return`
      ${g.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(v,$,E)}
      ${g.mainStart()}
        ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${T}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:s,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:h}),getShaderSource:m}},vb=e=>Ge({axis:e.axis}),_b=(e,t)=>{let r=e.inputs;hm(r),e.compute(mm(e.inputs,t))}}),gm,$b,xb,i$=Q(()=>{"use strict";ge(),$e(),Te(),gm=(e,t,r,n,i,a,s,o,u)=>{let c=[{type:12,data:a},{type:12,data:n},{type:12,data:i},{type:12,data:r},{type:12,data:s},{type:12,data:o},{type:12,data:u}],h=[a];c.push(...ce(t.dims,h));let m=g=>{let v=K("indices_data",t.dataType,t.dims.length),$=de("input_slice_offsets_data",12,1,1),E=[v,$],A=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:i.length},{name:"sizes_from_slice_dims_data",type:"u32",length:r.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${g.registerUniforms(A).declareVariables(...E)}
  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${i.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${r.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${i.length}_${r.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:h,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:c}),getShaderSource:m},{inputs:[t],outputs:[-1]})[0]},$b=(e,t)=>{let r=e.inputs,n=r[0].dims,i=r[0].dataType,a=r[1].dims,s=a[a.length-1],o=F.sizeToDimension(a,a.length-1),u=F.sizeFromDimension(n,t.batchDims+s),c=F.sizeToDimension(n,t.batchDims),h=F.sizeFromDimension(n,t.batchDims),m=o/c,g=new Array(s),v=u;for(let B=0;B<s;++B)g[s-1-B]=v,v*=n[t.batchDims+s-1-B];let $=gm(e,r[1],g,t.batchDims,n,o,m,h,s),E=t.batchDims+s;if(E>n.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let A=a.slice(0,-1).concat(n.slice(E)),T=F.size(A),x=[{type:12,data:T},{type:12,data:u},...ce(r[0].dims,$.dims,A)],O=B=>{let M=K("data",r[0].dataType,r[0].dims.length),D=K("slice_offsets",12,$.dims.length),S=de("output",r[0].dataType,A.length);return`
          ${B.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(M,D,S)}
            ${B.mainStart()}
            ${B.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:A,dataType:i}],dispatchGroup:{x:Math.ceil(T/64)},programUniforms:x}),getShaderSource:O},{inputs:[r[0],$]})},xb=e=>({batchDims:e.batch_dims,cacheKey:""})}),ym,wm,Tb,Sb,a$=Q(()=>{"use strict";ge(),$e(),et(),Te(),ym=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=F.normalizeAxis(t.quantizeAxis,e[0].dims.length),n=t.blockSize,i=e[0],a=e[2],s=e.length===4?e[3]:void 0;if(a.dims.length!==i.dims.length||!i.dims.map((o,u)=>u===r?Math.ceil(o/n)===a.dims[u]:o===a.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(s){if(s.dataType!==i.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(s.dims.length!==a.dims.length||!s.dims.map((o,u)=>o===a.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},wm=(e,t)=>{let r=e[0].dims,n=e[1].dims,i=r.length,a=F.normalizeAxis(t.gatherAxis,i),s=F.normalizeAxis(t.quantizeAxis,i),o=r.slice(0);o.splice(a,1,...n);let u=F.size(o),c=e[2].dataType,h=e[0].dataType===22,m=[{type:12,data:u},{type:12,data:s},{type:12,data:a},{type:12,data:t.blockSize},...ce(...e.map((v,$)=>v.dims),o)],g=v=>{let $=K("data",e[0].dataType,e[0].dims.length),E=K("inputIndices",e[1].dataType,e[1].dims.length),A=K("scales",e[2].dataType,e[2].dims.length),T=e.length>3?K("zeroPoint",e[3].dataType,e[3].dims.length):void 0,x=de("output",c,o.length),O=[$,E,A];T&&O.push(T);let B=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${v.registerUniforms(B).declareVariables(...O,x)}
        ${v.mainStart()}
        let output_indices = ${x.offsetToIndices("global_idx")};
        var indices_indices = ${E.type.indices}(0);
        ${n.length>1?`
          for (var i: u32 = 0; i < ${n.length}; i++) {
            let index = ${x.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${E.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${x.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${$.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${x.indicesGet("output_indices","i")};
          ${$.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${E.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[a]};
        }
        ${$.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${o.length}; i++) {
          let index = ${x.indicesGet("output_indices",`i + ${n.length} - 1`)};
          ${$.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${$.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${$.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${h?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${A.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${A.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${A.getByIndices("scale_indices")};
        ${T?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${T.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${T.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${h?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${pt(c)}(quantized_data - zero_point) * scale;
        ${x.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((v,$)=>$!==1).map(v=>v.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(v,$)=>"rank")},getRunData:()=>({outputs:[{dims:o,dataType:c}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:m}),getShaderSource:g}},Tb=(e,t)=>{let r=e.inputs;ym(r,t),e.compute(wm(e.inputs,t))},Sb=e=>Ge({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),bm,vm,Eb,kb,s$=Q(()=>{"use strict";ge(),$e(),et(),Te(),bm=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},vm=(e,t)=>{let r=e[0].dims,n=e[0].dataType,i=r.length,a=e[1].dims,s=e[1].dataType,o=F.normalizeAxis(t.axis,i),u=r[o],c=a.slice(0),h=F.size(c),m=K("input",n,i),g=K("indicesInput",s,a.length),v=de("output",n,c.length),$=[{type:12,data:h},{type:6,data:u},{type:12,data:o}];return $.push(...ce(r,a,c)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:c,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:$}),getShaderSource:E=>`
      ${E.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(m,g,v)}
      ${E.mainStart()}
      ${E.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${v.offsetToIndices("global_idx")};

      var idx = ${g.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${m.type.indices}(outputIndices);
      ${m.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${m.getByIndices("inputIndices")};

      ${v.setByOffset("global_idx","value")};
  }`}},Eb=e=>Ge({axis:e.axis}),kb=(e,t)=>{let r=e.inputs;bm(r),e.compute(vm(e.inputs,t))}}),_m,$m,Ib,Cb,o$=Q(()=>{"use strict";ge(),$e(),Te(),_m=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},$m=(e,t)=>{let r=e[0].dims.slice(),n=e[1].dims.slice(),[i,a,s]=xy.getShapeOfGemmResult(r,t.transA,n,t.transB,e.length===3?e[2].dims:void 0),o=[i,a];if(!o)throw new Error("Can't use gemm on the given tensors");let u=16,c=Math.ceil(a/u),h=Math.ceil(i/u),m=!0,g=F.size(o),v=[{type:12,data:m?c:g},{type:12,data:i},{type:12,data:a},{type:12,data:s},{type:1,data:t.alpha},{type:1,data:t.beta}],$=["type","type"];e.length===3&&(v.push(...ce(e[2].dims)),$.push("rank")),v.push(...ce(o));let E=T=>{let x="";t.transA&&t.transB?x="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?x="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?x="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(x="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let O=t.alpha===1?"":"value *= uniforms.alpha;",B=K("a",e[0].dataType,e[0].dims),M=K("b",e[1].dataType,e[1].dims),D=B.type.value,S=null,k=[B,M];e.length===3&&(S=K("c",e[2].dataType,e[2].dims.length),k.push(S));let G=de("output",e[0].dataType,o.length);k.push(G);let j=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${T.registerUniforms(j).declareVariables(...k)}

  ${T.mainStart()}
    ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${D}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${x}
    }

    ${O}
    ${S!=null?`let cOffset = ${S.broadcastedIndicesToOffset("vec2(m, n)",G)}; value += ${D}(uniforms.beta) * ${S.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},A=T=>{let x=K("a",e[0].dataType,e[0].dims),O=K("b",e[1].dataType,e[1].dims),B=null,M=[x,O];e.length===3&&(B=K("c",e[2].dataType,e[2].dims.length),M.push(B));let D=de("output",e[0].dataType,o.length);M.push(D);let S=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],k="",G="";t.transA&&t.transB?(G=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${x.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${O.type.value}(0);
      }
      `,k="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(G=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${x.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${O.type.value}(0);
      }
      `,k="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(G=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${x.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${O.type.value}(0);
      }
      `,k="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(G=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${x.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${O.type.value}(0);
      }
      `,k="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let j=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${T.registerUniforms(S).declareVariables(...M)}
  var<workgroup> tile_a: array<array<${x.type.storage}, ${u}>, ${u}>;
  var<workgroup> tile_b: array<array<${O.type.storage}, ${u}>, ${u}>;
  ${T.mainStart([u,u,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${u};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${u};
    let num_tiles = (uniforms.K - 1) / ${u} + 1;
    var k_start = 0u;
    var value = ${D.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${G}
      k_start = k_start + ${u};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${u}; k++) {
        ${k}
      }
      workgroupBarrier();
    }

    ${j}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${B!=null?`let cOffset = ${B.broadcastedIndicesToOffset("vec2(m, n)",D)}; value += ${D.type.value}(uniforms.beta) * ${B.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return m?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:c*h},programUniforms:v}),getShaderSource:A}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:v}),getShaderSource:E}},Ib=e=>{let t=e.transA,r=e.transB,n=e.alpha,i=e.beta;return{transA:t,transB:r,alpha:n,beta:i,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},Cb=(e,t)=>{_m(e.inputs),e.compute($m(e.inputs,t))}}),or,xr,un,ln,xm,Tm,Sm,Em,km,Im,Cm,Am,Ab,Ob,u$=Q(()=>{"use strict";ge(),$e(),et(),Te(),[or,xr,un,ln]=[0,1,2,3],xm=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},Tm=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,Sm=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,Em=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,km=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,Im=(e,t,r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${or}] = batch;
     indices[${xr}] = channel;`+(()=>{switch(r.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${un}] = u32(r);
            indices[${ln}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${un}] = u32(clamp(r, 0, H - 1));
          indices[${ln}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${un}] = gs_reflect(r, border[1], border[3]);
          indices[${ln}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${r.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,Cm=(e,t,r)=>(()=>{switch(r.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${or}], indices[${xr}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${or}], indices[${xr}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${or}], indices[${xr}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${or}], indices[${xr}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${or}], indices[${xr}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${or}], indices[${xr}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${r.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,Am=(e,t)=>{let r=K("x",e[0].dataType,e[0].dims.length),n=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],i=K("grid",e[1].dataType,n.length,2),a=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(a=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[or,xr,un,ln]=[0,3,1,2]);let s=de("output",e[0].dataType,a.length),o=r.type.value,u=F.size(a),c=[{type:12,data:u},...ce(e[0].dims,n,a)],h=m=>`
  ${m.registerUniform("output_size","u32").declareVariables(r,i,s)}
  ${Tm}
  ${Sm(o)}
  ${Em(t)}
  ${km(t)}
  ${Im(r,o,t)}

  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${un}]);
      let W_in = i32(uniforms.x_shape[${ln}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${s.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${or}], indices[${un}], indices[${ln}]);
      let nxy = ${i.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${Cm(s,o,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:m=>{let g=F.size(a);return{outputs:[{dims:a,dataType:m[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:c}},getShaderSource:h}},Ab=(e,t)=>{xm(e.inputs),e.compute(Am(e.inputs,t))},Ob=e=>Ge({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),vt,Om,zb,wd,zm,Da,Bb,Rb=Q(()=>{"use strict";ge(),$e(),et(),Lp(),Gp(),Te(),Ur(),vt=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,Om=(e,t)=>{let r=e[0],n=vt(e,1),i=vt(e,2),a=vt(e,3),s=vt(e,4),o=vt(e,5),u=vt(e,6),c=vt(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let h=r.dims[0],m=r.dims[1],g=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],v=m,$=0,E=0,A=Math.floor(g/t.numHeads);if(u&&c&&F.size(u.dims)&&F.size(c.dims)){if(u.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(u.dims[0]!==h||u.dims[1]!==t.numHeads||u.dims[3]!==A)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(c.dims[0]!==h||c.dims[1]!==t.numHeads||c.dims[3]!==A)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(u.dims[2]!==c.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(c.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');$=u.dims[2],E=u.dims[2]}else if(u&&F.size(u.dims)||c&&F.size(c.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let T;if(n&&F.size(n.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(n.dims.length<3||n.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(n.dims.length===3){if(n.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');T=2,v=n.dims[1]}else if(n.dims.length===5){if(n.dims[2]!==t.numHeads||n.dims[3]!==2||n.dims[4]!==A)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(i)throw new Error('Expect "value" be none when "key" has packed kv format.');T=5,v=n.dims[1]}else{if(n.dims[1]!==t.numHeads||n.dims[3]!==A)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');T=0,v=n.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');T=3}if(a&&F.size(a.dims)>0){if(a.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(n&&n.dims.length===5&&n.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let x=$+v,O=0;if(s&&F.size(s.dims)>0){O=8;let S=s.dims;throw S.length===1?S[0]===h?O=1:S[0]===3*h+2&&(O=3):S.length===2&&S[0]===h&&S[1]===x&&(O=5),O===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let B=!1,M=g;if(i&&F.size(i.dims)>0){if(i.dims.length!==3&&i.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(i.dims.length===3){if(v!==i.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');M=i.dims[2]}else{if(v!==i.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');M=i.dims[1]*i.dims[3],B=!0}}let D=!1;if(s&&F.size(s.dims)>0)throw new Error("Key padding mask is not supported");if(o&&F.size(o.dims)>0){if(o.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(o.dims[0]!==h||o.dims[1]!==t.numHeads||o.dims[2]!==m||o.dims[3]!==x)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:h,sequenceLength:m,pastSequenceLength:$,kvSequenceLength:v,totalSequenceLength:x,maxSequenceLength:E,inputHiddenSize:0,hiddenSize:g,vHiddenSize:M,headSize:A,vHeadSize:Math.floor(M/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:O,scale:t.scale,broadcastResPosBias:D,passPastInKv:B,qkvFormat:T}},zb=e=>Ge({...e}),wd=Ge({perm:[0,2,1,3]}),zm=(e,t,r,n,i,a,s)=>{let o=[n,i,a],u=F.size(o),c=[{type:12,data:u},{type:12,data:s},{type:12,data:a}],h=m=>{let g=de("qkv_with_bias",t.dataType,o),v=K("qkv",t.dataType,o),$=K("bias",r.dataType,o),E=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${m.registerUniforms(E).declareVariables(v,$,g)}
  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:o,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:c}),getShaderSource:h},{inputs:[t,r],outputs:[-1]})[0]},Da=(e,t,r,n,i,a,s,o)=>{let u=a;if(s&&F.size(s.dims)>0){if(n===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return u=zm(e,a,s,t,n,r*i,o),u=u.reshape([t,n,r,i]),r===1||n===1?u:e.compute(Ut(u,wd.perm),{inputs:[u],outputs:[-1]})[0]}else return a.dims.length===3&&(u=a.reshape([t,n,r,i])),r===1||n===1?u:e.compute(Ut(u,wd.perm),{inputs:[u],outputs:[-1]})[0]},Bb=(e,t)=>{let r=Om(e.inputs,t),n=e.inputs[0],i=vt(e.inputs,1),a=vt(e.inputs,2),s=vt(e.inputs,3),o=vt(e.inputs,4),u=vt(e.inputs,5),c=vt(e.inputs,6),h=vt(e.inputs,7);if(n.dims.length===5)throw new Error("Packed QKV is not implemented");if((i==null?void 0:i.dims.length)===5)throw new Error("Packed KV is not implemented");let m=i&&a&&i.dims.length===4&&a.dims.length===4,g=Da(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,n,s,0);if(m)return qa(e,g,i,a,o,void 0,c,h,u,r);if(!i||!a)throw new Error("key and value must be provided");let v=Da(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,i,s,r.hiddenSize),$=Da(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,a,s,2*r.hiddenSize);qa(e,g,v,$,o,void 0,c,h,u,r)}}),Bm,Rm,Mm,Nm,ep,Mb,Nb,Db=Q(()=>{"use strict";ge(),$e(),et(),Te(),Bm=e=>{if(!e||e.length<1)throw new Error("too few inputs")},Rm=(e,t)=>{let r=[],n=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(i=>r.push(Number(i))),n=r.length),Ge({numOutputs:n,axis:t.axis,splitSizes:r})},Mm=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${pe("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,Nm=e=>{let t=e.length,r=[];for(let n=0;n<t;++n){let i=e[n].setByIndices("indices","input[global_idx]");t===1?r.push(i):n===0?r.push(`if (output_number == ${n}u) { ${i} }`):n===t-1?r.push(`else { ${i} }`):r.push(`else if (output_number == ${n}) { ${i} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},ep=(e,t)=>{let r=e[0].dims,n=F.size(r),i=e[0].dataType,a=F.normalizeAxis(t.axis,r.length),s=new Array(t.numOutputs),o=K("input",i,r.length),u=new Array(t.numOutputs),c=[],h=[],m=0,g=[{type:12,data:n}];for(let $=0;$<t.numOutputs;$++){m+=t.splitSizes[$],u[$]=m;let E=r.slice();E[a]=t.splitSizes[$],h.push(E),s[$]=de(`output${$}`,i,E.length),c.push({dims:h[$],dataType:e[0].dataType})}g.push({type:12,data:u},...ce(r,...h));let v=$=>`
  ${$.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",u.length).declareVariables(o,...s)}
  ${Mm(u.length)}
  ${Nm(s)}

  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${o.offsetToIndices("global_idx")};
    var index = ${o.indicesGet("indices",a)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${pe("uniforms.size_in_split_axis","output_number - 1u",u.length)};
      ${o.indicesSet("indices",a,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:v,getRunData:()=>({outputs:c,dispatchGroup:{x:Math.ceil(n/64)},programUniforms:g})}},Mb=(e,t)=>{Bm(e.inputs);let r=e.inputs.length===1?t:Rm(e.inputs,t);e.compute(ep(e.inputs,r),{inputs:[0]})},Nb=e=>{let t=e.axis,r=e.splitSizes,n=e.numOutputs<0?r.length:e.numOutputs;if(n!==r.length)throw new Error("numOutputs and splitSizes length must be equal");return Ge({axis:t,numOutputs:n,splitSizes:r})}}),Dm,Ro,Ub,Lb=Q(()=>{"use strict";ge(),$e(),et(),Te(),Dm=(e,t)=>{let[r,n,i,a]=e,{numHeads:s,rotaryEmbeddingDim:o}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!F.areEqual(n.dims,[])&&!F.areEqual(n.dims,[1])&&n.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${n.dims.length}`);if(i.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${i.dims.length}`);if(a.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${a.dims.length}`);if(!F.areEqual(i.dims,a.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(o>0&&s===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let u=r.dims[0],c=r.dims[r.dims.length-2],h=i.dims[0],m=F.sizeFromDimension(r.dims,1)/c,g=o===0?i.dims[1]*2:m/s;if(o>g)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(n.dims.length===2){if(u!==n.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${n.dims[0]}`);if(c!==n.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${n.dims[1]}`)}if(c>h)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported");if(g/2!==i.dims[1]&&o/2!==i.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${i.dims[1]}`)},Ro=(e,t)=>{let{interleaved:r,numHeads:n,rotaryEmbeddingDim:i,scale:a}=t,s=e[0].dims[0],o=F.sizeFromDimension(e[0].dims,1),u=e[0].dims[e[0].dims.length-2],c=o/u,h=e[2].dims[1],m=i===0?h*2:c/n,g=new Array(s,u,c/m,m-h),v=F.computeStrides(g),$=[{type:1,data:a},{type:12,data:g},{type:12,data:v},...e[0].dims.length===3?new Array({type:12,data:[o,c,m,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[o,m,u*m,1]}):[],...ce(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],E=A=>{let T=K("input",e[0].dataType,e[0].dims.length),x=K("position_ids",e[1].dataType,e[1].dims.length),O=K("cos_cache",e[2].dataType,e[2].dims.length),B=K("sin_cache",e[3].dataType,e[3].dims.length),M=de("output",e[0].dataType,e[0].dims.length);return A.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:g.length},{name:"global_strides",type:"u32",length:v.length},{name:"input_output_strides",type:"u32",length:v.length}]),`
        ${A.declareVariables(T,x,O,B,M)}

        ${A.mainStart(ti)}
          let half_rotary_emb_dim = uniforms.${O.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${A.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${x.broadcastedIndicesToOffset("bsnh.xy",de("",x.type.tensor,2))};
            let position_id =
                u32(${x.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${r});
            let j = i + select(half_rotary_emb_dim, 1, ${r});
            let re = ${T.getByOffset("i")} * ${O.get("position_id","bsnh[3]")} -
                ${T.getByOffset("j")} * ${B.get("position_id","bsnh[3]")};
            ${M.setByOffset("i","re")}
            let im = ${T.getByOffset("i")} * ${B.get("position_id","bsnh[3]")} +
                ${T.getByOffset("j")} * ${O.get("position_id","bsnh[3]")};
            ${M.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${M.setByOffset("k",T.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:Ge({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:E,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(F.size(g)/ti)},programUniforms:$})}},Ub=(e,t)=>{Dm(e.inputs,t),e.compute(Ro(e.inputs,t))}}),Um,Lm,bd,Pm,Pb,l$=Q(()=>{"use strict";et(),ge(),Gp(),Rb(),Db(),Ur(),Lb(),Te(),Um=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let r=e[0],n=e[1],i=e[2],a=e[3],s=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let o=!1,u=r.dims[0],c=r.dims[1],h=r.dims.length===3?o?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],m=c,g=0,v=!n||n.dims.length===0,$=Math.floor(v?h/(t.numHeads+2*t.kvNumHeads):h/t.numHeads);v&&(h=$*t.numHeads);let E=a&&a.dims.length!==0,A=s&&s.dims.length!==0;if(E&&a.dims.length===4&&a.dims[0]===u&&a.dims[1]!==t.kvNumHeads&&a.dims[2]===t.kvNumHeads&&a.dims[3]===$)throw new Error("BSNH pastKey/pastValue is not supported");if(E&&A){if(a.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(s.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');g=a.dims[2]}else if(E||A)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let T=1;if(n&&n.dims.length>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(n.dims.length<3||n.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(n.dims.length===3){if(r.dims[2]%n.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');m=n.dims[1]}else if(n.dims.length===5){if(n.dims[2]!==t.numHeads||n.dims[3]!==2||n.dims[4]!==$)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(i)throw new Error('Expect "value" be none when "key" has packed kv format.');m=n.dims[1]}else{if(n.dims[1]!==t.numHeads||n.dims[3]!==$)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');m=n.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');T=3}let x=0,O=!1,B=t.kvNumHeads?$*t.kvNumHeads:h;if(i&&i.dims.length>0){if(i.dims.length!==3&&i.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(i.dims.length===3){if(m!==i.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');B=i.dims[2]}else{if(m!==i.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');B=i.dims[1]*i.dims[3],O=!0}}let M=e.length>4?e[5]:void 0;if(M){if(M.dims.length===0)throw new Error("seqlens_k must be at least 1D, got scalar.");let D=M.dims.reduce((S,k)=>S*k,1);if(D!==u)throw new Error(`seqlens_k must have batch_size (${u}) elements, got ${D}.`);for(let S=0;S<M.dims.length;S++)if(M.dims[S]!==1&&M.dims[S]!==u)throw new Error(`seqlens_k has unexpected shape. Each dimension must be 1 or batch_size (${u}), got dims[${S}] = ${M.dims[S]}.`)}return{batchSize:u,sequenceLength:c,pastSequenceLength:g,kvSequenceLength:m,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:h,vHiddenSize:B,headSize:$,vHeadSize:Math.floor(B/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:x,scale:t.scale,broadcastResPosBias:!1,passPastInKv:O,qkvFormat:T}},Lm=Ge({perm:[0,2,1,3]}),bd=(e,t,r)=>{let n=t,i=r.kvNumHeads;return t.dims.length===3&&r.kvSequenceLength!==0&&(n=t.reshape([r.batchSize,r.kvSequenceLength,i,r.headSize]),n=e.compute(Ut(n,Lm.perm),{inputs:[n],outputs:[-1]})[0]),n},Pm=(e,t,r,n)=>{let i=7,a=["type","type"],s=[e*t],o=e*t,u=[{type:12,data:o},{type:12,data:t},{type:12,data:e}],c=h=>{let m=K("seq_lens",r.dataType,r.dims),g=K("total_seq_lens",n.dataType,n.dims),v=de("pos_ids",i,s),$=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${h.registerUniforms($).declareVariables(m,g,v)}
  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${g.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${m.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${v.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${v.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${v.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:a},getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:u}),getShaderSource:c}},Pb=(e,t)=>{var B;if(e.inputs.length>14&&e.inputs[14]||e.inputs.length>15&&e.inputs[15])throw new Error("GroupQueryAttention (JSEP): q_norm_weight / k_norm_weight inputs are not supported. The per-head Q/K RMS normalization prologue is implemented only on the CUDA and native WebGPU EPs.");let r=Um(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(((B=e.inputs[1])==null?void 0:B.dims.length)===5)throw new Error("Packed KV is not implemented");let n=e.inputs[0],i=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,a=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,s=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,o=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,u=e.inputs.length>4?e.inputs[5]:void 0,c=e.inputs.length>5?e.inputs[6]:void 0,h=r.kvNumHeads?r.kvNumHeads:r.numHeads,m=Ge({axis:2,numOutputs:3,splitSizes:[r.numHeads*r.headSize,h*r.headSize,h*r.headSize]}),[g,v,$]=!i&&!a?e.compute(ep([n],m),{inputs:[n],outputs:[-1,-1,-1]}):[n,i,a],E,A;if(t.doRotary){let M=e.compute(Pm(r.batchSize,r.sequenceLength,u,c),{inputs:[u,c],outputs:[-1]})[0],D=e.inputs[7],S=e.inputs[8],k=Ge({interleaved:t.rotaryInterleaved!==0,numHeads:r.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),G=[g,M,D,S],j=[-1];E=e.compute(Ro(G,k),{inputs:G,outputs:j})[0],G.splice(0,1,v);let J=Ge({interleaved:t.rotaryInterleaved!==0,numHeads:r.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});A=e.compute(Ro(G,J),{inputs:G,outputs:j})[0]}let T=Da(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,t.doRotary?E:g,void 0,0),x=bd(e,t.doRotary?A:v,r),O=bd(e,$,r);qa(e,T,x,O,void 0,void 0,s,o,void 0,r,u,c)}}),vd,Wm,Gm,Wb,d$=Q(()=>{"use strict";ge(),$e(),Ur(),Te(),vd=(e,t,r,n,i,a,s,o)=>{let u=Je(a),c=u===1?"f32":`vec${u}f`,h=u===1?"vec2f":`mat2x${u}f`,m=i*s,g=64;m===1&&(g=256);let v=[i,s,a/u],$=[i,s,2],E=["rank","type","type"],A=[];A.push(...ce(v,$));let T=x=>{let O=K("x",t.dataType,3,u),B=K("scale",r.dataType,r.dims),M=K("bias",n.dataType,n.dims),D=de("output",1,3,2),S=[O,B,M,D];return`
  var<workgroup> workgroup_shared : array<${h}, ${g}>;
  const workgroup_size = ${g}u;
  ${x.declareVariables(...S)}
  ${x.mainStart(g)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${c}(0);
    var squared_sum = ${c}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${c}(${O.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${h}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${Mr("workgroup_shared[0][0]",u)} / f32(hight * ${u});
      let squared_sum_final = ${Mr("workgroup_shared[0][1]",u)} / f32(hight * ${u});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${o}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${u};${o};${g}`,inputDependencies:E},getRunData:()=>({outputs:[{dims:$,dataType:1}],dispatchGroup:{x:m},programUniforms:A}),getShaderSource:T},{inputs:[t,r,n],outputs:[-1]})[0]},Wm=(e,t,r)=>{let n=t[0].dims,i=n,a=2,s=n[0],o=n[1],u=F.sizeFromDimension(n,a),c=Je(u),h=F.size(i)/c,m=vd(e,t[0],t[1],t[2],s,u,o,r.epsilon),g=[s,o,u/c],v=[s,o],$=["type","none"],E=A=>{let T=K("x",t[0].dataType,g.length,c),x=K("scale_shift",1,v.length,2),O=de("output",t[0].dataType,g.length,c),B=[T,x,O];return`
  ${A.registerUniform("output_size","u32").declareVariables(...B)}
  ${A.mainStart()}
  ${A.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${O.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${x.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${T.getByOffset("global_idx")} * ${O.type.value}(scale_shift.x) + ${O.type.value}(scale_shift.y);
      ${O.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${c}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:[{type:12,data:h},...ce(g,v,g)]}),getShaderSource:E},{inputs:[t[0],m]})},Gm=(e,t,r)=>{let n=t[0].dims,i=n,a=n[0],s=n[n.length-1],o=F.sizeFromDimension(n,1)/s,u=Je(s),c=F.size(i)/u,h=[{type:12,data:o},{type:12,data:Math.floor(s/u)}],m=["type","type"],g=!1,v=[0,n.length-1];for(let T=0;T<n.length-2;T++)g=g||n[T+1]!==1,v.push(T+1);g=g&&n[n.length-1]!==1;let $=g?e.compute(Ut(e.inputs[0],v),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:n.length},(T,x)=>n[v[x]])),E=vd(e,$,t[1],t[2],a,o,s,r.epsilon),A=T=>{let x=ct(t[0].dataType),O=u===1?"vec2f":`mat${u}x2f`,B=S=>{let k=S===0?"x":"y",G=u===1?"f32":`vec${u}f`;switch(u){case 1:return`${x}(${G}(scale.${k}))`;case 2:return`vec2<${x}>(${G}(scale[0].${k}, scale[1].${k}))`;case 4:return`vec4<${x}>(${G}(scale[0].${k}, scale[1].${k}, scale[2].${k}, scale[3].${k}))`;default:throw new Error(`Not supported compoents ${u}`)}},M=K("input",t[0].dataType,t[0].dims,u),D=de("output",t[0].dataType,i,u);return`
  @group(0) @binding(0) var<storage, read> input : array<${M.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${O}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${D.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${T.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${B(0)}, ${B(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${u}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:h}),getShaderSource:A},{inputs:[t[0],E]})},Wb=(e,t)=>{t.format==="NHWC"?Gm(e,e.inputs,t):Wm(e,e.inputs,t)}}),qm,Vm,Gb,p$=Q(()=>{"use strict";ge(),$e(),Te(),qm=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},Vm=(e,t,r)=>{let n=t.simplified,i=e[0].dims,a=e[1],s=!n&&e[2],o=i,u=F.normalizeAxis(t.axis,i.length),c=F.sizeToDimension(i,u),h=F.sizeFromDimension(i,u),m=F.size(a.dims),g=s?F.size(s.dims):0;if(m!==h||s&&g!==h)throw new Error(`Size of X.shape()[axis:] == ${h}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${m} and bias size of ${g}`);let v=[];for(let M=0;M<i.length;++M)M<u?v.push(i[M]):v.push(1);let $=Je(h),E=["type","type"],A=[{type:12,data:c},{type:1,data:h},{type:12,data:Math.floor(h/$)},{type:1,data:t.epsilon}];s&&E.push("type");let T=r>1,x=r>2,O=M=>{let D=ct(e[0].dataType),S=[K("x",e[0].dataType,e[0].dims,$),K("scale",a.dataType,a.dims,$)];s&&S.push(K("bias",s.dataType,s.dims,$)),S.push(de("output",e[0].dataType,o,$)),T&&S.push(de("mean_data_output",1,v)),x&&S.push(de("inv_std_output",1,v));let k=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${M.registerUniforms(k).declareVariables(...S)}
  ${M.mainStart()}
    ${M.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${Fd("f32",$)};
    var mean_square_vector = ${Fd("f32",$)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${Xn(D,$,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${Mr("mean_vector",$)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${Mr("mean_square_vector",$)} / uniforms.norm_size ${n?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${Xn(D,$,"x[j + offset]")};
      let f32scale = ${Xn(D,$,"scale[j]")};
      output[j + offset] = ${S[0].type.value}((f32input ${n?"":"- mean"}) * inv_std_dev * f32scale
        ${s?`+ ${Xn(D,$,"bias[j]")}`:""}
      );
    }

    ${T?"mean_data_output[global_idx] = mean":""};
    ${x?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},B=[{dims:o,dataType:e[0].dataType}];return T&&B.push({dims:v,dataType:1}),x&&B.push({dims:v,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${$};${r};${n}`,inputDependencies:E},getRunData:()=>({outputs:B,dispatchGroup:{x:Math.ceil(c/64)},programUniforms:A}),getShaderSource:O}},Gb=(e,t)=>{qm(e.inputs),e.compute(Vm(e.inputs,t,e.outputCount))}}),Fm,qb,c$=Q(()=>{"use strict";$e(),jp(),Kp(),Fm=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},qb=e=>{Fm(e.inputs);let t=ei.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],n=e.inputs[0].dims[e.inputs[0].dims.length-1];if(r<8&&n<8)e.compute(Hp(e.inputs,{activation:""},t));else{let i=t[t.length-2],a=F.size(e.inputs[0].dims.slice(0,-2)),s=F.size(e.inputs[1].dims.slice(0,-2));if(a!==1&&i===1&&s===1){let o=e.inputs[0].reshape([1,a,n]),u=e.inputs[1].reshape([1,n,r]),c=[1,a,r],h=[o,u];e.compute(Bo(h,{activation:""},t,c),{inputs:h})}else e.compute(Bo(e.inputs,{activation:""},t))}}}),Hm,jm,Km,Vb,Fb,f$=Q(()=>{"use strict";ge(),$e(),et(),Te(),Hm=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],n=r.dims.length;if(r.dims[n-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let i=Math.floor((t.k+t.blockSize-1)/t.blockSize),a=t.blockSize/8*t.bits,s=e[1];if(!F.areEqual(s.dims,[t.n,i,a]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let o=e[2].dims;if(F.size(o)!==t.n*i)throw new Error("scales input size error.");if(e.length===4){let u=e[3].dims,c=t.n*(t.bits===8?i:Math.floor((i*t.bits+7)/8));if(F.size(u)!==c)throw new Error("zeroPoints input size error.")}},jm=(e,t)=>{let r=e[0].dims,n=r.length,i=r[n-2],a=t.k,s=t.n,o=r.slice(0,n-2),u=F.size(o),c=e[1].dims[2]/4,h=e[0].dataType,m=Je(t.k),g=Je(c),v=Je(s),$=o.concat([i,s]),E=i>1&&s/v%2===0?2:1,A=F.size($)/v/E,T=64,x=[],O=[u,i,a/m],B=F.convertShape(e[1].dims).slice();B.splice(-1,1,c/g),x.push(...ce(O)),x.push(...ce(B)),x.push(...ce(e[2].dims)),e.length===4&&x.push(...ce(F.convertShape(e[3].dims)));let M=[u,i,s/v];x.push(...ce(M));let D=S=>{let k=O.length,G=K("a",e[0].dataType,k,m),j=K("b",12,B.length,g),J=K("scales",e[2].dataType,e[2].dims.length),Y=[G,j,J],q=e.length===4?K("zero_points",12,e[3].dims.length):void 0;q&&Y.push(q);let N=M.length,ie=de("output",e[0].dataType,N,v),ue=ct(e[0].dataType),le=(()=>{switch(m){case 1:return`array<${ue}, 8>`;case 2:return`mat4x2<${ue}>`;case 4:return`mat2x4<${ue}>`;default:throw new Error(`${m}-component is not supported.`)}})(),ne=Math.floor(32/t.bits),ae=Math.floor(ne/8),Le=()=>{let oe="";for(let Z=0;Z<ae;Z++){let Ae=Z*t.bits*4,ve=Ae+t.bits;oe+=`
          // reuse a data (pass ${Z})
            var input_offset${Z>0?Z:""} = ${Z===0?G.indicesToOffset(`${G.type.indices}(batch, row, word_offset)`):"input_offset"};
            var a_data${Z>0?Z:""}: ${le};
            for (var j${Z>0?Z:""}: u32 = 0; j${Z>0?Z:""} < ${8/m}; j${Z>0?Z:""}++) {
              a_data${Z>0?Z:""}[j${Z>0?Z:""}] = ${G.getByOffset(`input_offset${Z>0?Z:""}`)};
              input_offset${Z>0?Z:""}++;
            }
          `;for(let _e=0;_e<v*E;_e++)oe+=`
            b_value = ${g===1?`b${_e}_data`:`b${_e}_data[i]`};
            ${t.bits===2?`{
              let half_word = b_value >> ${Z*16}u;
              let byte_lo = half_word & 0xFFu;
              let byte_hi = (half_word >> 8u) & 0xFFu;
              let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
              b_value_lower = unpack4xU8(spread_word & b_mask);
              b_value_upper = unpack4xU8((spread_word >> 2u) & b_mask);
            }`:`b_value_lower = unpack4xU8((b_value >> ${Ae}u) & b_mask);
            b_value_upper = unpack4xU8((b_value >> ${ve}u) & b_mask);`}
            b_quantized_values = ${le}(${Array.from({length:4},(nt,Ye)=>`${ue}(b_value_lower[${Ye}]), ${ue}(b_value_upper[${Ye}])`).join(", ")});
            b_dequantized_values = ${m===1?`${le}(${Array.from({length:8},(nt,Ye)=>`(b_quantized_values[${Ye}] - ${q?`zero_point${_e}`:"zero_point"}) * scale${_e}`).join(", ")});`:`(b_quantized_values - ${le}(${Array(8).fill(`${q?`zero_point${_e}`:"zero_point"}`).join(",")})) * scale${_e};`};
            workgroup_shared[local_id.x * ${E} + ${Math.floor(_e/v)}]${v>1?`[${_e%v}]`:""} += ${Array.from({length:8/m},(nt,Ye)=>`${m===1?`a_data${Z>0?Z:""}[${Ye}] * b_dequantized_values[${Ye}]`:`dot(a_data${Z>0?Z:""}[${Ye}], b_dequantized_values[${Ye}])`}`).join(" + ")};
          `}return oe},W=()=>{let oe=`
            var col_index = col * ${v};
            ${q?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (nBlocksPerCol + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${ue}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            `;for(let Z=0;Z<v*E;Z++)oe+=`
            let scale${Z} = ${J.getByOffset("col_index * nBlocksPerCol + block")};
            ${q?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            zero_point_word = ${q.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${Z} = ${ue}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:""}
            col_index += 1;`;return oe},re=()=>{let oe=`col_index = col * ${v};`;for(let Z=0;Z<v*E;Z++)oe+=`
            let b${Z}_data = ${j.getByIndices(`${j.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return oe+=`
            var b_value: u32;
            let b_mask: u32 = ${t.bits===2?"0x03030303u":"0x0F0F0F0Fu"};
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${le};
            var b_dequantized_values: ${le};`,oe};return`
        var<workgroup> workgroup_shared: array<${ie.type.value}, ${E*T}>;
        ${S.declareVariables(...Y,ie)}
        ${S.mainStart([T,1,1])}
          let output_indices = ${ie.offsetToIndices(`(global_idx / ${T}) * ${E}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${T}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/m};
            ${W()}
            for (var word: u32 = 0; word < ${c}; word += ${g}) {
              ${re()}
              for (var i: u32 = 0; i < ${g}; i++) {
                ${Le()}
                word_offset += ${ne/m};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${E}) {
            var output_value: ${ie.type.value} = ${ie.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${T}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${E};
            }
            ${ie.setByIndices(`${ie.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${m};${g};${v};${E};${T}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:$,dataType:h}],dispatchGroup:{x:A},programUniforms:x}),getShaderSource:D}},Km=(e,t)=>{let r=e[0].dims,n=r.length,i=r[n-2],a=t.k,s=t.n,o=r.slice(0,n-2),u=F.size(o),c=e[1].dims[2]/4,h=e[0].dataType,m=Je(t.k),g=Je(c),v=o.concat([i,s]),$=128,E=s%8===0?8:s%4===0?4:1,A=$/E,T=Math.floor(32/t.bits),x=A*g*T,O=x/m,B=x/t.blockSize,M=F.size(v)/E,D=[],S=[u,i,a/m],k=F.convertShape(e[1].dims).slice();k.splice(-1,1,c/g),D.push(...ce(S)),D.push(...ce(k)),D.push(...ce(e[2].dims)),e.length===4&&D.push(...ce(F.convertShape(e[3].dims)));let G=[u,i,s];D.push(...ce(G));let j=J=>{let Y=S.length,q=K("a",e[0].dataType,Y,m),N=K("b",12,k.length,g),ie=K("scales",e[2].dataType,e[2].dims.length),ue=[q,N,ie],le=e.length===4?K("zero_points",12,e[3].dims.length):void 0;le&&ue.push(le);let ne=G.length,ae=de("output",e[0].dataType,ne),Le=ct(e[0].dataType),W=()=>{switch(m){case 1:return`
          let a_data0 = vec4<${Le}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${Le}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${Le}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${Le}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${m}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${q.type.value}, ${O}>;
        var<workgroup> inter_results: array<array<${ae.type.value}, ${A}>, ${E}>;
        ${J.declareVariables(...ue,ae)}
        ${J.mainStart([A,E,1])}
          let output_indices = ${ae.offsetToIndices(`workgroup_index * ${E}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${B} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${O};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${O}; a_offset += ${$})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${q.getByIndices(`${q.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${q.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${B} + local_id.x;
            ${le?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (n_blocks_per_col + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            let zero_point_word = ${le.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${Le}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${Le}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            let scale = ${ie.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${N.getByIndices(`${N.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/m};
            for (var i: u32 = 0; i < ${g}; i++) {
              let b_value = ${g===1?"b_data":"b_data[i]"};
              ${(()=>{let re=Math.floor(T/8),oe="";for(let Z=0;Z<re;Z++){let Ae=Z*t.bits*4,ve=Ae+t.bits;oe+=`
              ${W()}
              {${t.bits===2?`
                let half_word = b_value >> ${Z*16}u;
                let byte_lo = half_word & 0xFFu;
                let byte_hi = (half_word >> 8u) & 0xFFu;
                let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
                let b_value_lower = unpack4xU8(spread_word & 0x03030303u);
                let b_value_upper = unpack4xU8((spread_word >> 2u) & 0x03030303u);`:`
                let b_value_lower = unpack4xU8((b_value >> ${Ae}u) & 0x0F0F0F0Fu);
                let b_value_upper = unpack4xU8((b_value >> ${ve}u) & 0x0F0F0F0Fu);`}
                let b_quantized_values = mat2x4<${Le}>(${Array.from({length:4},(_e,nt)=>`${Le}(b_value_lower[${nt}]), ${Le}(b_value_upper[${nt}])`).join(", ")});
                let b_dequantized_values = (b_quantized_values - mat2x4<${Le}>(${Array(8).fill("zero_point").join(",")})) * scale;
                inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(_e,nt)=>`${`dot(a_data${nt}, b_dequantized_values[${nt}])`}`).join(" + ")};
              }
              word_offset += ${8/m};`}return oe})()}
            }
            workgroupBarrier();
          }

          if (local_idx < ${E}) {
            var output_value: ${ae.type.value} = ${ae.type.value}(0);
            for (var b = 0u; b < ${A}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${ae.setByIndices(`${ae.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${m};${g};${A};${E}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:v,dataType:h}],dispatchGroup:{x:M},programUniforms:D}),getShaderSource:j}},Vb=(e,t)=>{Hm(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(Km(e.inputs,t)):e.compute(jm(e.inputs,t))},Fb=e=>Ge(e)}),Zm,Ym,Qm,Xm,Jm,eg,tg,rg,Hb,h$=Q(()=>{"use strict";ge(),$e(),Te(),Zm=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},Ym=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
            k = i32(${e.indicesGet("indices",i)}) - ${pe("uniforms.pads",i,r)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${pe("uniforms.x_shape",i,t)})) {
              break;
            }
            offset += k * i32(${pe("uniforms.x_strides",i,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${n}
            value = x[offset];
          }
      `},Qm=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
                k = i32(${e.indicesGet("indices",i)}) - ${pe("uniforms.pads",i,r)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${pe("uniforms.x_shape",i,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${pe("uniforms.x_shape",i,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${pe("uniforms.x_strides",i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${n}
              value = x[offset];
          `},Xm=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
                k = i32(${e.indicesGet("indices",i)}) - ${pe("uniforms.pads",i,r)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${pe("uniforms.x_shape",i,t)})) {
                  k = i32(${pe("uniforms.x_shape",i,t)}) - 1;
                }
                offset += k * i32(${pe("uniforms.x_strides",i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${n}
              value = x[offset];
          `},Jm=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
                k = i32(${e.indicesGet("indices",i)}) - ${pe("uniforms.pads",i,r)};
                if (k < 0)  {
                  k += i32(${pe("uniforms.x_shape",i,t)}]);
                }
                if (k >= i32(${pe("uniforms.x_shape",i,t)})) {
                  k -= i32(${pe("uniforms.x_shape",i,t)});
                }
                offset += k * i32(${pe("uniforms.x_strides",i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${n}
              value = x[offset];
          `},eg=(e,t,r)=>{switch(r.mode){case 0:return Ym(e,t,r.pads.length);case 1:return Qm(e,t,r.pads.length);case 2:return Xm(e,t,r.pads.length);case 3:return Jm(e,t,r.pads.length);default:throw new Error("Invalid mode")}},tg=(e,t)=>{let r=F.padShape(e[0].dims.slice(),t.pads),n=e[0].dims,i=F.size(r),a=[{type:12,data:i},{type:6,data:t.pads}],s=e.length>=3&&e[2].data;t.mode===0&&a.push({type:s?e[2].dataType:1,data:t.value}),a.push(...ce(e[0].dims,r));let o=["rank"],u=c=>{let h=de("output",e[0].dataType,r.length),m=K("x",e[0].dataType,n.length),g=m.type.value,v=eg(h,n.length,t),$=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&$.push({name:"constant_value",type:s?g:"f32"}),`
            ${c.registerUniforms($).declareVariables(m,h)}
            ${c.mainStart()}
            ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${h.offsetToIndices("global_idx")};

            var value = ${g}(0);
            ${v}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${s}`,inputDependencies:o},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(F.size(r)/64)},programUniforms:a}),getShaderSource:u}},rg=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),n=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,i=e[0].dims.length,a=new Int32Array(2*i).fill(0);if(e.length>=4){let o=e[3].getBigInt64Array();for(let u=0;u<o.length;u++)a[Number(o[u])]=Number(r[u]),a[Number(o[u])+i]=Number(r[u+o.length])}else r.forEach((o,u)=>a[Number(u)]=Number(o));let s=[];return a.forEach(o=>s.push(o)),{mode:t.mode,value:n,pads:s}}else return t},Hb=(e,t)=>{Zm(e.inputs);let r=rg(e.inputs,t);e.compute(tg(e.inputs,r),{inputs:[0]})}}),Ca,_d,$d,xd,Td,ng,ig,Sd,Ed,jb,Kb,kd,Zb,Yb,Id,Qb,Xb,Jb,e1,m$=Q(()=>{"use strict";Lt(),ge(),$e(),Te(),Ca=e=>{if(Ze.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},_d=(e,t,r)=>{let n=t.format==="NHWC",i=e.dims.slice();n&&i.splice(1,0,i.pop());let a=Object.hasOwnProperty.call(t,"dilations"),s=t.kernelShape.slice(),o=t.strides.slice(),u=a?t.dilations.slice():[],c=t.pads.slice();Oo.adjustPoolAttributes(r,i,s,o,u,c);let h=Oo.computePoolOutputShape(r,i,o,u,s,c,t.autoPad,t.ceilMode),m=Object.assign({},t);a?Object.assign(m,{kernelShape:s,strides:o,pads:c,dilations:u,cacheKey:t.cacheKey}):Object.assign(m,{kernelShape:s,strides:o,pads:c,cacheKey:t.cacheKey});let g=h.slice();return g.push(g.splice(1,1)[0]),[m,n?g:h]},$d=(e,t)=>{let r=t.format==="NHWC",n=F.size(e),i=F.size(t.kernelShape),a=[{type:12,data:n},{type:12,data:i}],s=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let o=t.kernelShape[t.kernelShape.length-1],u=t.strides[t.strides.length-1],c=t.pads[t.pads.length/2-1],h=t.pads[t.pads.length-1],m=!!(c+h);a.push({type:12,data:o},{type:12,data:u},{type:12,data:c},{type:12,data:h}),s.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let g=!1;if(t.kernelShape.length===2){let v=t.kernelShape[t.kernelShape.length-2],$=t.strides[t.strides.length-2],E=t.pads[t.pads.length/2-2],A=t.pads[t.pads.length-2];g=!!(E+A),a.push({type:12,data:v},{type:12,data:$},{type:12,data:E},{type:12,data:A}),s.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[a,s,!0,m,g]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let o=F.computeStrides(t.kernelShape);a.push({type:12,data:o},{type:12,data:t.pads},{type:12,data:t.strides}),s.push({name:"kernelStrides",type:"u32",length:o.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let u=t.pads.reduce((c,h)=>c+h);return[a,s,!!u,!1,!1]}},xd=(e,t,r,n,i,a,s,o,u,c,h,m)=>{let g=i.format==="NHWC",v=t.type.value,$=de("output",t.type.tensor,n);if(i.kernelShape.length<=2){let E="",A="",T="",x=r-(g?2:1);if(h?E=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${x}] = indices[${x}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${x}] < 0 || xIndices[${x}]
                      >= uniforms.x_shape[${x}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${a}
                }`:E=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${x}] = indices[${x}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${a}
                }`,i.kernelShape.length===2){let O=r-(g?3:2);m?A=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${O}] = indices[${O}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${O}] < 0 || xIndices[${O}] >= uniforms.x_shape[${O}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:A=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${O}] = indices[${O}] * uniforms.sh - uniforms.phStart + j;
                `,T=`
              }
            `}return`
            ${e.registerUniforms(u).declareVariables(t,$)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${$.offsetToIndices("global_idx")};
              var xIndices = ${$.offsetToIndices("global_idx")};

              var value = ${v}(${o});
              var pad = 0;
              ${A}
              ${E}
              ${T}
              ${s}

              output[global_idx] = value;
            }`}else{if(g)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let E=i.kernelShape.length,A=i.pads.length,T="";return c?T=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${a}
              }`:T=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${a}
            `,`
            ${e.registerUniforms(u).declareVariables(t,$)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${$.offsetToIndices("global_idx")};
              var xIndices = ${$.offsetToIndices("global_idx")};

              var offsets: array<u32, ${E}>;

              var value = ${v}(${o});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${E-1}u; j++) {
                  offsets[j] = offset / ${pe("uniforms.kernelStrides","j",E)};
                  offset -= offsets[j] * ${pe("uniforms.kernelStrides","j",E)};
                }
                offsets[${E-1}] = offset;

                isPad = false;
                for (var j = ${r-E}u; j < ${r}u; j++) {
                  xIndices[j] = indices[j] * ${pe("uniforms.strides",`j - ${r-E}u`,E)}
                    + offsets[j - ${r-E}u] - ${pe("uniforms.pads","j - 2u",A)};
                  ${T}
              }
              ${s}

              output[global_idx] = value;
            }`}},Td=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,ng=e=>`${Td(e)};${e.countIncludePad}`,ig=e=>`${Td(e)};${e.storageOrder};${e.dilations}`,Sd=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),Ed=(e,t,r,n)=>{let[i,a]=_d(t,n,r),s=K("x",t.dataType,t.dims.length),o=s.type.value,u="value += x_val;",c="";i.countIncludePad?c+=`value /= ${o}(uniforms.kernelSize);`:c+=`value /= ${o}(i32(uniforms.kernelSize) - pad);`;let[h,m,g,v,$]=$d(a,i);h.push(...ce(t.dims,a));let E=["rank"];return{name:e,shaderCache:{hint:`${n.cacheKey};${g};${v};${$}`,inputDependencies:E},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(F.size(a)/64)},programUniforms:h}),getShaderSource:A=>xd(A,s,t.dims.length,a.length,i,u,c,0,m,g,v,$)}},jb=e=>{let t=e.count_include_pad!==0,r=Sd(e);if(r.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding/divisor) is not yet implemented in the WebGPU AveragePool kernel");let n={countIncludePad:t,...r,cacheKey:""};return{...n,cacheKey:ng(n)}},Kb=(e,t)=>{Ca(e.inputs),e.compute(Ed("AveragePool",e.inputs[0],!1,t))},kd={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},Zb=e=>{let t=e.format;return{format:t,...kd,cacheKey:t}},Yb=(e,t)=>{Ca(e.inputs),e.compute(Ed("GlobalAveragePool",e.inputs[0],!0,t))},Id=(e,t,r,n)=>{let[i,a]=_d(t,n,r),s=`
      value = max(x_val, value);
    `,o="",u=K("x",t.dataType,t.dims.length),c=["rank"],[h,m,g,v,$]=$d(a,i);return h.push(...ce(t.dims,a)),{name:e,shaderCache:{hint:`${n.cacheKey};${g};${v};${$}`,inputDependencies:c},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(F.size(a)/64)},programUniforms:h}),getShaderSource:E=>xd(E,u,t.dims.length,a.length,i,s,o,t.dataType===10?-65504:-1e5,m,g,v,$)}},Qb=(e,t)=>{Ca(e.inputs),e.compute(Id("MaxPool",e.inputs[0],!1,t))},Xb=e=>{let t=e.storage_order,r=e.dilations,n=Sd(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(n.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding) is not yet implemented in the WebGPU MaxPool kernel");let i={storageOrder:t,dilations:r,...n,cacheKey:""};return{...i,cacheKey:ig(i)}},Jb=e=>{let t=e.format;return{format:t,...kd,cacheKey:t}},e1=(e,t)=>{Ca(e.inputs),e.compute(Id("GlobalMaxPool",e.inputs[0],!0,t))}}),ag,sg,t1,r1,g$=Q(()=>{"use strict";ge(),$e(),et(),Te(),ag=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,n)=>r===e[2].dims[n]).reduce((r,n)=>r&&n,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((i,a)=>a===t.axis||i===e[0].dims[a]).reduce((i,a)=>i&&a,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],n=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/n)||t.blockSize>Math.ceil(r/(n-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},sg=(e,t)=>{let r=F.normalizeAxis(t.axis,e[0].dims.length),n=e[0].dataType,i=n===3,a=e[0].dims,s=e[1].dataType,o=F.size(a),u=n===3||n===2,c=u?[Math.ceil(F.size(e[0].dims)/4)]:e[0].dims,h=e[1].dims,m=e.length>2?e[2]:void 0,g=m?u?[Math.ceil(F.size(m.dims)/4)]:m.dims:void 0,v=h.length===0||h.length===1&&h[0]===1,$=v===!1&&h.length===1,E=Je(o),A=v&&(!u||E===4),T=A?E:1,x=A&&!u?E:1,O=K("input",u?12:n,c.length,x),B=K("scale",s,h.length),M=m?K("zero_point",u?12:n,g.length):void 0,D=de("output",s,a.length,T),S=[O,B];M&&S.push(M);let k=[c,h];m&&k.push(g);let G=[{type:12,data:o/T},{type:12,data:r},{type:12,data:t.blockSize},...ce(...k,a)],j=J=>{let Y=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${J.registerUniforms(Y).declareVariables(...S,D)}
      ${J.mainStart()}
          ${J.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${D.offsetToIndices("global_idx")};

          // Set input x
          ${u?`
            let input = ${O.getByOffset("global_idx / 4")};
            let x_vec = ${i?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${T===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${O.getByOffset("global_idx")};`};

          // Set scale input
          ${v?`let scale_value= ${B.getByOffset("0")}`:$?`
            let scale_index = ${D.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${B.getByOffset("scale_index")};`:`
            var scale_indices: ${B.type.indices} = output_indices;
            let index = ${B.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${B.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${B.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${M?v?u?`
                let zero_point_input = ${M.getByOffset("0")};
                let zero_point_vec =  ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${M.getByOffset("0")}`:$?u?`
                let zero_point_index = ${D.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${M.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${D.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${M.getByOffset("zero_point_index")};`:u?`
                let zero_point_offset = ${B.indicesToOffset("scale_indices")};
                let zero_point_input = ${M.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${M.getByIndices("scale_indices")};`:`let zero_point_value = ${u?i?"i32":"u32":O.type.value}(0);`};
      // Compute and write output
      ${D.setByOffset("global_idx",`${D.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:M?["rank","rank","rank"]:["rank","rank"]},getShaderSource:j,getRunData:()=>({outputs:[{dims:a,dataType:s}],dispatchGroup:{x:Math.ceil(o/T/64),y:1,z:1},programUniforms:G})}},t1=(e,t)=>{ag(e.inputs,t),e.compute(sg(e.inputs,t))},r1=e=>Ge({axis:e.axis,blockSize:e.blockSize})}),og,ug,n1,y$=Q(()=>{"use strict";Lt(),ge(),Te(),og=(e,t,r)=>{let n=e===t,i=e<t&&r<0,a=e>t&&r>0;if(n||i||a)throw new Error("Range these inputs' contents are invalid.")},ug=(e,t,r,n)=>{let i=Math.abs(Math.ceil((t-e)/r)),a=[i],s=i,o=[{type:12,data:s},{type:n,data:e},{type:n,data:r},...ce(a)],u=c=>{let h=de("output",n,a.length),m=h.type.value,g=[{name:"outputSize",type:"u32"},{name:"start",type:m},{name:"delta",type:m}];return`
        ${c.registerUniforms(g).declareVariables(h)}
        ${c.mainStart()}
        ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${m}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${n}`},getShaderSource:u,getRunData:()=>({outputs:[{dims:a,dataType:n}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:o})}},n1=e=>{let t=0,r=0,n=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],n=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],n=e.inputs[2].getFloat32Array()[0]),Ze.webgpu.validateInputContent&&og(t,r,n),e.compute(ug(t,r,n,e.inputs[0].dataType),{inputs:[]})}}),lg,dg,i1,a1,w$=Q(()=>{"use strict";ge(),$e(),et(),Te(),lg=(e,t,r,n)=>{if(e!=="none"&&n!=="i32"&&n!=="u32"&&n!=="f32")throw new Error(`Input ${n} is not supported with reduction ${e}.`);let i=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,a=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${r};`;case"add":return n==="i32"||n==="u32"?`atomicAdd(&${t}, bitcast<${n}>(${r}));`:`
              ${i}bitcast<${n}>(oldValue) + (${r})${a}`;case"max":return n==="i32"||n==="u32"?`atomicMax(&${t}, bitcast<${n}>(${r}));`:`
                ${i}max(bitcast<f32>(oldValue), (${r}))${a}`;case"min":return n==="i32"||n==="u32"?`atomicMin(&${t}, bitcast<${n}>(${r}));`:`${i}min(bitcast<${n}>(oldValue), (${r}))${a}`;case"mul":return`${i}(bitcast<${n}>(oldValue) * (${r}))${a}`;default:throw new Error(`Reduction ${e} is not supported.`)}},dg=(e,t)=>{let r=e[0].dims,n=e[1].dims,i=r,a=1,s=Math.ceil(F.sizeToDimension(n,n.length-1)/a),o=n[n.length-1],u=F.sizeFromDimension(r,o),c=[{type:12,data:s},{type:12,data:o},{type:12,data:u},...ce(e[1].dims,e[2].dims,i)],h=m=>{let g=K("indices",e[1].dataType,e[1].dims.length),v=K("updates",e[2].dataType,e[2].dims.length,a),$=t.reduction!=="none"&&t.reduction!==""?Ay("output",e[0].dataType,i.length):de("output",e[0].dataType,i.length,a);return`
      ${m.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(g,v,$)}
      ${m.mainStart()}
        ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${lg(t.reduction,"output[data_offset + i]","value",$.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:c}),getShaderSource:h}},i1=e=>Ge({reduction:e.reduction}),a1=(e,t)=>{e.compute(dg(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),pg,cg,fg,Cd,hg,mg,gg,yg,wg,bg,vg,_g,Ad,$g,xg,Tg,Sg,Eg,s1,o1,b$=Q(()=>{"use strict";ge(),$e(),et(),Te(),pg=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},cg=(e,t,r)=>{t.every(i=>i>=0&&i<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let n=new Array(r).fill(1);return t.forEach((i,a)=>n[i]=e[a]),n},fg=(e,t,r,n,i,a)=>{let[s,o,u]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],c=e[0].dims.length;if(s>0&&e.length>s&&e[s].dims.length>0)e[s].getFloat32Array().forEach(h=>a.push(h));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(o>0&&e.length>o&&e[o].dims.length===1&&e[o].dims[0]>0){if(e[o].getFloat32Array().forEach(h=>n.push(h)),n.length!==0&&n.length!==c&&r>=18&&n.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");pg(n,t),t.axes.length>0&&cg(n,t.axes,c).forEach((h,m)=>n[m]=h)}if(u>0&&e.length>u&&e[u].dims.length===1&&e[u].dims[0]>0&&(e[u].getBigInt64Array().forEach(h=>i.push(Number(h))),i.length!==0&&i.length!==c&&r>=18&&i.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(n.length!==0&&n.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(i.length!==0&&i.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof n<"u"&&typeof i<"u"&&n.length>0&&i.length>c)throw new Error("Resize requires only of scales or sizes to be specified")},Cd=(e,t,r,n)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${n}(big / (${r}));
  let fract = ${n}(big % (${r})) / ${n}(${r});
  return whole + fract;
`,hg=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${Cd("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${Cd("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",mg=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",gg=(e,t,r)=>{let n=new Array(r).fill(0).concat(new Array(r).fill(1)),i=e.length===0?n:e.slice();return t.length>0?(t.forEach((a,s)=>{n[a]=i[s],n[s+r]=i[t.length+s]}),n):i},yg=(e,t,r,n)=>{let i=[];if(r.length>0)if(n.length>0){if(e.forEach(a=>i.push(a)),Math.max(...n)>e.length)throw new Error("axes is out of bound");n.forEach((a,s)=>i[a]=r[s])}else r.forEach(a=>i.push(a));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");i=e.map((a,s)=>Math.round(a*t[s]))}return i},wg=(e,t,r)=>{let n=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(a=>t[a]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(a=>t[a]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let i=e.slice();return r.axes.length>0?(r.axes.forEach(a=>t[a]=n),r.axes.forEach(a=>i[a]=Math.round(e[a]*t[a]))):(t.fill(n,0,t.length),i.forEach((a,s)=>i[s]=Math.round(a*t[s]))),i},bg=(e,t,r,n,i)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${r.length}> {
      var original_indices: array<${e.type.value}, ${r.length}>;
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${pe("uniforms.scales","i",n)};
        var roi_low = ${pe("uniforms.roi","i",i)};
        var roi_hi = ${pe("uniforms.roi",`i + ${t.length}`,i)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${pe("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${pe("uniforms.output_shape","i",r.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,vg=(e,t,r,n,i,a,s)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${n.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${pe("uniforms.scales","i",i)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${pe("uniforms.roi","i",a)};
          var roi_hi = ${pe("uniforms.roi",`i + ${r.length}`,a)};
          var input_shape_i = ${pe("uniforms.input_shape","i",r.length)};
          var output_shape_i = ${pe("uniforms.output_shape","i",n.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${s} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,_g=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${pe("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,Ad=(e,t,r,n)=>e.rank>n?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",$g=(e,t,r,n,i)=>{let[a,s,o,u]=r.length===2?[-1,0,1,-1]:[0,2,3,1],c=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${c} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(row, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(col, ${r[o]} - 1))`)};
      ${Ad(e,u,a,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${c} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${c} = originalIndices[${s}];
      var col:${c} = originalIndices[${o}];
      ${n?`if (row < 0 || row > (${r[s]} - 1) || col < 0 || col > (${r[o]} - 1)) {
        return ${i};
      }`:""};
      row = max(0, min(row, ${r[s]} - 1));
      col = max(0, min(col, ${r[o]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${r.length>2?`u32(originalIndices[${u}])`:"0"};
      var batch: u32 =  ${r.length>2?`u32(originalIndices[${a}])`:"0"};
      var x11: ${c} = getInputValue(batch, channel, row1, col1);
      var x12: ${c} = getInputValue(batch, channel, row1, col2);
      var x21: ${c} = getInputValue(batch, channel, row2, col1);
      var x22: ${c} = getInputValue(batch, channel, row2, col2);
      var dx1: ${c} = abs(row - ${c}(row1));
      var dx2: ${c} = abs(${c}(row2) - row);
      var dy1: ${c} = abs(col - ${c}(col1));
      var dy2: ${c} = abs(${c}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},xg=(e,t,r,n,i,a,s,o,u,c)=>{let h=r.length===2,m=!0,[g,v]=h?[0,1]:m?[2,3]:[1,2],$=e.type.value,E=A=>{let T=A===g?"row":"col";return`
      fn ${T}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${$} {
        var output_index = ${t.indicesGet("output_indices",A)};
        var originalIdx: ${$} = getOriginalCoordinateFromResizedCoordinate(output_index, ${i[A]},
        ${n[A]}, ${r[A]}, ${a[A]}, ${a[A]} + ${r.length});
        var fractOriginalIdx: ${$} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${o} && (originalIdx < 0 || originalIdx > (${r[A]} - 1))) {
          return ${u};
        }
        var data: array<${$}, 4> = array<${$}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${T}: ${$} = originalIdx + ${$}(i);
          if (${T} < 0 || ${T} >= ${r[A]}) {
            ${c?`coefs[i + 1] = 0.0;
                        continue;`:o?`return ${u};`:`${T} = max(0, min(${T}, ${r[A]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",A,`u32(${T})`)};
          data[i + 1] = ${A===g?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${E(g)};
    ${E(v)};
  fn getCubicInterpolationCoefs(s: ${$}) -> array<${$}, 4> {
    var absS = abs(s);
    var coeffs: array<${$}, 4> = array<${$}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${$} = 1.0 - absS;
    var twoMinusAbsS: ${$} = 2.0 - absS;
    var onePlusAbsS: ${$} = 1.0 + absS;
    coeffs[0] = ((${s} * onePlusAbsS - 5 * ${s}) * onePlusAbsS + 8 * ${s}) * onePlusAbsS - 4 * ${s};
    coeffs[1] = ((${s} + 2) * absS - (${s} + 3)) * absS * absS + 1;
    coeffs[2] = ((${s} + 2) * oneMinusAbsS - (${s} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${s} * twoMinusAbsS - 5 * ${s}) * twoMinusAbsS + 8 * ${s}) * twoMinusAbsS - 4 * ${s};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${$}, 4>, coefs: array<${$}, 4>) -> ${$} {
    var coefsSum: ${$} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${$} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},Tg=(e,t,r,n,i)=>{let[a,s,o,u,c]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],h=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${h} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(depth, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(height, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(width, ${r[u]} - 1))`)};
      ${Ad(e,c,a,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${h} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${h} = originalIndices[${s}];
      var height:${h} = originalIndices[${o}];
      var width:${h} = originalIndices[${u}];
      ${n?`if (depth < 0 || depth > (${r[s]} - 1) || height < 0 || height > (${r[o]} - 1) || width < 0 || (width > ${r[u]} - 1)) {
      return ${i};
        }`:""};

    depth = max(0, min(depth, ${r[s]} - 1));
      height = max(0, min(height, ${r[o]} - 1));
      width = max(0, min(width, ${r[u]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${r.length>3?`u32(originalIndices[${c}])`:"0"};
      var batch: u32 =  ${r.length>3?`u32(originalIndices[${a}])`:"0"};

      var x111: ${h} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${h} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${h} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${h} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${h} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${h} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${h} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${h} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${h} = abs(depth - ${h}(depth1));
      var dx2: ${h} = abs(${h}(depth2) - depth);
      var dy1: ${h} = abs(height - ${h}(height1));
      var dy2: ${h} = abs(${h}(height2) - height);
      var dz1: ${h} = abs(width - ${h}(width1));
      var dz2: ${h} = abs(${h}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},Sg=(e,t,r,n,i,a)=>{let s=e.dims,o=gg(a,t.axes,s.length),u=yg(s,n,i,t.axes),c=n.slice();n.length===0&&(c=s.map((x,O)=>x===0?1:u[O]/x),t.keepAspectRatioPolicy!=="stretch"&&(u=wg(s,c,t)));let h=de("output",e.dataType,u.length),m=K("input",e.dataType,s.length),g=F.size(u),v=s.length===u.length&&s.every((x,O)=>x===u[O]),$=t.coordinateTransformMode==="tf_crop_and_resize",E=t.extrapolationValue,A=m.type.value,T=x=>`
      ${v?"":`
      ${hg(t.coordinateTransformMode,A)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${_g(m,s)};
              ${mg(t.nearestMode,r,A)};
              ${vg(m,h,s,u,c.length,o.length,$)};
              `;case"linear":return`
              ${bg(h,s,u,c.length,o.length)};
              ${(()=>{if(s.length===2||s.length===4)return`${$g(m,h,s,$,E)}`;if(s.length===3||s.length===5)return`${Tg(m,h,s,$,E)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(s.length===2||s.length===4)return`${xg(m,h,s,u,c,o,t.cubicCoeffA,$,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${x.registerUniform("output_size","u32").registerUniform("scales","f32",c.length).registerUniform("roi","f32",o.length).declareVariables(m,h)}
      ${x.mainStart()}
        ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${v?"output[global_idx] = input[global_idx];":`
        let output_indices = ${h.offsetToIndices("global_idx")};
        var input_indices: ${m.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${m.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${s.length===2||s.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${c.length>0?t.mode==="cubic"?c:c.length:""}|${i.length>0?i:""}|${o.length>0?o:""}|${v}|${t.mode==="nearest"?s.length:s}`,inputDependencies:["rank"]},getShaderSource:T,getRunData:()=>({outputs:[{dims:u,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:[{type:12,data:g},{type:1,data:c},{type:1,data:o},...ce(s,u)]})}},Eg=e=>{let t=e.customDataBuffer;return new Uint32Array(t.buffer,t.byteOffset,1)[0]},s1=(e,t)=>{let r=[],n=[],i=[],a=Eg(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");fg(e.inputs,t,a,r,n,i),e.compute(Sg(e.inputs[0],t,a,r,n,i),{inputs:[0]})},o1=e=>{let t=e.antialias,r=e.axes,n=e.coordinateTransformMode,i=e.cubicCoeffA,a=e.excludeOutside!==0,s=e.extrapolationValue,o=e.keepAspectRatioPolicy,u=e.mode,c=e.nearestMode===""?"simple":e.nearestMode;return Ge({antialias:t,axes:r,coordinateTransformMode:n,cubicCoeffA:i,excludeOutside:a,extrapolationValue:s,keepAspectRatioPolicy:o,mode:u,nearestMode:c})}}),kg,Ig,u1,v$=Q(()=>{"use strict";ge(),$e(),Te(),kg=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],n=e[2];if(t.dataType!==r.dataType||t.dataType!==n.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let i=t.dims[t.dims.length-1],a=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==i)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==a)throw new Error("Skip must have the same sequence length as input");if(n.dims.length!==1)throw new Error("Gamma must be 1D");if(n.dims[n.dims.length-1]!==i)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let s=e[3];if(s.dims.length!==1)throw new Error("Beta must be 1D");if(s.dims[s.dims.length-1]!==i)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let s=e[4];if(s.dims.length!==1)throw new Error("Bias must be 1D");if(s.dims[s.dims.length-1]!==i)throw new Error("Bias must have the same hidden size as input")}},Ig=(e,t,r,n)=>{let i=t.simplified,a=e[0].dims,s=F.size(a),o=a,u=s,c=a.slice(-1)[0],h=n?a.slice(0,-1).concat(1):[],m=!i&&e.length>3,g=e.length>4,v=n&&r>1,$=n&&r>2,E=r>3,A=64,T=Je(c),x=[{type:12,data:u},{type:12,data:T},{type:12,data:c},{type:1,data:t.epsilon}],O=M=>{let D=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],S=[K("x",e[0].dataType,e[0].dims,T),K("skip",e[1].dataType,e[1].dims,T),K("gamma",e[2].dataType,e[2].dims,T)];m&&S.push(K("beta",e[3].dataType,e[3].dims,T)),g&&S.push(K("bias",e[4].dataType,e[4].dims,T)),S.push(de("output",e[0].dataType,o,T)),v&&S.push(de("mean_output",1,h)),$&&S.push(de("inv_std_output",1,h)),E&&S.push(de("input_skip_bias_sum",e[0].dataType,o,T));let k=ct(e[0].dataType),G=ct(1,T);return`

      ${M.registerUniforms(D).declareVariables(...S)}
      var<workgroup> sum_shared : array<${G}, ${A}>;
      var<workgroup> sum_squared_shared : array<${G}, ${A}>;

      ${M.mainStart([A,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${A};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${A};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${A-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${g?"bias[offset1d + i]":k+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${E?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${Xn(k,T,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${A};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${Mr("sum",T)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${Mr("square_sum",T)} / f32(uniforms.hidden_size) ${i?"":"- mean * mean"} + uniforms.epsilon);
        ${v?"mean_output[global_idx] = mean;":""}
        ${$?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${i?"":`- ${k}(mean)`}) *
            ${k}(inv_std_dev) * gamma[offset1d + i]
            ${m?"+ beta[offset1d + i]":""};
        }
      }`},B=[{dims:o,dataType:e[0].dataType}];return r>1&&B.push({dims:h,dataType:1}),r>2&&B.push({dims:h,dataType:1}),r>3&&B.push({dims:a,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${T};${v};${$};${E}`,inputDependencies:e.map((M,D)=>"type")},getShaderSource:O,getRunData:()=>({outputs:B,dispatchGroup:{x:Math.ceil(u/c)},programUniforms:x})}},u1=(e,t)=>{kg(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute(Ig(e.inputs,t,e.outputCount,!1),{outputs:r})}}),Cg,Aa,Ag,Od,Og,zg,l1,d1,_$=Q(()=>{"use strict";ge(),$e(),et(),Te(),Cg=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,n)=>{if(e[n+1].dataType!==6&&e[n+1].dataType!==7)throw new Error(`Input ${n} must be an array of int32 or int64`)})},Aa=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(n=>r.push(Number(n)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(n=>r.push(Number(n)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},Ag=(e,t)=>{if(e.length>1){let r=Aa(e,1),n=Aa(e,2),i=Aa(e,3);return i.length===0&&(i=[...Array(e[0].dims.length).keys()]),Ge({starts:r,ends:n,axes:i})}else return t},Od=(e,t,r,n,i)=>{let a=e;return e<0&&(a+=r[n[t]]),i[t]<0?Math.max(0,Math.min(a,r[n[t]]-1)):Math.max(0,Math.min(a,r[n[t]]))},Og=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${r.length-1}; i >= 0; i--) {
            let input_shape_i = ${pe("uniforms.input_shape","i",r.length)};
            let steps_i = ${pe("uniforms.steps","i",r.length)};
            let signs_i = ${pe("uniforms.signs","i",r.length)};
            let starts_i = ${pe("uniforms.starts","i",r.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,zg=(e,t)=>{let r=e[0].dims,n=F.size(r),i=t.axes.length>0?F.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],a=Aa(e,4);a.forEach(T=>T!==0||(()=>{throw new Error("step cannot be 0")})),a.length===0&&(a=Array(i.length).fill(1));let s=t.starts.map((T,x)=>Od(T,x,r,i,a)),o=t.ends.map((T,x)=>Od(T,x,r,i,a));if(i.length!==s.length||i.length!==o.length)throw new Error("start, ends and axes should have the same number of elements");if(i.length!==r.length)for(let T=0;T<r.length;++T)i.includes(T)||(s.splice(T,0,0),o.splice(T,0,r[T]),a.splice(T,0,1));let u=a.map(T=>Math.sign(T));a.forEach((T,x,O)=>{if(T<0){let B=(o[x]-s[x])/T,M=s[x],D=M+B*a[x];s[x]=D,o[x]=M,O[x]=-T}});let c=r.slice(0);i.forEach((T,x)=>{c[T]=Math.ceil((o[T]-s[T])/a[T])});let h={dims:c,dataType:e[0].dataType},m=de("output",e[0].dataType,c.length),g=K("input",e[0].dataType,e[0].dims.length),v=F.size(c),$=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:s.length},{name:"signs",type:"i32",length:u.length},{name:"steps",type:"u32",length:a.length}],E=[{type:12,data:v},{type:12,data:s},{type:6,data:u},{type:12,data:a},...ce(e[0].dims,c)],A=T=>`
      ${T.registerUniforms($).declareVariables(g,m)}
        ${Og(g,m,r)}
        ${T.mainStart()}
          ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${m.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${m.setByOffset("global_idx",g.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${u.length}_${s.length}_${a.length}`,inputDependencies:["rank"]},getShaderSource:A,getRunData:()=>({outputs:[h],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:E})}},l1=(e,t)=>{Cg(e.inputs,t);let r=Ag(e.inputs,t);e.compute(zg(e.inputs,r),{inputs:[0]})},d1=e=>{let t=e.starts,r=e.ends,n=e.axes;return Ge({starts:t,ends:r,axes:n})}}),Bg,Rg,p1,c1,$$=Q(()=>{"use strict";ge(),$e(),et(),Ur(),Te(),Bg=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},Rg=(e,t)=>{let r=e.inputs[0],n=r.dims,i=F.size(n),a=n.length,s=F.normalizeAxis(t.axis,a),o=s<n.length-1,u,c=[];o?(c=Array.from({length:a},(S,k)=>k),c[s]=a-1,c[a-1]=s,u=e.compute(Ut(r,c),{inputs:[r],outputs:[-1]})[0]):u=r;let h=u.dims,m=h[a-1],g=i/m,v=Je(m),$=m/v,E=64;g===1&&(E=256);let A=(S,k)=>k===4?`max(max(${S}.x, ${S}.y), max(${S}.z, ${S}.w))`:k===2?`max(${S}.x, ${S}.y)`:k===3?`max(max(${S}.x, ${S}.y), ${S}.z)`:S,T=K("x",u.dataType,u.dims,v),x=de("result",u.dataType,u.dims,v),O=T.type.value,B=ct(u.dataType)==="f32"?`var threadMax = ${O}(-3.4028234663852886e+38f);`:`var threadMax = ${O}(-65504.0h);`,M=S=>`
      var<workgroup> rowMaxShared : ${O};
      var<workgroup> rowSumShared : ${O};
      var<workgroup> threadShared : array<${O}, ${E}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${O} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${O}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${S.registerUniform("packedCols","i32").declareVariables(T,x)}
      ${S.mainStart(E)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${E};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${B}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${O}(${A("threadShared[0]",v)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${O}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${O}(${Mr("threadShared[0]",v)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${O}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,D=e.compute({name:"Softmax",shaderCache:{hint:`${v};${E}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:h,dataType:u.dataType}],dispatchGroup:{x:g},programUniforms:[{type:6,data:$}]}),getShaderSource:M},{inputs:[u],outputs:[o?-1:0]})[0];o&&e.compute(Ut(D,c),{inputs:[D]})},p1=(e,t)=>{Bg(e.inputs),Rg(e,t)},c1=e=>Ge({axis:e.axis})}),zd,Mg,Ng,Dg,f1,x$=Q(()=>{"use strict";ge(),$e(),Te(),zd=e=>Array.from(e.getBigInt64Array(),Number),Mg=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(zd(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},Ng=(e,t)=>{let r=[];for(let n=0;n<e.length;++n)r.push(e[n]*t[n]);return r},Dg=(e,t)=>{let r=e[0].dims,n=t??zd(e[1]),i=Ng(r,n),a=F.size(i),s=e[0].dataType,o=K("input",s,r.length),u=de("output",s,i.length),c=h=>`
      const inputShape = ${o.indices(...r)};
      ${h.registerUniform("output_size","u32").declareVariables(o,u)}
      ${h.mainStart()}
      ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${u.offsetToIndices("global_idx")};
      var input_indices: ${o.type.indices};
      for (var i = 0; i < ${r.length}; i++) {
        let input_dim_i = ${o.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${u.indicesGet("output_indices","i")}  % input_dim_i;

        ${o.indicesSet("input_indices","i","input_dim_value")}
      }
      ${u.setByOffset("global_idx",o.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${n}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:[{type:12,data:a},...ce(e[0].dims,i)]}),getShaderSource:c}},f1=e=>{Mg(e.inputs),e.compute(Dg(e.inputs),{inputs:[0]})}}),Ug,Lg,h1,T$=Q(()=>{"use strict";ge(),$e(),Te(),Ug=(e,t,r,n,i)=>{let a=de("output_data",i,r.length,4),s=K("a_data",t[1].dataType,t[1].dims.length,4),o=K("b_data",t[2].dataType,t[2].dims.length,4),u=K("c_data",t[0].dataType,t[0].dims.length,4),c,h=(m,g,v)=>`select(${g}, ${m}, ${v})`;if(!n)c=a.setByOffset("global_idx",h(s.getByOffset("global_idx"),o.getByOffset("global_idx"),u.getByOffset("global_idx")));else{let m=(g,v,$="")=>{let E=`a_data[index_a${v}][component_a${v}]`,A=`b_data[index_b${v}][component_b${v}]`,T=`bool(c_data[index_c${v}] & (0xffu << (component_c${v} * 8)))`;return`
            let output_indices${v} = ${a.offsetToIndices(`global_idx * 4u + ${v}u`)};
            let offset_a${v} = ${s.broadcastedIndicesToOffset(`output_indices${v}`,a)};
            let offset_b${v} = ${o.broadcastedIndicesToOffset(`output_indices${v}`,a)};
            let offset_c${v} = ${u.broadcastedIndicesToOffset(`output_indices${v}`,a)};
            let index_a${v} = offset_a${v} / 4u;
            let index_b${v} = offset_b${v} / 4u;
            let index_c${v} = offset_c${v} / 4u;
            let component_a${v} = offset_a${v} % 4u;
            let component_b${v} = offset_b${v} % 4u;
            let component_c${v} = offset_c${v} % 4u;
            ${g}[${v}] = ${$}(${h(E,A,T)});
          `};i===9?c=`
            var data = vec4<u32>(0);
            ${m("data",0,"u32")}
            ${m("data",1,"u32")}
            ${m("data",2,"u32")}
            ${m("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:c=`
            ${m("output_data[global_idx]",0)}
            ${m("output_data[global_idx]",1)}
            ${m("output_data[global_idx]",2)}
            ${m("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(u,s,o,a)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${c}
      }`},Lg=e=>{let t=e[1].dims,r=e[2].dims,n=e[0].dims,i=e[1].dataType,a=!(F.areEqual(t,r)&&F.areEqual(r,n)),s=t,o=F.size(t);if(a){let c=ei.calcShape(ei.calcShape(t,r,!1),n,!1);if(!c)throw new Error("Can't perform where op on the given tensors");s=c,o=F.size(s)}let u=Math.ceil(o/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:c=>Ug(c,e,s,a,i),getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(o/64/4)},programUniforms:[{type:12,data:u},...ce(n,t,r,s)]})}},h1=e=>{e.compute(Lg(e.inputs))}}),m1,S$=Q(()=>{"use strict";U_(),Gp(),L_(),P_(),W_(),G_(),q_(),K_(),Y_(),Q_(),X_(),J_(),e$(),t$(),r$(),n$(),i$(),a$(),s$(),o$(),u$(),l$(),d$(),p$(),c$(),f$(),Rb(),h$(),m$(),g$(),y$(),w$(),Wp(),b$(),Lb(),v$(),_$(),$$(),Db(),x$(),Ur(),qp(),T$(),m1=new Map([["Abs",[aw]],["Acos",[sw]],["Acosh",[ow]],["Add",[Gw]],["ArgMax",[tw,jd]],["ArgMin",[ew,jd]],["Asin",[uw]],["Asinh",[lw]],["Atan",[dw]],["Atanh",[pw]],["Attention",[rw]],["AveragePool",[Kb,jb]],["BatchNormalization",[nw]],["BiasAdd",[iw]],["BiasSplitGelu",[Ww]],["Cast",[fw,cw]],["Ceil",[mw]],["Clip",[hw]],["Concat",[Xw,Jw]],["Conv",[Jd,Xd]],["ConvTranspose",[lb,ub]],["Cos",[gw]],["Cosh",[yw]],["CumSum",[db,pb]],["DepthToSpace",[cb,fb]],["DequantizeLinear",[t1,r1]],["DFT",[hb,mb]],["Div",[qw]],["Einsum",[gb,yb]],["Elu",[ww,Na]],["Equal",[Vw]],["Erf",[bw]],["Exp",[vw]],["Expand",[wb]],["FastGelu",[bb]],["Floor",[_w]],["FusedConv",[Jd,Xd]],["Gather",[_b,vb]],["GatherElements",[kb,Eb]],["GatherBlockQuantized",[Tb,Sb]],["GatherND",[$b,xb]],["Gelu",[$w]],["Gemm",[Cb,Ib]],["GlobalAveragePool",[Yb,Zb]],["GlobalMaxPool",[e1,Jb]],["Greater",[Kw]],["GreaterOrEqual",[Yw]],["GridSample",[Ab,Ob]],["GroupQueryAttention",[Pb]],["HardSigmoid",[Aw,Cw]],["HardSwish",[Ow]],["InstanceNormalization",[Wb]],["LayerNormalization",[Gb]],["LeakyRelu",[xw,Na]],["Less",[Zw]],["LessOrEqual",[Qw]],["Log",[Lw]],["MatMul",[qb]],["MatMulNBits",[Vb,Fb]],["MaxPool",[Qb,Xb]],["Mul",[Fw]],["MultiHeadAttention",[Bb,zb]],["Neg",[Sw]],["Not",[Tw]],["Pad",[Hb]],["Pow",[Hw]],["QuickGelu",[Pw,Na]],["Range",[n1]],["Reciprocal",[Ew]],["ReduceMin",[Zy]],["ReduceMean",[Vy]],["ReduceMax",[Ky]],["ReduceSum",[Qy]],["ReduceProd",[Yy]],["ReduceL1",[Fy]],["ReduceL2",[Hy]],["ReduceLogSum",[Jy]],["ReduceLogSumExp",[jy]],["ReduceSumSquare",[Xy]],["Relu",[kw]],["Resize",[s1,o1]],["RotaryEmbedding",[Ub]],["ScatterND",[a1,i1]],["Sigmoid",[Iw]],["Sin",[zw]],["Sinh",[Bw]],["Slice",[l1,d1]],["SkipLayerNormalization",[u1]],["Split",[Mb,Nb]],["Sqrt",[Rw]],["Softmax",[p1,c1]],["Sub",[jw]],["Tan",[Mw]],["Tanh",[Nw]],["ThresholdedRelu",[Uw,Na]],["Tile",[f1]],["Transpose",[zy,By]],["Where",[h1]]])}),g1,E$=Q(()=>{"use strict";Lt(),Sr(),Te(),g1=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,n,i){Vt(e.programInfo.name);let a=this.backend.device,s=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let o=[];for(let c of t)o.push({binding:o.length,resource:{buffer:c.buffer}});for(let c of r)o.push({binding:o.length,resource:{buffer:c.buffer}});i&&o.push({binding:o.length,resource:i});let u=a.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:o,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let c={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:u,dispatchGroup:n};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(c)}s.setPipeline(e.computePipeline),s.setBindGroup(0,u),s.dispatchWorkgroups(...n),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),Dt(e.programInfo.name)}dispose(){}build(e,t){Vt(e.name);let r=this.backend.device,n=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(c=>{r.features.has(c.feature)&&n.push(`enable ${c.extension};`)});let i=Oy(t,this.backend.device.limits),a=e.getShaderSource(i),s=`${n.join(`
`)}
${i.additionalImplementations}
${a}`,o=r.createShaderModule({code:s,label:e.name});Ue("verbose",()=>`[WebGPU] ${e.name} shader code: ${s}`);let u=r.createComputePipeline({compute:{module:o,entryPoint:"main"},layout:"auto",label:e.name});return Dt(e.name),{programInfo:e,computePipeline:u,uniformVariablesInfo:i.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,n=typeof e=="number"?1:e.z||1,i=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=i&&r<=i&&n<=i)return[t,r,n];let a=t*r*n,s=Math.ceil(Math.sqrt(a));if(s>i){if(s=Math.ceil(Math.cbrt(a)),s>i)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[s,s,s]}else return[s,s,1]}}}),y1={};ni(y1,{WebGpuBackend:()=>w1});var Pg,Wg,Gg,w1,k$=Q(()=>{"use strict";Lt(),ge(),Sr(),Ey(),N_(),S$(),E$(),Pg=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let n=0;n<e.length;++n){let i=e[n].dataType;switch(t[n]){case"none":{r.push("");break}case"type":{r.push(`${i}`);break}case"rank":{let a=e[n].dims.length;r.push(`${i};${a}`);break}case"dims":{let a=e[n].dims.join(",");r.push(`${i};${a}`);break}default:throw new Error(`unsupported input dependency: ${t[n]}`)}}return r.join("|")},Wg=(e,t,r)=>{var i,a;let n=e.name;return(i=e.shaderCache)!=null&&i.hint&&(n+="["+e.shaderCache.hint+"]"),n+=":"+r+`:${Pg(t,((a=e.shaderCache)==null?void 0:a.inputDependencies)??new Array(t.length).fill("dims"))}`,n},Gg=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},w1=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],n={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r},i=o=>t.features.has(o)&&r.push(o)&&!0;i("chromium-experimental-timestamp-query-inside-passes")||i("timestamp-query"),i("shader-f16"),i("subgroups"),this.device=await t.requestDevice(n);let a=t,s=t.info??(typeof a.requestAdapterInfo=="function"?await a.requestAdapterInfo():void 0);this.adapterInfo=new Gg(s),this.gpuDataManager=Cy(this),this.programManager=new g1(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,Dp(e.logLevel,!!e.debug),this.device.onuncapturederror=o=>{o.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${o.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!0}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){var e;typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose(),this.device&&((e=this.env)!=null&&e.webgpu)&&this.device.lost.then(()=>{delete this.env.webgpu.device})}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;Vt(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{var n;let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let i=0;i<t.length/2;i++){let a=r[i],s=a.kernelId,o=this.kernels.get(s),u=o.kernelType,c=o.kernelName,h=a.programName,m=a.inputTensorViews,g=a.outputTensorViews,v=t[i*2],$=t[i*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=v);let E=Number(v-this.queryTimeBase),A=Number($-this.queryTimeBase);if(!Number.isSafeInteger(E)||!Number.isSafeInteger(A))throw new RangeError("incorrect timestamp range");if((n=this.env.webgpu.profiling)!=null&&n.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:m.map(T=>({dims:T.dims,dataType:Tr(T.dataType)})),outputsMetadata:g.map(T=>({dims:T.dims,dataType:Tr(T.dataType)})),kernelId:s,kernelType:u,kernelName:c,programName:h,startTime:E,endTime:A});else{let T="";m.forEach((O,B)=>{T+=`input[${B}]: [${O.dims}] | ${Tr(O.dataType)}, `});let x="";g.forEach((O,B)=>{x+=`output[${B}]: [${O.dims}] | ${Tr(O.dataType)}, `}),console.log(`[profiling] kernel "${s}|${u}|${c}|${h}" ${T}${x}start time: ${E} ns, execution time: ${A-E} ns`)}ko("GPU",`${h}::${v}::${$}`)}e.unmap(),this.pendingQueries.delete(e)}),Dt()}run(e,t,r,n,i,a){Vt(e.name);let s=[];for(let x=0;x<t.length;++x){let O=t[x].data;if(O===0)continue;let B=this.gpuDataManager.get(O);if(!B)throw new Error(`no GPU data for input: ${O}`);s.push(B)}let{outputs:o,dispatchGroup:u,programUniforms:c}=e.getRunData(t),h=r.length===0?o.map((x,O)=>O):r;if(h.length!==o.length)throw new Error(`Output size ${h.length} must be equal to ${o.length}.`);let m=[],g=[];for(let x=0;x<o.length;++x){if(!Number.isInteger(h[x])||h[x]<-3||h[x]>=a)throw new Error(`Invalid output index: ${h[x]}`);if(h[x]===-3)continue;let O=h[x]===-1,B=h[x]===-2,M=O||B?i(o[x].dataType,o[x].dims):n(h[x],o[x].dataType,o[x].dims);if(m.push(M),M.data===0)continue;let D=this.gpuDataManager.get(M.data);if(!D)throw new Error(`no GPU data for output: ${M.data}`);if(O&&this.temporaryData.push(D),B){let S=this.kernelPersistentData.get(this.currentKernelId);S||(S=[],this.kernelPersistentData.set(this.currentKernelId,S)),S.push(D)}g.push(D)}if(s.length!==t.length||g.length!==m.length){if(g.length===0)return Dt(e.name),m;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let v;if(c){let x=0,O=[];c.forEach(S=>{let k=typeof S.data=="number"?[S.data]:S.data;if(k.length===0)return;let G=S.type===10?2:4,j,J;S.type===10?(J=k.length>4?16:k.length>2?8:k.length*G,j=k.length>4?16:G*k.length):(J=k.length<=2?k.length*G:16,j=16),x=Math.ceil(x/J)*J,O.push(x);let Y=S.type===10?8:4;x+=k.length>4?Math.ceil(k.length/Y)*j:k.length*G});let B=16;x=Math.ceil(x/B)*B;let M=new ArrayBuffer(x);c.forEach((S,k)=>{let G=O[k],j=typeof S.data=="number"?[S.data]:S.data;if(S.type===6)new Int32Array(M,G,j.length).set(j);else if(S.type===12)new Uint32Array(M,G,j.length).set(j);else if(S.type===10)new Uint16Array(M,G,j.length).set(j);else if(S.type===1)new Float32Array(M,G,j.length).set(j);else throw new Error(`Unsupported uniform type: ${Tr(S.type)}`)});let D=this.gpuDataManager.create(x,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(D.buffer,0,M,0,x),this.gpuDataManager.release(D.id),v={offset:0,size:x,buffer:D.buffer}}let $=this.programManager.normalizeDispatchGroupSize(u),E=$[1]===1&&$[2]===1,A=Wg(e,t,E),T=this.programManager.getArtifact(A);if(T||(T=this.programManager.build(e,$),this.programManager.setArtifact(A,T),Ue("info",()=>`[artifact] key: ${A}, programName: ${e.name}`)),c&&T.uniformVariablesInfo){if(c.length!==T.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${T.uniformVariablesInfo.length}, got ${c.length} in program "${T.programInfo.name}".`);for(let x=0;x<c.length;x++){let O=c[x],B=O.type,M=typeof O.data=="number"?1:O.data.length,[D,S]=T.uniformVariablesInfo[x];if(B!==D||M!==S)throw new Error(`Uniform variable ${x} mismatch: expect type ${D} with size ${S}, got type ${B} with size ${M} in program "${T.programInfo.name}".`)}}if(Ue("info",()=>`[ProgramManager] run "${e.name}" (key=${A}) with ${$[0]}x${$[1]}x${$[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let x={kernelId:this.currentKernelId,programName:T.programInfo.name,inputTensorViews:t,outputTensorViews:m};this.pendingKernels.push(x),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(x)}return this.programManager.run(T,s,g,$,v),Dt(e.name),m}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,n){let i=m1.get(e);if(!i)throw new Error(`kernel not implemented: ${e}`);let a={kernelType:e,kernelName:n,kernelEntry:i[0],attributes:[i[1],r]};this.kernels.set(t,a)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let n=this.kernels.get(e);if(!n)throw new Error(`kernel not created: ${e}`);let i=n.kernelType,a=n.kernelName,s=n.kernelEntry,o=n.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${i}] ${a}" is not allowed to be called recursively`);this.currentKernelId=e,o[0]&&(o[1]=o[0](o[1]),o[0]=void 0),Ue("info",()=>`[WebGPU] Start to run kernel "[${i}] ${a}"...`);let u=this.env.debug;this.temporaryData=[];try{return u&&this.device.pushErrorScope("validation"),s(t,o[1]),0}catch(c){return r.push(Promise.resolve(`[WebGPU] Kernel "[${i}] ${a}" failed. ${c}`)),1}finally{u&&r.push(this.device.popErrorScope().then(c=>c?`GPU validation error for kernel "[${i}] ${a}": ${c.message}`:null));for(let c of this.temporaryData)this.gpuDataManager.release(c.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,n){let i=this.sessionExternalDataMapping.get(e);i||(i=new Map,this.sessionExternalDataMapping.set(e,i));let a=i.get(t),s=this.gpuDataManager.registerExternalBuffer(r,n,a);return i.set(t,[s,r]),s}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let n=await Vd(this,e,t);return Up(n.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){var e;this.queryType="none",(((e=this.env.webgpu.profiling)==null?void 0:e.mode)==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){Ue("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){Ue("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){Ue("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let n=0;n<r;n++){let i=this.getComputePassEncoder(),a=e[n];this.writeTimestamp(this.pendingDispatchNumber*2),i.setPipeline(a.computePipeline),i.setBindGroup(0,a.bindGroup),i.dispatchWorkgroups(...a.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[n]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),b1={};ni(b1,{init:()=>v1});var yo,qg,v1,I$=Q(()=>{"use strict";ge(),Sr(),$e(),M_(),yo=class _1{constructor(t,r,n,i){this.module=t,this.dataType=r,this.data=n,this.dims=i}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=F.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=F.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=F.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=F.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(F.size(t)!==F.size(this.dims))throw new Error("Invalid new shape");return new _1(this.module,this.dataType,this.data,t)}},qg=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo,this.deviceLimits=t.device.limits;let n=e.PTR_SIZE,i=r/e.PTR_SIZE,a=n===4?"i32":"i64";this.opKernelContext=Number(e.getValue(n*i++,a));let s=Number(e.getValue(n*i++,a));this.outputCount=Number(e.getValue(n*i++,a)),this.customDataOffset=Number(e.getValue(n*i++,"*")),this.customDataSize=Number(e.getValue(n*i++,a));let o=[];for(let u=0;u<s;u++){let c=Number(e.getValue(n*i++,a)),h=Number(e.getValue(n*i++,"*")),m=Number(e.getValue(n*i++,a)),g=[];for(let v=0;v<m;v++)g.push(Number(e.getValue(n*i++,a)));o.push(new yo(e,c,h,g))}this.inputs=o}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){var s;let r=((s=t==null?void 0:t.inputs)==null?void 0:s.map(o=>typeof o=="number"?this.inputs[o]:o))??this.inputs,n=(t==null?void 0:t.outputs)??[],i=(o,u,c)=>new yo(this.module,u,this.output(o,c),c),a=(o,u)=>{let c=yn(o,u);if(!c)throw new Error(`Unsupported data type: ${o}`);let h=c>0?this.backend.gpuDataManager.create(c).id:0;return new yo(this.module,o,h,u)};return this.backend.run(e,r,n,i,a,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let n=this.module.PTR_SIZE,i=n===4?"i32":"i64",a=this.module.stackAlloc((1+t.length)*n);this.module.setValue(a,t.length,i);for(let s=0;s<t.length;s++)this.module.setValue(a+n*(s+1),t[s],i);return this.module._JsepOutput(this.opKernelContext,e,a)}catch(n){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${n}`)}finally{this.module.stackRestore(r)}}},v1=async(e,t,r,n)=>{let i=t.jsepInit;if(!i)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let a=(k$(),Ga(y1)).WebGpuBackend,s=new a;await s.initialize(r,n),i("webgpu",[s,o=>s.alloc(Number(o)),o=>s.free(o),(o,u,c,h=!1)=>{if(h)Ue("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(o)}, dst=${Number(u)}, size=${Number(c)}`),s.memcpy(Number(o),Number(u));else{Ue("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(o)}, gpuDataId=${Number(u)}, size=${Number(c)}`);let m=t.HEAPU8.subarray(Number(o>>>0),Number(o>>>0)+Number(c));s.upload(Number(u),m)}},async(o,u,c)=>{Ue("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${o}, dataOffset=${u}, size=${c}`),await s.download(Number(o),()=>t.HEAPU8.subarray(Number(u)>>>0,Number(u+c)>>>0))},(o,u,c)=>s.createKernel(o,Number(u),c,t.UTF8ToString(t._JsepGetNodeName(Number(u)))),o=>s.releaseKernel(o),(o,u,c,h)=>{Ue("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${c}, kernel=${o}, contextDataOffset=${u}`);let m=new qg(t,s,Number(u));return s.computeKernel(Number(o),m,h)},()=>s.captureBegin(),()=>s.captureEnd(),()=>s.replay()])}else{let a=new Iy(r);i("webnn",[a,()=>a.reserveTensorId(),s=>a.releaseTensorId(s),async(s,o,u,c,h)=>a.ensureTensor(s,o,u,c,h),(s,o)=>{a.uploadTensor(s,o)},async(s,o)=>a.downloadTensor(s,o),(s,o)=>a.registerMLContext(s,o),!!r.trace])}}}),Vg,Zp,Yp,Cr,Fg,Bd,Mo,Qp,Xp,Oa,Hg,dn,$1,x1,Rd,Jp,ec,tc,T1=Q(()=>{"use strict";Lt(),z_(),B_(),ge(),kn(),Bp(),Np(),Vg=(e,t)=>{He()._OrtInit(e,t)!==0&&We("Can't initialize onnxruntime.")},Zp=async e=>{Vg(e.wasm.numThreads,Ao(e.logLevel))},Yp=async(e,t)=>{var n,i;(i=(n=He()).asyncInit)==null||i.call(n);let r=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(r){if(typeof r.limits!="object"||typeof r.features!="object"||typeof r.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let a=e.webgpu.powerPreference;if(a!==void 0&&a!=="low-power"&&a!=="high-performance")throw new Error(`Invalid powerPreference setting: "${a}"`);let s=e.webgpu.forceFallbackAdapter;if(s!==void 0&&typeof s!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${s}"`);if(r=await navigator.gpu.requestAdapter({powerPreference:a,forceFallbackAdapter:s}),!r)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let a=(I$(),Ga(b1)).init;t==="webgpu"&&await a("webgpu",He(),e,r),t==="webnn"&&await a("webnn",He(),e)}},Cr=new Map,Fg=e=>{let t=He(),r=t.stackSave();try{let n=t.PTR_SIZE,i=t.stackAlloc(2*n);t._OrtGetInputOutputCount(e,i,i+n)!==0&&We("Can't get session input/output count.");let a=n===4?"i32":"i64";return[Number(t.getValue(i,a)),Number(t.getValue(i+n,a))]}finally{t.stackRestore(r)}},Bd=(e,t)=>{let r=He(),n=r.stackSave(),i=0;try{let a=r.PTR_SIZE,s=r.stackAlloc(2*a);r._OrtGetInputOutputMetadata(e,t,s,s+a)!==0&&We("Can't get session input/output metadata.");let o=Number(r.getValue(s,"*"));i=Number(r.getValue(s+a,"*"));let u=r.HEAP32[i/4];if(u===0)return[o,0];let c=r.HEAPU32[i/4+1],h=[];for(let m=0;m<c;m++){let g=Number(r.getValue(i+8+m*a,"*"));h.push(g!==0?r.UTF8ToString(g):Number(r.getValue(i+8+(m+c)*a,"*")))}return[o,u,h]}finally{r.stackRestore(n),i!==0&&r._OrtFree(i)}},Mo=e=>{let t=He(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},Qp=async(e,t)=>{var m,g,v,$;let r,n,i=He();Array.isArray(e)?[r,n]=e:e.buffer===i.HEAPU8.buffer?[r,n]=[e.byteOffset,e.byteLength]:[r,n]=Mo(e);let a=0,s=0,o=0,u=[],c=[],h=[];try{if([s,u]=await $y(t),(t==null?void 0:t.externalData)&&i.mountExternalData){let k=[];for(let G of t.externalData){let j=typeof G=="string"?G:G.path,J=typeof G=="string"?G:G.data;k.push(Po(J).then(Y=>{i.mountExternalData(j,Y)}))}await Promise.all(k)}for(let k of(t==null?void 0:t.executionProviders)??[])if((typeof k=="string"?k:k.name)==="webnn"){if(i.shouldTransferToMLTensor=!1,typeof k!="string"){let G=k,j=G==null?void 0:G.context,J=G==null?void 0:G.gpuDevice,Y=G==null?void 0:G.deviceType,q=G==null?void 0:G.powerPreference;j?i.currentContext=j:J?i.currentContext=await i.webnnCreateMLContext(J):i.currentContext=await i.webnnCreateMLContext({deviceType:Y,powerPreference:q})}else i.currentContext=await i.webnnCreateMLContext();break}a=await i._OrtCreateSession(r,n,s),(m=i.webgpuOnCreateSession)==null||m.call(i,a),a===0&&We("Can't create a session."),(g=i.jsepOnCreateSession)==null||g.call(i),i.currentContext&&(i.webnnRegisterMLContext(a,i.currentContext),i.currentContext=void 0,i.shouldTransferToMLTensor=!0);let[E,A]=Fg(a),T=!!(t!=null&&t.enableGraphCapture),x=[],O=[],B=[],M=[],D=[];for(let k=0;k<E;k++){let[G,j,J]=Bd(a,k);G===0&&We("Can't get an input name."),c.push(G);let Y=i.UTF8ToString(G);x.push(Y),B.push(j===0?{name:Y,isTensor:!1}:{name:Y,isTensor:!0,type:Tr(j),shape:J})}for(let k=0;k<A;k++){let[G,j,J]=Bd(a,k+E);G===0&&We("Can't get an output name."),h.push(G);let Y=i.UTF8ToString(G);O.push(Y),M.push(j===0?{name:Y,isTensor:!1}:{name:Y,isTensor:!0,type:Tr(j),shape:J});{if(T&&(t==null?void 0:t.preferredOutputLocation)===void 0){D.push("gpu-buffer");continue}let q=typeof(t==null?void 0:t.preferredOutputLocation)=="string"?t.preferredOutputLocation:((v=t==null?void 0:t.preferredOutputLocation)==null?void 0:v[Y])??"cpu",N=i.webnnIsGraphOutput;if(q==="cpu"&&N&&N(a,Y)){D.push("ml-tensor-cpu-output");continue}if(q!=="cpu"&&q!=="cpu-pinned"&&q!=="gpu-buffer"&&q!=="ml-tensor")throw new Error(`Not supported preferred output location: ${q}.`);if(T&&q!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${q}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);D.push(q)}}let S=null;return D.some(k=>k==="gpu-buffer"||k==="ml-tensor"||k==="ml-tensor-cpu-output")&&(o=i._OrtCreateBinding(a),o===0&&We("Can't create IO binding."),S={handle:o,outputPreferredLocations:D,outputPreferredLocationsEncoded:D.map(k=>k==="ml-tensor-cpu-output"?"ml-tensor":k).map(k=>qd(k))}),Cr.set(a,[a,c,h,S,T,!1]),[a,x,O,B,M]}catch(E){throw c.forEach(A=>i._OrtFree(A)),h.forEach(A=>i._OrtFree(A)),o!==0&&i._OrtReleaseBinding(o)!==0&&We("Can't release IO binding."),a!==0&&i._OrtReleaseSession(a)!==0&&We("Can't release session."),E}finally{i._free(r),s!==0&&i._OrtReleaseSessionOptions(s)!==0&&We("Can't release session options."),u.forEach(E=>i._free(E)),($=i.unmountExternalData)==null||$.call(i)}},Xp=e=>{var u,c,h;let t=He(),r=Cr.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[n,i,a,s,o]=r;s&&(o&&t._OrtClearBoundOutputs(s.handle)!==0&&We("Can't clear bound outputs."),t._OrtReleaseBinding(s.handle)!==0&&We("Can't release IO binding.")),(u=t.jsepOnReleaseSession)==null||u.call(t,e),(c=t.webnnOnReleaseSession)==null||c.call(t,e),(h=t.webgpuOnReleaseSession)==null||h.call(t,e),i.forEach(m=>t._OrtFree(m)),a.forEach(m=>t._OrtFree(m)),t._OrtReleaseSession(n)!==0&&We("Can't release session."),Cr.delete(e)},Oa=new Map,Hg=1,dn=new Map,$1=e=>{let t=He(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a LoRA adapter. failed to allocate a buffer of size ${e.byteLength}.`);try{t.HEAPU8.set(e,r);let n=t._OrtCreateLoraAdapter(r,e.byteLength);n===0&&We("Can't create a LoRA adapter.");let i=Hg++;return Oa.set(i,n),i}finally{t._free(r)}},x1=e=>{let t=He(),r=Oa.get(e);if(r===void 0)throw new Error(`cannot release LoRA adapter. invalid adapter id: ${e}`);if(dn.has(e))throw new Error(`cannot release LoRA adapter. the adapter is used by a run in progress. adapter id: ${e}`);t._OrtReleaseLoraAdapter(r)!==0&&We("Can't release LoRA adapter."),Oa.delete(e)},Rd=async(e,t,r,n,i,a,s=!1)=>{if(!e){t.push(0);return}let o=He(),u=o.PTR_SIZE,c=e[0],h=e[1],m=e[3],g=m,v,$;if(c==="string"&&(m==="gpu-buffer"||m==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(s&&m!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${a} when enableGraphCapture is true.`);if(m==="gpu-buffer"){let T=e[2].gpuBuffer;$=yn(gn(c),h);{let x=o.jsepRegisterBuffer;if(!x)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');v=x(n,a,T,$)}}else if(m==="ml-tensor"){let T=e[2].mlTensor;$=yn(gn(c),h);let x=o.webnnRegisterMLTensor;if(!x)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');v=x(n,T,gn(c),h)}else{let T=e[2];if(Array.isArray(T)){$=u*T.length,v=o._malloc($),r.push(v);for(let x=0;x<T.length;x++){if(typeof T[x]!="string")throw new TypeError(`tensor data at index ${x} is not a string`);o.setValue(v+x*u,er(T[x],r),"*")}}else{let x=o.webnnIsGraphInput,O=o.webnnIsGraphOutput;if(c!=="string"&&x&&O){let B=o.UTF8ToString(i);if(x(n,B)||O(n,B)){let M=gn(c);$=yn(M,h),g="ml-tensor";let D=o.webnnCreateTemporaryTensor,S=o.webnnUploadTensor;if(!D||!S)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let k=await D(n,M,h);S(k,new Uint8Array(T.buffer,T.byteOffset,T.byteLength)),v=k}else $=T.byteLength,v=o._malloc($),r.push(v),o.HEAPU8.set(new Uint8Array(T.buffer,T.byteOffset,$),v)}else $=T.byteLength,v=o._malloc($),r.push(v),o.HEAPU8.set(new Uint8Array(T.buffer,T.byteOffset,$),v)}}let E=o.stackSave(),A=o.stackAlloc(4*h.length);try{h.forEach((x,O)=>o.setValue(A+O*u,x,u===4?"i32":"i64"));let T=o._OrtCreateTensor(gn(c),v,$,A,h.length,qd(g));T===0&&We(`Can't create tensor for input/output. session=${n}, index=${a}.`),t.push(T)}finally{o.stackRestore(E)}},Jp=async(e,t,r,n,i,a,s=[])=>{var N,ie,ue,le;let o=He(),u=o.PTR_SIZE,c=Cr.get(e);if(!c)throw new Error(`cannot run inference. invalid session id: ${e}`);let h=c[0],m=c[1],g=c[2],v=c[3],$=c[4],E=c[5],A=[];if(s.length>0){if(v)throw new Error("LoRA adapters are not supported for a session that uses IO binding, e.g. when an output is preferred to be on GPU, or when the WebNN execution provider produces an output.");for(let ne of s){let ae=Oa.get(ne);if(ae===void 0)throw new Error(`cannot run inference. invalid LoRA adapter id: ${ne}`);A.push(ae)}}let T=t.length,x=n.length,O=0,B=[],M=[],D=[],S=[],k=[],G=o.stackSave(),j=o.stackAlloc(T*u),J=o.stackAlloc(T*u),Y=o.stackAlloc(x*u),q=o.stackAlloc(x*u);try{for(let W of s)dn.set(W,(dn.get(W)??0)+1);[O,B]=_y(a,A),_n("wasm prepareInputOutputTensor");for(let W=0;W<T;W++)await Rd(r[W],M,S,e,m[t[W]],t[W],$);for(let W=0;W<x;W++)await Rd(i[W],D,S,e,g[n[W]],T+n[W],$);$n("wasm prepareInputOutputTensor");for(let W=0;W<T;W++)o.setValue(j+W*u,M[W],"*"),o.setValue(J+W*u,m[t[W]],"*");for(let W=0;W<x;W++)o.setValue(Y+W*u,D[W],"*"),o.setValue(q+W*u,g[n[W]],"*");if(v&&!E){let{handle:W,outputPreferredLocations:re,outputPreferredLocationsEncoded:oe}=v;if(m.length!==T)throw new Error(`input count from feeds (${T}) is expected to be always equal to model's input count (${m.length}).`);_n("wasm bindInputsOutputs");for(let Z=0;Z<T;Z++){let Ae=t[Z];await o._OrtBindInput(W,m[Ae],M[Z])!==0&&We(`Can't bind input[${Z}] for session=${e}.`)}for(let Z=0;Z<x;Z++){let Ae=n[Z];(N=i[Z])!=null&&N[3]?(k.push(D[Z]),o._OrtBindOutput(W,g[Ae],D[Z],0)!==0&&We(`Can't bind pre-allocated output[${Z}] for session=${e}.`)):o._OrtBindOutput(W,g[Ae],0,oe[Ae])!==0&&We(`Can't bind output[${Z}] to ${re[Z]} for session=${e}.`)}$n("wasm bindInputsOutputs"),Cr.set(e,[h,m,g,v,$,!0])}(ie=o.jsepOnRunStart)==null||ie.call(o,h),(ue=o.webnnOnRunStart)==null||ue.call(o,h);let ne;v?ne=await o._OrtRunWithBinding(h,v.handle,x,Y,O):ne=await o._OrtRun(h,J,j,T,q,x,Y,O),ne!==0&&We("failed to call OrtRun().");let ae=[],Le=[];_n("wasm ProcessOutputTensor");for(let W=0;W<x;W++){let re=Number(o.getValue(Y+W*u,"*"));if(re===D[W]||k.includes(D[W])){ae.push(i[W]),re!==D[W]&&o._OrtReleaseTensor(re)!==0&&We("Can't release tensor.");continue}let oe=o.stackSave(),Z=o.stackAlloc(4*u),Ae=!1,ve,_e=0;try{o._OrtGetTensorData(re,Z,Z+u,Z+2*u,Z+3*u)!==0&&We(`Can't access output tensor data on index ${W}.`);let nt=u===4?"i32":"i64",Ye=Number(o.getValue(Z,nt));_e=o.getValue(Z+u,"*");let wt=o.getValue(Z+u*2,"*"),Pt=Number(o.getValue(Z+u*3,nt)),Se=[];for(let ke=0;ke<Pt;ke++)Se.push(Number(o.getValue(wt+ke*u,nt)));o._OrtFree(wt)!==0&&We("Can't free memory for tensor dims.");let ye=Se.reduce((ke,be)=>ke*be,1);ve=Tr(Ye);let ze=v==null?void 0:v.outputPreferredLocations[n[W]];if(ve==="string"){if(ze==="gpu-buffer"||ze==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let ke=[];for(let be=0;be<ye;be++){let qe=o.getValue(_e+be*u,"*"),ot=o.getValue(_e+(be+1)*u,"*"),$t=be===ye-1?void 0:ot-qe;ke.push(o.UTF8ToString(qe,$t))}ae.push([ve,Se,ke,"cpu"])}else if(ze==="gpu-buffer"&&ye>0){let ke=o.jsepGetBuffer;if(!ke)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let be=ke(_e),qe=yn(Ye,ye);if(qe===void 0||!Rp(ve))throw new Error(`Unsupported data type: ${ve}`);Ae=!0,ae.push([ve,Se,{gpuBuffer:be,download:o.jsepCreateDownloader(be,qe,ve),dispose:()=>{o._OrtReleaseTensor(re)!==0&&We("Can't release tensor.")}},"gpu-buffer"])}else if(ze==="ml-tensor"&&ye>0){let ke=o.webnnEnsureTensor,be=o.webnnIsGraphInputOutputTypeSupported;if(!ke||!be)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(yn(Ye,ye)===void 0||!Mp(ve))throw new Error(`Unsupported data type: ${ve}`);if(!be(e,ve,!1))throw new Error(`preferredLocation "ml-tensor" for ${ve} output is not supported by current WebNN Context.`);let qe=await ke(e,_e,Ye,Se,!1);Ae=!0,ae.push([ve,Se,{mlTensor:qe,download:o.webnnCreateMLTensorDownloader(_e,ve),dispose:()=>{o.webnnReleaseTensorId(_e),o._OrtReleaseTensor(re)}},"ml-tensor"])}else if(ze==="ml-tensor-cpu-output"&&ye>0){let ke=o.webnnCreateMLTensorDownloader(_e,ve)(),be=ae.length;Ae=!0,Le.push((async()=>{let qe=[be,await ke];return o.webnnReleaseTensorId(_e),o._OrtReleaseTensor(re),qe})()),ae.push([ve,Se,[],"cpu"])}else{let ke=Lo(ve),be=new ke(ye);new Uint8Array(be.buffer,be.byteOffset,be.byteLength).set(o.HEAPU8.subarray(_e,_e+be.byteLength)),ae.push([ve,Se,be,"cpu"])}}finally{o.stackRestore(oe),ve==="string"&&_e&&o._free(_e),Ae||o._OrtReleaseTensor(re)}}v&&!$&&(o._OrtClearBoundOutputs(v.handle)!==0&&We("Can't clear bound outputs."),Cr.set(e,[h,m,g,v,$,!1]));for(let[W,re]of await Promise.all(Le))ae[W][2]=re;return $n("wasm ProcessOutputTensor"),ae}finally{(le=o.webnnOnRunEnd)==null||le.call(o,h),o.stackRestore(G),M.forEach(ne=>o._OrtReleaseTensor(ne)),D.forEach(ne=>o._OrtReleaseTensor(ne)),S.forEach(ne=>o._free(ne)),O!==0&&o._OrtReleaseRunOptions(O),B.forEach(ne=>o._free(ne));for(let ne of s){let ae=dn.get(ne)-1;ae===0?dn.delete(ne):dn.set(ne,ae)}}},ec=e=>{let t=He(),r=Cr.get(e);if(!r)throw new Error("invalid session id");let n=r[0],i=t._OrtEndProfiling(n);i===0&&We("Can't get an profile file name."),t._OrtFree(i)},tc=e=>{let t=[];for(let r of e){let n=r[2];!Array.isArray(n)&&"buffer"in n&&t.push(n.buffer)}return t}}),ur,kt,jn,za,Ba,wo,Md,bo,pn,cn,jg,S1,E1,k1,I1,C1,A1,O1,z1,B1,rc=Q(()=>{"use strict";Lt(),T1(),kn(),Op(),Np(),ur=()=>!!Ze.wasm.proxy&&typeof document<"u",jn=!1,za=!1,Ba=!1,bo=new Map,pn=(e,t)=>{let r=bo.get(e);r?r.push(t):bo.set(e,[t])},cn=()=>{if(jn||!za||Ba||!kt)throw new Error("worker not ready")},jg=e=>{switch(e.data.type){case"init-wasm":jn=!1,e.data.err?(Ba=!0,Md[1](e.data.err)):(za=!0,Md[0]()),wo&&(URL.revokeObjectURL(wo),wo=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=bo.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},S1=async()=>{if(!za){if(jn)throw new Error("multiple calls to 'initWasm()' detected.");if(Ba)throw new Error("previous call to 'initWasm()' failed.");if(jn=!0,ur())return new Promise((e,t)=>{kt==null||kt.terminate(),by().then(([r,n])=>{try{kt=n,kt.onerror=a=>t(a),kt.onmessage=jg,Md=[e,t];let i={type:"init-wasm",in:Ze};!i.in.wasm.wasmPaths&&(r||Gd)&&(i.in.wasm.wasmPaths={wasm:new URL("/assets/ort-wasm-simd-threaded.jsep-Dt5UNR3U.wasm",import.meta.url).href}),kt.postMessage(i),wo=r}catch(i){t(i)}},t)});try{await zp(Ze.wasm),await Zp(Ze),za=!0}catch(e){throw Ba=!0,e}finally{jn=!1}}},E1=async e=>{if(ur())return cn(),new Promise((t,r)=>{pn("init-ep",[t,r]);let n={type:"init-ep",in:{epName:e,env:Ze}};kt.postMessage(n)});await Yp(Ze,e)},k1=async e=>ur()?(cn(),new Promise((t,r)=>{pn("copy-from",[t,r]);let n={type:"copy-from",in:{buffer:e}};kt.postMessage(n,[e.buffer])})):Mo(e),I1=async(e,t)=>{if(ur()){if(t!=null&&t.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return cn(),new Promise((r,n)=>{pn("create",[r,n]);let i={type:"create",in:{model:e,options:{...t}}},a=[];e instanceof Uint8Array&&a.push(e.buffer),kt.postMessage(i,a)})}else return Qp(e,t)},C1=async e=>{if(ur())return cn(),new Promise((t,r)=>{pn("release",[t,r]);let n={type:"release",in:e};kt.postMessage(n)});Xp(e)},A1=async e=>{if(ur())throw new Error("LoRA adapter is not supported for proxy.");let t=typeof e=="string"?await Po(e):e;return $1(t)},O1=async e=>{if(ur())throw new Error("LoRA adapter is not supported for proxy.");x1(e)},z1=async(e,t,r,n,i,a,s)=>{if(ur()){if(s.length>0)throw new Error("LoRA adapter is not supported for proxy.");if(r.some(o=>o[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(i.some(o=>o))throw new Error("pre-allocated output tensor is not supported for proxy.");return cn(),new Promise((o,u)=>{pn("run",[o,u]);let c=r,h={type:"run",in:{sessionId:e,inputIndices:t,inputs:c,outputIndices:n,options:a}};kt.postMessage(h,tc(c))})}else return Jp(e,t,r,n,i,a,s)},B1=async e=>{if(ur())return cn(),new Promise((t,r)=>{pn("end-profiling",[t,r]);let n={type:"end-profiling",in:e};kt.postMessage(n)});ec(e)}}),nc,R1=Q(()=>{"use strict";Lt(),rc(),nc=class{async loadAdapter(e){Vt(),this.adapterId=await A1(e),Dt()}async dispose(){return O1(this.adapterId)}}}),Nd,Kg,M1,C$=Q(()=>{"use strict";Lt(),R1(),rc(),ge(),Ap(),Np(),Nd=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},Kg=e=>{switch(e[3]){case"cpu":return new lr(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!Rp(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:n,dispose:i}=e[2];return lr.fromGpuBuffer(r,{dataType:t,dims:e[1],download:n,dispose:i})}case"ml-tensor":{let t=e[0];if(!Mp(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:n,dispose:i}=e[2];return lr.fromMLTensor(r,{dataType:t,dims:e[1],download:n,dispose:i})}default:throw new Error(`invalid data location: ${e[3]}`)}},M1=class{async fetchModelAndCopyToWasmMemory(e){return k1(await Po(e))}async loadModel(e,t){Vt();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await I1(r,t),Dt()}async dispose(){return C1(this.sessionId)}async run(e,t,r,n=[]){Vt();let i=n.map(v=>{if(!(v instanceof nc))throw new Error("LoRA adapter was not created by the WebAssembly backend.");return v.adapterId}),a=[],s=[];Object.entries(e).forEach(v=>{let $=v[0],E=v[1],A=this.inputNames.indexOf($);if(A===-1)throw new Error(`invalid input '${$}'`);a.push(E),s.push(A)});let o=[],u=[];Object.entries(t).forEach(v=>{let $=v[0],E=v[1],A=this.outputNames.indexOf($);if(A===-1)throw new Error(`invalid output '${$}'`);o.push(E),u.push(A)});let c=a.map((v,$)=>Nd(v,()=>`input "${this.inputNames[s[$]]}"`)),h=o.map((v,$)=>v?Nd(v,()=>`output "${this.outputNames[u[$]]}"`):null),m=await z1(this.sessionId,s,c,u,h,r,i),g={};for(let v=0;v<m.length;v++)g[this.outputNames[u[v]]]=o[v]??Kg(m[v]);return Dt(),g}startProfiling(){}endProfiling(){B1(this.sessionId)}}}),N1,A$=Q(()=>{"use strict";N1=e=>{if(e!=null&&e.epContextDataRead)throw new Error('session option "epContextDataRead" is not supported by ONNX Runtime Web')}}),D1={};ni(D1,{OnnxruntimeWebAssemblyBackend:()=>rp,initializeFlags:()=>tp,wasmBackend:()=>U1});var tp,rp,U1,O$=Q(()=>{"use strict";Lt(),R1(),rc(),C$(),A$(),tp=()=>{(typeof Ze.wasm.initTimeout!="number"||Ze.wasm.initTimeout<0)&&(Ze.wasm.initTimeout=0);let e=Ze.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),Ze.wasm.simd=!1),typeof Ze.wasm.proxy!="boolean"&&(Ze.wasm.proxy=!1),typeof Ze.wasm.trace!="boolean"&&(Ze.wasm.trace=!1),typeof Ze.wasm.numThreads!="number"||!Number.isInteger(Ze.wasm.numThreads)||Ze.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)Ze.wasm.numThreads=1;else{let t=typeof navigator>"u"?f_("node:os").cpus().length:navigator.hardwareConcurrency;Ze.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},rp=class{async init(e){tp(),await S1(),await E1(e)}async createInferenceSessionHandler(e,t){N1(t);let r=new M1;return await r.loadModel(e,t),r}async createLoraAdapterHandler(e){let t=new nc;return await t.loadAdapter(e),t}},U1=new rp});Lt();Lt();Lt();var z$="1.31.1";{let e=(O$(),Ga(D1)).wasmBackend;Qn("webgpu",e,5),Qn("webnn",e,5),Qn("cpu",e,10),Qn("wasm",e,10)}Object.defineProperty(Ze.versions,"web",{value:z$,enumerable:!0});/**
* @license
* Copyright 2021 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*//**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 *//**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */Ze.wasm.wasmPaths="https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/";Ze.wasm.numThreads=1;const Xe=e=>document.getElementById(e),Wo=Xe("fileInput"),Nr=Xe("dropzone"),L1=Xe("editor");let zr=null,P1="image",Jn=null,No=3840,Do="image/png",Pa=null,qt=null,Ar=null,Ua="";const B$="https://huggingface.co/vlad-grig/realesr-general-x4v3-onnx/resolve/main/onnx/model_fp16.onnx",Zg="https://huggingface.co/vlad-grig/realesr-general-x4v3-onnx/resolve/main/onnx/model.onnx";Xe("browseBtn").onclick=()=>Wo.click();Nr.onclick=e=>{e.target.id!=="browseBtn"&&Wo.click()};["dragenter","dragover"].forEach(e=>{Nr.addEventListener(e,t=>{t.preventDefault(),Nr.classList.add("drag")})});["dragleave","drop"].forEach(e=>{Nr.addEventListener(e,t=>{t.preventDefault(),Nr.classList.remove("drag")})});Nr.addEventListener("drop",e=>{var r;const t=(r=e.dataTransfer.files)==null?void 0:r[0];t&&W1(t)});Wo.addEventListener("change",e=>{var r;const t=(r=e.target.files)==null?void 0:r[0];t&&W1(t)});function W1(e){if(!["image/png","image/jpeg","image/webp"].includes(e.type))return wn("Please choose a PNG, JPG or WebP image.");if(e.size>25*1024*1024)return wn("Please use an image smaller than 25 MB.");const t=URL.createObjectURL(e),r=new Image;r.onload=()=>{Jn&&URL.revokeObjectURL(Jn),Jn=t,zr=r,P1=e.name.replace(/\.[^.]+$/,"")||"image",Xe("preview").src=t,Xe("fileMeta").textContent=`${r.naturalWidth} × ${r.naturalHeight} px · ${(e.size/1024/1024).toFixed(2)} MB`,Nr.classList.add("hidden"),L1.classList.remove("hidden"),Xe("upscaleBtn").disabled=!1,Xe("result").classList.add("hidden"),qt&&URL.revokeObjectURL(qt),qt=null,Pa=null,wn("Ready to enhance.")},r.onerror=()=>{URL.revokeObjectURL(t),wn("This image could not be opened.")},r.src=t}Xe("removeBtn").onclick=()=>{zr=null,Wo.value="",L1.classList.add("hidden"),Nr.classList.remove("hidden"),Xe("result").classList.add("hidden"),Xe("upscaleBtn").disabled=!0,Jn&&URL.revokeObjectURL(Jn),qt&&URL.revokeObjectURL(qt),Jn=null,qt=null,Pa=null};document.querySelectorAll(".resolution").forEach(e=>{e.onclick=()=>{document.querySelectorAll(".resolution").forEach(t=>{t.classList.remove("active")}),e.classList.add("active"),No=Number(e.dataset.size)}});document.querySelectorAll(".format").forEach(e=>{e.onclick=()=>{document.querySelectorAll(".format").forEach(t=>{t.classList.remove("active")}),e.classList.add("active"),Do=e.dataset.format}});function wn(e){Xe("status").textContent=e}function Zn(e,t){Xe("progress").classList.remove("hidden"),Xe("progressBar").style.width=`${e}%`,Xe("progressPct").textContent=`${Math.round(e)}%`,Xe("progressText").textContent=t}async function R$(){if(Ar)return Ar;wn("Loading AI model. First download may take a moment…");try{return navigator.gpu?(Ar=await up.create(B$,{executionProviders:["webgpu"]}),Ua="WebGPU"):(Ar=await Io.create(Zg,{executionProviders:["wasm"]}),Ua="WASM CPU"),Ar}catch(e){if(console.error("Primary AI engine failed:",e),Ar=null,Ua!=="WASM CPU")return Ar=await Io.create(Zg,{executionProviders:["wasm"]}),Ua="WASM CPU",Ar;throw e}}function M$(e){const n=e.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,e.width,e.height).data,i=e.width*e.height,a=new Float32Array(i*3);for(let s=0;s<i;s++)a[s]=n[s*4]/255,a[i+s]=n[s*4+1]/255,a[i*2+s]=n[s*4+2]/255;return new tr("float32",a,[1,3,e.height,e.width])}function N$(e){const[,,t,r]=e.dims,n=e.data,i=t*r,a=document.createElement("canvas");a.width=r,a.height=t;const s=a.getContext("2d"),o=s.createImageData(r,t);for(let u=0;u<i;u++)o.data[u*4]=Math.max(0,Math.min(255,Math.round(n[u]*255))),o.data[u*4+1]=Math.max(0,Math.min(255,Math.round(n[i+u]*255))),o.data[u*4+2]=Math.max(0,Math.min(255,Math.round(n[i*2+u]*255))),o.data[u*4+3]=255;return s.putImageData(o,0,0),a}async function D$(e,t){var i;const r=M$(t);let n=null;try{const a={};return a[e.inputNames[0]]=r,n=await e.run(a),N$(n[e.outputNames[0]])}finally{(i=r.dispose)==null||i.call(r),n&&Object.values(n).forEach(a=>{var s;(s=a.dispose)==null||s.call(a)})}}async function U$(e,t,r){const s=t.width*4,o=t.height*4,u=Math.max(s,o),c=r/u,h=document.createElement("canvas");h.width=Math.max(1,Math.round(s*c)),h.height=Math.max(1,Math.round(o*c));const m=h.getContext("2d"),g=Math.ceil(t.width/484),v=Math.ceil(t.height/484),$=g*v;let E=0;for(let A=0;A<t.height;A+=484)for(let T=0;T<t.width;T+=484){const x=Math.max(0,T-16),O=Math.max(0,A-16),B=Math.min(t.width,T+484+16),M=Math.min(t.height,A+484+16),D=document.createElement("canvas");D.width=B-x,D.height=M-O,D.getContext("2d").drawImage(t,x,O,D.width,D.height,0,0,D.width,D.height);let S=null;try{S=await D$(e,D);const G=(T-x)*4,j=(A-O)*4,J=Math.min(484,t.width-T)*4,Y=Math.min(484,t.height-A)*4,q=Math.round(T*4*c),N=Math.round(A*4*c),ie=Math.round(J*c),ue=Math.round(Y*c);m.drawImage(S,G,j,J,Y,q,N,ie,ue)}finally{D.width=1,D.height=1,S&&(S.width=1,S.height=1)}E++;const k=5+E/$*80;Zn(k,`Enhancing image… ${E}/${$} tiles`),await new Promise(G=>setTimeout(G,0))}return h}function L$(e,t){return new Promise((r,n)=>{e.toBlob(i=>{i?r(i):n(new Error("Could not export image."))},t,t==="image/jpeg"?.94:void 0)})}Xe("upscaleBtn").onclick=async()=>{if(!zr)return;Xe("upscaleBtn").disabled=!0,Xe("result").classList.add("hidden");let e=null,t=null;try{Zn(2,"Loading AI model…");const r=await R$(),n=Math.max(zr.naturalWidth,zr.naturalHeight),i=No/4,a=Math.min(1,i/n);e=document.createElement("canvas"),e.width=Math.max(1,Math.round(zr.naturalWidth*a)),e.height=Math.max(1,Math.round(zr.naturalHeight*a));const s=e.getContext("2d");s.imageSmoothingEnabled=!0,s.imageSmoothingQuality="high",s.drawImage(zr,0,0,e.width,e.height),Zn(5,"Preparing image tiles…"),t=await U$(r,e,No),Zn(90,"Preparing final image…"),Pa=await L$(t,Do),qt&&URL.revokeObjectURL(qt),qt=URL.createObjectURL(Pa),Xe("resultPreview").src=qt,Xe("resultMeta").textContent=`${t.width} × ${t.height} px · ${(Pa.size/1024/1024).toFixed(2)} MB · ${Ua}`,Xe("result").classList.remove("hidden"),Zn(100,"Finished"),wn("Your image has been enhanced successfully.")}catch(r){console.error("Upscaling error:",r),wn(`Upscaling failed: ${r.message||"Your device may not have enough memory."}`),Zn(0,"Could not complete")}finally{e&&(e.width=1,e.height=1),t&&(t.width=1,t.height=1),Xe("upscaleBtn").disabled=!1}};Xe("downloadBtn").onclick=()=>{if(!qt)return;const e=Do==="image/jpeg"?"jpg":Do==="image/webp"?"webp":"png",t=document.createElement("a");t.href=qt,t.download=`${P1}-ultrapixel-${No}.${e}`,t.click()};
