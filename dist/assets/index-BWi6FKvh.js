var Fv=Object.defineProperty;var Hv=(e,t,r)=>t in e?Fv(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var pl=(e,t,r)=>Hv(e,typeof t!="symbol"?t+"":t,r);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function r(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=r(i);fetch(i.href,a)}})();/*!
 * ONNX Runtime Web v1.31.1
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var lp=Object.defineProperty,jv=Object.getOwnPropertyDescriptor,Kv=Object.getOwnPropertyNames,Zv=Object.prototype.hasOwnProperty,Yv=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),Re=(e,t,r)=>()=>{if(r)throw r[0];try{return e&&(t=e(e=0)),t}catch(n){throw r=[n],n}},Ha=(e,t)=>{for(var r in t)lp(e,r,{get:t[r],enumerable:!0})},Qv=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Kv(t))!Zv.call(e,i)&&i!==r&&lp(e,i,{get:()=>t[i],enumerable:!(n=jv(t,i))||n.enumerable});return e},Eo=e=>Qv(lp({},"__esModule",{value:!0}),e),jn,$r,cl,Jn,fl,o0,u0,dp=Re(()=>{"use strict";jn=new Map,$r=[],cl=new WeakMap,Jn=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let n=jn.get(e);if(n===void 0)jn.set(e,{backend:t,priority:r});else{if(n.priority>r)return;if(n.priority===r&&n.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let i=$r.indexOf(e);i!==-1&&$r.splice(i,1);for(let a=0;a<$r.length;a++)if(jn.get($r[a]).priority<=r){$r.splice(a,0,e);return}$r.push(e)}return}throw new TypeError("not a valid backend")},fl=async e=>{let t=jn.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{if(!r){let n=t.backend,i=cl.get(n);t.initPromise=i?i.then(async()=>n.init(e),async()=>n.init(e)):n.init(e),cl.set(n,t.initPromise)}return await t.initPromise,t.initialized=!0,t.backend}catch(n){return r||(t.error=`${n}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},o0=async e=>{let t=e.executionProviders||[],r=t.map(u=>typeof u=="string"?u:u.name),n=r.length===0?$r:r,i,a=[],s=new Set;for(let u of n){let p=await fl(u);typeof p=="string"?a.push({name:u,err:p}):(i||(i=p),i===p&&s.add(u))}if(!i)throw new Error(`no available backend found. ERR: ${a.map(u=>`[${u.name}] ${u.err}`).join(", ")}`);for(let{name:u,err:p}of a)r.includes(u)&&console.warn(`removing requested execution provider "${u}" from session options because it is not available: ${p}`);let o=t.filter(u=>s.has(typeof u=="string"?u:u.name));return[i,new Proxy(e,{get:(u,p)=>p==="executionProviders"?o:Reflect.get(u,p)})]},u0=async()=>{let e=[];for(let r of $r){if(typeof jn.get(r).backend.createLoraAdapterHandler!="function")continue;let n=await fl(r);if(typeof n!="string")return n;e.push({name:r,err:n})}let t=e.length===0?"":` ERR: ${e.map(r=>`[${r.name}] ${r.err}`).join(", ")}`;throw new Error(`no available backend supports LoRA adapters.${t}`)}}),Xv=Re(()=>{"use strict";dp()}),l0,Jv=Re(()=>{"use strict";l0="1.31.1"}),hl,ht,d0=Re(()=>{"use strict";Jv(),hl="warning",ht={wasm:{},webgl:{},webgpu:{},versions:{common:l0},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);hl=e}},get logLevel(){return hl}},Object.defineProperty(ht,"logLevel",{enumerable:!0})}),rt,e_=Re(()=>{"use strict";d0(),rt=ht}),Pd,ml,Nr,Dr,$n,xn,pp=Re(()=>{"use strict";d0(),Pd=(e,t)=>{(typeof ht.trace>"u"?!ht.wasm.trace:!ht.trace)||console.timeStamp(`${e}::ORT::${t}`)},ml=(e,t)=>{var i;let r=((i=new Error().stack)==null?void 0:i.split(/\r\n|\r|\n/g))||[],n=!1;for(let a=0;a<r.length;a++){if(n&&!r[a].includes("TRACE_FUNC")){let s=`FUNC_${e}::${r[a].trim().split(" ")[1]}`;t&&(s+=`::${t}`),Pd("CPU",s);return}r[a].includes("TRACE_FUNC")&&(n=!0)}},Nr=e=>{(typeof ht.trace>"u"?!ht.wasm.trace:!ht.trace)||ml("BEGIN",e)},Dr=e=>{(typeof ht.trace>"u"?!ht.wasm.trace:!ht.trace)||ml("END",e)},$n=e=>{(typeof ht.trace>"u"?!ht.wasm.trace:!ht.trace)||console.time(`ORT::${e}`)},xn=e=>{(typeof ht.trace>"u"?!ht.wasm.trace:!ht.trace)||console.timeEnd(`ORT::${e}`)}}),cp,p0=Re(()=>{"use strict";dp(),pp(),cp=class c0{constructor(t,r){this.backend=t,this.handler=r}static async create(t){if(Nr(),typeof t!="string"&&!(t instanceof Uint8Array))throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let r=await u0(),n=await r.createLoraAdapterHandler(t);return Dr(),new c0(r,n)}async release(){return this.handler.dispose()}}}),f0,h0,t_=Re(()=>{"use strict";f0=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let n=r.getContext("2d");if(n!=null){let i,a;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[3]):(i=e.dims[3],a=e.dims[2]);let s=(t==null?void 0:t.format)!==void 0?t.format:"RGB",o=t==null?void 0:t.norm,u,p;o===void 0||o.mean===void 0?u=[255,255,255,255]:typeof o.mean=="number"?u=[o.mean,o.mean,o.mean,o.mean]:(u=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(u[3]=o.mean[3])),o===void 0||o.bias===void 0?p=[0,0,0,0]:typeof o.bias=="number"?p=[o.bias,o.bias,o.bias,o.bias]:(p=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(p[3]=o.bias[3]));let f=a*i,m=0,g=f,v=f*2,_=-1;s==="RGBA"?(m=0,g=f,v=f*2,_=f*3):s==="RGB"?(m=0,g=f,v=f*2):s==="RBG"&&(m=0,v=f,g=f*2);for(let E=0;E<a;E++)for(let A=0;A<i;A++){let T=(e.data[m++]-p[0])*u[0],x=(e.data[g++]-p[1])*u[1],O=(e.data[v++]-p[2])*u[2],B=_===-1?255:(e.data[_++]-p[3])*u[3];n.fillStyle="rgba("+T+","+x+","+O+","+B+")",n.fillRect(A,E,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},h0=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),n;if(r!=null){let i,a,s;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[1],s=e.dims[3]):(i=e.dims[3],a=e.dims[2],s=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",u=t==null?void 0:t.norm,p,f;u===void 0||u.mean===void 0?p=[255,255,255,255]:typeof u.mean=="number"?p=[u.mean,u.mean,u.mean,u.mean]:(p=[u.mean[0],u.mean[1],u.mean[2],255],u.mean[3]!==void 0&&(p[3]=u.mean[3])),u===void 0||u.bias===void 0?f=[0,0,0,0]:typeof u.bias=="number"?f=[u.bias,u.bias,u.bias,u.bias]:(f=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(f[3]=u.bias[3]));let m=a*i;if(t!==void 0&&(t.format!==void 0&&s===4&&t.format!=="RGBA"||s===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let g=4,v=0,_=1,E=2,A=3,T=0,x=m,O=m*2,B=-1;o==="RGBA"?(T=0,x=m,O=m*2,B=m*3):o==="RGB"?(T=0,x=m,O=m*2):o==="RBG"&&(T=0,O=m,x=m*2),n=r.createImageData(i,a);for(let R=0;R<a*i;v+=g,_+=g,E+=g,A+=g,R++)n.data[v]=(e.data[T++]-f[0])*p[0],n.data[_]=(e.data[x++]-f[1])*p[1],n.data[E]=(e.data[O++]-f[2])*p[2],n.data[A]=B===-1?255:(e.data[B++]-f[3])*p[3]}else throw new Error("Can not access image data");return n}}),ro,m0,g0,y0,w0,b0,r_=Re(()=>{"use strict";fp(),ro=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:n}=t,i=t.norm??{mean:255,bias:0},a,s;typeof i.mean=="number"?a=[i.mean,i.mean,i.mean,i.mean]:a=[i.mean[0],i.mean[1],i.mean[2],i.mean[3]??255],typeof i.bias=="number"?s=[i.bias,i.bias,i.bias,i.bias]:s=[i.bias[0],i.bias[1],i.bias[2],i.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",u=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",p=r*n,f=u==="RGBA"?new Float32Array(p*4):new Float32Array(p*3),m=4,g=0,v=1,_=2,E=3,A=0,T=p,x=p*2,O=-1;o==="RGB"&&(m=3,g=0,v=1,_=2,E=-1),u==="RGBA"?O=p*3:u==="RBG"?(A=0,x=p,T=p*2):u==="BGR"&&(x=0,T=p,A=p*2);for(let B=0;B<p;B++,g+=m,_+=m,v+=m,E+=m)f[A++]=(e[g]+s[0])/a[0],f[T++]=(e[v]+s[1])/a[1],f[x++]=(e[_]+s[2])/a[2],O!==-1&&E!==-1&&(f[O++]=(e[E]+s[3])/a[3]);return u==="RGBA"?new Mt("float32",f,[1,4,r,n]):new Mt("float32",f,[1,3,r,n])},m0=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,n=typeof ImageData<"u"&&e instanceof ImageData,i=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,a=typeof e=="string",s,o=t??{},u=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},p=f=>typeof HTMLCanvasElement<"u"&&f instanceof HTMLCanvasElement||f instanceof OffscreenCanvas?f.getContext("2d"):null;if(r){let f=u();f.width=e.width,f.height=e.height;let m=p(f);if(m!=null){let g=e.height,v=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(g=t.resizedHeight,v=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=g,o.width=v}else o.tensorFormat="RGBA",o.height=g,o.width=v;m.drawImage(e,0,0),s=m.getImageData(0,0,v,g).data}else throw new Error("Can not access image data")}else if(n){let f,m;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(f=t.resizedHeight,m=t.resizedWidth):(f=e.height,m=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=f,o.width=m,t!==void 0){let g=u();g.width=m,g.height=f;let v=p(g);if(v!=null)v.putImageData(e,0,0),s=v.getImageData(0,0,m,f).data;else throw new Error("Can not access image data")}else s=e.data}else if(i){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let f=u();f.width=e.width,f.height=e.height;let m=p(f);if(m!=null){let g=e.height,v=e.width;return m.drawImage(e,0,0,v,g),s=m.getImageData(0,0,v,g).data,o.height=g,o.width=v,ro(s,o)}else throw new Error("Can not access image data")}else{if(a)return new Promise((f,m)=>{let g=u(),v=p(g);if(!e||!v)return m();let _=new Image;_.crossOrigin="Anonymous",_.src=e,_.onload=()=>{g.width=_.width,g.height=_.height,v.drawImage(_,0,0,g.width,g.height);let E=v.getImageData(0,0,g.width,g.height);o.height=g.height,o.width=g.width,f(ro(E.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(s!==void 0)return ro(s,o);throw new Error("Input data provided is not supported - aborted tensor creation")},g0=(e,t)=>{let{width:r,height:n,download:i,dispose:a}=t,s=[1,n,r,4];return new Mt({location:"texture",type:"float32",texture:e,dims:s,download:i,dispose:a})},y0=(e,t)=>{let{dataType:r,dims:n,download:i,dispose:a}=t;return new Mt({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:n,download:i,dispose:a})},w0=(e,t)=>{let{dataType:r,dims:n,download:i,dispose:a}=t;return new Mt({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:n,download:i,dispose:a})},b0=(e,t,r)=>new Mt({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),yn,Ua,gl,v0,n_=Re(()=>{"use strict";yn=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),Ua=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),gl=!1,v0=()=>{if(!gl){gl=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,n=typeof r<"u"&&r.from;e&&(yn.set("int64",BigInt64Array),Ua.set(BigInt64Array,"int64")),t&&(yn.set("uint64",BigUint64Array),Ua.set(BigUint64Array,"uint64")),n?(yn.set("float16",r),Ua.set(r,"float16")):yn.set("float16",Uint16Array)}}}),_0,$0,i_=Re(()=>{"use strict";fp(),_0=e=>{let t=1;for(let r=0;r<e.length;r++){let n=e[r];if(typeof n!="number"||!Number.isSafeInteger(n))throw new TypeError(`dims[${r}] must be an integer, got: ${n}`);if(n<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${n}`);t*=n}return t},$0=(e,t)=>{switch(e.location){case"cpu":return new Mt(e.type,e.data,t);case"cpu-pinned":return new Mt({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new Mt({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new Mt({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new Mt({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),Mt,fp=Re(()=>{"use strict";t_(),r_(),n_(),i_(),Mt=class{constructor(e,t,r){v0();let n,i;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,n=e.type,i=e.dims,e.location){case"cpu-pinned":{let s=yn.get(n);if(!s)throw new TypeError(`unsupported type "${n}" to create tensor from pinned buffer`);if(!(e.data instanceof s))throw new TypeError(`buffer should be of type ${s.name}`);this.cpuData=e.data;break}case"texture":{if(n!=="float32")throw new TypeError(`unsupported type "${n}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(n!=="float32"&&n!=="float16"&&n!=="int32"&&n!=="int64"&&n!=="uint32"&&n!=="uint8"&&n!=="bool"&&n!=="uint4"&&n!=="int4")throw new TypeError(`unsupported type "${n}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(n!=="float32"&&n!=="float16"&&n!=="int32"&&n!=="int64"&&n!=="uint32"&&n!=="uint64"&&n!=="int8"&&n!=="uint8"&&n!=="bool"&&n!=="uint4"&&n!=="int4")throw new TypeError(`unsupported type "${n}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let s,o;if(typeof e=="string")if(n=e,o=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");s=t}else{let u=yn.get(e);if(u===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&u===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${u.name} as data.`);e==="uint64"||e==="int64"?s=u.from(t,BigInt):s=u.from(t)}else if(t instanceof u)s=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")s=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&u!==Uint16Array)s=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${n} tensor's data must be type of ${u}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let u=typeof e[0];if(u==="string")n="string",s=e;else if(u==="boolean")n="bool",s=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${u}.`)}else if(e instanceof Uint8ClampedArray)n="uint8",s=Uint8Array.from(e);else{let u=Ua.get(e.constructor);if(u===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);n=u,s=e}if(o===void 0)o=[s.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");i=o,this.cpuData=s,this.dataLocation="cpu"}let a=_0(i);if(this.cpuData&&a!==this.cpuData.length&&!((n==="uint4"||n==="int4")&&Math.ceil(a/2)===this.cpuData.length))throw new Error(`Tensor's size(${a}) does not match data length(${this.cpuData.length}).`);this.type=n,this.dims=i,this.size=a}static async fromImage(e,t){return m0(e,t)}static fromTexture(e,t){return g0(e,t)}static fromGpuBuffer(e,t){return y0(e,t)}static fromMLTensor(e,t){return w0(e,t)}static fromPinnedBuffer(e,t,r){return b0(e,t,r)}toDataURL(e){return f0(this,e)}toImageData(e){return h0(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return $0(this,e)}}}),rr,x0=Re(()=>{"use strict";fp(),rr=Mt}),T0,a_=Re(()=>{"use strict";dp(),p0(),x0(),pp(),T0=class S0{constructor(t,r){this.handler=t,this.backend=r}async run(t,r,n){Nr(),$n("InferenceSession.run");let i={},a={};if(typeof t!="object"||t===null||t instanceof rr||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let s=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof rr)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");s=!1;for(let f of r){if(typeof f!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(f)===-1)throw new RangeError(`'fetches' contains invalid output name: ${f}.`);i[f]=null}if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else{let f=!1,m=Object.getOwnPropertyNames(r);for(let g of this.outputNames)if(m.indexOf(g)!==-1){let v=r[g];(v===null||v instanceof rr)&&(f=!0,s=!1,i[g]=v)}if(f){if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else a=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let f of this.inputNames)if(typeof t[f]>"u")throw new Error(`input '${f}' is missing in 'feeds'.`);if(s)for(let f of this.outputNames)i[f]=null;let o;if(a.activeLoraAdapters!==void 0){if(!Array.isArray(a.activeLoraAdapters))throw new TypeError("'activeLoraAdapters' must be an array.");o=a.activeLoraAdapters.map(f=>{if(!(f instanceof cp))throw new TypeError("'activeLoraAdapters' must be an array of LoraAdapter objects.");if(f.backend!==this.backend)throw new Error("LoRA adapter was created by a different backend than the session.");return f.handler})}let u=await this.handler.run(t,i,a,o),p={};for(let f in u)if(Object.hasOwnProperty.call(u,f)){let m=u[f];m instanceof rr?p[f]=m:p[f]=new rr(m.type,m.data,m.dims)}return xn("InferenceSession.run"),Dr(),p}async release(){return this.handler.dispose()}static async create(t,r,n,i){Nr(),$n("InferenceSession.create");let a,s={};if(typeof t=="string"){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let f=t,m=0,g=t.byteLength;if(typeof r=="object"&&r!==null)s=r;else if(typeof r=="number"){if(m=r,!Number.isSafeInteger(m))throw new RangeError("'byteOffset' must be an integer.");if(m<0||m>=f.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${f.byteLength}).`);if(g=t.byteLength-m,typeof n=="number"){if(g=n,!Number.isSafeInteger(g))throw new RangeError("'byteLength' must be an integer.");if(g<=0||m+g>f.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${f.byteLength-m}].`);if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else if(typeof n<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");a=new Uint8Array(f,m,g)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,u]=await o0(s),p=await o.createInferenceSessionHandler(a,u);return xn("InferenceSession.create"),Dr(),new S0(p,o)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),hp,s_=Re(()=>{"use strict";a_(),hp=T0}),E0,o_=Re(()=>{"use strict";p0(),E0=cp}),u_=Re(()=>{"use strict"}),l_=Re(()=>{"use strict"}),d_=Re(()=>{"use strict"}),p_=Re(()=>{"use strict"}),c_={};Ha(c_,{InferenceSession:()=>hp,LoraAdapter:()=>E0,TRACE:()=>Pd,TRACE_EVENT_BEGIN:()=>$n,TRACE_EVENT_END:()=>xn,TRACE_FUNC_BEGIN:()=>Nr,TRACE_FUNC_END:()=>Dr,Tensor:()=>rr,env:()=>rt,registerBackend:()=>Jn});var Pr=Re(()=>{"use strict";Xv(),e_(),s_(),o_(),x0(),u_(),l_(),pp(),d_(),p_()}),mp=Re(()=>{"use strict"}),k0={};Ha(k0,{default:()=>I0});var yl,wl,I0,f_=Re(()=>{"use strict";var e;V0(),An(),gp(),yl="ort-wasm-proxy-worker",wl=((e=globalThis.self)==null?void 0:e.name)===yl,wl&&(self.onmessage=t=>{let{type:r,in:n}=t.data;try{switch(r){case"init-wasm":yp(n.wasm).then(()=>{$p(n).then(()=>{postMessage({type:r})},i=>{postMessage({type:r,err:i})})},i=>{postMessage({type:r,err:i})});break;case"init-ep":{let{epName:i,env:a}=n;xp(a,i).then(()=>{postMessage({type:r})},s=>{postMessage({type:r,err:s})});break}case"copy-from":{let{buffer:i}=n,a=Co(i);postMessage({type:r,out:a});break}case"create":{let{model:i,options:a}=n;Tp(i,a).then(s=>{postMessage({type:r,out:s})},s=>{postMessage({type:r,err:s})});break}case"release":Sp(n),postMessage({type:r});break;case"run":{let{sessionId:i,inputIndices:a,inputs:s,outputIndices:o,options:u}=n;Ep(i,a,s,o,new Array(o.length).fill(null),u).then(p=>{p.some(f=>f[3]!=="cpu")?postMessage({type:r,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:r,out:p},Ip([...s,...p]))},p=>{postMessage({type:r,err:p})});break}case"end-profiling":kp(n),postMessage({type:r});break;default:}}catch(i){postMessage({type:r,err:i})}}),I0=wl?null:t=>new Worker(t??zt,{type:"module",name:yl})}),C0={};Ha(C0,{default:()=>A0});async function Gc(e={}){var Pc,Wc;var t=e,r=!!globalThis.window,n=!!globalThis.WorkerGlobalScope,i=n&&((Pc=self.name)==null?void 0:Pc.startsWith("em-pthread"));t.mountExternalData=(d,c)=>{d.startsWith("./")&&(d=d.substring(2)),(t.md||(t.md=new Map)).set(d,c)},t.unmountExternalData=()=>{delete t.md,delete t.af,delete t.$e,delete t.bf},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let a=()=>{let d=c=>(...y)=>{let w=st;return y=c(...y),st!=w?new Promise((I,z)=>{Qr={resolve:I,reject:z}}):y};(c=>{for(let y of c)t[y]=d(t[y])})("_OrtAppendExecutionProvider _OrtAppendExecutionProviderV2 _OrtCreateSession _OrtRun _OrtRunWithBinding _OrtBindInput".split(" ")),typeof jsepRunAsync<"u"&&(t._OrtRun=jsepRunAsync(t._OrtRun),t._OrtRunWithBinding=jsepRunAsync(t._OrtRunWithBinding)),a=void 0};t.asyncInit=()=>{a==null||a()};var s,o,u=(d,c)=>{throw c},p=import.meta.url,f="";if(r||n){try{f=new URL(".",p).href}catch{}n&&(o=d=>{var c=new XMLHttpRequest;return c.open("GET",d,!1),c.responseType="arraybuffer",c.send(null),new Uint8Array(c.response)}),s=async d=>{if(D(d))return new Promise((y,w)=>{var I=new XMLHttpRequest;I.open("GET",d,!0),I.responseType="arraybuffer",I.onload=()=>{I.status==200||I.status==0&&I.response?y(I.response):w(I.status)},I.onerror=w,I.send(null)});var c=await fetch(d,{credentials:"same-origin"});if(c.ok)return c.arrayBuffer();throw Error(c.status+" : "+c.url)}}var m,g,v,_,E,A,T=console.log.bind(console),x=console.error.bind(console),O=T,B=x,R=!1,D=d=>d.startsWith("file://");function S(){Ht.buffer!=G.buffer&&W()}if(i){let d=function(c){try{var y=c.data,w=y.gd;if(w==="load"){let I=[];self.onmessage=z=>I.push(z),A=()=>{postMessage({gd:"loaded"});for(let z of I)d(z);self.onmessage=d};for(let z of y.Ce)t[z]&&!t[z].proxy||(t[z]=(...L)=>{postMessage({gd:"callHandler",Be:z,args:L})},z=="print"&&(O=t[z]),z=="printErr"&&(B=t[z]));Ht=y.Ue,W(),g=y.Ve,Ae(),to()}else if(w==="run"){(function(I){var z=(S(),N)[I+52>>>2>>>0];I=(S(),N)[I+56>>>2>>>0],Js(z,z-I),me(z)})(y.cd),ya(y.cd,0,0,1,0,0),ui(),Kr(y.cd),k||(Rs(),k=!0);try{sr(y.He,y.rd)}catch(I){if(I!="unwind")throw I}}else y.target!=="setimmediate"&&(w==="checkMailbox"?k&&fr():w&&(B(`worker: received unknown command ${w}`),B(y)))}catch(I){throw Ks(),I}};var k=!1;self.onunhandledrejection=c=>{throw c.reason||c},self.onmessage=d}var G,j,J,Q,V,N,se,ue,le,ne,ie,Pe=!1;function W(){var d=Ht.buffer;t.HEAP8=G=new Int8Array(d),J=new Int16Array(d),t.HEAPU8=j=new Uint8Array(d),Q=new Uint16Array(d),t.HEAP32=V=new Int32Array(d),t.HEAPU32=N=new Uint32Array(d),se=new Float32Array(d),ue=new Float64Array(d),le=new BigInt64Array(d),ne=new BigUint64Array(d)}function re(){Pe=!0,i?A():_r.ic()}function oe(d){throw B(d="Aborted("+d+")"),R=!0,d=new WebAssembly.RuntimeError(d+". Build with -sASSERTIONS for more info."),E==null||E(d),d}function Z(){return{a:{qa:nv,f:qo,E:Vo,j:Fo,p:Ho,l:jo,fa:Ko,b:Zo,da:Yo,hc:hi,r:Qo,ea:wi,Wa:bi,dc:vi,fc:_i,Xa:$i,Ua:xi,Na:Ti,Ta:Si,oa:Ei,ec:ki,bc:Ii,Va:Ci,cc:Ai,ab:Xo,Da:Jo,Yb:eu,Wb:ru,Ca:iu,O:au,K:su,Xb:ou,ka:hu,Zb:mu,Qa:gu,$b:wu,Ga:bu,Ub:vu,Ea:_u,Pa:Kr,Za:$u,V:Eu,n:Ou,c:Hr,sb:zu,w:Bu,N:Ru,B:Mu,k:Nu,o:Ui,tb:Du,J:Uu,T:Lu,g:Pu,u:Wu,m:Gu,i:qu,Ka:Vu,La:Fu,Ma:Hu,Ia:Gi,Ja:qi,Vb:Vi,cb:Ku,$a:Yu,U:Qu,rb:Xu,Fa:Ju,_a:Zu,Z:el,Ya:tl,ac:rl,I:ju,fb:nl,$:yr,pa:Mn,_b:ji,eb:il,db:Ki,nb:Xa,A:ea,sa:Ja,ra:es,pb:ts,_:ta,v:rs,mb:ns,lb:is,kb:as,ob:ss,ib:os,hb:us,gb:ls,Ra:na,Sa:ia,gc:be,Y:aa,Ha:sa,ma:oa,Oa:ua,la,Hb:Gv,va:Nv,Ib:Wv,wa:Mv,H:$v,e:ov,s:av,x:iv,D:wv,Kb:zv,W:Ov,z:pv,xa:Bv,ba:Dv,ha:Av,Lb:Cv,Ba:lv,za:Tv,Nb:Ev,ya:Iv,Ob:Sv,ua:Pv,ca:Rv,d:sv,C:dv,q:uv,Gb:qv,t:fv,y:vv,F:cv,G:hv,L:_v,Pb:xv,R:Uv,ia:yv,aa:Lv,Rb:gv,Aa:mv,Mb:kv,Qb:bv,h:ps,a:Ht,bb:ze,Jb:cs,X:fs,M:hs,na:ms,Fb:gs,ja:ys,S:ws,Cb:bs,Db:vs,xb:_s,yb:$s,P:xs,zb:Ts,Ab:Ss,ta:Es,Tb:ks,qb:Is,Q:Cs,jb:As,Eb:Os,ub:zs,vb:al,wb:da,ga:sl,Bb:ol,Sb:ul}}}async function Ae(){function d(w,I){var z=_r=w.exports;w={};for(let[L,U]of Object.entries(z))typeof U=="function"?(z=xu(U),w[L]=z):w[L]=U;return _r=w,_r=(function(){var L=_r,U=X=>te=>X(te)>>>0,q=X=>()=>X()>>>0;return(L=Object.assign({},L)).jc=U(L.jc),L.Uc=q(L.Uc),L.Wc=U(L.Wc),L.Id=(X=>(te,we)=>X(te,we)>>>0)(L.Id),L.Nd=U(L.Nd),L.Od=q(L.Od),L.Sd=U(L.Sd),L})(),$t.push(_r.zd),Bs=(w=_r).jc,Rs=w.kc,t._OrtInit=w.lc,t._OrtGetLastError=w.mc,t._OrtCreateSessionOptions=w.nc,t._OrtAppendExecutionProvider=w.oc,t._OrtGetEpDevices=w.pc,t._OrtEpDevice_EpName=w.qc,t._OrtAppendExecutionProviderV2=w.rc,t._OrtAddFreeDimensionOverride=w.sc,t._OrtAddSessionConfigEntry=w.tc,t._OrtReleaseSessionOptions=w.uc,t._OrtCreateSession=w.vc,t._OrtReleaseSession=w.wc,t._OrtGetInputOutputCount=w.xc,t._OrtGetInputOutputMetadata=w.yc,t._OrtFree=w.zc,t._OrtCreateTensor=w.Ac,t._OrtGetTensorData=w.Bc,t._OrtReleaseTensor=w.Cc,t._OrtCreateLoraAdapter=w.Dc,t._OrtReleaseLoraAdapter=w.Ec,t._OrtCreateRunOptions=w.Fc,t._OrtAddRunConfigEntry=w.Gc,t._OrtRunOptionsAddActiveLoraAdapter=w.Hc,t._OrtReleaseRunOptions=w.Ic,t._OrtCreateBinding=w.Jc,t._OrtBindInput=w.Kc,t._OrtBindOutput=w.Lc,t._OrtClearBoundOutputs=w.Mc,t._OrtReleaseBinding=w.Nc,t._OrtRunWithBinding=w.Oc,t._OrtRun=w.Pc,t._OrtEndProfiling=w.Qc,Ms=t._OrtCreateWebGpuInstance=w.Rc,t._wgpuCreateInstance=w.Sc,pa=t._OrtGetWebGpuDevice=w.Tc,Gn=w.Uc,St=t._free=w.Vc,vr=t._malloc=w.Wc,Ns=t._wgpuBufferRelease=w.Xc,Ds=w.Yc,Us=w.Zc,Ls=w._c,Ps=w.$c,Ws=w.ad,Gs=w.dd,qs=w.ed,Vs=w.od,Fs=w.pd,Hs=w.qd,ca=w.sd,fa=w.td,ha=w.ud,ma=w.vd,nn=w.wd,ga=w.xd,js=w.yd,ya=w.Bd,Ks=w.Cd,Zs=w.Dd,Ys=w.Ed,wa=w.Fd,Qs=w.Gd,Xs=w.Hd,ba=w.Id,Ce=w.Jd,an=w.Kd,Js=w.Ld,me=w.Md,qn=w.Nd,he=w.Od,va=w.Pd,Vn=w.Qd,l=w.Rd,h=w.Sd,$=w.Td,b=w.Ud,C=w.Vd,M=w.Wd,P=w.Xd,H=w.Yd,ee=w.Zd,ae=w._d,xe=w.$d,Me=w.ae,Fe=w.be,He=w.ce,Zt=w.de,Fn=w.ee,eo=w.fe,Hn=w.ge,cc=w.he,fc=w.ie,hc=w.je,mc=w.ke,gc=w.le,yc=w.me,wc=w.oe,bc=w.pe,vc=w.qe,_c=w.re,$c=w.se,xc=w.te,Tc=w.ue,Sc=w.Ie,Ec=w.Je,kc=w.Ke,Ic=w.Le,Cc=w.Me,Ac=w.Ne,Oc=w.Oe,zc=w.Pe,Bc=w.Qe,Rc=w.Re,Mc=w.Te,Nc=w.vf,Dc=w.wf,Uc=w.xf,Lc=w.yf,g=I,_r}var c,y=Z();return t.instantiateWasm?new Promise(w=>{t.instantiateWasm(y,(I,z)=>{w(d(I,z))})}):i?d(new WebAssembly.Instance(g,Z()),g):(ie??(ie=t.locateFile?t.locateFile?t.locateFile("ort-wasm-simd-threaded.asyncify.wasm",f):f+"ort-wasm-simd-threaded.asyncify.wasm":new URL("/assets/ort-wasm-simd-threaded.asyncify-AkdHdxrx.wasm",import.meta.url).href),c=await(async function(w){var I=ie;if(!m&&!D(I))try{var z=fetch(I,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(z,w)}catch(L){B(`wasm streaming compile failed: ${L}`),B("falling back to ArrayBuffer instantiation")}return(async function(L,U){try{var q=await(async function(X){if(!m)try{var te=await s(X);return new Uint8Array(te)}catch{}if(X==ie&&m)X=new Uint8Array(m);else{if(!o)throw"both async and sync fetching of the wasm failed";X=o(X)}return X})(L);return await WebAssembly.instantiate(q,U)}catch(X){B(`failed to asynchronously prepare wasm: ${X}`),oe(X)}})(I,w)})(y),d(c.instance,c.module))}class ve{constructor(c){pl(this,"name","ExitStatus");this.message=`Program terminated with exit(${c})`,this.status=c}}var _e=d=>{d.terminate(),d.onmessage=()=>{}},nt=[],Qe=0,wt=null,Gt=d=>{Ve.length==0&&(di(),li(Ve[0]));var c=Ve.pop();if(!c)return 6;ot.push(c),ir[d.cd]=c,c.cd=d.cd;var y={gd:"run",He:d.Ge,rd:d.rd,cd:d.cd};return c.postMessage(y,d.we),0},Se=0,ye=(d,c,...y)=>{var w,I=16*y.length,z=he(),L=qn(I),U=L>>>3;for(w of y)typeof w=="bigint"?((S(),le)[U++>>>0]=1n,(S(),le)[U++>>>0]=w):((S(),le)[U++>>>0]=0n,(S(),ue)[U++>>>0]=w);return d=Zs(d,0,I,L,c),me(z),d};function ze(d){if(i)return ye(0,1,d);if(v=d,!(0<Se)){for(var c of ot)_e(c);for(c of Ve)_e(c);Ve=[],ot=[],ir={},R=!0}u(0,new ve(d))}function ke(d){if(i)return ye(1,0,d);be(d)}var be=d=>{if(v=d,i)throw ke(d),"unwind";ze(d)},Ve=[],ot=[],$t=[],ir={},ar=d=>{var c=d.cd;delete ir[c],Ve.push(d),ot.splice(ot.indexOf(d),1),d.cd=0,Ys(c)};function ui(){$t.forEach(d=>d())}var li=d=>new Promise(c=>{d.onmessage=I=>{var z=I.data;if(I=z.gd,z.nd&&z.nd!=Gn()){var L=ir[z.nd];L?L.postMessage(z,z.we):B(`Internal error! Worker sent a message "${I}" to target pthread ${z.nd}, but that thread no longer exists!`)}else I==="checkMailbox"?fr():I==="spawnThread"?Gt(z):I==="cleanupThread"?ut(()=>{ar(ir[z.Se])}):I==="loaded"?(d.loaded=!0,c(d)):z.target==="setimmediate"?d.postMessage(z):I==="uncaughtException"?d.onerror(z.error):I==="callHandler"?t[z.Be](...z.args):I&&B(`worker sent an unknown command ${I}`)},d.onerror=I=>{throw B(`worker sent an error! ${I.filename}:${I.lineno}: ${I.message}`),I};var y,w=[];for(y of[])t.propertyIsEnumerable(y)&&w.push(y);d.postMessage({gd:"load",Ce:w,Ue:Ht,Ve:g})});function di(){var d=new Worker((()=>{let c=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new c("ort.webgpu.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});Ve.push(d)}var Ht,sr=(d,c)=>{Se=0,d=b(d,c),0<Se?v=d:wa(d)},Bn=[],cr=0,it=d=>-9007199254740992>d||9007199254740992<d?NaN:Number(d);function qo(d){var c=new Gr(d>>>=0);return(S(),G)[c.hd+12>>>0]==0&&(pi(c,!0),cr--),ci(c,!1),Bn.push(c),h(d)}var It=0,Vo=()=>{Ce(0,0);var d=Bn.pop();va(d.Ad),It=0};function pi(d,c){c=c?1:0,(S(),G)[d.hd+12>>>0]=c}function ci(d,c){c=c?1:0,(S(),G)[d.hd+13>>>0]=c}class Gr{constructor(c){this.Ad=c,this.hd=c-24}}var qr=d=>{var c=It;if(!c)return an(0),0;var y=new Gr(c);(S(),N)[y.hd+16>>>2>>>0]=c;var w=(S(),N)[y.hd+4>>>2>>>0];if(!w)return an(0),c;for(var I of d){if(I===0||I===w)break;if(l(I,w,y.hd+16))return an(I),c}return an(w),c};function Fo(){return qr([])}function Ho(d){return qr([d>>>0])}function jo(d,c,y,w){return qr([d>>>0,c>>>0,y>>>0,w>>>0])}var Ko=()=>{var d=Bn.pop();d||oe("no exception to throw");var c=d.Ad;throw(S(),G)[d.hd+13>>>0]==0&&(Bn.push(d),ci(d,!0),pi(d,!1),cr++),Vn(c),It=c};function Zo(d,c,y){var w=new Gr(d>>>=0);throw c>>>=0,y>>>=0,(S(),N)[w.hd+16>>>2>>>0]=0,(S(),N)[w.hd+4>>>2>>>0]=c,(S(),N)[w.hd+8>>>2>>>0]=y,Vn(d),cr++,It=d}var Yo=()=>cr;function fi(d,c,y,w){return i?ye(2,1,d,c,y,w):hi(d,c,y,w)}function hi(d,c,y,w){if(d>>>=0,c>>>=0,y>>>=0,w>>>=0,!globalThis.SharedArrayBuffer)return 6;var I=[];return i&&I.length===0?fi(d,c,y,w):(d={Ge:y,cd:d,rd:w,we:I},i?(d.gd="spawnThread",postMessage(d,I),0):Gt(d))}function Qo(d){throw It||(It=d>>>0),It}var mi=globalThis.TextDecoder&&new TextDecoder,gi=(d,c,y,w)=>{if(y=c+y,w)return y;for(;d[c]&&!(c>=y);)++c;return c},yi=(d,c=0,y,w)=>{if(16<(y=gi(d,c>>>=0,y,w))-c&&d.buffer&&mi)return mi.decode(d.buffer instanceof ArrayBuffer?d.subarray(c,y):d.slice(c,y));for(w="";c<y;){var I=d[c++];if(128&I){var z=63&d[c++];if((224&I)==192)w+=String.fromCharCode((31&I)<<6|z);else{var L=63&d[c++];65536>(I=(240&I)==224?(15&I)<<12|z<<6|L:(7&I)<<18|z<<12|L<<6|63&d[c++])?w+=String.fromCharCode(I):(I-=65536,w+=String.fromCharCode(55296|I>>10,56320|1023&I))}}else w+=String.fromCharCode(I)}return w},Ze=(d,c,y)=>(d>>>=0)?yi((S(),j),d,c,y):"";function wi(d,c,y){return i?ye(3,1,d,c,y):0}function bi(d,c){if(i)return ye(4,1,d,c)}function vi(d,c){if(i)return ye(5,1,d,c)}function _i(d,c,y){if(i)return ye(6,1,d,c,y)}function $i(d,c,y){return i?ye(7,1,d,c,y):0}function xi(d,c){if(i)return ye(8,1,d,c)}function Ti(d,c,y){if(i)return ye(9,1,d,c,y)}function Si(d,c,y,w){if(i)return ye(10,1,d,c,y,w)}function Ei(d,c,y,w){if(i)return ye(11,1,d,c,y,w)}function ki(d,c,y,w){if(i)return ye(12,1,d,c,y,w)}function Ii(d){if(i)return ye(13,1,d)}function Ci(d,c){if(i)return ye(14,1,d,c)}function Ai(d,c,y){if(i)return ye(15,1,d,c,y)}var Xo=()=>oe(""),at=d=>{d>>>=0;for(var c="";;){var y=(S(),j)[d++>>>0];if(!y)return c;c+=String.fromCharCode(y)}},Vr={},Fr={},Ct=class extends Error{constructor(d){super(d),this.name="BindingError"}};function dt(d,c,y={}){return(function(w,I,z={}){var L=I.name;if(!w)throw new Ct(`type "${L}" must have a positive integer typeid pointer`);if(Fr.hasOwnProperty(w)){if(z.De)return;throw new Ct(`Cannot register type '${L}' twice`)}Fr[w]=I,Vr.hasOwnProperty(w)&&(I=Vr[w],delete Vr[w],I.forEach(U=>U()))})(d,c,y)}var Oi=(d,c,y)=>{switch(c){case 1:return y?w=>(S(),G)[w>>>0]:w=>(S(),j)[w>>>0];case 2:return y?w=>(S(),J)[w>>>1>>>0]:w=>(S(),Q)[w>>>1>>>0];case 4:return y?w=>(S(),V)[w>>>2>>>0]:w=>(S(),N)[w>>>2>>>0];case 8:return y?w=>(S(),le)[w>>>3>>>0]:w=>(S(),ne)[w>>>3>>>0];default:throw new TypeError(`invalid integer width (${c}): ${d}`)}};function Jo(d,c,y,w,I){d>>>=0,y>>>=0,c=at(c>>>0);let z=L=>L;if(w=w===0n){let L=8*y;z=U=>BigInt.asUintN(L,U),I=z(I)}dt(d,{name:c,bd:z,kd:(L,U)=>(typeof U=="number"&&(U=BigInt(U)),U),jd:Oi(c,y,!w),ld:null})}function eu(d,c,y,w){dt(d>>>=0,{name:c=at(c>>>0),bd:function(I){return!!I},kd:function(I,z){return z?y:w},jd:function(I){return this.bd((S(),j)[I>>>0])},ld:null})}var zi=[],bt=[0,1,,1,null,1,!0,1,!1,1];function Hr(d){9<(d>>>=0)&&--bt[d+1]===0&&(bt[d]=void 0,zi.push(d))}var Xe=d=>{if(!d)throw new Ct(`Cannot use deleted val. handle = ${d}`);return bt[d]},tt=d=>{switch(d){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let c=zi.pop()||bt.length;return bt[c]=d,bt[c+1]=1,c}};function jr(d){return this.bd((S(),N)[d>>>2>>>0])}var tu={name:"emscripten::val",bd:d=>{var c=Xe(d);return Hr(d),c},kd:(d,c)=>tt(c),jd:jr,ld:null};function ru(d){return dt(d>>>0,tu)}var nu=(d,c)=>{switch(c){case 4:return function(y){return this.bd((S(),se)[y>>>2>>>0])};case 8:return function(y){return this.bd((S(),ue)[y>>>3>>>0])};default:throw new TypeError(`invalid float width (${c}): ${d}`)}};function iu(d,c,y){y>>>=0,dt(d>>>=0,{name:c=at(c>>>0),bd:w=>w,kd:(w,I)=>I,jd:nu(c,y),ld:null})}function au(d,c,y,w,I){d>>>=0,y>>>=0,c=at(c>>>0);let z=U=>U;if(w===0){var L=32-8*y;z=U=>U<<L>>>L,I=z(I)}dt(d,{name:c,bd:z,kd:(U,q)=>q,jd:Oi(c,y,w!==0),ld:null})}function su(d,c,y){function w(z){var L=(S(),N)[z>>>2>>>0];return z=(S(),N)[z+4>>>2>>>0],new I((S(),G).buffer,z,L)}var I=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][c];dt(d>>>=0,{name:y=at(y>>>0),bd:w,jd:w},{De:!0})}var ft=(d,c,y)=>{var w=(S(),j);if(c>>>=0,0<y){var I=c;y=c+y-1;for(var z=0;z<d.length;++z){var L=d.codePointAt(z);if(127>=L){if(c>=y)break;w[c++>>>0]=L}else if(2047>=L){if(c+1>=y)break;w[c++>>>0]=192|L>>6,w[c++>>>0]=128|63&L}else if(65535>=L){if(c+2>=y)break;w[c++>>>0]=224|L>>12,w[c++>>>0]=128|L>>6&63,w[c++>>>0]=128|63&L}else{if(c+3>=y)break;w[c++>>>0]=240|L>>18,w[c++>>>0]=128|L>>12&63,w[c++>>>0]=128|L>>6&63,w[c++>>>0]=128|63&L,z++}}w[c>>>0]=0,d=c-I}else d=0;return d},xt=d=>{for(var c=0,y=0;y<d.length;++y){var w=d.charCodeAt(y);127>=w?c++:2047>=w?c+=2:55296<=w&&57343>=w?(c+=4,++y):c+=3}return c};function ou(d,c){dt(d>>>=0,{name:c=at(c>>>0),bd(y){var w=(S(),N)[y>>>2>>>0];return w=Ze(y+4,w,!0),St(y),w},kd(y,w){w instanceof ArrayBuffer&&(w=new Uint8Array(w));var I=typeof w=="string";if(!(I||ArrayBuffer.isView(w)&&w.BYTES_PER_ELEMENT==1))throw new Ct("Cannot pass non-string to std::string");var z=I?xt(w):w.length,L=vr(4+z+1),U=L+4;return(S(),N)[L>>>2>>>0]=z,I?ft(w,U,z+1):(S(),j).set(w,U>>>0),y!==null&&y.push(St,L),L},jd:jr,ld(y){St(y)}})}var Bi=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,uu=(d,c,y)=>{if(d>>>=1,16<(c=gi((S(),Q),d,c/2,y))-d&&Bi)return Bi.decode((S(),Q).slice(d,c));for(y="";d<c;++d){var w=(S(),Q)[d>>>0];y+=String.fromCharCode(w)}return y},lu=(d,c,y)=>{if(y??(y=2147483647),2>y)return 0;var w=c;y=(y-=2)<2*d.length?y/2:d.length;for(var I=0;I<y;++I){var z=d.charCodeAt(I);(S(),J)[c>>>1>>>0]=z,c+=2}return(S(),J)[c>>>1>>>0]=0,c-w},du=d=>2*d.length,pu=(d,c,y)=>{var w="";d>>>=2;for(var I=0;!(I>=c/4);I++){var z=(S(),N)[d+I>>>0];if(!z&&!y)break;w+=String.fromCodePoint(z)}return w},cu=(d,c,y)=>{if(c>>>=0,y??(y=2147483647),4>y)return 0;var w=c;y=w+y-4;for(var I=0;I<d.length;++I){var z=d.codePointAt(I);if(65535<z&&I++,(S(),V)[c>>>2>>>0]=z,(c+=4)+4>y)break}return(S(),V)[c>>>2>>>0]=0,c-w},fu=d=>{for(var c=0,y=0;y<d.length;++y)65535<d.codePointAt(y)&&y++,c+=4;return c};function hu(d,c,y){if(d>>>=0,c>>>=0,y=at(y>>>=0),c===2)var w=uu,I=lu,z=du;else w=pu,I=cu,z=fu;dt(d,{name:y,bd:L=>{var U=(S(),N)[L>>>2>>>0];return U=w(L+4,U*c,!0),St(L),U},kd:(L,U)=>{if(typeof U!="string")throw new Ct(`Cannot pass non-string to C++ string type ${y}`);var q=z(U),X=vr(4+q+c);return(S(),N)[X>>>2>>>0]=q/c,I(U,X+4,q+c),L!==null&&L.push(St,X),X},jd:jr,ld(L){St(L)}})}function mu(d,c){dt(d>>>=0,{Ee:!0,name:c=at(c>>>0),bd:()=>{},kd:()=>{}})}function gu(d){ya(d>>>0,!n,1,!r,131072,!1),ui()}var ut=d=>{if(!R)try{if(d(),!(0<Se))try{i?Gn()&&wa(v):be(v)}catch(c){c instanceof ve||c=="unwind"||u(0,c)}}catch(c){c instanceof ve||c=="unwind"||u(0,c)}},yu=!Atomics.waitAsync||((Wc=globalThis.navigator)==null?void 0:Wc.userAgent)&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function Kr(d){d>>>=0,yu||(Atomics.waitAsync((S(),V),d>>>2,d).value.then(fr),d+=128,Atomics.store((S(),V),d>>>2,1))}var fr=()=>ut(()=>{var d=Gn();d&&(Kr(d),Xs())});function wu(d,c){(d>>>=0)==c>>>0?setTimeout(fr):i?postMessage({nd:d,gd:"checkMailbox"}):(d=ir[d])&&d.postMessage({gd:"checkMailbox"})}var Zr=[];function bu(d,c,y,w,I){for(c>>>=0,I>>>=0,Zr.length=0,y=I>>>3,w=I+w>>>3;y<w;){var z;z=(S(),le)[y++>>>0]?(S(),le)[y++>>>0]:(S(),ue)[y++>>>0],Zr.push(z)}return(c?ll[c]:rv[d])(...Zr)}var vu=()=>{Se=0};function _u(d){d>>>=0,i?postMessage({gd:"cleanupThread",Se:d}):ar(ir[d])}function $u(d){}var hr=d=>{try{d()}catch(c){oe(c)}};function xu(d){var c=(...y)=>{mr.push(d);try{return d(...y)}finally{R||(mr.pop(),st&&yt===1&&mr.length===0&&(yt=0,Se+=1,hr(Dc),typeof Fibers<"u"&&Fibers.df()))}};return Ni.set(d,c),c}var yt=0,st=null,Ri=0,mr=[],Yr=new Map,Mi=new Map,Ni=new Map,Tu=0,Qr=null,Su=[],Di=d=>(function(c){if(!R){if(yt===0){var y=!1,w=!1;c((I=0)=>{if(!R&&(Ri=I,y=!0,w)){yt=2,hr(()=>Uc(st)),typeof MainLoop<"u"&&MainLoop.Ae&&MainLoop.resume(),I=!1;try{var z=(function(){var q=(S(),V)[st+8>>>2>>>0];return q=Mi.get(q),q=Ni.get(q),--Se,q()})()}catch(q){z=q,I=!0}var L=!1;if(!st){var U=Qr;U&&(Qr=null,(I?U.reject:U.resolve)(z),L=!0)}if(I&&!L)throw z}}),w=!0,y||(yt=1,st=(function(){var I=vr(65548),z=I+12;if((S(),N)[I>>>2>>>0]=z,(S(),N)[I+4>>>2>>>0]=z+65536,z=mr[0],!Yr.has(z)){var L=Tu++;Yr.set(z,L),Mi.set(L,z)}return z=Yr.get(z),(S(),V)[I+8>>>2>>>0]=z,I})(),typeof MainLoop<"u"&&MainLoop.Ae&&MainLoop.pause(),hr(()=>Nc(st)))}else yt===2?(yt=0,hr(Lc),St(st),st=null,Su.forEach(ut)):oe(`invalid state: ${yt}`);return Ri}})(c=>{d().then(c)});function Eu(d){return d>>>=0,Di(async()=>{var c=await Xe(d);return tt(c)})}var Xr=[],ku=d=>{var c=Xr.length;return Xr.push(d),c},Iu=(d,c)=>{for(var y=Array(d),w=0;w<d;++w){var I=w,z=(S(),N)[c+4*w>>>2>>>0],L=Fr[z];if(L===void 0)throw d=`parameter ${w}`,z=Bs(z),c=at(z),St(z),new Ct(`${d} has unknown type ${c}`);y[I]=L}return y},Cu=(d,c,y)=>{var w=[];return d=d(w,y),w.length&&((S(),N)[c>>>2>>>0]=tt(w)),d},Au={},gr=d=>{var c=Au[d];return c===void 0?at(d):c};function Ou(d,c,y){var[w,...I]=Iu(d,c>>>0);c=w.kd.bind(w);var z=I.map(q=>q.jd.bind(q));d--;var L={toValue:Xe};switch(d=z.map((q,X)=>{var te=`argFromPtr${X}`;return L[te]=q,`${te}(args${X?"+"+8*X:""})`}),y){case 0:var U="toValue(handle)";break;case 2:U="new (toValue(handle))";break;case 3:U="";break;case 1:L.getStringOrSymbol=gr,U="toValue(handle)[getStringOrSymbol(methodName)]"}return U+=`(${d})`,w.Ee||(L.toReturnWire=c,L.emval_returnValue=Cu,U=`return emval_returnValue(toReturnWire, destructorsRef, ${U})`),U=`return function (handle, methodName, destructorsRef, args) {
  ${U}
  }`,y=new Function(Object.keys(L),U)(...Object.values(L)),U=`methodCaller<(${I.map(q=>q.name)}) => ${w.name}>`,ku(Object.defineProperty(y,"name",{value:U}))}function zu(d,c){return c>>>=0,(d=Xe(d>>>0))==Xe(c)}function Bu(d){return(d>>>=0)?(d=gr(d),tt(globalThis[d])):tt(globalThis)}function Ru(d){return d=gr(d>>>0),tt(t[d])}function Mu(d,c){return c>>>=0,d=Xe(d>>>0),c=Xe(c),tt(d[c])}function Nu(d){9<(d>>>=0)&&(bt[d+1]+=1)}function Ui(d,c,y,w,I){return Xr[d>>>0](c>>>0,y>>>0,w>>>0,I>>>0)}function Du(d,c,y,w,I){return Ui(d>>>0,c>>>0,y>>>0,w>>>0,I>>>0)}function Uu(){return tt([])}function Lu(d){d=Xe(d>>>0);for(var c=Array(d.length),y=0;y<d.length;y++)c[y]=d[y];return tt(c)}function Pu(d){return tt(gr(d>>>0))}function Wu(){return tt({})}function Gu(d){for(var c=Xe(d>>>=0);c.length;){var y=c.pop();c.pop()(y)}Hr(d)}function qu(d,c,y){c>>>=0,y>>>=0,d=Xe(d>>>0),c=Xe(c),y=Xe(y),d[c]=y}function Vu(d,c){d=it(d),c>>>=0,d=new Date(1e3*d),(S(),V)[c>>>2>>>0]=d.getUTCSeconds(),(S(),V)[c+4>>>2>>>0]=d.getUTCMinutes(),(S(),V)[c+8>>>2>>>0]=d.getUTCHours(),(S(),V)[c+12>>>2>>>0]=d.getUTCDate(),(S(),V)[c+16>>>2>>>0]=d.getUTCMonth(),(S(),V)[c+20>>>2>>>0]=d.getUTCFullYear()-1900,(S(),V)[c+24>>>2>>>0]=d.getUTCDay(),d=(d.getTime()-Date.UTC(d.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(S(),V)[c+28>>>2>>>0]=d}var Li=d=>d%4==0&&(d%100!=0||d%400==0),Pi=[0,31,60,91,121,152,182,213,244,274,305,335],Wi=[0,31,59,90,120,151,181,212,243,273,304,334];function Fu(d,c){d=it(d),c>>>=0,d=new Date(1e3*d),(S(),V)[c>>>2>>>0]=d.getSeconds(),(S(),V)[c+4>>>2>>>0]=d.getMinutes(),(S(),V)[c+8>>>2>>>0]=d.getHours(),(S(),V)[c+12>>>2>>>0]=d.getDate(),(S(),V)[c+16>>>2>>>0]=d.getMonth(),(S(),V)[c+20>>>2>>>0]=d.getFullYear()-1900,(S(),V)[c+24>>>2>>>0]=d.getDay();var y=(Li(d.getFullYear())?Pi:Wi)[d.getMonth()]+d.getDate()-1|0;(S(),V)[c+28>>>2>>>0]=y,(S(),V)[c+36>>>2>>>0]=-60*d.getTimezoneOffset(),y=new Date(d.getFullYear(),6,1).getTimezoneOffset();var w=new Date(d.getFullYear(),0,1).getTimezoneOffset();d=0|(y!=w&&d.getTimezoneOffset()==Math.min(w,y)),(S(),V)[c+32>>>2>>>0]=d}function Hu(d){d>>>=0;var c=new Date((S(),V)[d+20>>>2>>>0]+1900,(S(),V)[d+16>>>2>>>0],(S(),V)[d+12>>>2>>>0],(S(),V)[d+8>>>2>>>0],(S(),V)[d+4>>>2>>>0],(S(),V)[d>>>2>>>0],0),y=(S(),V)[d+32>>>2>>>0],w=c.getTimezoneOffset(),I=new Date(c.getFullYear(),6,1).getTimezoneOffset(),z=new Date(c.getFullYear(),0,1).getTimezoneOffset(),L=Math.min(z,I);return 0>y?(S(),V)[d+32>>>2>>>0]=+(I!=z&&L==w):0<y!=(L==w)&&(I=Math.max(z,I),c.setTime(c.getTime()+6e4*((0<y?L:I)-w))),(S(),V)[d+24>>>2>>>0]=c.getDay(),y=(Li(c.getFullYear())?Pi:Wi)[c.getMonth()]+c.getDate()-1|0,(S(),V)[d+28>>>2>>>0]=y,(S(),V)[d>>>2>>>0]=c.getSeconds(),(S(),V)[d+4>>>2>>>0]=c.getMinutes(),(S(),V)[d+8>>>2>>>0]=c.getHours(),(S(),V)[d+12>>>2>>>0]=c.getDate(),(S(),V)[d+16>>>2>>>0]=c.getMonth(),(S(),V)[d+20>>>2>>>0]=c.getYear(),d=c.getTime(),BigInt(isNaN(d)?-1:d/1e3)}function Gi(d,c,y,w,I,z,L){return i?ye(16,1,d,c,y,w,I,z,L):-52}function qi(d,c,y,w,I,z){if(i)return ye(17,1,d,c,y,w,I,z)}var jt={},ju=()=>performance.timeOrigin+performance.now();function Vi(d,c){if(i)return ye(18,1,d,c);if(jt[d]&&(clearTimeout(jt[d].id),delete jt[d]),!c)return 0;var y=setTimeout(()=>{delete jt[d],ut(()=>Qs(d,performance.timeOrigin+performance.now()))},c);return jt[d]={id:y,cf:c},0}function Ku(d,c,y,w){d>>>=0,c>>>=0,y>>>=0,w>>>=0;var I=new Date().getFullYear(),z=new Date(I,0,1).getTimezoneOffset();I=new Date(I,6,1).getTimezoneOffset();var L=Math.max(z,I);(S(),N)[d>>>2>>>0]=60*L,(S(),V)[c>>>2>>>0]=+(z!=I),d=(c=U=>{var q=Math.abs(U);return`UTC${0<=U?"-":"+"}${String(Math.floor(q/60)).padStart(2,"0")}${String(q%60).padStart(2,"0")}`})(z),c=c(I),I<z?(ft(d,y,17),ft(c,w,17)):(ft(d,w,17),ft(c,y,17))}var Zu=()=>Date.now();function Yu(d,c,y){return y>>>=0,0<=d&&3>=d?(d===0?d=Date.now():d=performance.timeOrigin+performance.now(),d=Math.round(1e6*d),(S(),le)[y>>>3>>>0]=BigInt(d),0):28}var Jr=[],Fi=(d,c)=>{Jr.length=0;for(var y;y=(S(),j)[d++>>>0];){var w=y!=105;c+=(w&=y!=112)&&c%8?4:0,Jr.push(y==112?(S(),N)[c>>>2>>>0]:y==106?(S(),le)[c>>>3>>>0]:y==105?(S(),V)[c>>>2>>>0]:(S(),ue)[c>>>3>>>0]),c+=w?8:4}return Jr};function Qu(d,c,y){return d>>>=0,c=Fi(c>>>0,y>>>0),ll[d](...c)}function Xu(d,c,y){return d>>>=0,c=Fi(c>>>0,y>>>0),ll[d](...c)}var Ju=()=>{};function el(d,c){return B(Ze(d>>>0,c>>>0))}var tl=()=>{throw Se+=1,"unwind"};function rl(){return 4294901760}var nl=()=>1,yr=()=>navigator.hardwareConcurrency,qt={},Hi=d=>{var c=xt(d)+1,y=vr(c);return y&&ft(d,y,c),y},Rn=d=>{var c;return(c=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(d))?+c[1]:(c=/:(\d+):\d+(?:\)|$)/.exec(d))?2147483648|+c[1]:0},en=d=>{for(var c of d)(d=Rn(c))&&(qt[d]=c)};function il(){var d=Error().stack.toString().split(`
`);return d[0]=="Error"&&d.shift(),en(d),qt.ne=Rn(d[3]),qt.Fe=d,qt.ne}function Mn(d){if(!(d=qt[d>>>0]))return 0;var c;if(c=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(d))d=c[1];else if(c=/^\s+at (.*) \(.*\)$/.exec(d))d=c[1];else{if(!(c=/^(.+?)@/.exec(d)))return 0;d=c[1]}return St(Mn.ve??0),Mn.ve=Hi(d),Mn.ve}function ji(d){d>>>=0;var c=(S(),j).length;if(d<=c||4294901760<d)return!1;for(var y=1;4>=y;y*=2){var w=c*(1+.2/y);w=Math.min(w,d+100663296);e:{w=(Math.min(4294901760,65536*Math.ceil(Math.max(d,w)/65536))-Ht.buffer.byteLength+65535)/65536|0;try{Ht.grow(w),W();var I=1;break e}catch{}I=void 0}if(I)return!0}return!1}function Ki(d,c,y){if(d>>>=0,c>>>=0,qt.ne==d)var w=qt.Fe;else(w=Error().stack.toString().split(`
`))[0]=="Error"&&w.shift(),en(w);for(var I=3;w[I]&&Rn(w[I])!=d;)++I;for(d=0;d<y&&w[d+I];++d)(S(),V)[c+4*d>>>2>>>0]=Rn(w[d+I]);return d}var At=d=>{var c=xt(d)+1,y=qn(c);return ft(d,y,c),y},wr=d=>(S(),N)[d>>>2>>>0]+4294967296*(S(),V)[d+4>>>2>>>0],lt=[],Zi=(d,c)=>{lt[d>>>0]=c},Vt=[],tn=[],br=(d,c)=>{tn[d]=new Promise(y=>c.finally(()=>y(d)))},fe=d=>{if(d)return lt[d>>>0]},Nn=(d,c)=>{for(d=(S(),N)[d>>>2>>>0];d;d=(S(),N)[d>>>2>>>0])c[(S(),V)[d+4>>>2>>>0]](d)},Dn=(d,c,y)=>{(S(),N)[d>>>2>>>0]=c,(S(),N)[d+4>>>2>>>0]=y},Yi=d=>{var c=(S(),N)[d>>>2>>>0];return d=(S(),N)[d+4>>>2>>>0],Ze(c,d)},Tt=d=>{var c=(S(),N)[d>>>2>>>0];return d=(S(),N)[d+4>>>2>>>0],c?Ze(c,d):d===0?"":void 0},Un=d=>{var c=Tt(d+4),y=(y=(S(),N)[d+12>>>2>>>0])?fe(y):"auto";if(d+=16){var w=fe((S(),N)[d+4>>>2>>>0]),I=(S(),N)[d+16>>>2>>>0],z=(S(),N)[d+20>>>2>>>0];if(I){for(var L={},U=0;U<I;++U){var q=z+24*U;L[Yi(q+4)]=(S(),ue)[q+16>>>3>>>0]}I=L}else I=void 0;d={module:w,constants:I,entryPoint:Tt(d+8)}}else d=void 0;return{label:c,layout:y,compute:d}},Ot=(d,c)=>{function y(z,L,U,q=0){z=d[z]??q,(S(),N)[L+U>>>2>>>0]=z}function w(z,L,U,q=0){L+=U,z=d[z]??q,(S(),N)[L>>>2>>>0]=z,q=(S(),N)[L>>>2>>>0],(S(),N)[L+4>>>2>>>0]=(z-q)/4294967296}var I=(S(),N)[c>>>2>>>0];y("maxTextureDimension1D",c,4),y("maxTextureDimension2D",c,8),y("maxTextureDimension3D",c,12),y("maxTextureArrayLayers",c,16),y("maxBindGroups",c,20),y("maxBindGroupsPlusVertexBuffers",c,24),y("maxBindingsPerBindGroup",c,28),y("maxDynamicUniformBuffersPerPipelineLayout",c,32),y("maxDynamicStorageBuffersPerPipelineLayout",c,36),y("maxSampledTexturesPerShaderStage",c,40),y("maxSamplersPerShaderStage",c,44),y("maxStorageBuffersPerShaderStage",c,48),y("maxStorageTexturesPerShaderStage",c,52),y("maxUniformBuffersPerShaderStage",c,56),y("minUniformBufferOffsetAlignment",c,80),y("minStorageBufferOffsetAlignment",c,84),w("maxUniformBufferBindingSize",c,64),w("maxStorageBufferBindingSize",c,72),y("maxVertexBuffers",c,88),w("maxBufferSize",c,96),y("maxVertexAttributes",c,104),y("maxVertexBufferArrayStride",c,108),y("maxInterStageShaderVariables",c,112),y("maxColorAttachments",c,116),y("maxColorAttachmentBytesPerSample",c,120),y("maxComputeWorkgroupStorageSize",c,124),y("maxComputeInvocationsPerWorkgroup",c,128),y("maxComputeWorkgroupSizeX",c,132),y("maxComputeWorkgroupSizeY",c,136),y("maxComputeWorkgroupSizeZ",c,140),y("maxComputeWorkgroupsPerDimension",c,144),y("maxImmediateSize",c,148),I!==0&&(S(),y("maxStorageBuffersInVertexStage",I,8,d.maxStorageBuffersPerShaderStage),y("maxStorageBuffersInFragmentStage",I,16,d.maxStorageBuffersPerShaderStage),y("maxStorageTexturesInVertexStage",I,12,d.maxStorageTexturesPerShaderStage),y("maxStorageTexturesInFragmentStage",I,20,d.maxStorageTexturesPerShaderStage))},rn=(d,c)=>{(S(),N)[c+52>>>2>>>0]=d.subgroupMinSize,(S(),N)[c+56>>>2>>>0]=d.subgroupMaxSize;var y=Hi(d.vendor+d.architecture+d.device+d.description),w=xt(d.vendor);Dn(c+4,y,w),y+=w,w=xt(d.architecture),Dn(c+12,y,w),y+=w,w=xt(d.device),Dn(c+20,y,w),y+=w,w=xt(d.description),Dn(c+28,y,w),y+=w,(S(),V)[c+36>>>2>>>0]=2,y=d.isFallbackAdapter?3:4,(S(),V)[c+40>>>2>>>0]=y,(S(),N)[c+44>>>2>>>0]=0,(S(),N)[c+48>>>2>>>0]=0,Nn(c,{327739:I=>{let z=0,L=0;if(d.subgroupMatrixConfigs){z=d.subgroupMatrixConfigs.length,L=vr(20*z);for(let[U,q]of d.subgroupMatrixConfigs.entries()){let X=L+20*U,te=Ar.indexOf(q.componentType),we=Ar.indexOf(q.resultComponentType);(S(),V)[X>>>2>>>0]=te,(S(),V)[X+4>>>2>>>0]=we,(S(),N)[X+8>>>2>>>0]=q.M,(S(),N)[X+12>>>2>>>0]=q.N,(S(),N)[X+16>>>2>>>0]=q.K}}(S(),N)[I+12>>>2>>>0]=L,(S(),N)[I+8>>>2>>>0]=z}})},Qi=[,,"uniform","storage","read-only-storage"],ja=[,"validation","out-of-memory","internal"],Ka=[,"compatibility","core"],Xi={1:"core-features-and-limits",2:"depth-clip-control",3:"depth32float-stencil8",4:"texture-compression-bc",5:"texture-compression-bc-sliced-3d",6:"texture-compression-etc2",7:"texture-compression-astc",8:"texture-compression-astc-sliced-3d",9:"timestamp-query",10:"indirect-first-instance",11:"shader-f16",12:"rg11b10ufloat-renderable",13:"bgra8unorm-storage",14:"float32-filterable",15:"float32-blendable",16:"clip-distances",17:"dual-source-blending",18:"subgroups",19:"texture-formats-tier1",20:"texture-formats-tier2",21:"primitive-index",22:"texture-component-swizzle",23:"subgroup-size-control",327692:"chromium-experimental-unorm16-texture-formats",327729:"chromium-experimental-multi-draw-indirect",327732:"chromium-experimental-subgroup-matrix"},Ji=[,"low-power","high-performance"],Za=[,"occlusion","timestamp"],Ya=[,,"filtering","non-filtering","comparison"],Oe=[,,"write-only","read-only","read-write"],Ar=[,"f32","f16","u32","i32","u8","i8"],Qa=[,"r8unorm","r8snorm","r8uint","r8sint","r16unorm","r16snorm","r16uint","r16sint","r16float","rg8unorm","rg8snorm","rg8uint","rg8sint","r32float","r32uint","r32sint","rg16unorm","rg16snorm","rg16uint","rg16sint","rg16float","rgba8unorm","rgba8unorm-srgb","rgba8snorm","rgba8uint","rgba8sint","bgra8unorm","bgra8unorm-srgb","rgb10a2uint","rgb10a2unorm","rg11b10ufloat","rgb9e5ufloat","rg32float","rg32uint","rg32sint","rgba16unorm","rgba16snorm","rgba16uint","rgba16sint","rgba16float","rgba32float","rgba32uint","rgba32sint","stencil8","depth16unorm","depth24plus","depth24plus-stencil8","depth32float","depth32float-stencil8","bc1-rgba-unorm","bc1-rgba-unorm-srgb","bc2-rgba-unorm","bc2-rgba-unorm-srgb","bc3-rgba-unorm","bc3-rgba-unorm-srgb","bc4-r-unorm","bc4-r-snorm","bc5-rg-unorm","bc5-rg-snorm","bc6h-rgb-ufloat","bc6h-rgb-float","bc7-rgba-unorm","bc7-rgba-unorm-srgb","etc2-rgb8unorm","etc2-rgb8unorm-srgb","etc2-rgb8a1unorm","etc2-rgb8a1unorm-srgb","etc2-rgba8unorm","etc2-rgba8unorm-srgb","eac-r11unorm","eac-r11snorm","eac-rg11unorm","eac-rg11snorm","astc-4x4-unorm","astc-4x4-unorm-srgb","astc-5x4-unorm","astc-5x4-unorm-srgb","astc-5x5-unorm","astc-5x5-unorm-srgb","astc-6x5-unorm","astc-6x5-unorm-srgb","astc-6x6-unorm","astc-6x6-unorm-srgb","astc-8x5-unorm","astc-8x5-unorm-srgb","astc-8x6-unorm","astc-8x6-unorm-srgb","astc-8x8-unorm","astc-8x8-unorm-srgb","astc-10x5-unorm","astc-10x5-unorm-srgb","astc-10x6-unorm","astc-10x6-unorm-srgb","astc-10x8-unorm","astc-10x8-unorm-srgb","astc-10x10-unorm","astc-10x10-unorm-srgb","astc-12x10-unorm","astc-12x10-unorm-srgb","astc-12x12-unorm","astc-12x12-unorm-srgb"],Ee=[,,"float","unfilterable-float","depth","sint","uint"],Ln=[,"1d","2d","2d-array","cube","cube-array","3d"],Ie={undefined:1,unknown:1,destroyed:2};function Xa(d,c,y,w,I,z){c=it(c),y=it(y),w>>>=0,I>>>=0,z>>>=0;var L=fe(d>>>0);if(d={},z){var U=(S(),N)[z+12>>>2>>>0];if(U){var q=(S(),N)[z+16>>>2>>>0];d.requiredFeatures=Array.from((S(),N).subarray(q>>>2>>>0,q+4*U>>>2>>>0),te=>Xi[te])}if(U=(S(),N)[z+20>>>2>>>0]){let te=function(Ne,Ke,sn,_a=!1){Ke+=sn,(Ke=(S(),N)[Ke>>>2>>>0])==4294967295||_a&&Ke==0||(X[Ne]=Ke)},we=function(Ne,Ke,sn){Ke+=sn,sn=(S(),N)[Ke>>>2>>>0];var _a=(S(),N)[Ke+4>>>2>>>0];sn==4294967295&&_a==4294967295||(X[Ne]=wr(Ke))};q=(S(),N)[U>>>2>>>0];var X={};te("maxTextureDimension1D",U,4),te("maxTextureDimension2D",U,8),te("maxTextureDimension3D",U,12),te("maxTextureArrayLayers",U,16),te("maxBindGroups",U,20),te("maxBindGroupsPlusVertexBuffers",U,24),te("maxBindingsPerBindGroup",U,28),te("maxDynamicUniformBuffersPerPipelineLayout",U,32),te("maxDynamicStorageBuffersPerPipelineLayout",U,36),te("maxSampledTexturesPerShaderStage",U,40),te("maxSamplersPerShaderStage",U,44),te("maxStorageBuffersPerShaderStage",U,48),te("maxStorageTexturesPerShaderStage",U,52),te("maxUniformBuffersPerShaderStage",U,56),te("minUniformBufferOffsetAlignment",U,80),te("minStorageBufferOffsetAlignment",U,84),we("maxUniformBufferBindingSize",U,64),we("maxStorageBufferBindingSize",U,72),te("maxVertexBuffers",U,88),we("maxBufferSize",U,96),te("maxVertexAttributes",U,104),te("maxVertexBufferArrayStride",U,108),te("maxInterStageShaderVariables",U,112),te("maxColorAttachments",U,116),te("maxColorAttachmentBytesPerSample",U,120),te("maxComputeWorkgroupStorageSize",U,124),te("maxComputeInvocationsPerWorkgroup",U,128),te("maxComputeWorkgroupSizeX",U,132),te("maxComputeWorkgroupSizeY",U,136),te("maxComputeWorkgroupSizeZ",U,140),te("maxComputeWorkgroupsPerDimension",U,144),te("maxImmediateSize",U,148,!0),q!==0&&(S(),"maxStorageBuffersInVertexStage"in GPUSupportedLimits.prototype&&(te("maxStorageBuffersInVertexStage",q,8),te("maxStorageTexturesInVertexStage",q,12),te("maxStorageBuffersInFragmentStage",q,16),te("maxStorageTexturesInFragmentStage",q,20))),d.requiredLimits=X}(U=(S(),N)[z+24>>>2>>>0])&&(U={label:Tt(U+4)},d.defaultQueue=U),d.label=Tt(z+4)}Se+=1,br(c,L.requestDevice(d).then(te=>{--Se,ut(()=>{lt[I>>>0]=te.queue,lt[w>>>0]=te,Se+=1,br(y,te.lost.then(we=>{ut(()=>{te.onuncapturederror=()=>{};var Ne=he(),Ke=At(we.message);fa(y,Ie[we.reason],Ke),me(Ne)}),--Se})),te.onuncapturederror=we=>{var Ne=5;we.error instanceof GPUValidationError?Ne=2:we.error instanceof GPUOutOfMemoryError?Ne=3:we.error instanceof GPUInternalError&&(Ne=4);var Ke=he();we=At(we.error.message),js(w,Ne,we),me(Ke)},"adapterInfo"in te||(te.adapterInfo=L.info),ga(c,1,w,0)})},te=>{--Se,ut(()=>{var we=he(),Ne=At(te.message);ga(c,3,w,Ne),y&&fa(y,4,Ne),me(we)})}))}function ea(d){var c=fe(d>>>=0),y=Vt[d];if(y){for(var w=0;w<y.length;++w)y[w]();delete Vt[d]}c.destroy()}function Ja(d,c,y){y>>>=0;var w=fe(d>>>=0);y==4294967295&&(y=void 0);try{var I=w.getMappedRange(c>>>0,y)}catch{return 0}var z=ba(16,I.byteLength);return(S(),j).set(new Uint8Array(I),z>>>0),Vt[d].push(()=>St(z)),z}function es(d,c,y){y>>>=0;var w=fe(d>>>=0);y==4294967295&&(y=void 0);try{var I=w.getMappedRange(c>>>0,y)}catch{return 0}var z=ba(16,I.byteLength);return(S(),j).fill(0,z,I.byteLength),Vt[d].push(()=>{new Uint8Array(I).set((S(),j).subarray(z>>>0,z+I.byteLength>>>0)),St(z)}),z}function ts(d,c,y,w,I){d>>>=0,c=it(c),y=it(y),I>>>=0;var z=fe(d);Vt[d]=[],I==4294967295&&(I=void 0),Se+=1,br(c,z.mapAsync(y,w>>>0,I).then(()=>{--Se,ut(()=>{ha(c,1,0)})},L=>{--Se,ut(()=>{he();var U=At(L.message);ha(c,L.name==="AbortError"?4:L.name==="OperationError"?3:0,U),delete Vt[d]})}))}function ta(d){var c=fe(d>>>=0),y=Vt[d];if(y){for(var w=0;w<y.length;++w)y[w]();delete Vt[d],c.unmap()}}function rs(d){delete lt[d>>>0]}function ns(d,c,y){d>>>=0,c>>>=0,y>>>=0;var w=!!(S(),N)[c+32>>>2>>>0];c={label:Tt(c+4),usage:(S(),N)[c+16>>>2>>>0],size:wr(c+24),mappedAtCreation:w},d=fe(d);try{var I=d.createBuffer(c)}catch{return!1}return lt[y>>>0]=I,w&&(Vt[y]=[]),!0}function is(d,c,y,w){d>>>=0,c=it(c),w>>>=0,y=Un(y>>>0),d=fe(d),Se+=1,br(c,d.createComputePipelineAsync(y).then(I=>{--Se,ut(()=>{lt[w>>>0]=I,ca(c,1,w,0)})},I=>{--Se,ut(()=>{var z=he(),L=At(I.message);ca(c,I.reason==="validation"?3:I.reason==="internal"?4:0,w,L),me(z)})}))}function as(d,c,y){d>>>=0,c>>>=0,y>>>=0;var w=(S(),N)[c>>>2>>>0],I=(S(),V)[w+4>>>2>>>0];c={label:Tt(c+4),code:""},I===2&&(c.code=Yi(w+8)),d=fe(d).createShaderModule(c),lt[y>>>0]=d}var ss=d=>{(d=fe(d)).onuncapturederror=null,d.destroy()};function os(d,c){c=it(c),d=fe(d>>>0),Se+=1,br(c,d.popErrorScope().then(y=>{--Se,ut(()=>{var w=5;y?y instanceof GPUValidationError?w=2:y instanceof GPUOutOfMemoryError?w=3:y instanceof GPUInternalError&&(w=4):w=1;var I=he(),z=y?At(y.message):0;ma(c,1,w,z),me(I)})},y=>{--Se,ut(()=>{var w=he(),I=At(y.message);ma(c,1,5,I),me(w)})}))}function us(d,c,y,w){if(c=it(c),w>>>=0,y>>>=0){var I={featureLevel:Ka[(S(),V)[y+4>>>2>>>0]],powerPreference:Ji[(S(),V)[y+8>>>2>>>0]],forceFallbackAdapter:!!(S(),N)[y+12>>>2>>>0]};(d=(S(),N)[y>>>2>>>0])!==0&&(S(),I.ff=!!(S(),N)[d+8>>>2>>>0])}"gpu"in navigator?(Se+=1,br(c,navigator.gpu.requestAdapter(I).then(z=>{--Se,ut(()=>{if(z)lt[w>>>0]=z,nn(c,1,w,0);else{var L=he(),U=At("WebGPU not available on this browser (requestAdapter returned null)");nn(c,3,w,U),me(L)}})},z=>{--Se,ut(()=>{var L=he(),U=At(z.message);nn(c,4,w,U),me(L)})}))):(I=he(),d=At("WebGPU not available on this browser (navigator.gpu is not available)"),nn(c,3,w,d),me(I))}function ls(d,c,y){return d>>>=0,c>>>=0,y>>>=0,Di(async()=>{var w=[];if(y){var I=(S(),V)[y>>>2>>>0];w.length=c+1,w[c]=new Promise(U=>setTimeout(U,I,0))}else w.length=c;for(var z=0;z<c;++z){var L=wr(d+8*z);if(!(L in tn))return L;w[z]=tn[L]}return w=await Promise.race(w),delete tn[w],w})}var Pn,Wn={},ra=()=>{var w;if(!Pn){var d,c={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(((w=globalThis.navigator)==null?void 0:w.language)??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(d in Wn)Wn[d]===void 0?delete c[d]:c[d]=Wn[d];var y=[];for(d in c)y.push(`${d}=${c[d]}`);Pn=y}return Pn};function na(d,c){if(i)return ye(19,1,d,c);d>>>=0,c>>>=0;var y,w=0,I=0;for(y of ra()){var z=c+w;(S(),N)[d+I>>>2>>>0]=z,w+=ft(y,z,1/0)+1,I+=4}return 0}function ia(d,c){if(i)return ye(20,1,d,c);d>>>=0,c>>>=0;var y=ra();for(var w of((S(),N)[d>>>2>>>0]=y.length,d=0,y))d+=xt(w)+1;return(S(),N)[c>>>2>>>0]=d,0}function aa(d){return i?ye(21,1,d):52}function sa(d,c,y,w,I){return i?ye(22,1,d,c,y,w,I):52}function oa(d,c,y,w){return i?ye(23,1,d,c,y,w):52}function ua(d,c,y,w){return i?ye(24,1,d,c,y,w):70}var ds=[null,[],[]];function la(d,c,y,w){if(i)return ye(25,1,d,c,y,w);c>>>=0,y>>>=0,w>>>=0;for(var I=0,z=0;z<y;z++){var L=(S(),N)[c>>>2>>>0],U=(S(),N)[c+4>>>2>>>0];c+=8;for(var q=0;q<U;q++){var X=d,te=(S(),j)[L+q>>>0],we=ds[X];te===0||te===10?((X===1?O:B)(yi(we)),we.length=0):we.push(te)}I+=U}return(S(),N)[w>>>2>>>0]=I,0}function ps(d){return d>>>0}function cs(d,c){return Ot(fe(d>>>0).limits,c>>>0),1}function fs(d,c){return fe(d>>>0).features.has(Xi[c])}function hs(d){return BigInt(fe(d>>>0).size)}function ms(d){return BigInt(fe(d>>>0).usage)}function gs(d,c){if(d>>>=0,c>>>=0){var y=Tt(c+4);y={label:y,timestampWrites:c=(c=(S(),N)[c+12>>>2>>>0])!==0?{querySet:fe((S(),N)[c+4>>>2>>>0]),beginningOfPassWriteIndex:(S(),N)[c+8>>>2>>>0],endOfPassWriteIndex:(S(),N)[c+12>>>2>>>0]}:void 0}}return c=fe(d),d=Ws(0),y=c.beginComputePass(y),lt[d>>>0]=y,d}function ys(d,c,y,w){y=it(y),(w=it(w))==-1&&(w=void 0),(d=fe(d>>>0)).clearBuffer(fe(c>>>0),y,w)}function ws(d,c,y,w,I,z){y=it(y),I=it(I),z=it(z),fe(d>>>0).copyBufferToBuffer(fe(c>>>0),y,fe(w>>>0),I,z)}function bs(d){var c=fe(d>>>0);return d=Ls(0),c=c.finish(),lt[d>>>0]=c,d}function vs(d,c,y,w,I,z){z=it(z),fe(d>>>0).resolveQuerySet(fe(c>>>0),y,w,fe(I>>>0),z)}function _s(d,c,y,w){fe(d>>>0).dispatchWorkgroups(c,y,w)}function $s(d,c,y){y=it(y),fe(d>>>0).dispatchWorkgroupsIndirect(fe(c>>>0),y)}function xs(d){fe(d>>>0).end()}function Ts(d,c,y,w,I){w>>>=0,I>>>=0,d=fe(d>>>0),y=fe(y>>>0),w==0?d.setBindGroup(c,y):d.setBindGroup(c,y,(S(),N),I>>>2,w)}function Ss(d,c){fe(d>>>0).setPipeline(fe(c>>>0))}function Es(d,c,y){fe(d>>>0).ef(fe(c>>>0),y)}function ks(d,c){function y(I){var z=(S(),N)[I+8>>>2>>>0],L=(S(),N)[I+32>>>2>>>0],U=(S(),N)[I+36>>>2>>>0],q=0;return Nn(I,{14:X=>{q=(S(),N)[X+8>>>2>>>0]}}),z?((L=wr(I+24))==-1&&(L=void 0),z={buffer:fe(z),offset:wr(I+16),size:L}):z=fe(L||U||q),{binding:(S(),N)[I+4>>>2>>>0],resource:z}}d>>>=0,c={label:Tt((c>>>=0)+4),layout:fe((S(),N)[c+12>>>2>>>0]),entries:(function(I,z){for(var L=[],U=0;U<I;++U)L.push(y(z+40*U));return L})((S(),N)[c+16>>>2>>>0],(S(),N)[c+20>>>2>>>0])},d=fe(d);var w=Ds(0);return Zi(w,d.createBindGroup(c)),w}function Is(d,c){function y(q){var X=(S(),N)[q+4>>>2>>>0];if(X)return{type:Qi[X],hasDynamicOffset:!!(S(),N)[q+8>>>2>>>0],minBindingSize:wr(q+16)}}function w(q){if(q=(S(),N)[q+4>>>2>>>0])return{type:Ya[q]}}function I(q){var X=(S(),N)[q+4>>>2>>>0];if(X)return{sampleType:Ee[X],viewDimension:Ln[(S(),V)[q+8>>>2>>>0]],multisampled:!!(S(),N)[q+12>>>2>>>0]}}function z(q){var X=(S(),N)[q+4>>>2>>>0];if(X)return{access:Oe[X],format:Qa[(S(),V)[q+8>>>2>>>0]],viewDimension:Ln[(S(),V)[q+12>>>2>>>0]]}}function L(q){var X={binding:(S(),N)[q+4>>>2>>>0],visibility:(S(),N)[q+8>>>2>>>0],buffer:y(q+24),sampler:w(q+48),texture:I(q+56),storageTexture:z(q+72)};return Nn(q,{13:()=>{X.externalTexture={}}}),X}d>>>=0,c={label:Tt((c>>>=0)+4),entries:(function(q,X){for(var te=[],we=0;we<q;++we)te.push(L(X+88*we));return te})((S(),N)[c+12>>>2>>>0],(S(),N)[c+16>>>2>>>0])},d=fe(d);var U=Us(0);return Zi(U,d.createBindGroupLayout(c)),U}function Cs(d,c){var y;return d>>>=0,(c>>>=0)&&(y={label:Tt(c+4)}),c=fe(d),d=Ps(0),y=c.createCommandEncoder(y),lt[d>>>0]=y,d}function As(d,c){d>>>=0,c>>>=0;for(var y=(S(),N)[c+12>>>2>>>0],w=(S(),N)[c+16>>>2>>>0],I=[],z=0;z<y;++z)I.push(fe((S(),N)[w+4*z>>>2>>>0]));return c={label:Tt(c+4),bindGroupLayouts:I,immediateSize:(S(),N)[c+20>>>2>>>0]},y=fe(d),d=Gs(0),c=y.createPipelineLayout(c),lt[d>>>0]=c,d}function Os(d,c){d>>>=0,c>>>=0,c={type:Za[(S(),V)[c+12>>>2>>>0]],count:(S(),N)[c+16>>>2>>>0]};var y=fe(d);return d=qs(0),c=y.createQuerySet(c),lt[d>>>0]=c,d}function zs(d,c){return rn(fe(d>>>0).adapterInfo,c>>>0),1}var Kt={"core-features-and-limits":1,"depth-clip-control":2,"depth32float-stencil8":3,"texture-compression-bc":4,"texture-compression-bc-sliced-3d":5,"texture-compression-etc2":6,"texture-compression-astc":7,"texture-compression-astc-sliced-3d":8,"timestamp-query":9,"indirect-first-instance":10,"shader-f16":11,"rg11b10ufloat-renderable":12,"bgra8unorm-storage":13,"float32-filterable":14,"float32-blendable":15,"clip-distances":16,"dual-source-blending":17,subgroups:18,"texture-formats-tier1":19,"texture-formats-tier2":20,"primitive-index":21,"texture-component-swizzle":22,"subgroup-size-control":23,"chromium-experimental-unorm16-texture-formats":327692,"chromium-experimental-multi-draw-indirect":327729,"chromium-experimental-subgroup-matrix":327732};function al(d,c){c>>>=0;var y=fe(d>>>0);d=vr(4*y.features.size);var w=0,I=0;for(let z of y.features)0<=(y=Kt[z])&&((S(),V)[d+w>>>2>>>0]=y,w+=4,I++);(S(),N)[c+4>>>2>>>0]=d,(S(),N)[c>>>2>>>0]=I}function da(d,c){return Ot(fe(d>>>0).limits,c>>>0),1}function sl(d,c){fe(d>>>0).pushErrorScope(ja[c])}function ol(d,c,y){c>>>=0,y>>>=0,d=fe(d>>>0),c=Array.from((S(),V).subarray(y>>>2>>>0,y+4*c>>>2>>>0),w=>fe(w)),d.submit(c)}function ul(d,c,y,w,I){y=it(y),w>>>=0,I>>>=0,d=fe(d>>>0),c=fe(c>>>0),w=(S(),j).subarray(w>>>0,w+I>>>0),d.writeBuffer(c,y,w,0,I)}i||(function(){for(var d=t.numThreads-1;d--;)di();nt.push(async()=>{var c=(async function(){if(!i)return Promise.all(Ve.map(li))})();Qe++,await c,--Qe==0&&wt&&(c=wt,wt=null,c())})})(),i||(Ht=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),W()),t.wasmBinary&&(m=t.wasmBinary),t.stackSave=()=>he(),t.stackRestore=d=>me(d),t.stackAlloc=d=>qn(d),t.setValue=function(d,c,y="i8"){switch(y.endsWith("*")&&(y="*"),y){case"i1":case"i8":(S(),G)[d>>>0]=c;break;case"i16":(S(),J)[d>>>1>>>0]=c;break;case"i32":(S(),V)[d>>>2>>>0]=c;break;case"i64":(S(),le)[d>>>3>>>0]=BigInt(c);break;case"float":(S(),se)[d>>>2>>>0]=c;break;case"double":(S(),ue)[d>>>3>>>0]=c;break;case"*":(S(),N)[d>>>2>>>0]=c;break;default:oe(`invalid type for setValue: ${y}`)}},t.getValue=function(d,c="i8"){switch(c.endsWith("*")&&(c="*"),c){case"i1":case"i8":return(S(),G)[d>>>0];case"i16":return(S(),J)[d>>>1>>>0];case"i32":return(S(),V)[d>>>2>>>0];case"i64":return(S(),le)[d>>>3>>>0];case"float":return(S(),se)[d>>>2>>>0];case"double":return(S(),ue)[d>>>3>>>0];case"*":return(S(),N)[d>>>2>>>0];default:oe(`invalid type for getValue: ${c}`)}},t.UTF8ToString=Ze,t.stringToUTF8=ft,t.lengthBytesUTF8=xt;var Bs,Rs,Ms,pa,Gn,St,vr,Ns,Ds,Us,Ls,Ps,Ws,Gs,qs,Vs,Fs,Hs,ca,fa,ha,ma,nn,ga,js,ya,Ks,Zs,Ys,wa,Qs,Xs,ba,Ce,an,Js,me,qn,he,va,Vn,l,h,$,b,C,M,P,H,ee,ae,xe,Me,Fe,He,Zt,Fn,eo,Hn,cc,fc,hc,mc,gc,yc,wc,bc,vc,_c,$c,xc,Tc,Sc,Ec,kc,Ic,Cc,Ac,Oc,zc,Bc,Rc,Mc,Nc,Dc,Uc,Lc,_r,rv=[ze,ke,fi,wi,bi,vi,_i,$i,xi,Ti,Si,Ei,ki,Ii,Ci,Ai,Gi,qi,Vi,na,ia,aa,sa,oa,ua,la],ll={1428092:(d,c,y,w,I)=>{if(t===void 0||!t.md)return 1;if((d=Ze(Number(d>>>0))).startsWith("./")&&(d=d.substring(2)),!(d=t.md.get(d)))return 2;if(c=Number(c>>>0),y=Number(y>>>0),w=Number(w>>>0),c+y>d.byteLength)return 3;try{let z=d.subarray(c,c+y);switch(I){case 0:(S(),j).set(z,w>>>0);break;case 1:t.xe?t.xe(w,z):t.Ze(w,z);break;default:return 4}return 0}catch{return 4}},1428916:()=>typeof navigator<"u"&&navigator.gpu?1:0,1428988:(d,c,y)=>{t.ze(d,(S(),j).subarray(c>>>0,c+y>>>0))},1429052:()=>t.Xe(),1429094:d=>{t.ye(d)},1429131:()=>typeof wasmOffsetConverter<"u"};function nv(){return typeof wasmOffsetConverter<"u"}function iv(d,c,y,w){var I=he();try{return He(d,c,y,w)}catch(z){if(me(I),z!==z+0)throw z;Ce(1,0)}}function av(d,c,y){var w=he();try{return Me(d,c,y)}catch(I){if(me(w),I!==I+0)throw I;Ce(1,0)}}function sv(d){var c=he();try{ee(d)}catch(y){if(me(c),y!==y+0)throw y;Ce(1,0)}}function ov(d,c){var y=he();try{return b(d,c)}catch(w){if(me(y),w!==w+0)throw w;Ce(1,0)}}function uv(d,c,y){var w=he();try{$(d,c,y)}catch(I){if(me(w),I!==I+0)throw I;Ce(1,0)}}function lv(d,c,y,w){var I=he();try{return cc(d,c,y,w)}catch(z){if(me(I),z!==z+0)throw z;Ce(1,0)}}function dv(d,c){var y=he();try{Zt(d,c)}catch(w){if(me(y),w!==w+0)throw w;Ce(1,0)}}function pv(d,c,y,w,I,z,L){var U=he();try{return xe(d,c,y,w,I,z,L)}catch(q){if(me(U),q!==q+0)throw q;Ce(1,0)}}function cv(d,c,y,w,I,z){var L=he();try{C(d,c,y,w,I,z)}catch(U){if(me(L),U!==U+0)throw U;Ce(1,0)}}function fv(d,c,y,w){var I=he();try{P(d,c,y,w)}catch(z){if(me(I),z!==z+0)throw z;Ce(1,0)}}function hv(d,c,y,w,I,z,L){var U=he();try{eo(d,c,y,w,I,z,L)}catch(q){if(me(U),q!==q+0)throw q;Ce(1,0)}}function mv(d,c,y,w,I,z,L){var U=he();try{Hn(d,c,y,w,I,z,L)}catch(q){if(me(U),q!==q+0)throw q;Ce(1,0)}}function gv(d,c,y,w,I,z,L,U){var q=he();try{_c(d,c,y,w,I,z,L,U)}catch(X){if(me(q),X!==X+0)throw X;Ce(1,0)}}function yv(d,c,y,w,I,z,L,U,q,X,te,we){var Ne=he();try{fc(d,c,y,w,I,z,L,U,q,X,te,we)}catch(Ke){if(me(Ne),Ke!==Ke+0)throw Ke;Ce(1,0)}}function wv(d,c,y,w,I){var z=he();try{return Fn(d,c,y,w,I)}catch(L){if(me(z),L!==L+0)throw L;Ce(1,0)}}function bv(d,c,y,w,I,z){var L=he();try{$c(d,c,y,w,I,z)}catch(U){if(me(L),U!==U+0)throw U;Ce(1,0)}}function vv(d,c,y,w,I){var z=he();try{ae(d,c,y,w,I)}catch(L){if(me(z),L!==L+0)throw L;Ce(1,0)}}function _v(d,c,y,w,I,z,L,U){var q=he();try{Fe(d,c,y,w,I,z,L,U)}catch(X){if(me(q),X!==X+0)throw X;Ce(1,0)}}function $v(d){var c=he();try{return xc(d)}catch(y){if(me(c),y!==y+0)throw y;Ce(1,0)}}function xv(d,c,y,w,I,z,L,U,q){var X=he();try{M(d,c,y,w,I,z,L,U,q)}catch(te){if(me(X),te!==te+0)throw te;Ce(1,0)}}function Tv(d,c,y){var w=he();try{return H(d,c,y)}catch(I){if(me(w),I!==I+0)throw I;Ce(1,0)}}function Sv(d,c){var y=he();try{return Rc(d,c)}catch(w){if(me(y),w!==w+0)throw w;return Ce(1,0),0n}}function Ev(d,c,y,w){var I=he();try{return Tc(d,c,y,w)}catch(z){if(me(I),z!==z+0)throw z;Ce(1,0)}}function kv(d,c,y,w,I,z,L){var U=he();try{Mc(d,c,y,w,I,z,L)}catch(q){if(me(U),q!==q+0)throw q;Ce(1,0)}}function Iv(d){var c=he();try{return hc(d)}catch(y){if(me(c),y!==y+0)throw y;return Ce(1,0),0n}}function Cv(d,c,y,w,I){var z=he();try{return Sc(d,c,y,w,I)}catch(L){if(me(z),L!==L+0)throw L;Ce(1,0)}}function Av(d,c,y,w,I,z){var L=he();try{return Ec(d,c,y,w,I,z)}catch(U){if(me(L),U!==U+0)throw U;Ce(1,0)}}function Ov(d,c,y,w,I,z){var L=he();try{return bc(d,c,y,w,I,z)}catch(U){if(me(L),U!==U+0)throw U;Ce(1,0)}}function zv(d,c,y,w,I,z){var L=he();try{return kc(d,c,y,w,I,z)}catch(U){if(me(L),U!==U+0)throw U;Ce(1,0)}}function Bv(d,c,y,w,I,z,L,U){var q=he();try{return vc(d,c,y,w,I,z,L,U)}catch(X){if(me(q),X!==X+0)throw X;Ce(1,0)}}function Rv(d,c,y,w,I){var z=he();try{return Ic(d,c,y,w,I)}catch(L){if(me(z),L!==L+0)throw L;return Ce(1,0),0n}}function Mv(d,c,y,w){var I=he();try{return Cc(d,c,y,w)}catch(z){if(me(I),z!==z+0)throw z;Ce(1,0)}}function Nv(d,c,y,w){var I=he();try{return Ac(d,c,y,w)}catch(z){if(me(I),z!==z+0)throw z;Ce(1,0)}}function Dv(d,c,y,w,I,z,L,U,q,X,te,we){var Ne=he();try{return Oc(d,c,y,w,I,z,L,U,q,X,te,we)}catch(Ke){if(me(Ne),Ke!==Ke+0)throw Ke;Ce(1,0)}}function Uv(d,c,y,w,I,z,L,U,q,X,te){var we=he();try{zc(d,c,y,w,I,z,L,U,q,X,te)}catch(Ne){if(me(we),Ne!==Ne+0)throw Ne;Ce(1,0)}}function Lv(d,c,y,w,I,z,L,U,q,X,te,we,Ne,Ke,sn,_a){var Vv=he();try{Bc(d,c,y,w,I,z,L,U,q,X,te,we,Ne,Ke,sn,_a)}catch(dl){if(me(Vv),dl!==dl+0)throw dl;Ce(1,0)}}function Pv(d,c,y){var w=he();try{return gc(d,c,y)}catch(I){if(me(w),I!==I+0)throw I;return Ce(1,0),0n}}function Wv(d,c,y){var w=he();try{return mc(d,c,y)}catch(I){if(me(w),I!==I+0)throw I;Ce(1,0)}}function Gv(d,c,y){var w=he();try{return yc(d,c,y)}catch(I){if(me(w),I!==I+0)throw I;Ce(1,0)}}function qv(d,c,y,w){var I=he();try{wc(d,c,y,w)}catch(z){if(me(I),z!==z+0)throw z;Ce(1,0)}}function to(){if(0<Qe)wt=to;else if(i)_==null||_(t),re();else{for(var d=nt;0<d.length;)d.shift()(t);0<Qe?wt=to:(t.calledRun=!0,R||(re(),_==null||_(t)))}}return i||(_r=await Ae(),to()),t.PTR_SIZE=4,t.webgpuInit=d=>{let c=new WeakMap,y,w,I=1;t.webgpuRegisterDevice=U=>{if(w!==void 0)throw Error("another WebGPU EP inference session is being created.");if(U){var q=c.get(U);if(!q){let X=((te,we=0)=>{var Ne=Hs(we);return we=Fs(we,Ne),lt[Ne>>>0]=te.queue,lt[we>>>0]=te,we})(U,q=Ms());q=[I++,q,X],c.set(U,q)}return y=U,w=q[0],q}y=void 0,w=0};let z=new Map;t.webgpuOnCreateSession=U=>{if(w!==void 0){var q=w;if(w=void 0,U){let X=pa(q);z.set(U,X),q===0&&d(y??fe(X))}y=void 0}},t.webgpuOnReleaseSession=U=>{z.delete(U)};let L=Symbol("gpuBufferMetadata");t.webgpuRegisterBuffer=(U,q,X)=>{if(X)return U[L]=[X,NaN],X;if(X=U[L])return X[1]++,X[0];if((q=z.get(q))===void 0)throw Error("Invalid session handle passed to webgpuRegisterBuffer");return q=((te,we=0)=>(te.mapState==="unmapped"||oe(),we=Vs(we),lt[we>>>0]=te,we))(U,q),U[L]=[q,1],q},t.webgpuUnregisterBuffer=U=>{let q=U[L];if(!q)throw Error("Buffer is not registered");q[1]--,q[1]===0&&(Ns(q[0]),delete U[L])},t.webgpuGetBuffer=U=>fe(U),t.webgpuCreateDownloader=(U,q,X)=>{if((X=z.get(X))===void 0)throw Error("Invalid session handle passed to webgpuRegisterBuffer");let te=fe(X),we=16*Math.ceil(Number(q)/16);return async()=>{let Ne=te.createBuffer({size:we,usage:9});try{let Ke=te.createCommandEncoder();return Ke.copyBufferToBuffer(U,0,Ne,0,we),te.queue.submit([Ke.finish()]),await Ne.mapAsync(GPUMapMode.READ),Ne.getMappedRange().slice(0,q)}finally{Ne.destroy()}}},t.xe=(U,q)=>{var X=q.buffer;let te=q.byteOffset,we=q.byteLength;if(q=16*Math.ceil(Number(we)/16),U=fe(U),!y){var Ne=pa(w);y=fe(Ne)}let Ke=(Ne=y.createBuffer({mappedAtCreation:!0,size:q,usage:6})).getMappedRange();new Uint8Array(Ke).set(new Uint8Array(X,te,we)),Ne.unmap(),(X=y.createCommandEncoder()).copyBufferToBuffer(Ne,0,U,0,q),y.queue.submit([X.finish()]),Ne.destroy()}},t.webnnInit=d=>{let c=d[0];[t.Xe,t.ye,t.webnnEnsureTensor,t.ze,t.webnnDownloadTensor,t.We,t.webnnEnableTraceEvent]=d.slice(1),t.webnnReleaseTensorId=t.ye,t.webnnUploadTensor=t.ze,t.webnnRegisterMLContext=t.We,t.webnnOnRunStart=y=>c.onRunStart(y),t.webnnOnRunEnd=c.onRunEnd.bind(c),t.webnnOnReleaseSession=y=>{c.onReleaseSession(y)},t.webnnCreateMLTensorDownloader=(y,w)=>c.createMLTensorDownloader(y,w),t.webnnRegisterMLTensor=(y,w,I,z)=>c.registerMLTensor(y,w,I,z),t.webnnCreateMLContext=y=>c.createMLContext(y),t.webnnRegisterGraphInput=c.registerGraphInput.bind(c),t.webnnIsGraphInput=c.isGraphInput.bind(c),t.webnnRegisterGraphOutput=c.registerGraphOutput.bind(c),t.webnnIsGraphOutput=c.isGraphOutput.bind(c),t.webnnCreateTemporaryTensor=c.createTemporaryTensor.bind(c),t.webnnIsGraphInputOutputTypeSupported=c.isGraphInputOutputTypeSupported.bind(c)},Pe?t:new Promise((d,c)=>{_=d,E=c})}var A0,qc,h_=Re(()=>{"use strict";var e,t;A0=Gc,qc=(t=(e=globalThis.self)==null?void 0:e.name)==null?void 0:t.startsWith("em-pthread"),qc&&Gc()}),bl,Wd,Vc,zt,O0,no,Fc,Hc,vl,jc,_l,z0,$l,B0,gp=Re(()=>{"use strict";mp(),bl=typeof location>"u"?void 0:location.origin,Wd=import.meta.url>"file:"&&import.meta.url<"file;",Vc=()=>{if(Wd){let e=URL;return new URL(new e("ort.webgpu.bundle.min.mjs",import.meta.url).href,bl).href}return import.meta.url},zt=Vc(),O0=()=>{if(zt&&!zt.startsWith("blob:"))return zt.substring(0,zt.lastIndexOf("/")+1)},no=(e,t)=>{try{let r=t??zt;return(r?new URL(e,r):new URL(e)).origin===bl}catch{return!1}},Fc=(e,t)=>{let r=t??zt;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},Hc=(e,t)=>`${t??"./"}${e}`,vl=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},jc=async e=>(await import(e)).default,_l=(f_(),Eo(k0)).default,z0=async()=>{if(!zt)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(no(zt))return[void 0,_l()];let e=await vl(zt);return[e,_l(e)]},$l=(h_(),Eo(C0)).default,B0=async(e,t,r,n)=>{let i=$l&&!(e||t);if(i)if(zt)i=no(zt)||n&&!r;else if(n&&!r)i=!0;else throw new Error("cannot determine the script source URL.");if(i)return[void 0,$l];{let a="ort-wasm-simd-threaded.asyncify.mjs",s=e??Fc(a,t),o=r&&s&&!no(s,t),u=o?await vl(s):s??Hc(a,t);return[o?u:void 0,await jc(u)]}}}),xl,io,$a,Tl,Kc,Zc,Yc,yp,Ue,An=Re(()=>{"use strict";gp(),io=!1,$a=!1,Tl=!1,Kc=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Zc=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},Yc=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},yp=async e=>{if(io)return Promise.resolve();if($a)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(Tl)throw new Error("previous call to 'initializeWebAssembly()' failed.");$a=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!Yc())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!Zc())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let n=Kc();r>1&&!n&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let i=e.wasmPaths,a=typeof i=="string"?i:void 0,s=i==null?void 0:i.mjs,o=(s==null?void 0:s.href)??s,u=i==null?void 0:i.wasm,p=(u==null?void 0:u.href)??u,f=e.wasmBinary,[m,g]=await B0(o,a,r>1,!!f||!!p),v=!1,_=[];if(t>0&&_.push(new Promise(E=>{setTimeout(()=>{v=!0,E()},t)})),_.push(new Promise((E,A)=>{let T={numThreads:r};if(f)T.wasmBinary=f,T.locateFile=x=>x;else if(p||a)T.locateFile=x=>p??a+x;else if(o&&o.indexOf("blob:")!==0)T.locateFile=x=>new URL(x,o).href;else if(m){let x=O0();x&&(T.locateFile=O=>x+O)}g(T).then(x=>{$a=!1,io=!0,xl=x,E(),m&&URL.revokeObjectURL(m)},x=>{$a=!1,Tl=!0,A(x)})})),await Promise.race(_),v)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},Ue=()=>{if(io&&xl)return xl;throw new Error("WebAssembly is not initialized yet.")}}),Rt,ko,De,wp=Re(()=>{"use strict";An(),Rt=(e,t)=>{let r=Ue(),n=r.lengthBytesUTF8(e)+1,i=r._malloc(n);return r.stringToUTF8(e,i,n),t.push(i),i},ko=(e,t,r,n)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([i,a])=>{let s=t?t+i:i;if(typeof a=="object")ko(a,s+".",r,n);else if(typeof a=="string"||typeof a=="number")n(s,a.toString());else if(typeof a=="boolean")n(s,a?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof a}`)})},De=e=>{let t=Ue(),r=t.stackSave();try{let n=t.PTR_SIZE,i=t.stackAlloc(2*n);t._OrtGetLastError(i,i+n);let a=Number(t.getValue(i,n===4?"i32":"i64")),s=t.getValue(i+n,"*"),o=s?t.UTF8ToString(s):"";throw new Error(`${e} ERROR_CODE: ${a}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(r)}}}),R0,m_=Re(()=>{"use strict";An(),wp(),R0=(e,t)=>{let r=Ue(),n=0,i=[],a=e||{};try{if((e==null?void 0:e.logSeverityLevel)===void 0)a.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if((e==null?void 0:e.logVerbosityLevel)===void 0)a.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);(e==null?void 0:e.terminate)===void 0&&(a.terminate=!1);let s=0;(e==null?void 0:e.tag)!==void 0&&(s=Rt(e.tag,i)),n=r._OrtCreateRunOptions(a.logSeverityLevel,a.logVerbosityLevel,!!a.terminate,s),n===0&&De("Can't create run options."),(e==null?void 0:e.extra)!==void 0&&ko(e.extra,"",new WeakSet,(o,u)=>{let p=Rt(o,i),f=Rt(u,i);r._OrtAddRunConfigEntry(n,p,f)!==0&&De(`Can't set a run config entry: ${o} - ${u}.`)});for(let o of t)r._OrtRunOptionsAddActiveLoraAdapter(n,o)!==0&&De("Can't add an active LoRA adapter.");return[n,i]}catch(s){throw n!==0&&r._OrtReleaseRunOptions(n),i.forEach(o=>r._free(o)),s}}}),Qc,Xc,Jc,Kn,or,ef,tf,rf,M0,g_=Re(()=>{"use strict";An(),wp(),Qc=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},Xc=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Jc=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},Kn=(e,t,r,n)=>{let i=Rt(t,n),a=Rt(r,n);Ue()._OrtAddSessionConfigEntry(e,i,a)!==0&&De(`Can't set a session config entry: ${t} - ${r}.`)},or=(e,t,r,n)=>{let i=Rt(t,n),a=Rt(r,n);e.push([i,a])},ef=9,tf=()=>{let e=Ue(),t=e.stackSave();try{let r=e.stackAlloc(e.PTR_SIZE),n=e.stackAlloc(e.PTR_SIZE),i=e._OrtGetEpDevices(r,n);if(i===ef)return;i!==0&&De("Can't get execution provider devices.");let a=Number(e.getValue(r,"*")),s=Number(e.getValue(n,"*")),o=new Map;for(let u=0;u<s;u++){let p=Number(e.getValue(a+u*e.PTR_SIZE,"*")),f=e.UTF8ToString(e._OrtEpDevice_EpName(p)),m=o.get(f);m?m.push(p):o.set(f,[p])}return o}finally{e.stackRestore(t)}},rf=async(e,t,r)=>{let n=t.executionProviders;for(let i of n){let a=typeof i=="string"?i:i.name,s=[],o;switch(a){case"webnn":if(a="WEBNN",Kn(e,"session.disable_quant_qdq","1",r),Kn(e,"session.disable_qdq_constant_folding","1",r),typeof i!="string"){let g=i==null?void 0:i.deviceType;g&&Kn(e,"deviceType",g,r)}break;case"webgpu":{a="WebGPU";let g=tf();if(g!==void 0&&(a="WebGpuExecutionProvider",o=g.get(a),o===void 0)){let E=[...g.keys()].join(", ")||"(none)";throw new Error(`no execution provider device is registered for: ${a}. registered: ${E}.`)}let v;if(typeof i!="string"){let E=i;if(E.device)if(typeof GPUDevice<"u"&&E.device instanceof GPUDevice)v=E.device;else throw new Error("Invalid GPU device set in WebGPU EP options.");let{enableGraphCapture:A}=t;if(typeof A=="boolean"&&A&&or(s,"enableGraphCapture","1",r),typeof E.preferredLayout=="string"&&or(s,"preferredLayout",E.preferredLayout,r),E.forceCpuNodeNames){let T=Array.isArray(E.forceCpuNodeNames)?E.forceCpuNodeNames:[E.forceCpuNodeNames];or(s,"forceCpuNodeNames",T.join(`
`),r)}E.validationMode&&or(s,"validationMode",E.validationMode,r),typeof E.enableMatmulFp32Accumulation=="boolean"&&or(s,"enableMatmulFp32Accumulation",E.enableMatmulFp32Accumulation?"1":"0",r);for(let T of["storageBufferCacheMode","uniformBufferCacheMode","queryResolveBufferCacheMode","defaultBufferCacheMode"]){let x=E[T];if(x){if(x!=="disabled"&&x!=="lazyRelease"&&x!=="simple"&&x!=="bucket")throw new Error(`${T} must be one of 'disabled', 'lazyRelease', 'simple' or 'bucket': ${x}`);or(s,T,x,r)}}}let _=Ue().webgpuRegisterDevice(v);if(_){let[E,A,T]=_;or(s,"deviceId",E.toString(),r),or(s,"webgpuInstance",A.toString(),r),or(s,"webgpuDevice",T.toString(),r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${a}`)}let u=s.length,p=0,f=0;if(u>0){p=Ue()._malloc(u*Ue().PTR_SIZE),r.push(p),f=Ue()._malloc(u*Ue().PTR_SIZE),r.push(f);for(let g=0;g<u;g++)Ue().setValue(p+g*Ue().PTR_SIZE,s[g][0],"*"),Ue().setValue(f+g*Ue().PTR_SIZE,s[g][1],"*")}let m;if(o!==void 0){let g=Ue()._malloc(Ue().PTR_SIZE);r.push(g),Ue().setValue(g,o[0],"*"),m=await Ue()._OrtAppendExecutionProviderV2(e,g,1,p,f,u)}else{let g=Rt(a,r);m=await Ue()._OrtAppendExecutionProvider(e,g,p,f,u)}m!==0&&De(`Can't append execution provider: ${a}.`)}},M0=async e=>{let t=Ue(),r=0,n=[],i=e||{};Jc(i);try{let a=Qc(i.graphOptimizationLevel??"all"),s=Xc(i.executionMode??"sequential"),o=typeof i.logId=="string"?Rt(i.logId,n):0,u=i.logSeverityLevel??2;if(!Number.isInteger(u)||u<0||u>4)throw new Error(`log severity level is not valid: ${u}`);let p=i.logVerbosityLevel??0;if(!Number.isInteger(p)||p<0||p>4)throw new Error(`log verbosity level is not valid: ${p}`);let f=typeof i.optimizedModelFilePath=="string"?Rt(i.optimizedModelFilePath,n):0;if(r=t._OrtCreateSessionOptions(a,!!i.enableCpuMemArena,!!i.enableMemPattern,s,!!i.enableProfiling,0,o,u,p,f),r===0&&De("Can't create session options."),i.executionProviders&&await rf(r,i,n),i.enableGraphCapture!==void 0){if(typeof i.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${i.enableGraphCapture}`);Kn(r,"enableGraphCapture",i.enableGraphCapture.toString(),n)}if(i.freeDimensionOverrides)for(let[m,g]of Object.entries(i.freeDimensionOverrides)){if(typeof m!="string")throw new Error(`free dimension override name must be a string: ${m}`);if(typeof g!="number"||!Number.isInteger(g)||g<0)throw new Error(`free dimension override value must be a non-negative integer: ${g}`);let v=Rt(m,n);t._OrtAddFreeDimensionOverride(r,v,g)!==0&&De(`Can't set a free dimension override: ${m} - ${g}.`)}return i.extra!==void 0&&ko(i.extra,"",new WeakSet,(m,g)=>{Kn(r,m,g,n)}),[r,n]}catch(a){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&De("Can't release session options."),n.forEach(s=>t._free(s)),a}}}),wn,$o,Xn,qa,Io,bp,vp,Gd,si=Re(()=>{"use strict";wn=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},$o=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},Xn=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],n=typeof t=="number"?t:t.reduce((i,a)=>i*a,1);return r>0?Math.ceil(n*r):void 0},qa=e=>{switch(e){case"float16":return typeof Float16Array<"u"?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},Io=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},bp=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",vp=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Gd=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),Lo,_p=Re(()=>{"use strict";mp(),Lo=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),n=r?parseInt(r,10):0;if(n<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let i=t.body.getReader(),a;try{a=new ArrayBuffer(n)}catch(o){if(o instanceof RangeError){let u=Math.ceil(n/65536);a=new WebAssembly.Memory({initial:u,maximum:u}).buffer}else throw o}let s=0;for(;;){let{done:o,value:u}=await i.read();if(o)break;let p=u.byteLength;new Uint8Array(a,s,p).set(u),s+=p}return new Uint8Array(a,0,n)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),N0,y_=Re(()=>{"use strict";si(),N0=(e,t)=>new(qa(t))(e)}),nf,af,sf,of,D0,uf,_t,U0=Re(()=>{"use strict";si(),nf=["V","I","W","E","F"],af=(e,t)=>{console.log(`[${nf[e]},${new Date().toISOString()}]${t}`)},D0=(e,t)=>{sf=e,of=t},uf=(e,t)=>{let r=Io(e),n=Io(sf);r>=n&&af(r,typeof t=="function"?t():t)},_t=(...e)=>{of&&uf(...e)}}),Sl,lf,El,df,kl,pf,Il,Cl,Al,cf,L0,w_=Re(()=>{"use strict";si(),U0(),Sl=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),lf=(e,t)=>{if(t==="int32")return e;let r=Sl.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let n=r/8;if(e.byteLength%n!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${n}.`);let i=e.byteLength/n,a=new(qa(t))(e.buffer,e.byteOffset,i);switch(t){case"int64":case"uint64":{let s=new Int32Array(i);for(let o=0;o<i;o++){let u=a[o];if(u>2147483647n||u<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");s[o]=Number(u)}return new Uint8Array(s.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&a.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let s=Int32Array.from(a,Number);return new Uint8Array(s.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},El=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,n=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let i=BigInt64Array.from(n,BigInt);return new Uint8Array(i.buffer)}case"uint64":{if(n.some(a=>a<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let i=BigUint64Array.from(n,BigInt);return new Uint8Array(i.buffer)}case"int8":{if(n.some(a=>a<-128||a>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let i=Int8Array.from(n,Number);return new Uint8Array(i.buffer)}case"uint8":{if(n.some(i=>i<0||i>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(n,Number)}case"uint32":{if(n.some(a=>a<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let i=Uint32Array.from(n,Number);return new Uint8Array(i.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},df=1,kl=()=>df++,pf=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),Il=(e,t)=>{let r=Sl.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((n,i)=>n*i)*r/8):0},Cl=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:n,dataType:i,shape:a,fallbackDataType:s}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=n,this.dataType=i,this.tensorShape=a,this.fallbackDataType=s}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Il(this.dataType,this.tensorShape)}destroy(){_t("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=El(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return new Uint8Array(r).buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((n,i)=>n===r[i])}setIsDataConverted(e){this.isDataConverted=e}},Al=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,n){let i=this.tensorManager.getMLContext(e),a=this.tensorManager.getMLOpSupportLimits(e),s;if(!(a!=null&&a.input.dataTypes.includes(t))){if(s=pf.get(t),!s||!(a!=null&&a.input.dataTypes.includes(s)))throw new Error(`WebNN backend does not support data type: ${t}`);_t("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${s}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(i,t,r))return this.wrapper.tensor;if(n){if(this.wrapper.byteLength!==Il(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,o,!0,!0,s),n&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=lf(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else _t("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){var t,r;if(this.activeUpload){let n=(t=this.wrapper)!=null&&t.isDataConverted?El(this.activeUpload,(r=this.wrapper)==null?void 0:r.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(n):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(n);return}else return n.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},cf=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=kl();return this.tensorTrackersById.set(e,new Al(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,n,i){_t("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${n}, copyOld: ${i}}`);let a=this.tensorTrackersById.get(t);if(!a)throw new Error("Tensor not found.");return a.ensureTensor(e,r,n,i)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){_t("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t==null?void 0:t.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,n){let i=this.getMLContext(e),a=kl(),s=new Cl({sessionId:e,context:i,tensor:t,dataType:r,shape:n});return this.tensorTrackersById.set(a,new Al(this,s)),this.externalTensors.add(s),a}async getCachedTensor(e,t,r,n,i,a,s){let o=this.getMLContext(e);for(let[p,f]of this.freeTensors.entries())if(f.canReuseTensor(o,t,r)){_t("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}`);let m=this.freeTensors.splice(p,1)[0];return m.sessionId=e,m}_t("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}}`);let u=await o.createTensor({dataType:s??t,shape:r,dimensions:r,usage:n,writable:i,readable:a});return new Cl({sessionId:e,context:o,tensor:u,dataType:t,shape:r,fallbackDataType:s})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},L0=(...e)=>new cf(...e)}),P0={};Ha(P0,{WebNNBackend:()=>W0});var xa,ff,W0,b_=Re(()=>{"use strict";si(),An(),y_(),w_(),U0(),xa=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),ff=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),n=Object.keys(t).sort();return r.length===n.length&&r.every((i,a)=>i===n[a]&&e[i]===t[i])},W0=class{constructor(e){this.tensorManager=L0(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,D0(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){_t("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){_t("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)_t("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(n=>n.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let n=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:n}),n}}else if(e===void 0){let r=this.mlContextCache.findIndex(n=>n.options===void 0&&n.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let n=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:n}),n}}let t=this.mlContextCache.findIndex(r=>ff(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let n=this.mlContextCache.findIndex(i=>i.mlContext===t);n!==-1&&this.mlContextCache.splice(n,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){_t("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,n,i){let a=xa.get(r);if(!a)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,a,n,i)}async createTemporaryTensor(e,t,r){_t("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let n=xa.get(t);if(!n)throw new Error(`Unsupported ONNX data type: ${t}`);let i=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,i,n,r,!1);let a=this.temporarySessionTensorIds.get(e);return a?a.push(i):this.temporarySessionTensorIds.set(e,[i]),i}uploadTensor(e,t){if(!Ue().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");_t("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return N0(r,t)}}registerMLTensor(e,t,r,n){let i=xa.get(r);if(!i)throw new Error(`Unsupported ONNX data type: ${r}`);let a=this.tensorManager.registerTensor(e,t,i,n);return _t("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${i}, dimensions: ${n}} -> {tensorId: ${a}}`),a}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let n=xa.get(wn(t)),i=this.mlOpSupportLimitsBySessionId.get(e);return typeof n>"u"?!1:r?!!(i!=null&&i.input.dataTypes.includes(n)):!!(i!=null&&i.output.dataTypes.includes(n))}flush(){}}}),hf,$p,xp,Or,mf,Ol,Co,Tp,Sp,Ta,gf,on,G0,q0,zl,Ep,kp,Ip,V0=Re(()=>{"use strict";Pr(),m_(),g_(),si(),An(),wp(),_p(),hf=(e,t)=>{Ue()._OrtInit(e,t)!==0&&De("Can't initialize onnxruntime.")},$p=async e=>{hf(e.wasm.numThreads,Io(e.logLevel))},xp=async(e,t)=>{var n,i;(i=(n=Ue()).asyncInit)==null||i.call(n);let r=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(r){if(typeof r.limits!="object"||typeof r.features!="object"||typeof r.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let a=e.webgpu.powerPreference;if(a!==void 0&&a!=="low-power"&&a!=="high-performance")throw new Error(`Invalid powerPreference setting: "${a}"`);let s=e.webgpu.forceFallbackAdapter;if(s!==void 0&&typeof s!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${s}"`);if(r=await navigator.gpu.requestAdapter({powerPreference:a,forceFallbackAdapter:s}),!r)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");if(t==="webgpu"&&Ue().webgpuInit(a=>{e.webgpu.device=a}),t==="webnn"){let a=new(b_(),Eo(P0)).WebNNBackend(e);Ue().webnnInit([a,()=>a.reserveTensorId(),s=>a.releaseTensorId(s),async(s,o,u,p,f)=>a.ensureTensor(s,o,u,p,f),(s,o)=>{a.uploadTensor(s,o)},async(s,o)=>a.downloadTensor(s,o),(s,o)=>a.registerMLContext(s,o),!!e.trace])}},Or=new Map,mf=e=>{let t=Ue(),r=t.stackSave();try{let n=t.PTR_SIZE,i=t.stackAlloc(2*n);t._OrtGetInputOutputCount(e,i,i+n)!==0&&De("Can't get session input/output count.");let a=n===4?"i32":"i64";return[Number(t.getValue(i,a)),Number(t.getValue(i+n,a))]}finally{t.stackRestore(r)}},Ol=(e,t)=>{let r=Ue(),n=r.stackSave(),i=0;try{let a=r.PTR_SIZE,s=r.stackAlloc(2*a);r._OrtGetInputOutputMetadata(e,t,s,s+a)!==0&&De("Can't get session input/output metadata.");let o=Number(r.getValue(s,"*"));i=Number(r.getValue(s+a,"*"));let u=r.HEAP32[i/4];if(u===0)return[o,0];let p=r.HEAPU32[i/4+1],f=[];for(let m=0;m<p;m++){let g=Number(r.getValue(i+8+m*a,"*"));f.push(g!==0?r.UTF8ToString(g):Number(r.getValue(i+8+(m+p)*a,"*")))}return[o,u,f]}finally{r.stackRestore(n),i!==0&&r._OrtFree(i)}},Co=e=>{let t=Ue(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},Tp=async(e,t)=>{var m,g,v,_;let r,n,i=Ue();Array.isArray(e)?[r,n]=e:e.buffer===i.HEAPU8.buffer?[r,n]=[e.byteOffset,e.byteLength]:[r,n]=Co(e);let a=0,s=0,o=0,u=[],p=[],f=[];try{if([s,u]=await M0(t),(t==null?void 0:t.externalData)&&i.mountExternalData){let k=[];for(let G of t.externalData){let j=typeof G=="string"?G:G.path,J=typeof G=="string"?G:G.data;k.push(Lo(J).then(Q=>{i.mountExternalData(j,Q)}))}await Promise.all(k)}for(let k of(t==null?void 0:t.executionProviders)??[])if((typeof k=="string"?k:k.name)==="webnn"){if(i.shouldTransferToMLTensor=!1,typeof k!="string"){let G=k,j=G==null?void 0:G.context,J=G==null?void 0:G.gpuDevice,Q=G==null?void 0:G.deviceType,V=G==null?void 0:G.powerPreference;j?i.currentContext=j:J?i.currentContext=await i.webnnCreateMLContext(J):i.currentContext=await i.webnnCreateMLContext({deviceType:Q,powerPreference:V})}else i.currentContext=await i.webnnCreateMLContext();break}a=await i._OrtCreateSession(r,n,s),(m=i.webgpuOnCreateSession)==null||m.call(i,a),a===0&&De("Can't create a session."),(g=i.jsepOnCreateSession)==null||g.call(i),i.currentContext&&(i.webnnRegisterMLContext(a,i.currentContext),i.currentContext=void 0,i.shouldTransferToMLTensor=!0);let[E,A]=mf(a),T=!!(t!=null&&t.enableGraphCapture),x=[],O=[],B=[],R=[],D=[];for(let k=0;k<E;k++){let[G,j,J]=Ol(a,k);G===0&&De("Can't get an input name."),p.push(G);let Q=i.UTF8ToString(G);x.push(Q),B.push(j===0?{name:Q,isTensor:!1}:{name:Q,isTensor:!0,type:$o(j),shape:J})}for(let k=0;k<A;k++){let[G,j,J]=Ol(a,k+E);G===0&&De("Can't get an output name."),f.push(G);let Q=i.UTF8ToString(G);O.push(Q),R.push(j===0?{name:Q,isTensor:!1}:{name:Q,isTensor:!0,type:$o(j),shape:J});{if(T&&(t==null?void 0:t.preferredOutputLocation)===void 0){D.push("gpu-buffer");continue}let V=typeof(t==null?void 0:t.preferredOutputLocation)=="string"?t.preferredOutputLocation:((v=t==null?void 0:t.preferredOutputLocation)==null?void 0:v[Q])??"cpu",N=i.webnnIsGraphOutput;if(V==="cpu"&&N&&N(a,Q)){D.push("ml-tensor-cpu-output");continue}if(V!=="cpu"&&V!=="cpu-pinned"&&V!=="gpu-buffer"&&V!=="ml-tensor")throw new Error(`Not supported preferred output location: ${V}.`);if(T&&V!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${V}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);D.push(V)}}let S=null;return D.some(k=>k==="gpu-buffer"||k==="ml-tensor"||k==="ml-tensor-cpu-output")&&(o=i._OrtCreateBinding(a),o===0&&De("Can't create IO binding."),S={handle:o,outputPreferredLocations:D,outputPreferredLocationsEncoded:D.map(k=>k==="ml-tensor-cpu-output"?"ml-tensor":k).map(k=>Gd(k))}),Or.set(a,[a,p,f,S,T,!1]),[a,x,O,B,R]}catch(E){throw p.forEach(A=>i._OrtFree(A)),f.forEach(A=>i._OrtFree(A)),o!==0&&i._OrtReleaseBinding(o)!==0&&De("Can't release IO binding."),a!==0&&i._OrtReleaseSession(a)!==0&&De("Can't release session."),E}finally{i._free(r),s!==0&&i._OrtReleaseSessionOptions(s)!==0&&De("Can't release session options."),u.forEach(E=>i._free(E)),(_=i.unmountExternalData)==null||_.call(i)}},Sp=e=>{var u,p,f;let t=Ue(),r=Or.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[n,i,a,s,o]=r;s&&(o&&t._OrtClearBoundOutputs(s.handle)!==0&&De("Can't clear bound outputs."),t._OrtReleaseBinding(s.handle)!==0&&De("Can't release IO binding.")),(u=t.jsepOnReleaseSession)==null||u.call(t,e),(p=t.webnnOnReleaseSession)==null||p.call(t,e),(f=t.webgpuOnReleaseSession)==null||f.call(t,e),i.forEach(m=>t._OrtFree(m)),a.forEach(m=>t._OrtFree(m)),t._OrtReleaseSession(n)!==0&&De("Can't release session."),Or.delete(e)},Ta=new Map,gf=1,on=new Map,G0=e=>{let t=Ue(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a LoRA adapter. failed to allocate a buffer of size ${e.byteLength}.`);try{t.HEAPU8.set(e,r);let n=t._OrtCreateLoraAdapter(r,e.byteLength);n===0&&De("Can't create a LoRA adapter.");let i=gf++;return Ta.set(i,n),i}finally{t._free(r)}},q0=e=>{let t=Ue(),r=Ta.get(e);if(r===void 0)throw new Error(`cannot release LoRA adapter. invalid adapter id: ${e}`);if(on.has(e))throw new Error(`cannot release LoRA adapter. the adapter is used by a run in progress. adapter id: ${e}`);t._OrtReleaseLoraAdapter(r)!==0&&De("Can't release LoRA adapter."),Ta.delete(e)},zl=async(e,t,r,n,i,a,s=!1)=>{if(!e){t.push(0);return}let o=Ue(),u=o.PTR_SIZE,p=e[0],f=e[1],m=e[3],g=m,v,_;if(p==="string"&&(m==="gpu-buffer"||m==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(s&&m!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${a} when enableGraphCapture is true.`);if(m==="gpu-buffer"){let T=e[2].gpuBuffer;_=Xn(wn(p),f);{let x=o.webgpuRegisterBuffer;if(!x)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');v=x(T,n)}}else if(m==="ml-tensor"){let T=e[2].mlTensor;_=Xn(wn(p),f);let x=o.webnnRegisterMLTensor;if(!x)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');v=x(n,T,wn(p),f)}else{let T=e[2];if(Array.isArray(T)){_=u*T.length,v=o._malloc(_),r.push(v);for(let x=0;x<T.length;x++){if(typeof T[x]!="string")throw new TypeError(`tensor data at index ${x} is not a string`);o.setValue(v+x*u,Rt(T[x],r),"*")}}else{let x=o.webnnIsGraphInput,O=o.webnnIsGraphOutput;if(p!=="string"&&x&&O){let B=o.UTF8ToString(i);if(x(n,B)||O(n,B)){let R=wn(p);_=Xn(R,f),g="ml-tensor";let D=o.webnnCreateTemporaryTensor,S=o.webnnUploadTensor;if(!D||!S)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let k=await D(n,R,f);S(k,new Uint8Array(T.buffer,T.byteOffset,T.byteLength)),v=k}else _=T.byteLength,v=o._malloc(_),r.push(v),o.HEAPU8.set(new Uint8Array(T.buffer,T.byteOffset,_),v)}else _=T.byteLength,v=o._malloc(_),r.push(v),o.HEAPU8.set(new Uint8Array(T.buffer,T.byteOffset,_),v)}}let E=o.stackSave(),A=o.stackAlloc(4*f.length);try{f.forEach((x,O)=>o.setValue(A+O*u,x,u===4?"i32":"i64"));let T=o._OrtCreateTensor(wn(p),v,_,A,f.length,Gd(g));T===0&&De(`Can't create tensor for input/output. session=${n}, index=${a}.`),t.push(T)}finally{o.stackRestore(E)}},Ep=async(e,t,r,n,i,a,s=[])=>{var N,se,ue,le;let o=Ue(),u=o.PTR_SIZE,p=Or.get(e);if(!p)throw new Error(`cannot run inference. invalid session id: ${e}`);let f=p[0],m=p[1],g=p[2],v=p[3],_=p[4],E=p[5],A=[];if(s.length>0){if(v)throw new Error("LoRA adapters are not supported for a session that uses IO binding, e.g. when an output is preferred to be on GPU, or when the WebNN execution provider produces an output.");for(let ne of s){let ie=Ta.get(ne);if(ie===void 0)throw new Error(`cannot run inference. invalid LoRA adapter id: ${ne}`);A.push(ie)}}let T=t.length,x=n.length,O=0,B=[],R=[],D=[],S=[],k=[],G=o.stackSave(),j=o.stackAlloc(T*u),J=o.stackAlloc(T*u),Q=o.stackAlloc(x*u),V=o.stackAlloc(x*u);try{for(let W of s)on.set(W,(on.get(W)??0)+1);[O,B]=R0(a,A),$n("wasm prepareInputOutputTensor");for(let W=0;W<T;W++)await zl(r[W],R,S,e,m[t[W]],t[W],_);for(let W=0;W<x;W++)await zl(i[W],D,S,e,g[n[W]],T+n[W],_);xn("wasm prepareInputOutputTensor");for(let W=0;W<T;W++)o.setValue(j+W*u,R[W],"*"),o.setValue(J+W*u,m[t[W]],"*");for(let W=0;W<x;W++)o.setValue(Q+W*u,D[W],"*"),o.setValue(V+W*u,g[n[W]],"*");if(v&&!E){let{handle:W,outputPreferredLocations:re,outputPreferredLocationsEncoded:oe}=v;if(m.length!==T)throw new Error(`input count from feeds (${T}) is expected to be always equal to model's input count (${m.length}).`);$n("wasm bindInputsOutputs");for(let Z=0;Z<T;Z++){let Ae=t[Z];await o._OrtBindInput(W,m[Ae],R[Z])!==0&&De(`Can't bind input[${Z}] for session=${e}.`)}for(let Z=0;Z<x;Z++){let Ae=n[Z];(N=i[Z])!=null&&N[3]?(k.push(D[Z]),o._OrtBindOutput(W,g[Ae],D[Z],0)!==0&&De(`Can't bind pre-allocated output[${Z}] for session=${e}.`)):o._OrtBindOutput(W,g[Ae],0,oe[Ae])!==0&&De(`Can't bind output[${Z}] to ${re[Z]} for session=${e}.`)}xn("wasm bindInputsOutputs"),Or.set(e,[f,m,g,v,_,!0])}(se=o.jsepOnRunStart)==null||se.call(o,f),(ue=o.webnnOnRunStart)==null||ue.call(o,f);let ne;v?ne=await o._OrtRunWithBinding(f,v.handle,x,Q,O):ne=await o._OrtRun(f,J,j,T,V,x,Q,O),ne!==0&&De("failed to call OrtRun().");let ie=[],Pe=[];$n("wasm ProcessOutputTensor");for(let W=0;W<x;W++){let re=Number(o.getValue(Q+W*u,"*"));if(re===D[W]||k.includes(D[W])){ie.push(i[W]),re!==D[W]&&o._OrtReleaseTensor(re)!==0&&De("Can't release tensor.");continue}let oe=o.stackSave(),Z=o.stackAlloc(4*u),Ae=!1,ve,_e=0;try{o._OrtGetTensorData(re,Z,Z+u,Z+2*u,Z+3*u)!==0&&De(`Can't access output tensor data on index ${W}.`);let nt=u===4?"i32":"i64",Qe=Number(o.getValue(Z,nt));_e=o.getValue(Z+u,"*");let wt=o.getValue(Z+u*2,"*"),Gt=Number(o.getValue(Z+u*3,nt)),Se=[];for(let ke=0;ke<Gt;ke++)Se.push(Number(o.getValue(wt+ke*u,nt)));o._OrtFree(wt)!==0&&De("Can't free memory for tensor dims.");let ye=Se.reduce((ke,be)=>ke*be,1);ve=$o(Qe);let ze=v==null?void 0:v.outputPreferredLocations[n[W]];if(ve==="string"){if(ze==="gpu-buffer"||ze==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let ke=[];for(let be=0;be<ye;be++){let Ve=o.getValue(_e+be*u,"*"),ot=o.getValue(_e+(be+1)*u,"*"),$t=be===ye-1?void 0:ot-Ve;ke.push(o.UTF8ToString(Ve,$t))}ie.push([ve,Se,ke,"cpu"])}else if(ze==="gpu-buffer"&&ye>0){let ke=o.webgpuGetBuffer;if(!ke)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let be=ke(_e),Ve=Xn(Qe,ye);if(Ve===void 0||!bp(ve))throw new Error(`Unsupported data type: ${ve}`);Ae=!0;{o.webgpuRegisterBuffer(be,e,_e);let ot=o.webgpuCreateDownloader(be,Ve,e);ie.push([ve,Se,{gpuBuffer:be,download:async()=>{let $t=await ot();return new(qa(ve))($t)},dispose:()=>{o._OrtReleaseTensor(re)!==0&&De("Can't release tensor.")}},"gpu-buffer"])}}else if(ze==="ml-tensor"&&ye>0){let ke=o.webnnEnsureTensor,be=o.webnnIsGraphInputOutputTypeSupported;if(!ke||!be)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(Xn(Qe,ye)===void 0||!vp(ve))throw new Error(`Unsupported data type: ${ve}`);if(!be(e,ve,!1))throw new Error(`preferredLocation "ml-tensor" for ${ve} output is not supported by current WebNN Context.`);let Ve=await ke(e,_e,Qe,Se,!1);Ae=!0,ie.push([ve,Se,{mlTensor:Ve,download:o.webnnCreateMLTensorDownloader(_e,ve),dispose:()=>{o.webnnReleaseTensorId(_e),o._OrtReleaseTensor(re)}},"ml-tensor"])}else if(ze==="ml-tensor-cpu-output"&&ye>0){let ke=o.webnnCreateMLTensorDownloader(_e,ve)(),be=ie.length;Ae=!0,Pe.push((async()=>{let Ve=[be,await ke];return o.webnnReleaseTensorId(_e),o._OrtReleaseTensor(re),Ve})()),ie.push([ve,Se,[],"cpu"])}else{let ke=qa(ve),be=new ke(ye);new Uint8Array(be.buffer,be.byteOffset,be.byteLength).set(o.HEAPU8.subarray(_e,_e+be.byteLength)),ie.push([ve,Se,be,"cpu"])}}finally{o.stackRestore(oe),ve==="string"&&_e&&o._free(_e),Ae||o._OrtReleaseTensor(re)}}v&&!_&&(o._OrtClearBoundOutputs(v.handle)!==0&&De("Can't clear bound outputs."),Or.set(e,[f,m,g,v,_,!1]));for(let[W,re]of await Promise.all(Pe))ie[W][2]=re;return xn("wasm ProcessOutputTensor"),ie}finally{(le=o.webnnOnRunEnd)==null||le.call(o,f),o.stackRestore(G),r.forEach(ne=>{ne&&ne[3]==="gpu-buffer"&&o.webgpuUnregisterBuffer(ne[2].gpuBuffer)}),i.forEach(ne=>{ne&&ne[3]==="gpu-buffer"&&o.webgpuUnregisterBuffer(ne[2].gpuBuffer)}),R.forEach(ne=>o._OrtReleaseTensor(ne)),D.forEach(ne=>o._OrtReleaseTensor(ne)),S.forEach(ne=>o._free(ne)),O!==0&&o._OrtReleaseRunOptions(O),B.forEach(ne=>o._free(ne));for(let ne of s){let ie=on.get(ne)-1;ie===0?on.delete(ne):on.set(ne,ie)}}},kp=e=>{let t=Ue(),r=Or.get(e);if(!r)throw new Error("invalid session id");let n=r[0],i=t._OrtEndProfiling(n);i===0&&De("Can't get an profile file name."),t._OrtFree(i)},Ip=e=>{let t=[];for(let r of e){let n=r[2];!Array.isArray(n)&&"buffer"in n&&t.push(n.buffer)}return t}}),ur,Et,Zn,Sa,Ea,ao,Bl,so,un,ln,yf,F0,H0,j0,K0,Z0,Y0,Q0,X0,J0,Cp=Re(()=>{"use strict";Pr(),V0(),An(),gp(),_p(),ur=()=>!!rt.wasm.proxy&&typeof document<"u",Zn=!1,Sa=!1,Ea=!1,so=new Map,un=(e,t)=>{let r=so.get(e);r?r.push(t):so.set(e,[t])},ln=()=>{if(Zn||!Sa||Ea||!Et)throw new Error("worker not ready")},yf=e=>{switch(e.data.type){case"init-wasm":Zn=!1,e.data.err?(Ea=!0,Bl[1](e.data.err)):(Sa=!0,Bl[0]()),ao&&(URL.revokeObjectURL(ao),ao=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=so.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},F0=async()=>{if(!Sa){if(Zn)throw new Error("multiple calls to 'initWasm()' detected.");if(Ea)throw new Error("previous call to 'initWasm()' failed.");if(Zn=!0,ur())return new Promise((e,t)=>{Et==null||Et.terminate(),z0().then(([r,n])=>{try{Et=n,Et.onerror=a=>t(a),Et.onmessage=yf,Bl=[e,t];let i={type:"init-wasm",in:rt};!i.in.wasm.wasmPaths&&(r||Wd)&&(i.in.wasm.wasmPaths={wasm:new URL("/assets/ort-wasm-simd-threaded.asyncify-AkdHdxrx.wasm",import.meta.url).href}),Et.postMessage(i),ao=r}catch(i){t(i)}},t)});try{await yp(rt.wasm),await $p(rt),Sa=!0}catch(e){throw Ea=!0,e}finally{Zn=!1}}},H0=async e=>{if(ur())return ln(),new Promise((t,r)=>{un("init-ep",[t,r]);let n={type:"init-ep",in:{epName:e,env:rt}};Et.postMessage(n)});await xp(rt,e)},j0=async e=>ur()?(ln(),new Promise((t,r)=>{un("copy-from",[t,r]);let n={type:"copy-from",in:{buffer:e}};Et.postMessage(n,[e.buffer])})):Co(e),K0=async(e,t)=>{if(ur()){if(t!=null&&t.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return ln(),new Promise((r,n)=>{un("create",[r,n]);let i={type:"create",in:{model:e,options:{...t}}},a=[];e instanceof Uint8Array&&a.push(e.buffer),Et.postMessage(i,a)})}else return Tp(e,t)},Z0=async e=>{if(ur())return ln(),new Promise((t,r)=>{un("release",[t,r]);let n={type:"release",in:e};Et.postMessage(n)});Sp(e)},Y0=async e=>{if(ur())throw new Error("LoRA adapter is not supported for proxy.");let t=typeof e=="string"?await Lo(e):e;return G0(t)},Q0=async e=>{if(ur())throw new Error("LoRA adapter is not supported for proxy.");q0(e)},X0=async(e,t,r,n,i,a,s)=>{if(ur()){if(s.length>0)throw new Error("LoRA adapter is not supported for proxy.");if(r.some(o=>o[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(i.some(o=>o))throw new Error("pre-allocated output tensor is not supported for proxy.");return ln(),new Promise((o,u)=>{un("run",[o,u]);let p=r,f={type:"run",in:{sessionId:e,inputIndices:t,inputs:p,outputIndices:n,options:a}};Et.postMessage(f,Ip(p))})}else return Ep(e,t,r,n,i,a,s)},J0=async e=>{if(ur())return ln(),new Promise((t,r)=>{un("end-profiling",[t,r]);let n={type:"end-profiling",in:e};Et.postMessage(n)});kp(e)}}),Ap,ey=Re(()=>{"use strict";Pr(),Cp(),Ap=class{async loadAdapter(e){Nr(),this.adapterId=await Y0(e),Dr()}async dispose(){return Q0(this.adapterId)}}}),Rl,wf,ty,v_=Re(()=>{"use strict";Pr(),ey(),Cp(),si(),mp(),_p(),Rl=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},wf=e=>{switch(e[3]){case"cpu":return new rr(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!bp(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:n,dispose:i}=e[2];return rr.fromGpuBuffer(r,{dataType:t,dims:e[1],download:n,dispose:i})}case"ml-tensor":{let t=e[0];if(!vp(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:n,dispose:i}=e[2];return rr.fromMLTensor(r,{dataType:t,dims:e[1],download:n,dispose:i})}default:throw new Error(`invalid data location: ${e[3]}`)}},ty=class{async fetchModelAndCopyToWasmMemory(e){return j0(await Lo(e))}async loadModel(e,t){Nr();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await K0(r,t),Dr()}async dispose(){return Z0(this.sessionId)}async run(e,t,r,n=[]){Nr();let i=n.map(v=>{if(!(v instanceof Ap))throw new Error("LoRA adapter was not created by the WebAssembly backend.");return v.adapterId}),a=[],s=[];Object.entries(e).forEach(v=>{let _=v[0],E=v[1],A=this.inputNames.indexOf(_);if(A===-1)throw new Error(`invalid input '${_}'`);a.push(E),s.push(A)});let o=[],u=[];Object.entries(t).forEach(v=>{let _=v[0],E=v[1],A=this.outputNames.indexOf(_);if(A===-1)throw new Error(`invalid output '${_}'`);o.push(E),u.push(A)});let p=a.map((v,_)=>Rl(v,()=>`input "${this.inputNames[s[_]]}"`)),f=o.map((v,_)=>v?Rl(v,()=>`output "${this.outputNames[u[_]]}"`):null),m=await X0(this.sessionId,s,p,u,f,r,i),g={};for(let v=0;v<m.length;v++)g[this.outputNames[u[v]]]=o[v]??wf(m[v]);return Dr(),g}startProfiling(){}endProfiling(){J0(this.sessionId)}}}),ry,__=Re(()=>{"use strict";ry=e=>{if(e!=null&&e.epContextDataRead)throw new Error('session option "epContextDataRead" is not supported by ONNX Runtime Web')}}),ny={};Ha(ny,{OnnxruntimeWebAssemblyBackend:()=>Vd,initializeFlags:()=>qd,wasmBackend:()=>iy});var qd,Vd,iy,$_=Re(()=>{"use strict";Pr(),ey(),Cp(),v_(),__(),qd=()=>{(typeof rt.wasm.initTimeout!="number"||rt.wasm.initTimeout<0)&&(rt.wasm.initTimeout=0);let e=rt.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),rt.wasm.simd=!1),typeof rt.wasm.proxy!="boolean"&&(rt.wasm.proxy=!1),typeof rt.wasm.trace!="boolean"&&(rt.wasm.trace=!1),typeof rt.wasm.numThreads!="number"||!Number.isInteger(rt.wasm.numThreads)||rt.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)rt.wasm.numThreads=1;else{let t=typeof navigator>"u"?Yv("node:os").cpus().length:navigator.hardwareConcurrency;rt.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},Vd=class{async init(e){qd(),await F0(),await H0(e)}async createInferenceSessionHandler(e,t){ry(t);let r=new ty;return await r.loadModel(e,t),r}async createLoraAdapterHandler(e){let t=new Ap;return await t.loadAdapter(e),t}},iy=new Vd});Pr();Pr();Pr();var x_="1.31.1";{let e=($_(),Eo(ny)).wasmBackend;Jn("webgpu",e,5),Jn("webnn",e,5),Jn("cpu",e,10),Jn("wasm",e,10)}Object.defineProperty(rt.versions,"web",{value:x_,enumerable:!0});/*!
 * ONNX Runtime Web v1.31.1
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var Op=Object.defineProperty,T_=Object.getOwnPropertyDescriptor,S_=Object.getOwnPropertyNames,E_=Object.prototype.hasOwnProperty,k_=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),Y=(e,t,r)=>()=>{if(r)throw r[0];try{return e&&(t=e(e=0)),t}catch(n){throw r=[n],n}},oi=(e,t)=>{for(var r in t)Op(e,r,{get:t[r],enumerable:!0})},I_=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of S_(t))!E_.call(e,i)&&i!==r&&Op(e,i,{get:()=>t[i],enumerable:!(n=T_(t,i))||n.enumerable});return e},Va=e=>I_(Op({},"__esModule",{value:!0}),e),Yn,xr,Ml,ei,Nl,ay,sy,zp=Y(()=>{"use strict";Yn=new Map,xr=[],Ml=new WeakMap,ei=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let n=Yn.get(e);if(n===void 0)Yn.set(e,{backend:t,priority:r});else{if(n.priority>r)return;if(n.priority===r&&n.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let i=xr.indexOf(e);i!==-1&&xr.splice(i,1);for(let a=0;a<xr.length;a++)if(Yn.get(xr[a]).priority<=r){xr.splice(a,0,e);return}xr.push(e)}return}throw new TypeError("not a valid backend")},Nl=async e=>{let t=Yn.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{if(!r){let n=t.backend,i=Ml.get(n);t.initPromise=i?i.then(async()=>n.init(e),async()=>n.init(e)):n.init(e),Ml.set(n,t.initPromise)}return await t.initPromise,t.initialized=!0,t.backend}catch(n){return r||(t.error=`${n}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},ay=async e=>{let t=e.executionProviders||[],r=t.map(u=>typeof u=="string"?u:u.name),n=r.length===0?xr:r,i,a=[],s=new Set;for(let u of n){let p=await Nl(u);typeof p=="string"?a.push({name:u,err:p}):(i||(i=p),i===p&&s.add(u))}if(!i)throw new Error(`no available backend found. ERR: ${a.map(u=>`[${u.name}] ${u.err}`).join(", ")}`);for(let{name:u,err:p}of a)r.includes(u)&&console.warn(`removing requested execution provider "${u}" from session options because it is not available: ${p}`);let o=t.filter(u=>s.has(typeof u=="string"?u:u.name));return[i,new Proxy(e,{get:(u,p)=>p==="executionProviders"?o:Reflect.get(u,p)})]},sy=async()=>{let e=[];for(let r of xr){if(typeof Yn.get(r).backend.createLoraAdapterHandler!="function")continue;let n=await Nl(r);if(typeof n!="string")return n;e.push({name:r,err:n})}let t=e.length===0?"":` ERR: ${e.map(r=>`[${r.name}] ${r.err}`).join(", ")}`;throw new Error(`no available backend supports LoRA adapters.${t}`)}}),C_=Y(()=>{"use strict";zp()}),oy,A_=Y(()=>{"use strict";oy="1.31.1"}),Dl,mt,uy=Y(()=>{"use strict";A_(),Dl="warning",mt={wasm:{},webgl:{},webgpu:{},versions:{common:oy},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);Dl=e}},get logLevel(){return Dl}},Object.defineProperty(mt,"logLevel",{enumerable:!0})}),Ye,O_=Y(()=>{"use strict";uy(),Ye=mt}),Ao,Ul,Ft,Lt,Tn,Sn,Bp=Y(()=>{"use strict";uy(),Ao=(e,t)=>{(typeof mt.trace>"u"?!mt.wasm.trace:!mt.trace)||console.timeStamp(`${e}::ORT::${t}`)},Ul=(e,t)=>{var i;let r=((i=new Error().stack)==null?void 0:i.split(/\r\n|\r|\n/g))||[],n=!1;for(let a=0;a<r.length;a++){if(n&&!r[a].includes("TRACE_FUNC")){let s=`FUNC_${e}::${r[a].trim().split(" ")[1]}`;t&&(s+=`::${t}`),Ao("CPU",s);return}r[a].includes("TRACE_FUNC")&&(n=!0)}},Ft=e=>{(typeof mt.trace>"u"?!mt.wasm.trace:!mt.trace)||Ul("BEGIN",e)},Lt=e=>{(typeof mt.trace>"u"?!mt.wasm.trace:!mt.trace)||Ul("END",e)},Tn=e=>{(typeof mt.trace>"u"?!mt.wasm.trace:!mt.trace)||console.time(`ORT::${e}`)},Sn=e=>{(typeof mt.trace>"u"?!mt.wasm.trace:!mt.trace)||console.timeEnd(`ORT::${e}`)}}),Rp,ly=Y(()=>{"use strict";zp(),Bp(),Rp=class dy{constructor(t,r){this.backend=t,this.handler=r}static async create(t){if(Ft(),typeof t!="string"&&!(t instanceof Uint8Array))throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let r=await sy(),n=await r.createLoraAdapterHandler(t);return Lt(),new dy(r,n)}async release(){return this.handler.dispose()}}}),py,cy,z_=Y(()=>{"use strict";py=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let n=r.getContext("2d");if(n!=null){let i,a;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[3]):(i=e.dims[3],a=e.dims[2]);let s=(t==null?void 0:t.format)!==void 0?t.format:"RGB",o=t==null?void 0:t.norm,u,p;o===void 0||o.mean===void 0?u=[255,255,255,255]:typeof o.mean=="number"?u=[o.mean,o.mean,o.mean,o.mean]:(u=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(u[3]=o.mean[3])),o===void 0||o.bias===void 0?p=[0,0,0,0]:typeof o.bias=="number"?p=[o.bias,o.bias,o.bias,o.bias]:(p=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(p[3]=o.bias[3]));let f=a*i,m=0,g=f,v=f*2,_=-1;s==="RGBA"?(m=0,g=f,v=f*2,_=f*3):s==="RGB"?(m=0,g=f,v=f*2):s==="RBG"&&(m=0,v=f,g=f*2);for(let E=0;E<a;E++)for(let A=0;A<i;A++){let T=(e.data[m++]-p[0])*u[0],x=(e.data[g++]-p[1])*u[1],O=(e.data[v++]-p[2])*u[2],B=_===-1?255:(e.data[_++]-p[3])*u[3];n.fillStyle="rgba("+T+","+x+","+O+","+B+")",n.fillRect(A,E,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},cy=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),n;if(r!=null){let i,a,s;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[1],s=e.dims[3]):(i=e.dims[3],a=e.dims[2],s=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",u=t==null?void 0:t.norm,p,f;u===void 0||u.mean===void 0?p=[255,255,255,255]:typeof u.mean=="number"?p=[u.mean,u.mean,u.mean,u.mean]:(p=[u.mean[0],u.mean[1],u.mean[2],255],u.mean[3]!==void 0&&(p[3]=u.mean[3])),u===void 0||u.bias===void 0?f=[0,0,0,0]:typeof u.bias=="number"?f=[u.bias,u.bias,u.bias,u.bias]:(f=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(f[3]=u.bias[3]));let m=a*i;if(t!==void 0&&(t.format!==void 0&&s===4&&t.format!=="RGBA"||s===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let g=4,v=0,_=1,E=2,A=3,T=0,x=m,O=m*2,B=-1;o==="RGBA"?(T=0,x=m,O=m*2,B=m*3):o==="RGB"?(T=0,x=m,O=m*2):o==="RBG"&&(T=0,O=m,x=m*2),n=r.createImageData(i,a);for(let R=0;R<a*i;v+=g,_+=g,E+=g,A+=g,R++)n.data[v]=(e.data[T++]-f[0])*p[0],n.data[_]=(e.data[x++]-f[1])*p[1],n.data[E]=(e.data[O++]-f[2])*p[2],n.data[A]=B===-1?255:(e.data[B++]-f[3])*p[3]}else throw new Error("Can not access image data");return n}}),oo,fy,hy,my,gy,yy,B_=Y(()=>{"use strict";Mp(),oo=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:n}=t,i=t.norm??{mean:255,bias:0},a,s;typeof i.mean=="number"?a=[i.mean,i.mean,i.mean,i.mean]:a=[i.mean[0],i.mean[1],i.mean[2],i.mean[3]??255],typeof i.bias=="number"?s=[i.bias,i.bias,i.bias,i.bias]:s=[i.bias[0],i.bias[1],i.bias[2],i.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",u=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",p=r*n,f=u==="RGBA"?new Float32Array(p*4):new Float32Array(p*3),m=4,g=0,v=1,_=2,E=3,A=0,T=p,x=p*2,O=-1;o==="RGB"&&(m=3,g=0,v=1,_=2,E=-1),u==="RGBA"?O=p*3:u==="RBG"?(A=0,x=p,T=p*2):u==="BGR"&&(x=0,T=p,A=p*2);for(let B=0;B<p;B++,g+=m,_+=m,v+=m,E+=m)f[A++]=(e[g]+s[0])/a[0],f[T++]=(e[v]+s[1])/a[1],f[x++]=(e[_]+s[2])/a[2],O!==-1&&E!==-1&&(f[O++]=(e[E]+s[3])/a[3]);return u==="RGBA"?new Nt("float32",f,[1,4,r,n]):new Nt("float32",f,[1,3,r,n])},fy=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,n=typeof ImageData<"u"&&e instanceof ImageData,i=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,a=typeof e=="string",s,o=t??{},u=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},p=f=>typeof HTMLCanvasElement<"u"&&f instanceof HTMLCanvasElement||f instanceof OffscreenCanvas?f.getContext("2d"):null;if(r){let f=u();f.width=e.width,f.height=e.height;let m=p(f);if(m!=null){let g=e.height,v=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(g=t.resizedHeight,v=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=g,o.width=v}else o.tensorFormat="RGBA",o.height=g,o.width=v;m.drawImage(e,0,0),s=m.getImageData(0,0,v,g).data}else throw new Error("Can not access image data")}else if(n){let f,m;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(f=t.resizedHeight,m=t.resizedWidth):(f=e.height,m=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=f,o.width=m,t!==void 0){let g=u();g.width=m,g.height=f;let v=p(g);if(v!=null)v.putImageData(e,0,0),s=v.getImageData(0,0,m,f).data;else throw new Error("Can not access image data")}else s=e.data}else if(i){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let f=u();f.width=e.width,f.height=e.height;let m=p(f);if(m!=null){let g=e.height,v=e.width;return m.drawImage(e,0,0,v,g),s=m.getImageData(0,0,v,g).data,o.height=g,o.width=v,oo(s,o)}else throw new Error("Can not access image data")}else{if(a)return new Promise((f,m)=>{let g=u(),v=p(g);if(!e||!v)return m();let _=new Image;_.crossOrigin="Anonymous",_.src=e,_.onload=()=>{g.width=_.width,g.height=_.height,v.drawImage(_,0,0,g.width,g.height);let E=v.getImageData(0,0,g.width,g.height);o.height=g.height,o.width=g.width,f(oo(E.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(s!==void 0)return oo(s,o);throw new Error("Input data provided is not supported - aborted tensor creation")},hy=(e,t)=>{let{width:r,height:n,download:i,dispose:a}=t,s=[1,n,r,4];return new Nt({location:"texture",type:"float32",texture:e,dims:s,download:i,dispose:a})},my=(e,t)=>{let{dataType:r,dims:n,download:i,dispose:a}=t;return new Nt({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:n,download:i,dispose:a})},gy=(e,t)=>{let{dataType:r,dims:n,download:i,dispose:a}=t;return new Nt({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:n,download:i,dispose:a})},yy=(e,t,r)=>new Nt({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),bn,La,Ll,wy,R_=Y(()=>{"use strict";bn=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),La=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),Ll=!1,wy=()=>{if(!Ll){Ll=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,n=typeof r<"u"&&r.from;e&&(bn.set("int64",BigInt64Array),La.set(BigInt64Array,"int64")),t&&(bn.set("uint64",BigUint64Array),La.set(BigUint64Array,"uint64")),n?(bn.set("float16",r),La.set(r,"float16")):bn.set("float16",Uint16Array)}}}),by,vy,M_=Y(()=>{"use strict";Mp(),by=e=>{let t=1;for(let r=0;r<e.length;r++){let n=e[r];if(typeof n!="number"||!Number.isSafeInteger(n))throw new TypeError(`dims[${r}] must be an integer, got: ${n}`);if(n<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${n}`);t*=n}return t},vy=(e,t)=>{switch(e.location){case"cpu":return new Nt(e.type,e.data,t);case"cpu-pinned":return new Nt({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new Nt({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new Nt({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new Nt({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),Nt,Mp=Y(()=>{"use strict";z_(),B_(),R_(),M_(),Nt=class{constructor(e,t,r){wy();let n,i;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,n=e.type,i=e.dims,e.location){case"cpu-pinned":{let s=bn.get(n);if(!s)throw new TypeError(`unsupported type "${n}" to create tensor from pinned buffer`);if(!(e.data instanceof s))throw new TypeError(`buffer should be of type ${s.name}`);this.cpuData=e.data;break}case"texture":{if(n!=="float32")throw new TypeError(`unsupported type "${n}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(n!=="float32"&&n!=="float16"&&n!=="int32"&&n!=="int64"&&n!=="uint32"&&n!=="uint8"&&n!=="bool"&&n!=="uint4"&&n!=="int4")throw new TypeError(`unsupported type "${n}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(n!=="float32"&&n!=="float16"&&n!=="int32"&&n!=="int64"&&n!=="uint32"&&n!=="uint64"&&n!=="int8"&&n!=="uint8"&&n!=="bool"&&n!=="uint4"&&n!=="int4")throw new TypeError(`unsupported type "${n}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let s,o;if(typeof e=="string")if(n=e,o=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");s=t}else{let u=bn.get(e);if(u===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&u===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${u.name} as data.`);e==="uint64"||e==="int64"?s=u.from(t,BigInt):s=u.from(t)}else if(t instanceof u)s=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")s=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&u!==Uint16Array)s=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${n} tensor's data must be type of ${u}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let u=typeof e[0];if(u==="string")n="string",s=e;else if(u==="boolean")n="bool",s=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${u}.`)}else if(e instanceof Uint8ClampedArray)n="uint8",s=Uint8Array.from(e);else{let u=La.get(e.constructor);if(u===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);n=u,s=e}if(o===void 0)o=[s.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");i=o,this.cpuData=s,this.dataLocation="cpu"}let a=by(i);if(this.cpuData&&a!==this.cpuData.length&&!((n==="uint4"||n==="int4")&&Math.ceil(a/2)===this.cpuData.length))throw new Error(`Tensor's size(${a}) does not match data length(${this.cpuData.length}).`);this.type=n,this.dims=i,this.size=a}static async fromImage(e,t){return fy(e,t)}static fromTexture(e,t){return hy(e,t)}static fromGpuBuffer(e,t){return my(e,t)}static fromMLTensor(e,t){return gy(e,t)}static fromPinnedBuffer(e,t,r){return yy(e,t,r)}toDataURL(e){return py(this,e)}toImageData(e){return cy(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return vy(this,e)}}}),nr,_y=Y(()=>{"use strict";Mp(),nr=Nt}),$y,N_=Y(()=>{"use strict";zp(),ly(),_y(),Bp(),$y=class xy{constructor(t,r){this.handler=t,this.backend=r}async run(t,r,n){Ft(),Tn("InferenceSession.run");let i={},a={};if(typeof t!="object"||t===null||t instanceof nr||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let s=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof nr)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");s=!1;for(let f of r){if(typeof f!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(f)===-1)throw new RangeError(`'fetches' contains invalid output name: ${f}.`);i[f]=null}if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else{let f=!1,m=Object.getOwnPropertyNames(r);for(let g of this.outputNames)if(m.indexOf(g)!==-1){let v=r[g];(v===null||v instanceof nr)&&(f=!0,s=!1,i[g]=v)}if(f){if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else a=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let f of this.inputNames)if(typeof t[f]>"u")throw new Error(`input '${f}' is missing in 'feeds'.`);if(s)for(let f of this.outputNames)i[f]=null;let o;if(a.activeLoraAdapters!==void 0){if(!Array.isArray(a.activeLoraAdapters))throw new TypeError("'activeLoraAdapters' must be an array.");o=a.activeLoraAdapters.map(f=>{if(!(f instanceof Rp))throw new TypeError("'activeLoraAdapters' must be an array of LoraAdapter objects.");if(f.backend!==this.backend)throw new Error("LoRA adapter was created by a different backend than the session.");return f.handler})}let u=await this.handler.run(t,i,a,o),p={};for(let f in u)if(Object.hasOwnProperty.call(u,f)){let m=u[f];m instanceof nr?p[f]=m:p[f]=new nr(m.type,m.data,m.dims)}return Sn("InferenceSession.run"),Lt(),p}async release(){return this.handler.dispose()}static async create(t,r,n,i){Ft(),Tn("InferenceSession.create");let a,s={};if(typeof t=="string"){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let f=t,m=0,g=t.byteLength;if(typeof r=="object"&&r!==null)s=r;else if(typeof r=="number"){if(m=r,!Number.isSafeInteger(m))throw new RangeError("'byteOffset' must be an integer.");if(m<0||m>=f.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${f.byteLength}).`);if(g=t.byteLength-m,typeof n=="number"){if(g=n,!Number.isSafeInteger(g))throw new RangeError("'byteLength' must be an integer.");if(g<=0||m+g>f.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${f.byteLength-m}].`);if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else if(typeof n<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");a=new Uint8Array(f,m,g)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,u]=await ay(s),p=await o.createInferenceSessionHandler(a,u);return Sn("InferenceSession.create"),Lt(),new xy(p,o)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),ni,D_=Y(()=>{"use strict";N_(),ni=$y}),Ty,U_=Y(()=>{"use strict";ly(),Ty=Rp}),L_=Y(()=>{"use strict"}),P_=Y(()=>{"use strict"}),W_=Y(()=>{"use strict"}),G_=Y(()=>{"use strict"}),q_={};oi(q_,{InferenceSession:()=>ni,LoraAdapter:()=>Ty,TRACE:()=>Ao,TRACE_EVENT_BEGIN:()=>Tn,TRACE_EVENT_END:()=>Sn,TRACE_FUNC_BEGIN:()=>Ft,TRACE_FUNC_END:()=>Lt,Tensor:()=>nr,env:()=>Ye,registerBackend:()=>ei});var Wt=Y(()=>{"use strict";C_(),O_(),D_(),U_(),_y(),L_(),P_(),Bp(),W_(),G_()}),Np=Y(()=>{"use strict"}),Sy={};oi(Sy,{default:()=>Ey});var Pl,Wl,Ey,V_=Y(()=>{"use strict";var e;M1(),On(),Dp(),Pl="ort-wasm-proxy-worker",Wl=((e=globalThis.self)==null?void 0:e.name)===Pl,Wl&&(self.onmessage=t=>{let{type:r,in:n}=t.data;try{switch(r){case"init-wasm":Up(n.wasm).then(()=>{tc(n).then(()=>{postMessage({type:r})},i=>{postMessage({type:r,err:i})})},i=>{postMessage({type:r,err:i})});break;case"init-ep":{let{epName:i,env:a}=n;rc(a,i).then(()=>{postMessage({type:r})},s=>{postMessage({type:r,err:s})});break}case"copy-from":{let{buffer:i}=n,a=Do(i);postMessage({type:r,out:a});break}case"create":{let{model:i,options:a}=n;nc(i,a).then(s=>{postMessage({type:r,out:s})},s=>{postMessage({type:r,err:s})});break}case"release":ic(n),postMessage({type:r});break;case"run":{let{sessionId:i,inputIndices:a,inputs:s,outputIndices:o,options:u}=n;ac(i,a,s,o,new Array(o.length).fill(null),u).then(p=>{p.some(f=>f[3]!=="cpu")?postMessage({type:r,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:r,out:p},oc([...s,...p]))},p=>{postMessage({type:r,err:p})});break}case"end-profiling":sc(n),postMessage({type:r});break;default:}}catch(i){postMessage({type:r,err:i})}}),Ey=Wl?null:t=>new Worker(t??Bt,{type:"module",name:Pl})}),ky={};oi(ky,{default:()=>Iy});async function bf(e={}){var va,Vn;var t=e,r=!!globalThis.window,n=!!globalThis.WorkerGlobalScope,i=n&&((va=self.name)==null?void 0:va.startsWith("em-pthread"));t.mountExternalData=(l,h)=>{l.startsWith("./")&&(l=l.substring(2)),(t.jd||(t.jd=new Map)).set(l,h)},t.unmountExternalData=()=>{delete t.jd,delete t.ke,delete t.je,delete t.le},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let a=l=>async(...h)=>{var $;try{if(t.hd)throw Error("Session already started");let b=t.hd={Vd:h[0],errors:[]},C=await l(...h);if(t.hd!==b)throw Error("Session mismatch");($=t.pd)==null||$.flush();let M=b.errors;if(0<M.length){let P=await Promise.all(M);if(P=P.filter(H=>H),0<P.length)throw Error(P.join(`
`))}return C}finally{t.hd=null}};t.jsepInit=(l,h)=>{if(l==="webgpu"){[t.pd,t.Ld,t.Pd,t.rd,t.Od,t.ic,t.Qd,t.Sd,t.Md,t.Nd,t.Rd]=h;let $=t.pd;t.jsepRegisterBuffer=(b,C,M,P)=>$.registerBuffer(b,C,M,P),t.jsepGetBuffer=b=>$.getBuffer(b),t.jsepCreateDownloader=(b,C,M)=>$.createDownloader(b,C,M),t.jsepOnCreateSession=b=>{$.onCreateSession(b)},t.jsepOnReleaseSession=b=>{$.onReleaseSession(b)},t.jsepOnRunStart=b=>$.onRunStart(b),t.Td=(b,C)=>{$.upload(b,C)}}else if(l==="webnn"){let $=h[0];[t.ce,t.Cd,t.webnnEnsureTensor,t.Dd,t.webnnDownloadTensor,t.be,t.webnnEnableTraceEvent]=h.slice(1),t.webnnReleaseTensorId=t.Cd,t.webnnUploadTensor=t.Dd,t.webnnRegisterMLContext=t.be,t.webnnOnRunStart=b=>$.onRunStart(b),t.webnnOnRunEnd=$.onRunEnd.bind($),t.webnnOnReleaseSession=b=>{$.onReleaseSession(b)},t.webnnCreateMLTensorDownloader=(b,C)=>$.createMLTensorDownloader(b,C),t.webnnRegisterMLTensor=(b,C,M,P)=>$.registerMLTensor(b,C,M,P),t.webnnCreateMLContext=b=>$.createMLContext(b),t.webnnRegisterGraphInput=$.registerGraphInput.bind($),t.webnnIsGraphInput=$.isGraphInput.bind($),t.webnnRegisterGraphOutput=$.registerGraphOutput.bind($),t.webnnIsGraphOutput=$.isGraphOutput.bind($),t.webnnCreateTemporaryTensor=$.createTemporaryTensor.bind($),t.webnnIsGraphInputOutputTypeSupported=$.isGraphInputOutputTypeSupported.bind($)}};let s=()=>{let l=h=>(...$)=>{let b=st;return $=h(...$),st!=b?new Promise((C,M)=>{Qr={resolve:C,reject:M}}):$};(h=>{for(let $ of h)t[$]=l(t[$])})("_OrtAppendExecutionProvider _OrtAppendExecutionProviderV2 _OrtCreateSession _OrtRun _OrtRunWithBinding _OrtBindInput".split(" ")),a!==void 0&&(t._OrtRun=a(t._OrtRun),t._OrtRunWithBinding=a(t._OrtRunWithBinding)),s=void 0};t.asyncInit=()=>{s==null||s()};var o,u,p=(l,h)=>{throw h},f=import.meta.url,m="";if(r||n){try{m=new URL(".",f).href}catch{}n&&(u=l=>{var h=new XMLHttpRequest;return h.open("GET",l,!1),h.responseType="arraybuffer",h.send(null),new Uint8Array(h.response)}),o=async l=>{if(S(l))return new Promise(($,b)=>{var C=new XMLHttpRequest;C.open("GET",l,!0),C.responseType="arraybuffer",C.onload=()=>{C.status==200||C.status==0&&C.response?$(C.response):b(C.status)},C.onerror=b,C.send(null)});var h=await fetch(l,{credentials:"same-origin"});if(h.ok)return h.arrayBuffer();throw Error(h.status+" : "+h.url)}}var g,v,_,E,A,T,x=console.log.bind(console),O=console.error.bind(console),B=x,R=O,D=!1,S=l=>l.startsWith("file://");function k(){sr.buffer!=j.buffer&&re()}if(i){let l=function(h){try{var $=h.data,b=$.bd;if(b==="load"){let C=[];self.onmessage=M=>C.push(M),T=()=>{postMessage({bd:"loaded"});for(let M of C)l(M);self.onmessage=l};for(let M of $.Hd)t[M]&&!t[M].proxy||(t[M]=(...P)=>{postMessage({bd:"callHandler",Fd:M,args:P})},M=="print"&&(B=t[M]),M=="printErr"&&(R=t[M]));sr=$.Zd,re(),v=$.$d,ve(),he()}else if(b==="run"){(function(C){var M=(k(),se)[C+52>>>2>>>0];C=(k(),se)[C+56>>>2>>>0],Qa(M,M-C),Ee(M)})($.ad),Qi($.ad,0,0,1,0,0),li(),Kr($.ad),G||(Tt(),G=!0);try{Bn($.Xd,$.nd)}catch(C){if(C!="unwind")throw C}}else $.target!=="setimmediate"&&(b==="checkMailbox"?G&&fr():b&&(R(`worker: received unknown command ${b}`),R($)))}catch(C){throw ja(),C}};var G=!1;self.onunhandledrejection=h=>{throw h.reason||h},self.onmessage=l}var j,J,Q,V,N,se,ue,le,ne,ie,Pe,W=!1;function re(){var l=sr.buffer;t.HEAP8=j=new Int8Array(l),Q=new Int16Array(l),t.HEAPU8=J=new Uint8Array(l),V=new Uint16Array(l),t.HEAP32=N=new Int32Array(l),t.HEAPU32=se=new Uint32Array(l),ue=new Float32Array(l),le=new Float64Array(l),ne=new BigInt64Array(l),ie=new BigUint64Array(l)}function oe(){W=!0,i?T():Kt.vb()}function Z(l){throw R(l="Aborted("+l+")"),D=!0,l=new WebAssembly.RuntimeError(l+". Build with -sASSERTIONS for more info."),A==null||A(l),l}function Ae(){return{a:{na:ol,jb:sl,g:qo,G:Vo,f:Fo,o:Ho,h:jo,$:Ko,b:Zo,S:Yo,Ja:hi,n:Qo,aa:wi,_a:bi,Fa:vi,Ha:_i,$a:$i,Ya:xi,Ra:Ti,Xa:Si,la:Ei,Ga:ki,Da:Ii,Za:Ci,Ea:Ai,eb:Xo,ga:Jo,ya:eu,wa:ru,fa:iu,N:au,I:su,xa:ou,_:hu,za:mu,Ua:gu,Ba:wu,Ka:bu,ua:vu,ha:_u,Ta:Kr,bb:$u,Q:Eu,r:Ou,c:Hr,kb:zu,y:Bu,M:Ru,D:Mu,m:Nu,s:Ui,lb:Du,J:Uu,R:Lu,j:Pu,u:Wu,q:Gu,k:qu,Oa:Vu,Pa:Fu,Qa:Hu,Ma:Gi,Na:qi,va:Vi,gb:Ku,db:Yu,v:Qu,ba:Xu,ia:Ju,cb:Zu,V:el,ab:tl,Ca:rl,F:ju,U:nl,ma:en,Aa:il,ib:Rn,hb:Mn,Va:wr,Wa:lt,Ia:Ve,T:Zi,La:Vt,ka:tn,Sa:br,ja:Nn,nb:me,oa:Xs,ob:Js,pa:Qs,H:fa,e:Ms,t:Bs,w:ul,B:Gs,pb:Zs,Z:Ks,x:vr,qa:Ys,X:ba,ca:ya,qb:js,ea:Gn,O:qs,sb:ma,ra:ga,tb:ha,L:Hs,Y:wa,d:Rs,A:St,l:pa,mb:qn,p:Ds,z:Us,C:Ns,E:Ls,K:Vs,sa:ca,P:Ce,da:Fs,W:an,ub:Ws,ta:Ps,rb:nn,i:Dn,a:sr,fb:ke}}}async function ve(){function l(b,C){var M=Kt=b.exports;b={};for(let[P,H]of Object.entries(M))typeof H=="function"?(M=xu(H),b[P]=M):b[P]=H;return Kt=b,Kt=(function(){var P=Kt,H=ae=>xe=>ae(xe)>>>0,ee=ae=>()=>ae()>>>0;return(P=Object.assign({},P)).wb=H(P.wb),P.ec=ee(P.ec),P.gc=H(P.gc),P.uc=H(P.uc),P.vc=ee(P.vc),P.zc=H(P.zc),P})(),ir.push(Kt.hc),Yi=(b=Kt).wb,Tt=b.xb,t._OrtInit=b.yb,t._OrtGetLastError=b.zb,t._OrtCreateSessionOptions=b.Ab,t._OrtAppendExecutionProvider=b.Bb,t._OrtGetEpDevices=b.Cb,t._OrtEpDevice_EpName=b.Db,t._OrtAppendExecutionProviderV2=b.Eb,t._OrtAddFreeDimensionOverride=b.Fb,t._OrtAddSessionConfigEntry=b.Gb,t._OrtReleaseSessionOptions=b.Hb,t._OrtCreateSession=b.Ib,t._OrtReleaseSession=b.Jb,t._OrtGetInputOutputCount=b.Kb,t._OrtGetInputOutputMetadata=b.Lb,t._OrtFree=b.Mb,t._OrtCreateTensor=b.Nb,t._OrtGetTensorData=b.Ob,t._OrtReleaseTensor=b.Pb,t._OrtCreateLoraAdapter=b.Qb,t._OrtReleaseLoraAdapter=b.Rb,t._OrtCreateRunOptions=b.Sb,t._OrtAddRunConfigEntry=b.Tb,t._OrtRunOptionsAddActiveLoraAdapter=b.Ub,t._OrtReleaseRunOptions=b.Vb,t._OrtCreateBinding=b.Wb,t._OrtBindInput=b.Xb,t._OrtBindOutput=b.Yb,t._OrtClearBoundOutputs=b.Zb,t._OrtReleaseBinding=b._b,t._OrtRunWithBinding=b.$b,t._OrtRun=b.ac,t._OrtEndProfiling=b.bc,t._JsepOutput=b.cc,t._JsepGetNodeName=b.dc,Un=b.ec,Ot=t._free=b.fc,rn=t._malloc=b.gc,Qi=b.jc,ja=b.kc,Ka=b.lc,Xi=b.mc,Ji=b.nc,Za=b.oc,Ya=b.pc,Oe=b.qc,Ar=b.rc,Qa=b.sc,Ee=b.tc,Ln=b.uc,Ie=b.vc,Xa=b.wc,ea=b.xc,Ja=b.yc,es=b.zc,ts=b.Ac,ta=b.Bc,rs=b.Cc,ns=b.Dc,is=b.Ec,as=b.Fc,ss=b.Gc,os=b.Hc,us=b.Ic,ls=b.Jc,Pn=b.Kc,Wn=b.Lc,ra=b.Mc,na=b.Nc,ia=b.Oc,aa=b.Pc,sa=b.Qc,oa=b.Rc,ua=b.Sc,ds=b.Tc,la=b.Uc,ps=b.Vc,cs=b.Wc,fs=b.Xc,hs=b.Yc,ms=b._c,gs=b.$c,ys=b.kd,ws=b.ld,bs=b.qd,vs=b.vd,_s=b.wd,$s=b.xd,xs=b.yd,Ts=b.zd,Ss=b.Ad,Es=b.Bd,ks=b.Gd,Is=b.Jd,Cs=b.fe,As=b.ge,Os=b.he,zs=b.ie,v=C,Kt}var h,$=Ae();return t.instantiateWasm?new Promise(b=>{t.instantiateWasm($,(C,M)=>{b(l(C,M))})}):i?l(new WebAssembly.Instance(v,Ae()),v):(Pe??(Pe=t.locateFile?t.locateFile?t.locateFile("ort-wasm-simd-threaded.jsep.wasm",m):m+"ort-wasm-simd-threaded.jsep.wasm":new URL("/assets/ort-wasm-simd-threaded.jsep-Dt5UNR3U.wasm",import.meta.url).href),h=await(async function(b){var C=Pe;if(!g&&!S(C))try{var M=fetch(C,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(M,b)}catch(P){R(`wasm streaming compile failed: ${P}`),R("falling back to ArrayBuffer instantiation")}return(async function(P,H){try{var ee=await(async function(ae){if(!g)try{var xe=await o(ae);return new Uint8Array(xe)}catch{}if(ae==Pe&&g)ae=new Uint8Array(g);else{if(!u)throw"both async and sync fetching of the wasm failed";ae=u(ae)}return ae})(P);return await WebAssembly.instantiate(ee,H)}catch(ae){R(`failed to asynchronously prepare wasm: ${ae}`),Z(ae)}})(C,b)})($),l(h.instance,h.module))}class _e{constructor(h){pl(this,"name","ExitStatus");this.message=`Program terminated with exit(${h})`,this.status=h}}var nt=l=>{l.terminate(),l.onmessage=()=>{}},Qe=[],wt=0,Gt=null,Se=l=>{ot.length==0&&(Ht(),di(ot[0]));var h=ot.pop();if(!h)return 6;$t.push(h),ar[l.ad]=h,h.ad=l.ad;var $={bd:"run",Xd:l.Wd,nd:l.nd,ad:l.ad};return h.postMessage($,l.ud),0},ye=0,ze=(l,h,...$)=>{var b,C=16*$.length,M=Ie(),P=Ln(C),H=P>>>3;for(b of $)typeof b=="bigint"?((k(),ne)[H++>>>0]=1n,(k(),ne)[H++>>>0]=b):((k(),ne)[H++>>>0]=0n,(k(),le)[H++>>>0]=b);return l=Ka(l,0,C,P,h),Ee(M),l};function ke(l){if(i)return ze(0,1,l);if(_=l,!(0<ye)){for(var h of $t)nt(h);for(h of ot)nt(h);ot=[],$t=[],ar={},D=!0}p(0,new _e(l))}function be(l){if(i)return ze(1,0,l);Ve(l)}var Ve=l=>{if(_=l,i)throw be(l),"unwind";ke(l)},ot=[],$t=[],ir=[],ar={},ui=l=>{var h=l.ad;delete ar[h],ot.push(l),$t.splice($t.indexOf(l),1),l.ad=0,Xi(h)};function li(){ir.forEach(l=>l())}var di=l=>new Promise(h=>{l.onmessage=C=>{var M=C.data;if(C=M.bd,M.md&&M.md!=Un()){var P=ar[M.md];P?P.postMessage(M,M.ud):R(`Internal error! Worker sent a message "${C}" to target pthread ${M.md}, but that thread no longer exists!`)}else C==="checkMailbox"?fr():C==="spawnThread"?Se(M):C==="cleanupThread"?ut(()=>{ui(ar[M.Yd])}):C==="loaded"?(l.loaded=!0,h(l)):M.target==="setimmediate"?l.postMessage(M):C==="uncaughtException"?l.onerror(M.error):C==="callHandler"?t[M.Fd](...M.args):C&&R(`worker sent an unknown command ${C}`)},l.onerror=C=>{throw R(`worker sent an error! ${C.filename}:${C.lineno}: ${C.message}`),C};var $,b=[];for($ of[])t.propertyIsEnumerable($)&&b.push($);l.postMessage({bd:"load",Hd:b,Zd:sr,$d:v})});function Ht(){var l=new Worker((()=>{let h=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new h("ort.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});ot.push(l)}var sr,Bn=(l,h)=>{ye=0,l=ta(l,h),0<ye?_=l:Ji(l)},cr=[],it=0;function qo(l){var h=new Gr(l>>>=0);return(k(),j)[h.cd+12>>>0]==0&&(pi(h,!0),it--),ci(h,!1),cr.push(h),es(l)}var It=0,Vo=()=>{Oe(0,0);var l=cr.pop();Xa(l.od),It=0};function pi(l,h){h=h?1:0,(k(),j)[l.cd+12>>>0]=h}function ci(l,h){h=h?1:0,(k(),j)[l.cd+13>>>0]=h}class Gr{constructor(h){this.od=h,this.cd=h-24}}var qr=l=>{var h=It;if(!h)return Ar(0),0;var $=new Gr(h);(k(),se)[$.cd+16>>>2>>>0]=h;var b=(k(),se)[$.cd+4>>>2>>>0];if(!b)return Ar(0),h;for(var C of l){if(C===0||C===b)break;if(Ja(C,b,$.cd+16))return Ar(C),h}return Ar(b),h};function Fo(){return qr([])}function Ho(l){return qr([l>>>0])}function jo(l,h,$,b){return qr([l>>>0,h>>>0,$>>>0,b>>>0])}var Ko=()=>{var l=cr.pop();l||Z("no exception to throw");var h=l.od;throw(k(),j)[l.cd+13>>>0]==0&&(cr.push(l),ci(l,!0),pi(l,!1),it++),ea(h),It=h};function Zo(l,h,$){var b=new Gr(l>>>=0);throw h>>>=0,$>>>=0,(k(),se)[b.cd+16>>>2>>>0]=0,(k(),se)[b.cd+4>>>2>>>0]=h,(k(),se)[b.cd+8>>>2>>>0]=$,ea(l),it++,It=l}var Yo=()=>it;function fi(l,h,$,b){return i?ze(2,1,l,h,$,b):hi(l,h,$,b)}function hi(l,h,$,b){if(l>>>=0,h>>>=0,$>>>=0,b>>>=0,!globalThis.SharedArrayBuffer)return 6;var C=[];return i&&C.length===0?fi(l,h,$,b):(l={Wd:$,ad:l,nd:b,ud:C},i?(l.bd="spawnThread",postMessage(l,C),0):Se(l))}function Qo(l){throw It||(It=l>>>0),It}var mi=globalThis.TextDecoder&&new TextDecoder,gi=(l,h,$,b)=>{if($=h+$,b)return $;for(;l[h]&&!(h>=$);)++h;return h},yi=(l,h=0,$,b)=>{if(16<($=gi(l,h>>>=0,$,b))-h&&l.buffer&&mi)return mi.decode(l.buffer instanceof ArrayBuffer?l.subarray(h,$):l.slice(h,$));for(b="";h<$;){var C=l[h++];if(128&C){var M=63&l[h++];if((224&C)==192)b+=String.fromCharCode((31&C)<<6|M);else{var P=63&l[h++];65536>(C=(240&C)==224?(15&C)<<12|M<<6|P:(7&C)<<18|M<<12|P<<6|63&l[h++])?b+=String.fromCharCode(C):(C-=65536,b+=String.fromCharCode(55296|C>>10,56320|1023&C))}}else b+=String.fromCharCode(C)}return b},Ze=(l,h,$)=>(l>>>=0)?yi((k(),J),l,h,$):"";function wi(l,h,$){return i?ze(3,1,l,h,$):0}function bi(l,h){if(i)return ze(4,1,l,h)}function vi(l,h){if(i)return ze(5,1,l,h)}function _i(l,h,$){if(i)return ze(6,1,l,h,$)}function $i(l,h,$){return i?ze(7,1,l,h,$):0}function xi(l,h){if(i)return ze(8,1,l,h)}function Ti(l,h,$){if(i)return ze(9,1,l,h,$)}function Si(l,h,$,b){if(i)return ze(10,1,l,h,$,b)}function Ei(l,h,$,b){if(i)return ze(11,1,l,h,$,b)}function ki(l,h,$,b){if(i)return ze(12,1,l,h,$,b)}function Ii(l){if(i)return ze(13,1,l)}function Ci(l,h){if(i)return ze(14,1,l,h)}function Ai(l,h,$){if(i)return ze(15,1,l,h,$)}var Xo=()=>Z(""),at=l=>{l>>>=0;for(var h="";;){var $=(k(),J)[l++>>>0];if(!$)return h;h+=String.fromCharCode($)}},Vr={},Fr={},Ct=class extends Error{constructor(l){super(l),this.name="BindingError"}};function dt(l,h,$={}){return(function(b,C,M={}){var P=C.name;if(!b)throw new Ct(`type "${P}" must have a positive integer typeid pointer`);if(Fr.hasOwnProperty(b)){if(M.Id)return;throw new Ct(`Cannot register type '${P}' twice`)}Fr[b]=C,Vr.hasOwnProperty(b)&&(C=Vr[b],delete Vr[b],C.forEach(H=>H()))})(l,h,$)}var Oi=(l,h,$)=>{switch(h){case 1:return $?b=>(k(),j)[b>>>0]:b=>(k(),J)[b>>>0];case 2:return $?b=>(k(),Q)[b>>>1>>>0]:b=>(k(),V)[b>>>1>>>0];case 4:return $?b=>(k(),N)[b>>>2>>>0]:b=>(k(),se)[b>>>2>>>0];case 8:return $?b=>(k(),ne)[b>>>3>>>0]:b=>(k(),ie)[b>>>3>>>0];default:throw new TypeError(`invalid integer width (${h}): ${l}`)}};function Jo(l,h,$,b,C){l>>>=0,$>>>=0,h=at(h>>>0);let M=P=>P;if(b=b===0n){let P=8*$;M=H=>BigInt.asUintN(P,H),C=M(C)}dt(l,{name:h,Zc:M,ed:(P,H)=>(typeof H=="number"&&(H=BigInt(H)),H),dd:Oi(h,$,!b),gd:null})}function eu(l,h,$,b){dt(l>>>=0,{name:h=at(h>>>0),Zc:function(C){return!!C},ed:function(C,M){return M?$:b},dd:function(C){return this.Zc((k(),J)[C>>>0])},gd:null})}var zi=[],bt=[0,1,,1,null,1,!0,1,!1,1];function Hr(l){9<(l>>>=0)&&--bt[l+1]===0&&(bt[l]=void 0,zi.push(l))}var Xe=l=>{if(!l)throw new Ct(`Cannot use deleted val. handle = ${l}`);return bt[l]},tt=l=>{switch(l){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let h=zi.pop()||bt.length;return bt[h]=l,bt[h+1]=1,h}};function jr(l){return this.Zc((k(),se)[l>>>2>>>0])}var tu={name:"emscripten::val",Zc:l=>{var h=Xe(l);return Hr(l),h},ed:(l,h)=>tt(h),dd:jr,gd:null};function ru(l){return dt(l>>>0,tu)}var nu=(l,h)=>{switch(h){case 4:return function($){return this.Zc((k(),ue)[$>>>2>>>0])};case 8:return function($){return this.Zc((k(),le)[$>>>3>>>0])};default:throw new TypeError(`invalid float width (${h}): ${l}`)}};function iu(l,h,$){$>>>=0,dt(l>>>=0,{name:h=at(h>>>0),Zc:b=>b,ed:(b,C)=>C,dd:nu(h,$),gd:null})}function au(l,h,$,b,C){l>>>=0,$>>>=0,h=at(h>>>0);let M=H=>H;if(b===0){var P=32-8*$;M=H=>H<<P>>>P,C=M(C)}dt(l,{name:h,Zc:M,ed:(H,ee)=>ee,dd:Oi(h,$,b!==0),gd:null})}function su(l,h,$){function b(M){var P=(k(),se)[M>>>2>>>0];return M=(k(),se)[M+4>>>2>>>0],new C((k(),j).buffer,M,P)}var C=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][h];dt(l>>>=0,{name:$=at($>>>0),Zc:b,dd:b},{Id:!0})}var ft=(l,h,$)=>{var b=(k(),J);if(h>>>=0,0<$){var C=h;$=h+$-1;for(var M=0;M<l.length;++M){var P=l.codePointAt(M);if(127>=P){if(h>=$)break;b[h++>>>0]=P}else if(2047>=P){if(h+1>=$)break;b[h++>>>0]=192|P>>6,b[h++>>>0]=128|63&P}else if(65535>=P){if(h+2>=$)break;b[h++>>>0]=224|P>>12,b[h++>>>0]=128|P>>6&63,b[h++>>>0]=128|63&P}else{if(h+3>=$)break;b[h++>>>0]=240|P>>18,b[h++>>>0]=128|P>>12&63,b[h++>>>0]=128|P>>6&63,b[h++>>>0]=128|63&P,M++}}b[h>>>0]=0,l=h-C}else l=0;return l},xt=l=>{for(var h=0,$=0;$<l.length;++$){var b=l.charCodeAt($);127>=b?h++:2047>=b?h+=2:55296<=b&&57343>=b?(h+=4,++$):h+=3}return h};function ou(l,h){dt(l>>>=0,{name:h=at(h>>>0),Zc($){var b=(k(),se)[$>>>2>>>0];return b=Ze($+4,b,!0),Ot($),b},ed($,b){b instanceof ArrayBuffer&&(b=new Uint8Array(b));var C=typeof b=="string";if(!(C||ArrayBuffer.isView(b)&&b.BYTES_PER_ELEMENT==1))throw new Ct("Cannot pass non-string to std::string");var M=C?xt(b):b.length,P=rn(4+M+1),H=P+4;return(k(),se)[P>>>2>>>0]=M,C?ft(b,H,M+1):(k(),J).set(b,H>>>0),$!==null&&$.push(Ot,P),P},dd:jr,gd($){Ot($)}})}var Bi=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,uu=(l,h,$)=>{if(l>>>=1,16<(h=gi((k(),V),l,h/2,$))-l&&Bi)return Bi.decode((k(),V).slice(l,h));for($="";l<h;++l){var b=(k(),V)[l>>>0];$+=String.fromCharCode(b)}return $},lu=(l,h,$)=>{if($??($=2147483647),2>$)return 0;var b=h;$=($-=2)<2*l.length?$/2:l.length;for(var C=0;C<$;++C){var M=l.charCodeAt(C);(k(),Q)[h>>>1>>>0]=M,h+=2}return(k(),Q)[h>>>1>>>0]=0,h-b},du=l=>2*l.length,pu=(l,h,$)=>{var b="";l>>>=2;for(var C=0;!(C>=h/4);C++){var M=(k(),se)[l+C>>>0];if(!M&&!$)break;b+=String.fromCodePoint(M)}return b},cu=(l,h,$)=>{if(h>>>=0,$??($=2147483647),4>$)return 0;var b=h;$=b+$-4;for(var C=0;C<l.length;++C){var M=l.codePointAt(C);if(65535<M&&C++,(k(),N)[h>>>2>>>0]=M,(h+=4)+4>$)break}return(k(),N)[h>>>2>>>0]=0,h-b},fu=l=>{for(var h=0,$=0;$<l.length;++$)65535<l.codePointAt($)&&$++,h+=4;return h};function hu(l,h,$){if(l>>>=0,h>>>=0,$=at($>>>=0),h===2)var b=uu,C=lu,M=du;else b=pu,C=cu,M=fu;dt(l,{name:$,Zc:P=>{var H=(k(),se)[P>>>2>>>0];return H=b(P+4,H*h,!0),Ot(P),H},ed:(P,H)=>{if(typeof H!="string")throw new Ct(`Cannot pass non-string to C++ string type ${$}`);var ee=M(H),ae=rn(4+ee+h);return(k(),se)[ae>>>2>>>0]=ee/h,C(H,ae+4,ee+h),P!==null&&P.push(Ot,ae),ae},dd:jr,gd(P){Ot(P)}})}function mu(l,h){dt(l>>>=0,{Kd:!0,name:h=at(h>>>0),Zc:()=>{},ed:()=>{}})}function gu(l){Qi(l>>>0,!n,1,!r,131072,!1),li()}var ut=l=>{if(!D)try{if(l(),!(0<ye))try{i?Un()&&Ji(_):Ve(_)}catch(h){h instanceof _e||h=="unwind"||p(0,h)}}catch(h){h instanceof _e||h=="unwind"||p(0,h)}},yu=!Atomics.waitAsync||((Vn=globalThis.navigator)==null?void 0:Vn.userAgent)&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function Kr(l){l>>>=0,yu||(Atomics.waitAsync((k(),N),l>>>2,l).value.then(fr),l+=128,Atomics.store((k(),N),l>>>2,1))}var fr=()=>ut(()=>{var l=Un();l&&(Kr(l),Ya())});function wu(l,h){(l>>>=0)==h>>>0?setTimeout(fr):i?postMessage({md:l,bd:"checkMailbox"}):(l=ar[l])&&l.postMessage({bd:"checkMailbox"})}var Zr=[];function bu(l,h,$,b,C){for(h>>>=0,C>>>=0,Zr.length=0,$=C>>>3,b=C+b>>>3;$<b;){var M;M=(k(),ne)[$++>>>0]?(k(),ne)[$++>>>0]:(k(),le)[$++>>>0],Zr.push(M)}return(h?da[h]:al[l])(...Zr)}var vu=()=>{ye=0};function _u(l){l>>>=0,i?postMessage({bd:"cleanupThread",Yd:l}):ui(ar[l])}function $u(l){}var hr=l=>{try{l()}catch(h){Z(h)}};function xu(l){var h=(...$)=>{mr.push(l);try{return l(...$)}finally{D||(mr.pop(),st&&yt===1&&mr.length===0&&(yt=0,ye+=1,hr(As),typeof Fibers<"u"&&Fibers.ne()))}};return Ni.set(l,h),h}var yt=0,st=null,Ri=0,mr=[],Yr=new Map,Mi=new Map,Ni=new Map,Tu=0,Qr=null,Su=[],Di=l=>(function(h){if(!D){if(yt===0){var $=!1,b=!1;h((C=0)=>{if(!D&&(Ri=C,$=!0,b)){yt=2,hr(()=>Os(st)),typeof MainLoop<"u"&&MainLoop.Ed&&MainLoop.resume(),C=!1;try{var M=(function(){var ee=(k(),N)[st+8>>>2>>>0];return ee=Mi.get(ee),ee=Ni.get(ee),--ye,ee()})()}catch(ee){M=ee,C=!0}var P=!1;if(!st){var H=Qr;H&&(Qr=null,(C?H.reject:H.resolve)(M),P=!0)}if(C&&!P)throw M}}),b=!0,$||(yt=1,st=(function(){var C=rn(65548),M=C+12;if((k(),se)[C>>>2>>>0]=M,(k(),se)[C+4>>>2>>>0]=M+65536,M=mr[0],!Yr.has(M)){var P=Tu++;Yr.set(M,P),Mi.set(P,M)}return M=Yr.get(M),(k(),N)[C+8>>>2>>>0]=M,C})(),typeof MainLoop<"u"&&MainLoop.Ed&&MainLoop.pause(),hr(()=>Cs(st)))}else yt===2?(yt=0,hr(zs),Ot(st),st=null,Su.forEach(ut)):Z(`invalid state: ${yt}`);return Ri}})(h=>{l().then(h)});function Eu(l){return l>>>=0,Di(async()=>{var h=await Xe(l);return tt(h)})}var Xr=[],ku=l=>{var h=Xr.length;return Xr.push(l),h},Iu=(l,h)=>{for(var $=Array(l),b=0;b<l;++b){var C=b,M=(k(),se)[h+4*b>>>2>>>0],P=Fr[M];if(P===void 0)throw l=`parameter ${b}`,M=Yi(M),h=at(M),Ot(M),new Ct(`${l} has unknown type ${h}`);$[C]=P}return $},Cu=(l,h,$)=>{var b=[];return l=l(b,$),b.length&&((k(),se)[h>>>2>>>0]=tt(b)),l},Au={},gr=l=>{var h=Au[l];return h===void 0?at(l):h};function Ou(l,h,$){var[b,...C]=Iu(l,h>>>0);h=b.ed.bind(b);var M=C.map(ee=>ee.dd.bind(ee));l--;var P={toValue:Xe};switch(l=M.map((ee,ae)=>{var xe=`argFromPtr${ae}`;return P[xe]=ee,`${xe}(args${ae?"+"+8*ae:""})`}),$){case 0:var H="toValue(handle)";break;case 2:H="new (toValue(handle))";break;case 3:H="";break;case 1:P.getStringOrSymbol=gr,H="toValue(handle)[getStringOrSymbol(methodName)]"}return H+=`(${l})`,b.Kd||(P.toReturnWire=h,P.emval_returnValue=Cu,H=`return emval_returnValue(toReturnWire, destructorsRef, ${H})`),H=`return function (handle, methodName, destructorsRef, args) {
  ${H}
  }`,$=new Function(Object.keys(P),H)(...Object.values(P)),H=`methodCaller<(${C.map(ee=>ee.name)}) => ${b.name}>`,ku(Object.defineProperty($,"name",{value:H}))}function zu(l,h){return h>>>=0,(l=Xe(l>>>0))==Xe(h)}function Bu(l){return(l>>>=0)?(l=gr(l),tt(globalThis[l])):tt(globalThis)}function Ru(l){return l=gr(l>>>0),tt(t[l])}function Mu(l,h){return h>>>=0,l=Xe(l>>>0),h=Xe(h),tt(l[h])}function Nu(l){9<(l>>>=0)&&(bt[l+1]+=1)}function Ui(l,h,$,b,C){return Xr[l>>>0](h>>>0,$>>>0,b>>>0,C>>>0)}function Du(l,h,$,b,C){return Ui(l>>>0,h>>>0,$>>>0,b>>>0,C>>>0)}function Uu(){return tt([])}function Lu(l){l=Xe(l>>>0);for(var h=Array(l.length),$=0;$<l.length;$++)h[$]=l[$];return tt(h)}function Pu(l){return tt(gr(l>>>0))}function Wu(){return tt({})}function Gu(l){for(var h=Xe(l>>>=0);h.length;){var $=h.pop();h.pop()($)}Hr(l)}function qu(l,h,$){h>>>=0,$>>>=0,l=Xe(l>>>0),h=Xe(h),$=Xe($),l[h]=$}function Vu(l,h){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),h>>>=0,l=new Date(1e3*l),(k(),N)[h>>>2>>>0]=l.getUTCSeconds(),(k(),N)[h+4>>>2>>>0]=l.getUTCMinutes(),(k(),N)[h+8>>>2>>>0]=l.getUTCHours(),(k(),N)[h+12>>>2>>>0]=l.getUTCDate(),(k(),N)[h+16>>>2>>>0]=l.getUTCMonth(),(k(),N)[h+20>>>2>>>0]=l.getUTCFullYear()-1900,(k(),N)[h+24>>>2>>>0]=l.getUTCDay(),l=(l.getTime()-Date.UTC(l.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(k(),N)[h+28>>>2>>>0]=l}var Li=l=>l%4==0&&(l%100!=0||l%400==0),Pi=[0,31,60,91,121,152,182,213,244,274,305,335],Wi=[0,31,59,90,120,151,181,212,243,273,304,334];function Fu(l,h){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),h>>>=0,l=new Date(1e3*l),(k(),N)[h>>>2>>>0]=l.getSeconds(),(k(),N)[h+4>>>2>>>0]=l.getMinutes(),(k(),N)[h+8>>>2>>>0]=l.getHours(),(k(),N)[h+12>>>2>>>0]=l.getDate(),(k(),N)[h+16>>>2>>>0]=l.getMonth(),(k(),N)[h+20>>>2>>>0]=l.getFullYear()-1900,(k(),N)[h+24>>>2>>>0]=l.getDay();var $=(Li(l.getFullYear())?Pi:Wi)[l.getMonth()]+l.getDate()-1|0;(k(),N)[h+28>>>2>>>0]=$,(k(),N)[h+36>>>2>>>0]=-60*l.getTimezoneOffset(),$=new Date(l.getFullYear(),6,1).getTimezoneOffset();var b=new Date(l.getFullYear(),0,1).getTimezoneOffset();l=0|($!=b&&l.getTimezoneOffset()==Math.min(b,$)),(k(),N)[h+32>>>2>>>0]=l}function Hu(l){l>>>=0;var h=new Date((k(),N)[l+20>>>2>>>0]+1900,(k(),N)[l+16>>>2>>>0],(k(),N)[l+12>>>2>>>0],(k(),N)[l+8>>>2>>>0],(k(),N)[l+4>>>2>>>0],(k(),N)[l>>>2>>>0],0),$=(k(),N)[l+32>>>2>>>0],b=h.getTimezoneOffset(),C=new Date(h.getFullYear(),6,1).getTimezoneOffset(),M=new Date(h.getFullYear(),0,1).getTimezoneOffset(),P=Math.min(M,C);return 0>$?(k(),N)[l+32>>>2>>>0]=+(C!=M&&P==b):0<$!=(P==b)&&(C=Math.max(M,C),h.setTime(h.getTime()+6e4*((0<$?P:C)-b))),(k(),N)[l+24>>>2>>>0]=h.getDay(),$=(Li(h.getFullYear())?Pi:Wi)[h.getMonth()]+h.getDate()-1|0,(k(),N)[l+28>>>2>>>0]=$,(k(),N)[l>>>2>>>0]=h.getSeconds(),(k(),N)[l+4>>>2>>>0]=h.getMinutes(),(k(),N)[l+8>>>2>>>0]=h.getHours(),(k(),N)[l+12>>>2>>>0]=h.getDate(),(k(),N)[l+16>>>2>>>0]=h.getMonth(),(k(),N)[l+20>>>2>>>0]=h.getYear(),l=h.getTime(),BigInt(isNaN(l)?-1:l/1e3)}function Gi(l,h,$,b,C,M,P){return i?ze(16,1,l,h,$,b,C,M,P):-52}function qi(l,h,$,b,C,M){if(i)return ze(17,1,l,h,$,b,C,M)}var jt={},ju=()=>performance.timeOrigin+performance.now();function Vi(l,h){if(i)return ze(18,1,l,h);if(jt[l]&&(clearTimeout(jt[l].id),delete jt[l]),!h)return 0;var $=setTimeout(()=>{delete jt[l],ut(()=>Za(l,performance.timeOrigin+performance.now()))},h);return jt[l]={id:$,me:h},0}function Ku(l,h,$,b){l>>>=0,h>>>=0,$>>>=0,b>>>=0;var C=new Date().getFullYear(),M=new Date(C,0,1).getTimezoneOffset();C=new Date(C,6,1).getTimezoneOffset();var P=Math.max(M,C);(k(),se)[l>>>2>>>0]=60*P,(k(),N)[h>>>2>>>0]=+(M!=C),l=(h=H=>{var ee=Math.abs(H);return`UTC${0<=H?"-":"+"}${String(Math.floor(ee/60)).padStart(2,"0")}${String(ee%60).padStart(2,"0")}`})(M),h=h(C),C<M?(ft(l,$,17),ft(h,b,17)):(ft(l,b,17),ft(h,$,17))}var Zu=()=>Date.now();function Yu(l,h,$){return $>>>=0,0<=l&&3>=l?(l===0?l=Date.now():l=performance.timeOrigin+performance.now(),l=Math.round(1e6*l),(k(),ne)[$>>>3>>>0]=BigInt(l),0):28}var Jr=[],Fi=(l,h)=>{Jr.length=0;for(var $;$=(k(),J)[l++>>>0];){var b=$!=105;h+=(b&=$!=112)&&h%8?4:0,Jr.push($==112?(k(),se)[h>>>2>>>0]:$==106?(k(),ne)[h>>>3>>>0]:$==105?(k(),N)[h>>>2>>>0]:(k(),le)[h>>>3>>>0]),h+=b?8:4}return Jr};function Qu(l,h,$){return l>>>=0,h=Fi(h>>>0,$>>>0),da[l](...h)}function Xu(l,h,$){return l>>>=0,h=Fi(h>>>0,$>>>0),da[l](...h)}var Ju=()=>{};function el(l,h){return R(Ze(l>>>0,h>>>0))}var tl=()=>{throw ye+=1,"unwind"};function rl(){return 4294901760}var nl=()=>navigator.hardwareConcurrency,yr={},qt=l=>{var h;return(h=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(l))?+h[1]:(h=/:(\d+):\d+(?:\)|$)/.exec(l))?2147483648|+h[1]:0},Hi=l=>{for(var h of l)(l=qt(h))&&(yr[l]=h)};function Rn(){var l=Error().stack.toString().split(`
`);return l[0]=="Error"&&l.shift(),Hi(l),yr.sd=qt(l[3]),yr.Ud=l,yr.sd}function en(l){if(!(l=yr[l>>>0]))return 0;var h;if(h=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(l))l=h[1];else if(h=/^\s+at (.*) \(.*\)$/.exec(l))l=h[1];else{if(!(h=/^(.+?)@/.exec(l)))return 0;l=h[1]}Ot(en.td??0),h=xt(l)+1;var $=rn(h);return $&&ft(l,$,h),en.td=$,en.td}function il(l){l>>>=0;var h=(k(),J).length;if(l<=h||4294901760<l)return!1;for(var $=1;4>=$;$*=2){var b=h*(1+.2/$);b=Math.min(b,l+100663296);e:{b=(Math.min(4294901760,65536*Math.ceil(Math.max(l,b)/65536))-sr.buffer.byteLength+65535)/65536|0;try{sr.grow(b),re();var C=1;break e}catch{}C=void 0}if(C)return!0}return!1}function Mn(l,h,$){if(l>>>=0,h>>>=0,yr.sd==l)var b=yr.Ud;else(b=Error().stack.toString().split(`
`))[0]=="Error"&&b.shift(),Hi(b);for(var C=3;b[C]&&qt(b[C])!=l;)++C;for(l=0;l<$&&b[l+C];++l)(k(),N)[h+4*l>>>2>>>0]=qt(b[l+C]);return l}var ji,Ki={},At=()=>{var b;if(!ji){var l,h={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(((b=globalThis.navigator)==null?void 0:b.language)??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(l in Ki)Ki[l]===void 0?delete h[l]:h[l]=Ki[l];var $=[];for(l in h)$.push(`${l}=${h[l]}`);ji=$}return ji};function wr(l,h){if(i)return ze(19,1,l,h);l>>>=0,h>>>=0;var $,b=0,C=0;for($ of At()){var M=h+b;(k(),se)[l+C>>>2>>>0]=M,b+=ft($,M,1/0)+1,C+=4}return 0}function lt(l,h){if(i)return ze(20,1,l,h);l>>>=0,h>>>=0;var $=At();for(var b of((k(),se)[l>>>2>>>0]=$.length,l=0,$))l+=xt(b)+1;return(k(),se)[h>>>2>>>0]=l,0}function Zi(l){return i?ze(21,1,l):52}function Vt(l,h,$,b,C){return i?ze(22,1,l,h,$,b,C):52}function tn(l,h,$,b){return i?ze(23,1,l,h,$,b):52}function br(l,h,$,b){return i?ze(24,1,l,h,$,b):70}var fe=[null,[],[]];function Nn(l,h,$,b){if(i)return ze(25,1,l,h,$,b);h>>>=0,$>>>=0,b>>>=0;for(var C=0,M=0;M<$;M++){var P=(k(),se)[h>>>2>>>0],H=(k(),se)[h+4>>>2>>>0];h+=8;for(var ee=0;ee<H;ee++){var ae=l,xe=(k(),J)[P+ee>>>0],Me=fe[ae];xe===0||xe===10?((ae===1?B:R)(yi(Me)),Me.length=0):Me.push(xe)}C+=H}return(k(),se)[b>>>2>>>0]=C,0}function Dn(l){return l>>>0}i||(function(){for(var l=t.numThreads-1;l--;)Ht();Qe.push(async()=>{var h=(async function(){if(!i)return Promise.all(ot.map(di))})();wt++,await h,--wt==0&&Gt&&(h=Gt,Gt=null,h())})})(),i||(sr=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),re()),t.wasmBinary&&(g=t.wasmBinary),t.stackSave=()=>Ie(),t.stackRestore=l=>Ee(l),t.stackAlloc=l=>Ln(l),t.setValue=function(l,h,$="i8"){switch($.endsWith("*")&&($="*"),$){case"i1":case"i8":(k(),j)[l>>>0]=h;break;case"i16":(k(),Q)[l>>>1>>>0]=h;break;case"i32":(k(),N)[l>>>2>>>0]=h;break;case"i64":(k(),ne)[l>>>3>>>0]=BigInt(h);break;case"float":(k(),ue)[l>>>2>>>0]=h;break;case"double":(k(),le)[l>>>3>>>0]=h;break;case"*":(k(),se)[l>>>2>>>0]=h;break;default:Z(`invalid type for setValue: ${$}`)}},t.getValue=function(l,h="i8"){switch(h.endsWith("*")&&(h="*"),h){case"i1":case"i8":return(k(),j)[l>>>0];case"i16":return(k(),Q)[l>>>1>>>0];case"i32":return(k(),N)[l>>>2>>>0];case"i64":return(k(),ne)[l>>>3>>>0];case"float":return(k(),ue)[l>>>2>>>0];case"double":return(k(),le)[l>>>3>>>0];case"*":return(k(),se)[l>>>2>>>0];default:Z(`invalid type for getValue: ${h}`)}},t.UTF8ToString=Ze,t.stringToUTF8=ft,t.lengthBytesUTF8=xt;var Yi,Tt,Un,Ot,rn,Qi,ja,Ka,Xi,Ji,Za,Ya,Oe,Ar,Qa,Ee,Ln,Ie,Xa,ea,Ja,es,ts,ta,rs,ns,is,as,ss,os,us,ls,Pn,Wn,ra,na,ia,aa,sa,oa,ua,ds,la,ps,cs,fs,hs,ms,gs,ys,ws,bs,vs,_s,$s,xs,Ts,Ss,Es,ks,Is,Cs,As,Os,zs,Kt,al=[ke,be,fi,wi,bi,vi,_i,$i,xi,Ti,Si,Ei,ki,Ii,Ci,Ai,Gi,qi,Vi,wr,lt,Zi,Vt,tn,br,Nn],da={1124124:(l,h,$,b,C)=>{if(t===void 0||!t.jd)return 1;if((l=Ze(Number(l>>>0))).startsWith("./")&&(l=l.substring(2)),!(l=t.jd.get(l)))return 2;if(h=Number(h>>>0),$=Number($>>>0),b=Number(b>>>0),h+$>l.byteLength)return 3;try{let M=l.subarray(h,h+$);switch(C){case 0:(k(),J).set(M,b>>>0);break;case 1:t.ae?t.ae(b,M):t.Td(b,M);break;default:return 4}return 0}catch{return 4}},1124948:()=>typeof navigator<"u"&&navigator.de?1:0,1125020:(l,h,$)=>{t.Dd(l,(k(),J).subarray(h>>>0,h+$>>>0))},1125084:()=>t.ce(),1125126:l=>{t.Cd(l)},1125163:()=>{t.Md()},1125194:()=>{t.Nd()},1125223:()=>{t.Rd()},1125248:l=>t.Ld(l),1125281:l=>t.Pd(l),1125313:(l,h,$)=>{t.rd(Number(l),Number(h),Number($),!0)},1125376:(l,h,$)=>{t.rd(Number(l),Number(h),Number($))},1125433:()=>typeof wasmOffsetConverter<"u",1125490:l=>{t.ic("Abs",l,void 0)},1125541:l=>{t.ic("Neg",l,void 0)},1125592:l=>{t.ic("Floor",l,void 0)},1125645:l=>{t.ic("Ceil",l,void 0)},1125697:l=>{t.ic("Reciprocal",l,void 0)},1125755:l=>{t.ic("Sqrt",l,void 0)},1125807:l=>{t.ic("Exp",l,void 0)},1125858:l=>{t.ic("Erf",l,void 0)},1125909:l=>{t.ic("Sigmoid",l,void 0)},1125964:(l,h,$)=>{t.ic("HardSigmoid",l,{alpha:h,beta:$})},1126043:l=>{t.ic("HardSwish",l,void 0)},1126100:l=>{t.ic("Log",l,void 0)},1126151:l=>{t.ic("Sin",l,void 0)},1126202:l=>{t.ic("Cos",l,void 0)},1126253:l=>{t.ic("Tan",l,void 0)},1126304:l=>{t.ic("Asin",l,void 0)},1126356:l=>{t.ic("Acos",l,void 0)},1126408:l=>{t.ic("Atan",l,void 0)},1126460:l=>{t.ic("Sinh",l,void 0)},1126512:l=>{t.ic("Cosh",l,void 0)},1126564:l=>{t.ic("Asinh",l,void 0)},1126617:l=>{t.ic("Acosh",l,void 0)},1126670:l=>{t.ic("Atanh",l,void 0)},1126723:l=>{t.ic("Tanh",l,void 0)},1126775:l=>{t.ic("Not",l,void 0)},1126826:(l,h,$)=>{t.ic("Clip",l,{min:h,max:$})},1126895:l=>{t.ic("Clip",l,void 0)},1126947:(l,h)=>{t.ic("Elu",l,{alpha:h})},1127005:l=>{t.ic("Gelu",l,void 0)},1127057:l=>{t.ic("Relu",l,void 0)},1127109:(l,h)=>{t.ic("LeakyRelu",l,{alpha:h})},1127173:(l,h)=>{t.ic("ThresholdedRelu",l,{alpha:h})},1127243:(l,h)=>{t.ic("Cast",l,{to:h})},1127301:l=>{t.ic("Add",l,void 0)},1127352:l=>{t.ic("Sub",l,void 0)},1127403:l=>{t.ic("Mul",l,void 0)},1127454:l=>{t.ic("Div",l,void 0)},1127505:l=>{t.ic("Pow",l,void 0)},1127556:l=>{t.ic("Equal",l,void 0)},1127609:l=>{t.ic("Greater",l,void 0)},1127664:l=>{t.ic("GreaterOrEqual",l,void 0)},1127726:l=>{t.ic("Less",l,void 0)},1127778:l=>{t.ic("LessOrEqual",l,void 0)},1127837:(l,h,$,b,C)=>{t.ic("ReduceMean",l,{keepDims:!!h,noopWithEmptyAxes:!!$,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1128012:(l,h,$,b,C)=>{t.ic("ReduceMax",l,{keepDims:!!h,noopWithEmptyAxes:!!$,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1128186:(l,h,$,b,C)=>{t.ic("ReduceMin",l,{keepDims:!!h,noopWithEmptyAxes:!!$,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1128360:(l,h,$,b,C)=>{t.ic("ReduceProd",l,{keepDims:!!h,noopWithEmptyAxes:!!$,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1128535:(l,h,$,b,C)=>{t.ic("ReduceSum",l,{keepDims:!!h,noopWithEmptyAxes:!!$,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1128709:(l,h,$,b,C)=>{t.ic("ReduceL1",l,{keepDims:!!h,noopWithEmptyAxes:!!$,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1128882:(l,h,$,b,C)=>{t.ic("ReduceL2",l,{keepDims:!!h,noopWithEmptyAxes:!!$,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1129055:(l,h,$,b,C)=>{t.ic("ReduceLogSum",l,{keepDims:!!h,noopWithEmptyAxes:!!$,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1129232:(l,h,$,b,C)=>{t.ic("ReduceSumSquare",l,{keepDims:!!h,noopWithEmptyAxes:!!$,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1129412:(l,h,$,b,C)=>{t.ic("ReduceLogSumExp",l,{keepDims:!!h,noopWithEmptyAxes:!!$,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1129592:l=>{t.ic("Where",l,void 0)},1129645:(l,h,$)=>{t.ic("Transpose",l,{perm:h?Array.from((k(),N).subarray(Number(h)>>>0,Number($)>>>0)):[]})},1129769:(l,h,$,b)=>{t.ic("DepthToSpace",l,{blocksize:h,mode:Ze($),format:b?"NHWC":"NCHW"})},1129902:(l,h,$,b)=>{t.ic("DepthToSpace",l,{blocksize:h,mode:Ze($),format:b?"NHWC":"NCHW"})},1130035:(l,h,$,b)=>{t.ic("DFT",l,{axis:h,inverse:$,onesided:b})},1130127:(l,h,$,b,C,M,P,H,ee,ae,xe,Me,Fe,He,Zt)=>{t.ic("ConvTranspose",l,{format:ee?"NHWC":"NCHW",autoPad:h,dilations:[$],group:b,kernelShape:[C],pads:[M,P],strides:[H],wIsConst:()=>!!(k(),j)[ae>>>0],outputPadding:xe?Array.from((k(),N).subarray(Number(xe)>>>0,Number(Me)>>>0)):[],outputShape:Fe?Array.from((k(),N).subarray(Number(Fe)>>>0,Number(He)>>>0)):[],activation:Ze(Zt)})},1130560:(l,h,$,b,C,M,P,H,ee,ae,xe,Me,Fe,He)=>{t.ic("ConvTranspose",l,{format:H?"NHWC":"NCHW",autoPad:h,dilations:Array.from((k(),N).subarray(Number($)>>>0,(Number($)>>>0)+2>>>0)),group:b,kernelShape:Array.from((k(),N).subarray(Number(C)>>>0,(Number(C)>>>0)+2>>>0)),pads:Array.from((k(),N).subarray(Number(M)>>>0,(Number(M)>>>0)+4>>>0)),strides:Array.from((k(),N).subarray(Number(P)>>>0,(Number(P)>>>0)+2>>>0)),wIsConst:()=>!!(k(),j)[ee>>>0],outputPadding:ae?Array.from((k(),N).subarray(Number(ae)>>>0,Number(xe)>>>0)):[],outputShape:Me?Array.from((k(),N).subarray(Number(Me)>>>0,Number(Fe)>>>0)):[],activation:Ze(He)})},1131221:(l,h,$,b,C,M,P,H,ee,ae,xe,Me,Fe,He,Zt)=>{t.ic("ConvTranspose",l,{format:ee?"NHWC":"NCHW",autoPad:h,dilations:[$],group:b,kernelShape:[C],pads:[M,P],strides:[H],wIsConst:()=>!!(k(),j)[ae>>>0],outputPadding:xe?Array.from((k(),N).subarray(Number(xe)>>>0,Number(Me)>>>0)):[],outputShape:Fe?Array.from((k(),N).subarray(Number(Fe)>>>0,Number(He)>>>0)):[],activation:Ze(Zt)})},1131654:(l,h,$,b,C,M,P,H,ee,ae,xe,Me,Fe,He)=>{t.ic("ConvTranspose",l,{format:H?"NHWC":"NCHW",autoPad:h,dilations:Array.from((k(),N).subarray(Number($)>>>0,(Number($)>>>0)+2>>>0)),group:b,kernelShape:Array.from((k(),N).subarray(Number(C)>>>0,(Number(C)>>>0)+2>>>0)),pads:Array.from((k(),N).subarray(Number(M)>>>0,(Number(M)>>>0)+4>>>0)),strides:Array.from((k(),N).subarray(Number(P)>>>0,(Number(P)>>>0)+2>>>0)),wIsConst:()=>!!(k(),j)[ee>>>0],outputPadding:ae?Array.from((k(),N).subarray(Number(ae)>>>0,Number(xe)>>>0)):[],outputShape:Me?Array.from((k(),N).subarray(Number(Me)>>>0,Number(Fe)>>>0)):[],activation:Ze(He)})},1132315:(l,h)=>{t.ic("GlobalAveragePool",l,{format:h?"NHWC":"NCHW"})},1132406:(l,h,$,b,C,M,P,H,ee,ae,xe,Me,Fe,He)=>{t.ic("AveragePool",l,{format:He?"NHWC":"NCHW",auto_pad:h,ceil_mode:$,count_include_pad:b,storage_order:C,dilations:M?Array.from((k(),N).subarray(Number(M)>>>0,Number(P)>>>0)):[],kernel_shape:H?Array.from((k(),N).subarray(Number(H)>>>0,Number(ee)>>>0)):[],pads:ae?Array.from((k(),N).subarray(Number(ae)>>>0,Number(xe)>>>0)):[],strides:Me?Array.from((k(),N).subarray(Number(Me)>>>0,Number(Fe)>>>0)):[]})},1132885:(l,h)=>{t.ic("GlobalAveragePool",l,{format:h?"NHWC":"NCHW"})},1132976:(l,h,$,b,C,M,P,H,ee,ae,xe,Me,Fe,He)=>{t.ic("AveragePool",l,{format:He?"NHWC":"NCHW",auto_pad:h,ceil_mode:$,count_include_pad:b,storage_order:C,dilations:M?Array.from((k(),N).subarray(Number(M)>>>0,Number(P)>>>0)):[],kernel_shape:H?Array.from((k(),N).subarray(Number(H)>>>0,Number(ee)>>>0)):[],pads:ae?Array.from((k(),N).subarray(Number(ae)>>>0,Number(xe)>>>0)):[],strides:Me?Array.from((k(),N).subarray(Number(Me)>>>0,Number(Fe)>>>0)):[]})},1133455:(l,h)=>{t.ic("GlobalMaxPool",l,{format:h?"NHWC":"NCHW"})},1133542:(l,h,$,b,C,M,P,H,ee,ae,xe,Me,Fe,He)=>{t.ic("MaxPool",l,{format:He?"NHWC":"NCHW",auto_pad:h,ceil_mode:$,count_include_pad:b,storage_order:C,dilations:M?Array.from((k(),N).subarray(Number(M)>>>0,Number(P)>>>0)):[],kernel_shape:H?Array.from((k(),N).subarray(Number(H)>>>0,Number(ee)>>>0)):[],pads:ae?Array.from((k(),N).subarray(Number(ae)>>>0,Number(xe)>>>0)):[],strides:Me?Array.from((k(),N).subarray(Number(Me)>>>0,Number(Fe)>>>0)):[]})},1134017:(l,h)=>{t.ic("GlobalMaxPool",l,{format:h?"NHWC":"NCHW"})},1134104:(l,h,$,b,C,M,P,H,ee,ae,xe,Me,Fe,He)=>{t.ic("MaxPool",l,{format:He?"NHWC":"NCHW",auto_pad:h,ceil_mode:$,count_include_pad:b,storage_order:C,dilations:M?Array.from((k(),N).subarray(Number(M)>>>0,Number(P)>>>0)):[],kernel_shape:H?Array.from((k(),N).subarray(Number(H)>>>0,Number(ee)>>>0)):[],pads:ae?Array.from((k(),N).subarray(Number(ae)>>>0,Number(xe)>>>0)):[],strides:Me?Array.from((k(),N).subarray(Number(Me)>>>0,Number(Fe)>>>0)):[]})},1134579:(l,h,$,b,C)=>{t.ic("Gemm",l,{alpha:h,beta:$,transA:b,transB:C})},1134683:l=>{t.ic("MatMul",l,void 0)},1134737:(l,h,$,b)=>{t.ic("ArgMax",l,{keepDims:!!h,selectLastIndex:!!$,axis:b})},1134845:(l,h,$,b)=>{t.ic("ArgMin",l,{keepDims:!!h,selectLastIndex:!!$,axis:b})},1134953:(l,h)=>{t.ic("Softmax",l,{axis:h})},1135016:(l,h)=>{t.ic("Concat",l,{axis:h})},1135076:(l,h,$,b,C)=>{t.ic("Split",l,{axis:h,numOutputs:$,splitSizes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1135232:l=>{t.ic("Expand",l,void 0)},1135286:(l,h)=>{t.ic("Gather",l,{axis:Number(h)})},1135357:(l,h)=>{t.ic("GatherElements",l,{axis:Number(h)})},1135436:(l,h)=>{t.ic("GatherND",l,{batch_dims:Number(h)})},1135515:(l,h,$,b,C,M,P,H,ee,ae,xe)=>{t.ic("Resize",l,{antialias:h,axes:$?Array.from((k(),N).subarray(Number($)>>>0,Number(b)>>>0)):[],coordinateTransformMode:Ze(C),cubicCoeffA:M,excludeOutside:P,extrapolationValue:H,keepAspectRatioPolicy:Ze(ee),mode:Ze(ae),nearestMode:Ze(xe)})},1135877:(l,h,$,b,C,M,P)=>{t.ic("Slice",l,{starts:h?Array.from((k(),N).subarray(Number(h)>>>0,Number($)>>>0)):[],ends:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[],axes:M?Array.from((k(),N).subarray(Number(M)>>>0,Number(P)>>>0)):[]})},1136141:l=>{t.ic("Tile",l,void 0)},1136193:(l,h,$)=>{t.ic("InstanceNormalization",l,{epsilon:h,format:$?"NHWC":"NCHW"})},1136307:(l,h,$)=>{t.ic("InstanceNormalization",l,{epsilon:h,format:$?"NHWC":"NCHW"})},1136421:l=>{t.ic("Range",l,void 0)},1136474:(l,h)=>{t.ic("Einsum",l,{equation:Ze(h)})},1136555:(l,h,$,b,C)=>{t.ic("Pad",l,{mode:h,value:$,pads:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1136698:(l,h,$,b,C,M)=>{t.ic("BatchNormalization",l,{epsilon:h,momentum:$,spatial:!!C,trainingMode:!!b,format:M?"NHWC":"NCHW"})},1136867:(l,h,$,b,C,M)=>{t.ic("BatchNormalization",l,{epsilon:h,momentum:$,spatial:!!C,trainingMode:!!b,format:M?"NHWC":"NCHW"})},1137036:(l,h,$)=>{t.ic("CumSum",l,{exclusive:Number(h),reverse:Number($)})},1137133:(l,h,$)=>{t.ic("DequantizeLinear",l,{axis:h,blockSize:$})},1137223:(l,h,$,b,C)=>{t.ic("GridSample",l,{align_corners:h,mode:Ze($),padding_mode:Ze(b),format:C?"NHWC":"NCHW"})},1137393:(l,h,$,b,C)=>{t.ic("GridSample",l,{align_corners:h,mode:Ze($),padding_mode:Ze(b),format:C?"NHWC":"NCHW"})},1137563:(l,h)=>{t.ic("ScatterND",l,{reduction:Ze(h)})},1137648:(l,h,$,b,C,M,P,H,ee)=>{t.ic("Attention",l,{numHeads:h,isUnidirectional:$,maskFilterValue:b,scale:C,doRotary:M,qkvHiddenSizes:P?Array.from((k(),N).subarray(Number(H)>>>0,Number(H)+P>>>0)):[],pastPresentShareBuffer:!!ee})},1137920:l=>{t.ic("BiasAdd",l,void 0)},1137975:l=>{t.ic("BiasSplitGelu",l,void 0)},1138036:l=>{t.ic("FastGelu",l,void 0)},1138092:(l,h,$,b,C,M,P,H,ee,ae,xe,Me,Fe,He,Zt,Fn)=>{t.ic("Conv",l,{format:Me?"NHWC":"NCHW",auto_pad:h,dilations:$?Array.from((k(),N).subarray(Number($)>>>0,Number(b)>>>0)):[],group:C,kernel_shape:M?Array.from((k(),N).subarray(Number(M)>>>0,Number(P)>>>0)):[],pads:H?Array.from((k(),N).subarray(Number(H)>>>0,Number(ee)>>>0)):[],strides:ae?Array.from((k(),N).subarray(Number(ae)>>>0,Number(xe)>>>0)):[],w_is_const:()=>!!(k(),j)[Number(Fe)>>>0],activation:Ze(He),activation_params:Zt?Array.from((k(),ue).subarray(Number(Zt)>>>0,Number(Fn)>>>0)):[]})},1138676:l=>{t.ic("Gelu",l,void 0)},1138728:(l,h,$,b,C,M,P,H,ee)=>{t.ic("GroupQueryAttention",l,{numHeads:h,kvNumHeads:$,scale:b,softcap:C,doRotary:M,rotaryInterleaved:P,smoothSoftmax:H,localWindowSize:ee})},1138945:(l,h,$,b)=>{t.ic("LayerNormalization",l,{axis:h,epsilon:$,simplified:!!b})},1139056:(l,h,$,b)=>{t.ic("LayerNormalization",l,{axis:h,epsilon:$,simplified:!!b})},1139167:(l,h,$,b,C,M)=>{t.ic("MatMulNBits",l,{k:h,n:$,accuracyLevel:b,bits:C,blockSize:M})},1139294:(l,h,$,b,C,M)=>{t.ic("MultiHeadAttention",l,{numHeads:h,isUnidirectional:$,maskFilterValue:b,scale:C,doRotary:M})},1139453:(l,h)=>{t.ic("QuickGelu",l,{alpha:h})},1139517:(l,h,$,b,C)=>{t.ic("RotaryEmbedding",l,{interleaved:!!h,numHeads:$,rotaryEmbeddingDim:b,scale:C})},1139656:(l,h,$)=>{t.ic("SkipLayerNormalization",l,{epsilon:h,simplified:!!$})},1139758:(l,h,$)=>{t.ic("SkipLayerNormalization",l,{epsilon:h,simplified:!!$})},1139860:(l,h,$,b)=>{t.ic("GatherBlockQuantized",l,{gatherAxis:h,quantizeAxis:$,blockSize:b})},1139981:l=>{t.Qd(l)},1140015:(l,h)=>t.Sd(Number(l),Number(h),t.hd.Vd,t.hd.errors)};function sl(l,h,$){return Di(async()=>{await t.Od(Number(l),Number(h),Number($))})}function ol(){return typeof wasmOffsetConverter<"u"}function ul(l,h,$,b){var C=Ie();try{return Pn(l,h,$,b)}catch(M){if(Ee(C),M!==M+0)throw M;Oe(1,0)}}function Bs(l,h,$){var b=Ie();try{return us(l,h,$)}catch(C){if(Ee(b),C!==C+0)throw C;Oe(1,0)}}function Rs(l){var h=Ie();try{ss(l)}catch($){if(Ee(h),$!==$+0)throw $;Oe(1,0)}}function Ms(l,h){var $=Ie();try{return ta(l,h)}catch(b){if(Ee($),b!==b+0)throw b;Oe(1,0)}}function pa(l,h,$){var b=Ie();try{ts(l,h,$)}catch(C){if(Ee(b),C!==C+0)throw C;Oe(1,0)}}function Gn(l,h,$,b){var C=Ie();try{return aa(l,h,$,b)}catch(M){if(Ee(C),M!==M+0)throw M;Oe(1,0)}}function St(l,h){var $=Ie();try{Wn(l,h)}catch(b){if(Ee($),b!==b+0)throw b;Oe(1,0)}}function vr(l,h,$,b,C,M,P){var H=Ie();try{return ls(l,h,$,b,C,M,P)}catch(ee){if(Ee(H),ee!==ee+0)throw ee;Oe(1,0)}}function Ns(l,h,$,b,C,M){var P=Ie();try{rs(l,h,$,b,C,M)}catch(H){if(Ee(P),H!==H+0)throw H;Oe(1,0)}}function Ds(l,h,$,b){var C=Ie();try{is(l,h,$,b)}catch(M){if(Ee(C),M!==M+0)throw M;Oe(1,0)}}function Us(l,h,$,b,C){var M=Ie();try{os(l,h,$,b,C)}catch(P){if(Ee(M),P!==P+0)throw P;Oe(1,0)}}function Ls(l,h,$,b,C,M,P){var H=Ie();try{na(l,h,$,b,C,M,P)}catch(ee){if(Ee(H),ee!==ee+0)throw ee;Oe(1,0)}}function Ps(l,h,$,b,C,M,P){var H=Ie();try{ia(l,h,$,b,C,M,P)}catch(ee){if(Ee(H),ee!==ee+0)throw ee;Oe(1,0)}}function Ws(l,h,$,b,C,M,P,H){var ee=Ie();try{ds(l,h,$,b,C,M,P,H)}catch(ae){if(Ee(ee),ae!==ae+0)throw ae;Oe(1,0)}}function Gs(l,h,$,b,C){var M=Ie();try{return ra(l,h,$,b,C)}catch(P){if(Ee(M),P!==P+0)throw P;Oe(1,0)}}function qs(l,h,$){var b=Ie();try{return as(l,h,$)}catch(C){if(Ee(b),C!==C+0)throw C;Oe(1,0)}}function Vs(l,h,$,b,C,M,P,H){var ee=Ie();try{la(l,h,$,b,C,M,P,H)}catch(ae){if(Ee(ee),ae!==ae+0)throw ae;Oe(1,0)}}function Fs(l,h,$,b,C,M,P,H,ee,ae,xe,Me){var Fe=Ie();try{sa(l,h,$,b,C,M,P,H,ee,ae,xe,Me)}catch(He){if(Ee(Fe),He!==He+0)throw He;Oe(1,0)}}function Hs(l,h,$){var b=Ie();try{return ps(l,h,$)}catch(C){if(Ee(b),C!==C+0)throw C;return Oe(1,0),0n}}function ca(l,h,$,b,C,M,P,H,ee){var ae=Ie();try{ns(l,h,$,b,C,M,P,H,ee)}catch(xe){if(Ee(ae),xe!==xe+0)throw xe;Oe(1,0)}}function fa(l){var h=Ie();try{return cs(l)}catch($){if(Ee(h),$!==$+0)throw $;Oe(1,0)}}function ha(l,h){var $=Ie();try{return ks(l,h)}catch(b){if(Ee($),b!==b+0)throw b;return Oe(1,0),0n}}function ma(l,h,$,b){var C=Ie();try{return fs(l,h,$,b)}catch(M){if(Ee(C),M!==M+0)throw M;Oe(1,0)}}function nn(l,h,$,b,C,M,P){var H=Ie();try{Is(l,h,$,b,C,M,P)}catch(ee){if(Ee(H),ee!==ee+0)throw ee;Oe(1,0)}}function ga(l){var h=Ie();try{return hs(l)}catch($){if(Ee(h),$!==$+0)throw $;return Oe(1,0),0n}}function js(l,h,$,b,C){var M=Ie();try{return vs(l,h,$,b,C)}catch(P){if(Ee(M),P!==P+0)throw P;Oe(1,0)}}function ya(l,h,$,b,C,M){var P=Ie();try{return _s(l,h,$,b,C,M)}catch(H){if(Ee(P),H!==H+0)throw H;Oe(1,0)}}function Ks(l,h,$,b,C,M){var P=Ie();try{return oa(l,h,$,b,C,M)}catch(H){if(Ee(P),H!==H+0)throw H;Oe(1,0)}}function Zs(l,h,$,b,C,M){var P=Ie();try{return $s(l,h,$,b,C,M)}catch(H){if(Ee(P),H!==H+0)throw H;Oe(1,0)}}function Ys(l,h,$,b,C,M,P,H){var ee=Ie();try{return ua(l,h,$,b,C,M,P,H)}catch(ae){if(Ee(ee),ae!==ae+0)throw ae;Oe(1,0)}}function wa(l,h,$,b,C){var M=Ie();try{return xs(l,h,$,b,C)}catch(P){if(Ee(M),P!==P+0)throw P;return Oe(1,0),0n}}function Qs(l,h,$,b){var C=Ie();try{return Ts(l,h,$,b)}catch(M){if(Ee(C),M!==M+0)throw M;Oe(1,0)}}function Xs(l,h,$,b){var C=Ie();try{return Ss(l,h,$,b)}catch(M){if(Ee(C),M!==M+0)throw M;Oe(1,0)}}function ba(l,h,$,b,C,M,P,H,ee,ae,xe,Me){var Fe=Ie();try{return Es(l,h,$,b,C,M,P,H,ee,ae,xe,Me)}catch(He){if(Ee(Fe),He!==He+0)throw He;Oe(1,0)}}function Ce(l,h,$,b,C,M,P,H,ee,ae,xe){var Me=Ie();try{ws(l,h,$,b,C,M,P,H,ee,ae,xe)}catch(Fe){if(Ee(Me),Fe!==Fe+0)throw Fe;Oe(1,0)}}function an(l,h,$,b,C,M,P,H,ee,ae,xe,Me,Fe,He,Zt,Fn){var eo=Ie();try{bs(l,h,$,b,C,M,P,H,ee,ae,xe,Me,Fe,He,Zt,Fn)}catch(Hn){if(Ee(eo),Hn!==Hn+0)throw Hn;Oe(1,0)}}function Js(l,h,$){var b=Ie();try{return ms(l,h,$)}catch(C){if(Ee(b),C!==C+0)throw C;Oe(1,0)}}function me(l,h,$){var b=Ie();try{return gs(l,h,$)}catch(C){if(Ee(b),C!==C+0)throw C;Oe(1,0)}}function qn(l,h,$,b){var C=Ie();try{ys(l,h,$,b)}catch(M){if(Ee(C),M!==M+0)throw M;Oe(1,0)}}function he(){if(0<wt)Gt=he;else if(i)E==null||E(t),oe();else{for(var l=Qe;0<l.length;)l.shift()(t);0<wt?Gt=he:(t.calledRun=!0,D||(oe(),E==null||E(t)))}}return i||(Kt=await ve(),he()),t.PTR_SIZE=4,W?t:new Promise((l,h)=>{E=l,A=h})}var Iy,vf,F_=Y(()=>{"use strict";var e,t;Iy=bf,vf=(t=(e=globalThis.self)==null?void 0:e.name)==null?void 0:t.startsWith("em-pthread"),vf&&bf()}),Gl,Fd,_f,Bt,Cy,uo,$f,xf,ql,Tf,Vl,Ay,Fl,Oy,Dp=Y(()=>{"use strict";Np(),Gl=typeof location>"u"?void 0:location.origin,Fd=import.meta.url>"file:"&&import.meta.url<"file;",_f=()=>{if(Fd){let e=URL;return new URL(new e("ort.bundle.min.mjs",import.meta.url).href,Gl).href}return import.meta.url},Bt=_f(),Cy=()=>{if(Bt&&!Bt.startsWith("blob:"))return Bt.substring(0,Bt.lastIndexOf("/")+1)},uo=(e,t)=>{try{let r=t??Bt;return(r?new URL(e,r):new URL(e)).origin===Gl}catch{return!1}},$f=(e,t)=>{let r=t??Bt;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},xf=(e,t)=>`${t??"./"}${e}`,ql=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},Tf=async e=>(await import(e)).default,Vl=(V_(),Va(Sy)).default,Ay=async()=>{if(!Bt)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(uo(Bt))return[void 0,Vl()];let e=await ql(Bt);return[e,Vl(e)]},Fl=(F_(),Va(ky)).default,Oy=async(e,t,r,n)=>{let i=Fl&&!(e||t);if(i)if(Bt)i=uo(Bt)||n&&!r;else if(n&&!r)i=!0;else throw new Error("cannot determine the script source URL.");if(i)return[void 0,Fl];{let a="ort-wasm-simd-threaded.jsep.mjs",s=e??$f(a,t),o=r&&s&&!uo(s,t),u=o?await ql(s):s??xf(a,t);return[o?u:void 0,await Tf(u)]}}}),Hl,lo,ka,jl,Sf,Ef,kf,Up,je,On=Y(()=>{"use strict";Dp(),lo=!1,ka=!1,jl=!1,Sf=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Ef=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},kf=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},Up=async e=>{if(lo)return Promise.resolve();if(ka)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(jl)throw new Error("previous call to 'initializeWebAssembly()' failed.");ka=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!kf())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!Ef())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let n=Sf();r>1&&!n&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let i=e.wasmPaths,a=typeof i=="string"?i:void 0,s=i==null?void 0:i.mjs,o=(s==null?void 0:s.href)??s,u=i==null?void 0:i.wasm,p=(u==null?void 0:u.href)??u,f=e.wasmBinary,[m,g]=await Oy(o,a,r>1,!!f||!!p),v=!1,_=[];if(t>0&&_.push(new Promise(E=>{setTimeout(()=>{v=!0,E()},t)})),_.push(new Promise((E,A)=>{let T={numThreads:r};if(f)T.wasmBinary=f,T.locateFile=x=>x;else if(p||a)T.locateFile=x=>p??a+x;else if(o&&o.indexOf("blob:")!==0)T.locateFile=x=>new URL(x,o).href;else if(m){let x=Cy();x&&(T.locateFile=O=>x+O)}g(T).then(x=>{ka=!1,lo=!0,Hl=x,E(),m&&URL.revokeObjectURL(m)},x=>{ka=!1,jl=!0,A(x)})})),await Promise.race(_),v)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},je=()=>{if(lo&&Hl)return Hl;throw new Error("WebAssembly is not initialized yet.")}}),tr,Oo,Ge,Lp=Y(()=>{"use strict";On(),tr=(e,t)=>{let r=je(),n=r.lengthBytesUTF8(e)+1,i=r._malloc(n);return r.stringToUTF8(e,i,n),t.push(i),i},Oo=(e,t,r,n)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([i,a])=>{let s=t?t+i:i;if(typeof a=="object")Oo(a,s+".",r,n);else if(typeof a=="string"||typeof a=="number")n(s,a.toString());else if(typeof a=="boolean")n(s,a?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof a}`)})},Ge=e=>{let t=je(),r=t.stackSave();try{let n=t.PTR_SIZE,i=t.stackAlloc(2*n);t._OrtGetLastError(i,i+n);let a=Number(t.getValue(i,n===4?"i32":"i64")),s=t.getValue(i+n,"*"),o=s?t.UTF8ToString(s):"";throw new Error(`${e} ERROR_CODE: ${a}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(r)}}}),zy,H_=Y(()=>{"use strict";On(),Lp(),zy=(e,t)=>{let r=je(),n=0,i=[],a=e||{};try{if((e==null?void 0:e.logSeverityLevel)===void 0)a.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if((e==null?void 0:e.logVerbosityLevel)===void 0)a.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);(e==null?void 0:e.terminate)===void 0&&(a.terminate=!1);let s=0;(e==null?void 0:e.tag)!==void 0&&(s=tr(e.tag,i)),n=r._OrtCreateRunOptions(a.logSeverityLevel,a.logVerbosityLevel,!!a.terminate,s),n===0&&Ge("Can't create run options."),(e==null?void 0:e.extra)!==void 0&&Oo(e.extra,"",new WeakSet,(o,u)=>{let p=tr(o,i),f=tr(u,i);r._OrtAddRunConfigEntry(n,p,f)!==0&&Ge(`Can't set a run config entry: ${o} - ${u}.`)});for(let o of t)r._OrtRunOptionsAddActiveLoraAdapter(n,o)!==0&&Ge("Can't add an active LoRA adapter.");return[n,i]}catch(s){throw n!==0&&r._OrtReleaseRunOptions(n),i.forEach(o=>r._free(o)),s}}}),If,Cf,Af,dn,Of,By,j_=Y(()=>{"use strict";On(),Lp(),If=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},Cf=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Af=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},dn=(e,t,r,n)=>{let i=tr(t,n),a=tr(r,n);je()._OrtAddSessionConfigEntry(e,i,a)!==0&&Ge(`Can't set a session config entry: ${t} - ${r}.`)},Of=async(e,t,r)=>{let n=t.executionProviders;for(let i of n){let a=typeof i=="string"?i:i.name,s=[],o;switch(a){case"webnn":if(a="WEBNN",dn(e,"session.disable_quant_qdq","1",r),dn(e,"session.disable_qdq_constant_folding","1",r),typeof i!="string"){let g=i==null?void 0:i.deviceType;g&&dn(e,"deviceType",g,r)}break;case"webgpu":if(a="JS",typeof i!="string"){let g=i;if(g!=null&&g.preferredLayout){if(g.preferredLayout!=="NCHW"&&g.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${g.preferredLayout}`);dn(e,"preferredLayout",g.preferredLayout,r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${a}`)}let u=s.length,p=0,f=0;if(u>0){p=je()._malloc(u*je().PTR_SIZE),r.push(p),f=je()._malloc(u*je().PTR_SIZE),r.push(f);for(let g=0;g<u;g++)je().setValue(p+g*je().PTR_SIZE,s[g][0],"*"),je().setValue(f+g*je().PTR_SIZE,s[g][1],"*")}let m;if(o===void 0){let g=tr(a,r);m=await je()._OrtAppendExecutionProvider(e,g,p,f,u)}m!==0&&Ge(`Can't append execution provider: ${a}.`)}},By=async e=>{let t=je(),r=0,n=[],i=e||{};Af(i);try{let a=If(i.graphOptimizationLevel??"all"),s=Cf(i.executionMode??"sequential"),o=typeof i.logId=="string"?tr(i.logId,n):0,u=i.logSeverityLevel??2;if(!Number.isInteger(u)||u<0||u>4)throw new Error(`log severity level is not valid: ${u}`);let p=i.logVerbosityLevel??0;if(!Number.isInteger(p)||p<0||p>4)throw new Error(`log verbosity level is not valid: ${p}`);let f=typeof i.optimizedModelFilePath=="string"?tr(i.optimizedModelFilePath,n):0;if(r=t._OrtCreateSessionOptions(a,!!i.enableCpuMemArena,!!i.enableMemPattern,s,!!i.enableProfiling,0,o,u,p,f),r===0&&Ge("Can't create session options."),i.executionProviders&&await Of(r,i,n),i.enableGraphCapture!==void 0){if(typeof i.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${i.enableGraphCapture}`);dn(r,"enableGraphCapture",i.enableGraphCapture.toString(),n)}if(i.freeDimensionOverrides)for(let[m,g]of Object.entries(i.freeDimensionOverrides)){if(typeof m!="string")throw new Error(`free dimension override name must be a string: ${m}`);if(typeof g!="number"||!Number.isInteger(g)||g<0)throw new Error(`free dimension override value must be a non-negative integer: ${g}`);let v=tr(m,n);t._OrtAddFreeDimensionOverride(r,v,g)!==0&&Ge(`Can't set a free dimension override: ${m} - ${g}.`)}return i.extra!==void 0&&Oo(i.extra,"",new WeakSet,(m,g)=>{dn(r,m,g,n)}),[r,n]}catch(a){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&Ge("Can't release session options."),n.forEach(s=>t._free(s)),a}}}),vn,Er,_n,Po,zo,Pp,Wp,Hd,ge=Y(()=>{"use strict";vn=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},Er=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},_n=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],n=typeof t=="number"?t:t.reduce((i,a)=>i*a,1);return r>0?Math.ceil(n*r):void 0},Po=e=>{switch(e){case"float16":return typeof Float16Array<"u"?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},zo=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},Pp=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Wp=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Hd=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),Wo,Gp=Y(()=>{"use strict";Np(),Wo=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),n=r?parseInt(r,10):0;if(n<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let i=t.body.getReader(),a;try{a=new ArrayBuffer(n)}catch(o){if(o instanceof RangeError){let u=Math.ceil(n/65536);a=new WebAssembly.Memory({initial:u,maximum:u}).buffer}else throw o}let s=0;for(;;){let{done:o,value:u}=await i.read();if(o)break;let p=u.byteLength;new Uint8Array(a,s,p).set(u),s+=p}return new Uint8Array(a,0,n)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),zf,Bf,Rf,Mf,qp,Nf,Le,Cr=Y(()=>{"use strict";ge(),zf=["V","I","W","E","F"],Bf=(e,t)=>{console.log(`[${zf[e]},${new Date().toISOString()}]${t}`)},qp=(e,t)=>{Rf=e,Mf=t},Nf=(e,t)=>{let r=zo(e),n=zo(Rf);r>=n&&Bf(r,typeof t=="function"?t():t)},Le=(...e)=>{Mf&&Nf(...e)}}),Df,ii,F,Bo,Ry,My,Ny,$e=Y(()=>{"use strict";Df=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},ii=class{static calcShape(e,t,r=!1){let n=e.length,i=t.length;if(n===0)return t;if(i===0)return e;let a=Math.max(e.length,t.length),s=new Array(a);if(r){if(n<2||i<2)return;let o=Df.calcMatMulShape([e[n-2],e[n-1]],[t[i-2],t[i-1]]);if(o===void 0)return;[s[a-2],s[a-1]]=o}for(let o=r?3:1;o<=a;o++){let u=n-o<0?1:e[n-o],p=i-o<0?1:t[i-o];if(u!==p&&u>1&&p>1)return;let f=Math.max(u,p);if(u&&p)s[a-o]=Math.max(u,p);else{if(f>1)return;s[a-o]=0}}return s}static isValidBroadcast(e,t){let r=e.length,n=t.length;if(r>n)return!1;for(let i=1;i<=r;i++)if(e[r-i]!==1&&e[r-i]!==t[n-i])return!1;return!0}},F=class xo{static size(t){return xo.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let n=t.length;if(n===0)return[];let i=new Array(n),a=n-1;for(;a>=0;){if(t[a]%r===0){i[a]=t[a]/r;break}if(r%t[a]!==0)throw new Error("cannot convert shape");i[a]=1,r/=t[a],a--}for(a--;a>=0;a--)i[a]=t[a];return i}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return xo.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return xo.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,n){let i=1;for(let a=r;a<n;a++){if(t[a]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");i*=Number(t[a])}return i}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let n=new Array(r);n[r-1]=1,n[r-2]=t[r-1];for(let i=r-3;i>=0;--i)n[i]=n[i+1]*t[i+1];return n}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(n=>this.normalizeAxis(n,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(n=>t[n]):t.slice().reverse()}static padShape(t,r){let n=t.length;return t.map((i,a)=>i+r[a]+r[a+n])}static areEqual(t,r){return t.length!==r.length?!1:t.every((n,i)=>n===r[i])}},Bo=class Rr{static adjustPoolAttributes(t,r,n,i,a,s){if(!t&&n.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let o=0;o<r.length-2;o++)o>=n.length?n.push(r[o+2]):n[o]=r[o+2];for(let o=0;o<n.length;o++)if(o<i.length){if(i[o]<0)throw new Error("strides should be greater than or equal to 1")}else i.push(1);for(let o=0;o<n.length;o++)if(o<a.length){if(a[o]<0)throw new Error("dilations should be greater than or equal to 1")}else a.push(1);for(let o=0;o<n.length*2;o++)if(o<s.length){if(s[o]<0)throw new Error("pad should be greater than or equal to 1")}else s.push(0);for(let o=0;o<n.length;o++){if(n[o]<=0)throw new Error("kernel shapes need to be greater than 0");if(s[o]>=n[o]||s[o+n.length]>=n[o])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,n,i,a,s,o){if(o){if(a.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(i.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let u=0;u<t.length-2;u++)Rr.adjustPadAndReturnShape(t[u+(s?1:2)],r[u],n[u],i[u],a,u,u+t.length-2,o)}}static computePoolOutputShape(t,r,n,i,a,s,o,u=0){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let p=[r[0],r[1]];return Rr.computeShapeHelper(t,r,p,n,i,a,s,o,u),p}static computeConvOutputShape(t,r,n,i,a,s,o){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let u=[t[0],r[0]];return Rr.computeShapeHelper(!1,t,u,n,i,a,s,o),u}static computeShapeHelper(t,r,n,i,a,s,o,u,p=0){if(t)for(let f=0;f<r.length-2;f++)n.push(1);else for(let f=0;f<r.length-2;f++)n.push(Rr.adjustPadAndReturnShape(r[f+2],i[f],a[f],s[f],o,f,f+r.length-2,u,p))}static computeOutputSize(t,r,n,i,a){let s=Math.floor(t/r)+1;return a===1&&(s=Math.ceil(t/r)+1,(s-1)*r>=n+i&&(s-=1)),s}static adjustPadAndReturnShape(t,r,n,i,a,s,o,u,p=0){let f=n*(i-1)+1;if(u&&u!=="NOTSET")switch(u){case"VALID":return a[s]=0,a[o]=0,Rr.computeOutputSize(t-f,r,t,0,p);case"SAME_LOWER":case"SAME_UPPER":if(n!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let m=(Math.floor((t+r-1)/r)-1)*r+i-t;return a[s]=Math.floor(u==="SAME_LOWER"?(m+1)/2:m/2),a[o]=m-a[s],Rr.computeOutputSize(t+a[s]+a[o]-f,r,t,a[s],p)}default:throw new Error("Unsupported AutoPad type")}else return Rr.computeOutputSize(t+a[s]+a[o]-f,r,t,a[s],p)}},Ry=class{static getShapeOfGemmResult(e,t,r,n,i){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let a,s,o;t?(a=e[1],s=e[0]):(a=e[0],s=e[1]);let u=-1;if(n?(o=r[0],u=1):(o=r[1],u=0),r[u]!==s)throw new Error("dimension mismatch");if(a<=0||o<=0||s<=0)throw new Error("invalid shape specified");if(i&&!ii.isValidBroadcast(i,[a,o]))throw new Error("gemm: invalid bias shape for broadcast");return[a,o,s]}},My=-34028234663852886e22,Ny=34028234663852886e22}),Vp,Dy=Y(()=>{"use strict";ge(),Vp=(e,t)=>new(Po(t))(e)}),Kl,Uf,Zl,Lf,Yl,Pf,Ql,Xl,Jl,Wf,Uy,K_=Y(()=>{"use strict";ge(),Cr(),Kl=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),Uf=(e,t)=>{if(t==="int32")return e;let r=Kl.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let n=r/8;if(e.byteLength%n!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${n}.`);let i=e.byteLength/n,a=new(Po(t))(e.buffer,e.byteOffset,i);switch(t){case"int64":case"uint64":{let s=new Int32Array(i);for(let o=0;o<i;o++){let u=a[o];if(u>2147483647n||u<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");s[o]=Number(u)}return new Uint8Array(s.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&a.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let s=Int32Array.from(a,Number);return new Uint8Array(s.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},Zl=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,n=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let i=BigInt64Array.from(n,BigInt);return new Uint8Array(i.buffer)}case"uint64":{if(n.some(a=>a<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let i=BigUint64Array.from(n,BigInt);return new Uint8Array(i.buffer)}case"int8":{if(n.some(a=>a<-128||a>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let i=Int8Array.from(n,Number);return new Uint8Array(i.buffer)}case"uint8":{if(n.some(i=>i<0||i>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(n,Number)}case"uint32":{if(n.some(a=>a<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let i=Uint32Array.from(n,Number);return new Uint8Array(i.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},Lf=1,Yl=()=>Lf++,Pf=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),Ql=(e,t)=>{let r=Kl.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((n,i)=>n*i)*r/8):0},Xl=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:n,dataType:i,shape:a,fallbackDataType:s}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=n,this.dataType=i,this.tensorShape=a,this.fallbackDataType=s}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Ql(this.dataType,this.tensorShape)}destroy(){Le("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=Zl(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return new Uint8Array(r).buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((n,i)=>n===r[i])}setIsDataConverted(e){this.isDataConverted=e}},Jl=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,n){let i=this.tensorManager.getMLContext(e),a=this.tensorManager.getMLOpSupportLimits(e),s;if(!(a!=null&&a.input.dataTypes.includes(t))){if(s=Pf.get(t),!s||!(a!=null&&a.input.dataTypes.includes(s)))throw new Error(`WebNN backend does not support data type: ${t}`);Le("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${s}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(i,t,r))return this.wrapper.tensor;if(n){if(this.wrapper.byteLength!==Ql(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,o,!0,!0,s),n&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=Uf(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else Le("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){var t,r;if(this.activeUpload){let n=(t=this.wrapper)!=null&&t.isDataConverted?Zl(this.activeUpload,(r=this.wrapper)==null?void 0:r.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(n):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(n);return}else return n.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},Wf=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=Yl();return this.tensorTrackersById.set(e,new Jl(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,n,i){Le("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${n}, copyOld: ${i}}`);let a=this.tensorTrackersById.get(t);if(!a)throw new Error("Tensor not found.");return a.ensureTensor(e,r,n,i)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){Le("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t==null?void 0:t.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,n){let i=this.getMLContext(e),a=Yl(),s=new Xl({sessionId:e,context:i,tensor:t,dataType:r,shape:n});return this.tensorTrackersById.set(a,new Jl(this,s)),this.externalTensors.add(s),a}async getCachedTensor(e,t,r,n,i,a,s){let o=this.getMLContext(e);for(let[p,f]of this.freeTensors.entries())if(f.canReuseTensor(o,t,r)){Le("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}`);let m=this.freeTensors.splice(p,1)[0];return m.sessionId=e,m}Le("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}}`);let u=await o.createTensor({dataType:s??t,shape:r,dimensions:r,usage:n,writable:i,readable:a});return new Xl({sessionId:e,context:o,tensor:u,dataType:t,shape:r,fallbackDataType:s})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},Uy=(...e)=>new Wf(...e)}),Ia,Gf,Ly,Z_=Y(()=>{"use strict";ge(),On(),Dy(),K_(),Cr(),Ia=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),Gf=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),n=Object.keys(t).sort();return r.length===n.length&&r.every((i,a)=>i===n[a]&&e[i]===t[i])},Ly=class{constructor(e){this.tensorManager=Uy(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,qp(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){Le("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){Le("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)Le("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(n=>n.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let n=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:n}),n}}else if(e===void 0){let r=this.mlContextCache.findIndex(n=>n.options===void 0&&n.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let n=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:n}),n}}let t=this.mlContextCache.findIndex(r=>Gf(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let n=this.mlContextCache.findIndex(i=>i.mlContext===t);n!==-1&&this.mlContextCache.splice(n,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){Le("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,n,i){let a=Ia.get(r);if(!a)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,a,n,i)}async createTemporaryTensor(e,t,r){Le("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let n=Ia.get(t);if(!n)throw new Error(`Unsupported ONNX data type: ${t}`);let i=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,i,n,r,!1);let a=this.temporarySessionTensorIds.get(e);return a?a.push(i):this.temporarySessionTensorIds.set(e,[i]),i}uploadTensor(e,t){if(!je().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");Le("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return Vp(r,t)}}registerMLTensor(e,t,r,n){let i=Ia.get(r);if(!i)throw new Error(`Unsupported ONNX data type: ${r}`);let a=this.tensorManager.registerTensor(e,t,i,n);return Le("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${i}, dimensions: ${n}} -> {tensorId: ${a}}`),a}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let n=Ia.get(vn(t)),i=this.mlOpSupportLimitsBySessionId.get(e);return typeof n>"u"?!1:r?!!(i!=null&&i.input.dataTypes.includes(n)):!!(i!=null&&i.output.dataTypes.includes(n))}flush(){}}}),Fp=Y(()=>{"use strict"}),ed,po,co,qf,Vf,td,jd,Ff,Py,Y_=Y(()=>{"use strict";Cr(),Fp(),ed=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),po=[],co=e=>Math.ceil(Number(e)/16)*16,qf=e=>{for(let t=0;t<po.length;t++){let r=po[t];if(e<=r)return r}return Math.ceil(e/16)*16},Vf=1,td=()=>Vf++,jd=async(e,t,r,n)=>{let i=co(r),a=e.device.createBuffer({size:i,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let s=e.getCommandEncoder();e.endComputePass(),s.copyBufferToBuffer(t,0,a,0,i),e.flush(),await a.mapAsync(GPUMapMode.READ);let o=a.getMappedRange();if(n){let u=n();return u.set(new Uint8Array(o,0,r)),u}else return new Uint8Array(o.slice(0,r))}finally{a.destroy()}},Ff=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of ed)po.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let r=t.buffer,n=t.byteOffset,i=t.byteLength,a=co(i),s=this.storageCache.get(e);if(!s)throw new Error("gpu data for uploading does not exist");if(Number(s.originalSize)!==i)throw new Error(`inconsistent data size. gpu data size=${s.originalSize}, data size=${i}`);if(a===i&&n%4===0)this.backend.device.queue.writeBuffer(s.gpuData.buffer,0,r,n,i);else{let o=new Uint8Array(a);o.set(t),this.backend.device.queue.writeBuffer(s.gpuData.buffer,0,o,0,a)}Le("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let n=this.storageCache.get(t);if(!n)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==n.originalSize)throw new Error("inconsistent source and destination gpu data size");let i=co(r.originalSize),a=this.backend.getCommandEncoder();this.backend.endComputePass(),a.copyBufferToBuffer(r.gpuData.buffer,0,n.gpuData.buffer,0,i)}registerExternalBuffer(e,t,r){let n;if(r){if(n=r[0],e===r[1])return Le("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${n}, buffer is the same, skip.`),n;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else n=td();return this.storageCache.set(n,{gpuData:{id:n,type:0,buffer:e},originalSize:t}),Le("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${n}, registered.`),n}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),Le("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=qf(e),n,i=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,a=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(i||a){let o=(i?this.freeBuffers:this.freeUniformBuffers).get(r);o?o.length>0?n=o.pop():n=this.backend.device.createBuffer({size:r,usage:t}):n=this.backend.device.createBuffer({size:r,usage:t})}else n=this.backend.device.createBuffer({size:r,usage:t});let s={id:td(),type:0,buffer:n};return this.storageCache.set(s.id,{gpuData:s,originalSize:Number(e)}),Le("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${s.id}`),s}get(e){var t;return(t=this.storageCache.get(e))==null?void 0:t.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,r=this.storageCache.get(t);if(!r){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return Le("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(r.gpuData.buffer),r.originalSize}async download(e,t){let r=this.storageCache.get(Number(e));if(!r)throw new Error("data does not exist");await jd(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=ed.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(Le("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(r=>{r.gpuData.buffer.destroy()}),this.storageCache=new Map)}},Py=(...e)=>new Ff(...e)}),Hf,qe,et=Y(()=>{"use strict";Hf=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},qe=e=>new Hf(e)}),ai,fo,ct,pt,ce,Je,Kd,ti,Ur,pe,Ca,K,de,Wy,Hp,jf,Gy,Te=Y(()=>{"use strict";ge(),$e(),ai=64,fo=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},ct=(e,t=1)=>{let r=fo(e,t);return typeof r=="string"?r:r[0]},pt=(e,t=1)=>{let r=fo(e,t);return typeof r=="string"?r:r[1]},ce=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:F.computeStrides(r)})}),t},Je=e=>e%4===0?4:e%2===0?2:1,Kd=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,ti=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,Ur=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,pe=(e,t,r,n)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?n==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:n==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,Ca=(e,t,r,n,i)=>{let a=typeof r=="number",s=a?r:r.length,o=[...new Array(s).keys()],u=s<2?"u32":s<=4?`vec${s}<u32>`:`array<u32, ${s}>`,p=fo(t,i),f=typeof p=="string"?p:p[1],m=typeof p=="string"?p:p[0],g={indices:u,value:f,storage:m,tensor:t},v=W=>typeof W=="string"?W:`${W}u`,_={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},E=a?"uniforms.":"",A=`${E}${e}_shape`,T=`${E}${e}_strides`,x="";for(let W=0;W<s-1;W++)x+=`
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
  }`,B=W=>(_.offsetToIndices=!0,s<2?W:`o2i_${e}(${W})`),R=[];if(s>=2)for(let W=s-1;W>=0;W--)R.push(`${pe(T,W,s)} * (indices[${W}])`);let D=s<2?"":`
  fn i2o_${e}(indices: ${g.indices}) -> u32 {
    return ${R.join("+")};
  }`,S=W=>(_.indicesToOffset=!0,s<2?W:`i2o_${e}(${W})`),k=(...W)=>s===0?"0u":`${g.indices}(${W.map(v).join(",")})`,G=(W,re)=>s<2?`${W}`:`${pe(W,re,s)}`,j=(W,re,oe)=>s<2?`${W}=${oe};`:`${pe(W,re,s)}=${oe};`,J={},Q=(W,re)=>{_.broadcastedIndicesToOffset=!0;let oe=`${re.name}broadcastedIndicesTo${e}Offset`;if(oe in J)return`${oe}(${W})`;let Z=[];for(let Ae=s-1;Ae>=0;Ae--){let ve=re.indicesGet("outputIndices",Ae+re.rank-s);Z.push(`${G(T,Ae)} * (${ve} % ${G(A,Ae)})`)}return J[oe]=`fn ${oe}(outputIndices: ${re.type.indices}) -> u32 {
             return ${Z.length>0?Z.join("+"):"0u"};
           }`,`${oe}(${W})`},V=(W,re)=>(()=>{if(g.storage===g.value)return`${e}[${W}]=${re};`;if(g.storage==="vec2<u32>"&&g.value==="i32")return`${e}[${W}]=vec2<u32>(u32(${re}), select(0u, 0xFFFFFFFFu, ${re} < 0));`;if(g.storage==="vec2<u32>"&&g.value==="u32")return`${e}[${W}]=vec2<u32>(u32(${re}), 0u);`;if(g.storage==="u32"&&g.value==="vec4<bool>")return`${e}[${W}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${re}));`;throw new Error(`not supported combination of storage type ${g.storage} and value type ${g.value} yet`)})(),N=W=>(()=>{if(g.storage===g.value)return`${e}[${W}]`;if(g.storage==="vec2<u32>"&&g.value==="i32")return`i32(${e}[${W}].x)`;if(g.storage==="vec2<u32>"&&g.value==="u32")return`u32(${e}[${W}].x)`;if(g.storage==="u32"&&g.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${W}] & 0xFFu), bool(${e}[${W}] & 0xFF00u), bool(${e}[${W}] & 0xFF0000u), bool(${e}[${W}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${g.storage} and value type ${g.value} yet`)})(),se=s<2?"":`
  fn get_${e}ByIndices(indices: ${g.indices}) -> ${f} {
    return ${N(`i2o_${e}(indices)`)};
  }`,ue=s<2?"":(()=>{let W=o.map(oe=>`d${oe}: u32`).join(", "),re=o.map(oe=>`d${oe}`).join(", ");return`
  fn get_${e}(${W}) -> ${f} {
    return get_${e}ByIndices(${k(re)});
  }`})(),le=(...W)=>{if(W.length!==s)throw new Error(`indices length must be ${s}`);let re=W.map(v).join(",");return s===0?N("0u"):s===1?N(re[0]):(_.get=!0,_.getByIndices=!0,_.indicesToOffset=!0,`get_${e}(${re})`)},ne=W=>s<2?N(W):(_.getByIndices=!0,_.indicesToOffset=!0,`get_${e}ByIndices(${W})`),ie=s<2?"":`
  fn set_${e}ByIndices(indices: ${g.indices}, value: ${f}) {
    ${V(`i2o_${e}(indices)`,"value")}
  }`,Pe=s<2?"":(()=>{let W=o.map(oe=>`d${oe}: u32`).join(", "),re=o.map(oe=>`d${oe}`).join(", ");return`
  fn set_${e}(${W}, value: ${f}) {
    set_${e}ByIndices(${k(re)}, value);
  }`})();return{impl:()=>{let W=[],re=!1;return _.offsetToIndices&&(W.push(O),re=!0),_.indicesToOffset&&(W.push(D),re=!0),_.broadcastedIndicesToOffset&&(Object.values(J).forEach(oe=>W.push(oe)),re=!0),_.set&&(W.push(Pe),re=!0),_.setByIndices&&(W.push(ie),re=!0),_.get&&(W.push(ue),re=!0),_.getByIndices&&(W.push(se),re=!0),!a&&re&&W.unshift(`const ${A} = ${g.indices}(${r.join(",")});`,`const ${T} = ${g.indices}(${F.computeStrides(r).join(",")});`),W.join(`
`)},type:g,offsetToIndices:B,indicesToOffset:S,broadcastedIndicesToOffset:Q,indices:k,indicesGet:G,indicesSet:j,set:(...W)=>{if(W.length!==s+1)throw new Error(`indices length must be ${s}`);let re=W[s];if(typeof re!="string")throw new Error("value must be string");let oe=W.slice(0,s).map(v).join(",");return s===0?V("0u",re):s===1?V(oe[0],re):(_.set=!0,_.setByIndices=!0,_.indicesToOffset=!0,`set_${e}(${oe}, ${re})`)},setByOffset:V,setByIndices:(W,re)=>s<2?V(W,re):(_.setByIndices=!0,_.indicesToOffset=!0,`set_${e}ByIndices(${W}, ${re});`),get:le,getByOffset:N,getByIndices:ne,usage:n,name:e,strides:T,shape:A,rank:s}},K=(e,t,r,n=1)=>Ca(e,t,r,"input",n),de=(e,t,r,n=1)=>Ca(e,t,r,"output",n),Wy=(e,t,r)=>Ca(e,t,r,"atomicOutput",1),Hp=(e,t,r,n=1)=>Ca(e,t,r,"internal",n),jf=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=ai){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],n=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||n>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${n}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*n>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${n}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let i=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,a=i?`@builtin(global_invocation_id) global_id : vec3<u32>,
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
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},Gy=(e,t)=>new jf(e,t)}),Kf,rd,Zf,Yf,Qf,Xf,Pt,qy,Vy,Wr=Y(()=>{"use strict";ge(),$e(),et(),Te(),Kf=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},rd=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),Zf=(e,t)=>F.sortBasedOnPerm(e,rd(e.length,t)),Yf=(e,t,r,n)=>{let i=`fn perm(i: ${n.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let a=0;a<t;++a)i+=`a[${e[a]}]=i[${a}];`;return i+="return a;}"},Qf=(e,t)=>{let r=[],n=[];for(let i=0;i<e.length;++i)e[i]!==1&&r.push(e[i]),e[t[i]]!==1&&n.push(t[i]);return{newShape:r,newPerm:n}},Xf=(e,t)=>{let r=0;for(let n=0;n<e.length;++n)if(t[e[n]]!==1){if(e[n]<r)return!1;r=e[n]}return!0},Pt=(e,t)=>{let r=e.dataType,n=e.dims.length,i=rd(n,t),a=Zf(e.dims,i),s=e.dims,o=a,u=n<2||Xf(i,e.dims),p;if(u)return p=_=>{let E=K("input",r,s,4),A=de("output",r,o,4);return`
  ${_.registerUniform("output_size","u32").declareVariables(E,A)}
  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let _=F.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(_/64/4)},programUniforms:[{type:12,data:Math.ceil(_/4)}]}},getShaderSource:p};let{newShape:f,newPerm:m}=Qf(e.dims,i),g=F.areEqual(m,[2,3,1]),v=F.areEqual(m,[3,1,2]);if(f.length===2||g||v){s=g?[f[0],f[1]*f[2]]:v?[f[0]*f[1],f[2]]:f,o=[s[1],s[0]];let _=16;return p=E=>{let A=K("a",r,s.length),T=de("output",r,o.length);return`
  ${E.registerUniform("output_size","u32").declareVariables(A,T)}
  var<workgroup> tile : array<array<${T.type.value}, ${_+1}>, ${_}>;
  ${E.mainStart([_,_,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${_} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${_}u + local_id.x;
    let input_row = workgroup_id_x * ${_}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${A.getByIndices(`${A.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${_}u + local_id.x;
    let output_row = workgroup_id_y * ${_}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${T.setByIndices(`${T.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let E=F.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(o[1]/_),y:Math.ceil(o[0]/_)},programUniforms:[{type:12,data:E},...ce(s,o)]}},getShaderSource:p}}return p=_=>{let E=K("a",r,s.length),A=de("output",r,o.length);return`
  ${_.registerUniform("output_size","u32").declareVariables(E,A)}

  ${Yf(i,n,E,A)}

  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${A.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${A.setByOffset("global_idx",E.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let _=F.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:[{type:12,data:_},...ce(s,o)]}},getShaderSource:p}},qy=(e,t)=>{Kf(e.inputs,t.perm),e.compute(Pt(e.inputs[0],t.perm))},Vy=e=>qe({perm:e.perm})}),Jf,eh,th,rh,nh,ih,ah,sh,oh,uh,Yt,Fy,Hy,jy,Ky,Zy,Yy,Qy,Xy,Jy,ew,Q_=Y(()=>{"use strict";ge(),$e(),Te(),jp(),Wr(),Jf={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},eh={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},th={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},rh={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},nh=(e,t)=>{let r=[];for(let n=t-e;n<t;++n)r.push(n);return r},ih=(e,t)=>{let r=[],n=e.length;for(let a=0;a<n;a++)t.indexOf(a)===-1&&r.push(e[a]);let i=t.map(a=>e[a]);return[r,i]},ah=(e,t)=>{let r=e.length+t.length,n=[],i=0;for(let a=0;a<r;a++)t.indexOf(a)===-1?n.push(e[i++]):n.push(1);return n},sh=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},oh=(e,t)=>{let r=[];if(!sh(e,t)){for(let n=0;n<t;++n)e.indexOf(n)===-1&&r.push(n);e.forEach(n=>r.push(n))}return r},uh=(e,t,r,n,i,a,s)=>{let o=r[0].dims,u=F.size(a),p=F.size(s),f=K("_A",r[0].dataType,o),m=de("output",i,a),g=64;u===1&&(g=256);let v=`
          var<workgroup> aBestValues : array<f32, ${g}>;
       `,_=E=>`
        ${E.registerUniform("reduceSize","u32").declareVariables(f,m)}
        ${v}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${E.mainStart(g)}

          let outputIndex = global_idx / ${g};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${th[n]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${g}) {
           let candidate = f32(${f.getByOffset("offset + k")});
           bestValue = ${Jf[n]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${g}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${eh[n]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${m.setByOffset("outputIndex",`${n==="mean"?`${m.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${m.type.storage}(${rh[n]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${g}`,inputDependencies:["type"]},getShaderSource:_,getRunData:()=>({outputs:[{dims:a,dataType:i}],dispatchGroup:{x:u},programUniforms:[{type:12,data:p}]})}},Yt=(e,t,r,n)=>{let i=e.inputs.length===1?r:Zd(e.inputs,r),a=i.axes;a.length===0&&!i.noopWithEmptyAxes&&(a=e.inputs[0].dims.map((v,_)=>_));let s=F.normalizeAxes(a,e.inputs[0].dims.length),o=s,u=e.inputs[0],p=oh(o,e.inputs[0].dims.length);p.length>0&&(u=e.compute(Pt(e.inputs[0],p),{inputs:[0],outputs:[-1]})[0],o=nh(o.length,u.dims.length));let[f,m]=ih(u.dims,o),g=f;i.keepDims&&(g=ah(f,s)),e.compute(uh(t,i.cacheKey,[u],n,e.inputs[0].dataType,g,m),{inputs:[u]})},Fy=(e,t)=>{Yt(e,"ReduceMeanShared",t,"mean")},Hy=(e,t)=>{Yt(e,"ReduceL1Shared",t,"l1")},jy=(e,t)=>{Yt(e,"ReduceL2Shared",t,"l2")},Ky=(e,t)=>{Yt(e,"ReduceLogSumExpShared",t,"logSumExp")},Zy=(e,t)=>{Yt(e,"ReduceMaxShared",t,"max")},Yy=(e,t)=>{Yt(e,"ReduceMinShared",t,"min")},Qy=(e,t)=>{Yt(e,"ReduceProdShared",t,"prod")},Xy=(e,t)=>{Yt(e,"ReduceSumShared",t,"sum")},Jy=(e,t)=>{Yt(e,"ReduceSumSquareShared",t,"sumSquare")},ew=(e,t)=>{Yt(e,"ReduceLogSumShared",t,"logSum")}}),Qt,lh,Ro,Zd,Xt,dh,ph,ch,fh,hh,mh,gh,yh,wh,bh,Jt,tw,rw,nw,iw,aw,sw,ow,uw,lw,dw,jp=Y(()=>{"use strict";ge(),$e(),et(),Te(),Q_(),Qt=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},lh=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],Ro=(e,t,r,n,i,a,s=!1,o=!1)=>{let u=[],p=r[0].dims,f=p.length,m=F.normalizeAxes(i,f),g=!o&&m.length===0;p.forEach((E,A)=>{g||m.indexOf(A)>=0?s&&u.push(1):u.push(E)});let v=u.length,_=F.size(u);return{name:e,shaderCache:t,getShaderSource:E=>{let A=[],T=K("_A",r[0].dataType,f),x=de("output",a,v),O=n(T,x,m),B=O[2];for(let R=0,D=0;R<f;R++)g||m.indexOf(R)>=0?(s&&D++,B=`for(var j${R}: u32 = 0; j${R} < ${p[R]}; j${R}++) {
                  ${O[2].includes("last_index")?`let last_index = j${R};`:""}
                  ${T.indicesSet("input_indices",R,`j${R}`)}
                  ${B}
                }`):(A.push(`${T.indicesSet("input_indices",R,x.indicesGet("output_indices",D))};`),D++);return`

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
        }`},getRunData:()=>({outputs:[{dims:u,dataType:a}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:[{type:12,data:_},...ce(p,u)]})}},Zd=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(n=>r.push(Number(n))),qe({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},Xt=(e,t,r,n)=>{let i=e.inputs,a=i.length===1?r:Zd(i,r);e.compute(Ro(t,{hint:a.cacheKey,inputDependencies:["rank"]},[i[0]],a.noopWithEmptyAxes&&a.axes.length===0?lh:n,a.axes,i[0].dataType,a.keepDims,a.noopWithEmptyAxes),{inputs:[0]})},dh=(e,t)=>{Qt(e.inputs),Xt(e,"ReduceLogSum",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},ph=(e,t)=>{Qt(e.inputs),Xt(e,"ReduceL1",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},ch=(e,t)=>{Qt(e.inputs),Xt(e,"ReduceL2",t,(r,n)=>[`var t = ${n.type.value}(0); var value = ${n.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},fh=(e,t)=>{Qt(e.inputs),Xt(e,"ReduceLogSumExp",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},hh=(e,t)=>{Qt(e.inputs),Xt(e,"ReduceMax",t,(r,n,i)=>{let a=[];for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&a.push(r.indicesSet("input_indices",s,0));return[`${a.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},mh=(e,t)=>{Qt(e.inputs),Xt(e,"ReduceMean",t,(r,n,i)=>{let a=1;for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&(a*=e.inputs[0].dims[s]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${n.type.value}(sum / ${a});`]})},gh=(e,t)=>{Qt(e.inputs),Xt(e,"ReduceMin",t,(r,n,i)=>{let a=[];for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&a.push(`input_indices[${s}] = 0;`);return[`${a.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},yh=(e,t)=>{Qt(e.inputs),Xt(e,"ReduceProd",t,(r,n)=>[`var value = ${n.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},wh=(e,t)=>{Qt(e.inputs),Xt(e,"ReduceSum",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},bh=(e,t)=>{Qt(e.inputs),Xt(e,"ReduceSumSquare",t,(r,n)=>[`var t = ${n.type.value}(0); var value = ${n.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},Jt=(e,t,r)=>{if(t.length===0)return r;let n=1,i=1;for(let a=0;a<t.length;a++)t.indexOf(a)===-1?n*=e[a]:i*=e[a];return i<32&&n>1024},tw=(e,t)=>{Jt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?mh(e,t):Fy(e,t)},rw=(e,t)=>{Jt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ph(e,t):Hy(e,t)},nw=(e,t)=>{Jt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ch(e,t):jy(e,t)},iw=(e,t)=>{Jt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?fh(e,t):Ky(e,t)},aw=(e,t)=>{Jt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?hh(e,t):Zy(e,t)},sw=(e,t)=>{Jt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?gh(e,t):Yy(e,t)},ow=(e,t)=>{Jt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?yh(e,t):Qy(e,t)},uw=(e,t)=>{Jt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?wh(e,t):Xy(e,t)},lw=(e,t)=>{Jt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?bh(e,t):Jy(e,t)},dw=(e,t)=>{Jt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?dh(e,t):ew(e,t)}}),nd,pw,cw,Yd,X_=Y(()=>{"use strict";ge(),et(),jp(),nd=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},pw=(e,t)=>{nd(e.inputs);let r=(n,i,a)=>{let s=[];for(let o=0;o<n.rank;o++)(a.indexOf(o)>=0||a.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${n.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${n.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",i.setByOffset("global_idx","best_index")]};e.compute(Ro("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},cw=(e,t)=>{nd(e.inputs);let r=(n,i,a)=>{let s=[];for(let o=0;o<n.rank;o++)(a.indexOf(o)>=0||a.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${n.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${n.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",i.setByOffset("global_idx","best_index")]};e.compute(Ro("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},Yd=e=>qe(e)}),vh,ho,_h,$h,xh,Fa,Th,fw,Kp=Y(()=>{"use strict";ge(),$e(),Fp(),Te(),vh=(e,t)=>{let r=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5];if(s&&o)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let u=r.dims[0],p=r.dims[1],f=r.dims[2];if(i.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(n.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(n.dims[0]!==f)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(i.dims[0]!==n.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let m=i.dims[0]/3,g=m,v=g;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let O of t.qkvHiddenSizes)if(O%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");m=t.qkvHiddenSizes[0],g=t.qkvHiddenSizes[1],v=t.qkvHiddenSizes[2]}let _=p;if(m!==g)throw new Error("qkv_hidden_sizes first element should be same as the second");if(i.dims[0]!==m+g+v)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let E=0;if(s){if(g!==v)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(s.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(s.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(s.dims[1]!==u)throw new Error('Input "past" second dimension must be batch_size');if(s.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(s.dims[4]!==g/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(E=s.dims[3])}let A=_+E,T=-1,x=0;if(a)throw new Error("Mask not supported");if(s)throw new Error("past is not supported");if(o){if(o.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(o.dims[0]!==u||o.dims[1]!==t.numHeads||o.dims[2]!==p||o.dims[3]!==A)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:u,sequenceLength:p,pastSequenceLength:E,kvSequenceLength:_,totalSequenceLength:A,maxSequenceLength:T,inputHiddenSize:f,hiddenSize:m,vHiddenSize:v,headSize:Math.floor(m/t.numHeads),vHeadSize:Math.floor(v/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:x,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},ho=(e,t,r)=>t&&e?`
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
    `,_h=(e,t,r,n,i,a,s,o)=>{let u=Je(s?1:a),p=64,f=a/u;f<p&&(p=32);let m=Math.ceil(a/u/p),g=[{type:12,data:t},{type:12,data:r},{type:12,data:n},{type:12,data:i},{type:12,data:f},{type:12,data:m}],v=ct(e.dataType,u),_=pt(1,u),E=["type"];s&&E.push("type"),o&&E.push("type");let A=T=>{let x=de("x",e.dataType,e.dims,u),O=[x],B=s?K("seq_lens",s.dataType,s.dims):void 0;B&&O.push(B);let R=o?K("total_sequence_length_input",o.dataType,o.dims):void 0;R&&O.push(R);let D=pt(e.dataType),S=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${p}>;
  var<workgroup> thread_sum: array<f32, ${p}>;
  ${T.registerUniforms(S).declareVariables(...O)}
  ${T.mainStart([p,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${ho(B,R,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${p}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${s?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${_}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${_}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(u){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${p}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${_}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${_}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(u){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${p}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${x.type.value}(${D}(1.0) / ${D}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${_}(x[offset + i]);
        x[offset + i] = ${x.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${s?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${x.type.value}(${D}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${p};${v};${u}`,inputDependencies:E},getShaderSource:A,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:i,z:t*r},programUniforms:g})}},$h=(e,t,r,n,i,a,s,o,u)=>{let p=s+a.kvSequenceLength,f=[a.batchSize,a.numHeads,a.sequenceLength,p],m=e>1&&n,g=a.kvNumHeads?a.kvNumHeads:a.numHeads,v=m?[a.batchSize,g,p,a.headSize]:void 0,_=a.nReps?a.nReps:1,E=a.scale===0?1/Math.sqrt(a.headSize):a.scale,A=Je(a.headSize),T=a.headSize/A,x=12,O={x:Math.ceil(p/x),y:Math.ceil(a.sequenceLength/x),z:a.batchSize*a.numHeads},B=[{type:12,data:a.sequenceLength},{type:12,data:T},{type:12,data:p},{type:12,data:a.numHeads},{type:12,data:a.headSize},{type:1,data:E},{type:12,data:s},{type:12,data:a.kvSequenceLength},{type:12,data:_}],R=m&&n&&F.size(n.dims)>0,D=["type","type"];R&&D.push("type"),i&&D.push("type"),o&&D.push("type"),u&&D.push("type");let S=[{dims:f,dataType:t.dataType,gpuDataType:0}];m&&S.push({dims:v,dataType:t.dataType,gpuDataType:0});let k=G=>{let j=K("q",t.dataType,t.dims,A),J=K("key",r.dataType,r.dims,A),Q=[j,J];if(R){let ie=K("past_key",n.dataType,n.dims,A);Q.push(ie)}i&&Q.push(K("attention_bias",i.dataType,i.dims));let V=o?K("seq_lens",o.dataType,o.dims):void 0;V&&Q.push(V);let N=u?K("total_sequence_length_input",u.dataType,u.dims):void 0;N&&Q.push(N);let se=de("output",t.dataType,f),ue=[se];m&&ue.push(de("present_key",t.dataType,v,A));let le=pt(1,A),ne=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${x}u;

  var<workgroup> tileQ: array<${j.type.storage}, ${x*x}>;
  var<workgroup> tileK: array<${j.type.storage}, ${x*x}>;
  ${G.registerUniforms(ne).declareVariables(...Q,...ue)}
  ${G.mainStart([x,x,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${_===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${_===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${ho(V,N,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${R&&m?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${m?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${le}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${R&&m?`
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
        output[outputIdx] = ${se.type.value} (sum * uniforms.alpha) + ${i?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${A};${i!==void 0};${n!==void 0};${e}`,inputDependencies:D},getRunData:()=>({outputs:S,dispatchGroup:O,programUniforms:B}),getShaderSource:k}},xh=(e,t,r,n,i,a,s=void 0,o=void 0)=>{let u=a+i.kvSequenceLength,p=i.nReps?i.nReps:1,f=i.vHiddenSize*p,m=e>1&&n,g=i.kvNumHeads?i.kvNumHeads:i.numHeads,v=m?[i.batchSize,g,u,i.headSize]:void 0,_=[i.batchSize,i.sequenceLength,f],E=12,A={x:Math.ceil(i.vHeadSize/E),y:Math.ceil(i.sequenceLength/E),z:i.batchSize*i.numHeads},T=[{type:12,data:i.sequenceLength},{type:12,data:u},{type:12,data:i.vHeadSize},{type:12,data:i.numHeads},{type:12,data:i.headSize},{type:12,data:f},{type:12,data:a},{type:12,data:i.kvSequenceLength},{type:12,data:p}],x=m&&n&&F.size(n.dims)>0,O=["type","type"];x&&O.push("type"),s&&O.push("type"),o&&O.push("type");let B=[{dims:_,dataType:t.dataType,gpuDataType:0}];m&&B.push({dims:v,dataType:t.dataType,gpuDataType:0});let R=D=>{let S=K("probs",t.dataType,t.dims),k=K("v",r.dataType,r.dims),G=[S,k];x&&G.push(K("past_value",n.dataType,n.dims));let j=s?K("seq_lens",s.dataType,s.dims):void 0;s&&G.push(j);let J=o?K("total_sequence_length_input",o.dataType,o.dims):void 0;o&&G.push(J);let Q=[de("output",t.dataType,_)];m&&Q.push(de("present_value",t.dataType,v));let V=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${E}u;
  var<workgroup> tileQ: array<${S.type.value}, ${E*E}>;
  var<workgroup> tileV: array<${S.type.value}, ${E*E}>;
  ${D.registerUniforms(V).declareVariables(...G,...Q)}
  ${D.mainStart([E,E,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${p===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${p===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${ho(j,J,!0)}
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
  }`};return{name:"AttentionScore",shaderCache:{hint:`${n!==void 0};${e}`,inputDependencies:O},getRunData:()=>({outputs:B,dispatchGroup:A,programUniforms:T}),getShaderSource:R}},Fa=(e,t,r,n,i,a,s,o,u,p,f=void 0,m=void 0)=>{let g=Math.min(e.outputCount,1+(s?1:0)+(o?1:0)),v=g>1?s:void 0,_=g>1?o:void 0,E=g>1?p.pastSequenceLength:0,A=E+p.kvSequenceLength,T=u&&F.size(u.dims)>0?u:void 0,x=[t,r];v&&F.size(v.dims)>0&&x.push(v),T&&x.push(T),f&&x.push(f),m&&x.push(m);let O=e.compute($h(g,t,r,v,T,p,E,f,m),{inputs:x,outputs:g>1?[-1,1]:[-1]})[0];e.compute(_h(O,p.batchSize,p.numHeads,E,p.sequenceLength,A,f,m),{inputs:f&&m?[O,f,m]:[O],outputs:[]});let B=[O,n];_&&F.size(_.dims)>0&&B.push(_),f&&B.push(f),m&&B.push(m),e.compute(xh(g,O,n,_,p,E,f,m),{inputs:B,outputs:g>1?[0,2]:[0]})},Th=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],n=t.sequenceLength,i=t.inputHiddenSize,a=t.headSize,s=12,o={x:Math.ceil(t.headSize/s),y:Math.ceil(t.sequenceLength/s),z:t.batchSize*t.numHeads},u=[e.inputs[0],e.inputs[1],e.inputs[2]],p=[{type:12,data:n},{type:12,data:i},{type:12,data:a},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],f=m=>{let g=de("output_q",u[0].dataType,r),v=de("output_k",u[0].dataType,r),_=de("output_v",u[0].dataType,r),E=K("input",u[0].dataType,u[0].dims),A=K("weight",u[1].dataType,u[1].dims),T=K("bias",u[2].dataType,u[2].dims),x=E.type.storage,O=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${s}u;
  var<workgroup> tileInput: array<${x}, ${s*s}>;
  var<workgroup> tileWeightQ: array<${x}, ${s*s}>;
  var<workgroup> tileWeightK: array<${x}, ${s*s}>;
  var<workgroup> tileWeightV: array<${x}, ${s*s}>;
  ${m.registerUniforms(O).declareVariables(E,A,T,g,v,_)}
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
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:o,programUniforms:p}),getShaderSource:f},{inputs:u,outputs:[-1,-1,-1]})},fw=(e,t)=>{let r=vh(e.inputs,t),[n,i,a]=Th(e,r);return Fa(e,n,i,a,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r)}}),Sh,Eh,kh,hw,J_=Y(()=>{"use strict";Wt(),ge(),$e(),et(),Te(),Sh=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(n,i,a)=>{let s=i.length;if(s!==n.length)throw new Error(`${a}: num dimensions != ${s}`);i.forEach((o,u)=>{if(o!==n[u])throw new Error(`${a}: dim[${u}] do not match`)})};if(e[0].dims.length>1){let n=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,n,"Invalid input scale"),r(e[2].dims,n,"Invalid input B"),r(e[3].dims,n,"Invalid input mean"),r(e[4].dims,n,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},Eh=(e,t)=>{let{epsilon:r,spatial:n,format:i}=t,a=e[0].dims,s=n?Je(a[a.length-1]):1,o=i==="NHWC"&&a.length>1?s:1,u=F.size(a)/s,p=n,f=p?a.length:a,m=K("x",e[0].dataType,e[0].dims,s),g=K("scale",e[1].dataType,e[1].dims,o),v=K("bias",e[2].dataType,e[2].dims,o),_=K("inputMean",e[3].dataType,e[3].dims,o),E=K("inputVar",e[4].dataType,e[4].dims,o),A=de("y",e[0].dataType,f,s),T=()=>{let O="";if(n)O=`let cOffset = ${a.length===1?"0u":i==="NHWC"?`outputIndices[${a.length-1}] / ${s}`:"outputIndices[1]"};`;else if(i==="NCHW")O=`
            ${A.indicesSet("outputIndices","0","0")}
            let cOffset = ${A.indicesToOffset("outputIndices")};`;else{O=`var cIndices = ${g.type.indices}(0);
                       cIndices[0] = outputIndices[${a.length-1}];`;for(let B=1;B<g.rank;B++)O+=`cIndices[${B}] = outputIndices[${B}];`;O+=`let cOffset = ${g.indicesToOffset("cIndices")};`}return O},x=O=>`
  const epsilon = ${r};
  ${O.registerUniform("outputSize","u32").declareVariables(m,g,v,_,E,A)}
  ${O.mainStart()}
  ${O.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${A.offsetToIndices(`global_idx * ${s}`)};
    ${T()}
    let scale = ${g.getByOffset("cOffset")};
    let bias = ${v.getByOffset("cOffset")};
    let inputMean = ${_.getByOffset("cOffset")};
    let inputVar = ${E.getByOffset("cOffset")};
    let x = ${m.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${A.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${n}_${s}`,inputDependencies:p?["rank","type","type","type","type"]:void 0},getShaderSource:x,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:p?[{type:12,data:u},...ce(a)]:[{type:12,data:u}]})}},kh=e=>qe(e),hw=(e,t)=>{let{inputs:r,outputCount:n}=e,i=kh({...t,outputCount:n});if(Ye.webgpu.validateInputContent&&Sh(r,i),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(Eh(r,i))}}),Ih,Ch,mw,e$=Y(()=>{"use strict";$e(),Te(),Ih=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Ch=e=>{let t=e[0].dims,r=e[0].dims[2],n=F.size(t)/4,i=e[0].dataType,a=K("input",i,t,4),s=K("bias",i,[r],4),o=K("residual",i,t,4),u=de("output",i,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(n/64)}}),getShaderSource:p=>`
  const channels = ${r}u / 4;
  ${p.declareVariables(a,s,o,u)}

  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes(n)}
    let value = ${a.getByOffset("global_idx")}
      + ${s.getByOffset("global_idx % channels")} + ${o.getByOffset("global_idx")};
    ${u.setByOffset("global_idx","value")}
  }`}},mw=e=>{Ih(e.inputs),e.compute(Ch(e.inputs))}}),Ah,We,gw,yw,ww,bw,vw,_w,$w,xw,Tw,Oh,Sw,Ew,kw,Iw,Pa,Cw,To,Aw,Ow,zw,Bw,Rw,Mw,Nw,Dw,Uw,Lw,Pw,Ww,Gw,qw,Vw,Fw,Hw,id,jw,Qd,Xd,Kw,Zw,Yw,zh,Bh,Qw,Zp=Y(()=>{"use strict";ge(),$e(),et(),Te(),Ah=(e,t,r,n,i,a,s)=>{let o=Math.ceil(t/4),u="";typeof i=="string"?u=`${i}(a)`:u=i("a");let p=K("inputData",r,[o],4),f=de("outputData",n,[o],4),m=[{name:"vec_size",type:"u32"}];return s&&m.push(...s),`
      ${e.registerUniforms(m).declareVariables(p,f)}

  ${a??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${p.getByOffset("global_idx")};
    ${f.setByOffset("global_idx",u)}
  }`},We=(e,t,r,n,i,a=e.dataType,s,o)=>{let u=[{type:12,data:Math.ceil(F.size(e.dims)/4)}];return s&&u.push(...s),{name:t,shaderCache:{hint:i,inputDependencies:["type"]},getShaderSource:p=>Ah(p,F.size(e.dims),e.dataType,a,r,n,o),getRunData:p=>({outputs:[{dims:e.dims,dataType:a}],dispatchGroup:{x:Math.ceil(F.size(p[0].dims)/64/4)},programUniforms:u})}},gw=e=>{e.compute(We(e.inputs[0],"Abs","abs"))},yw=e=>{e.compute(We(e.inputs[0],"Acos","acos"))},ww=e=>{e.compute(We(e.inputs[0],"Acosh","acosh"))},bw=e=>{e.compute(We(e.inputs[0],"Asin","asin"))},vw=e=>{e.compute(We(e.inputs[0],"Asinh","asinh"))},_w=e=>{e.compute(We(e.inputs[0],"Atan","atan"))},$w=e=>{e.compute(We(e.inputs[0],"Atanh","atanh"))},xw=e=>qe(e),Tw=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(We(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},Oh=e=>{let t,r,n=e.length>=2&&e[1].data!==0,i=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=n?e[1].getFloat32Array()[0]:-34028234663852886e22,r=i?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=n?e[1].getUint16Array()[0]:64511,r=i?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return qe({min:t,max:r})},Sw=(e,t)=>{let r=t||Oh(e.inputs),n=pt(e.inputs[0].dataType);e.compute(We(e.inputs[0],"Clip",i=>`clamp(${i}, vec4<${n}>(uniforms.min), vec4<${n}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:n},{name:"max",type:n}]),{inputs:[0]})},Ew=e=>{e.compute(We(e.inputs[0],"Ceil","ceil"))},kw=e=>{e.compute(We(e.inputs[0],"Cos","cos"))},Iw=e=>{e.compute(We(e.inputs[0],"Cosh","cosh"))},Pa=e=>qe(e),Cw=(e,t)=>{let r=pt(e.inputs[0].dataType);e.compute(We(e.inputs[0],"Elu",n=>`elu_vf32(${n})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},To=(e="f32")=>`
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
}`,Aw=e=>{let t=pt(e.inputs[0].dataType);e.compute(We(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,To(t)))},Ow=e=>{e.compute(We(e.inputs[0],"Exp","exp"))},zw=e=>{e.compute(We(e.inputs[0],"Floor","floor"))},Bw=e=>{let t=pt(e.inputs[0].dataType);e.compute(We(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,To(t)))},Rw=(e,t)=>{let r=pt(e.inputs[0].dataType);e.compute(We(e.inputs[0],"LeakyRelu",n=>`select(leaky_relu_alpha_ * ${n}, ${n}, ${n} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},Mw=e=>{e.compute(We(e.inputs[0],"Not",t=>`!${t}`))},Nw=e=>{e.compute(We(e.inputs[0],"Neg",t=>`-${t}`))},Dw=e=>{e.compute(We(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},Uw=e=>{let t=pt(e.inputs[0].dataType);e.compute(We(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},Lw=e=>{e.compute(We(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},Pw=e=>qe(e),Ww=(e,t)=>{let r=pt(e.inputs[0].dataType);e.compute(We(e.inputs[0],"HardSigmoid",n=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${n} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},Gw=e=>{let t=pt(e.inputs[0].dataType);e.compute(We(e.inputs[0],"HardSwish",r=>`${r} * max(vec4<${t}>(0.0), min(vec4<${t}>(1.0), vec4<${t}>(${t}(1.0 / 6.0)) * ${r} + vec4<${t}>(0.5)))`))},qw=e=>{e.compute(We(e.inputs[0],"Sin","sin"))},Vw=e=>{e.compute(We(e.inputs[0],"Sinh","sinh"))},Fw=e=>{e.compute(We(e.inputs[0],"Sqrt","sqrt"))},Hw=e=>{e.compute(We(e.inputs[0],"Tan","tan"))},id=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,jw=e=>{e.compute(We(e.inputs[0],"Tanh",id))},Qd=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${id("v")};
}
`,Xd=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,Kw=e=>{let t=pt(e.inputs[0].dataType);e.compute(We(e.inputs[0],"FastGelu",Xd,Qd(t),void 0,e.inputs[0].dataType))},Zw=(e,t)=>{let r=pt(e.inputs[0].dataType);return e.compute(We(e.inputs[0],"ThresholdedRelu",n=>`select(vec4<${r}>(0.0), ${n}, ${n} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},Yw=e=>{e.compute(We(e.inputs[0],"Log","log"))},zh=(e,t)=>`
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
`,Bh=e=>`quick_gelu_impl(${e})`,Qw=(e,t)=>{let r=pt(e.inputs[0].dataType);e.compute(We(e.inputs[0],"QuickGelu",Bh,zh(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),Rh,Mh,Xw,t$=Y(()=>{"use strict";$e(),Te(),Zp(),Rh=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Mh=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=K("input",e[0].dataType,e[0].dims,4),n=K("bias",e[0].dataType,[e[0].dims[2]],4),i=de("output",e[0].dataType,t,4),a=F.size(t)/4,s=ct(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)}}),getShaderSource:o=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${o.declareVariables(r,n,i)}

  ${To(s)}

  ${o.mainStart()}
    ${o.guardAgainstOutOfBoundsWorkgroupSizes(a)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${i.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},Xw=e=>{Rh(e.inputs),e.compute(Mh(e.inputs))}}),Nh,Dh,er,Jw,eb,tb,rb,nb,ib,ab,sb,ob,ub,r$=Y(()=>{"use strict";ge(),$e(),Te(),Nh=(e,t,r,n,i,a,s,o,u,p,f,m)=>{let g,v;typeof o=="string"?g=v=(x,O)=>`${o}((${x}),(${O}))`:typeof o=="function"?g=v=o:(g=o.scalar,v=o.vector);let _=de("outputData",f,n.length,4),E=K("aData",u,t.length,4),A=K("bData",p,r.length,4),T;if(i)if(a){let x=F.size(t)===1,O=F.size(r)===1,B=t.length>0&&t[t.length-1]%4===0,R=r.length>0&&r[r.length-1]%4===0;x||O?T=_.setByOffset("global_idx",v(x?`${E.type.value}(${E.getByOffset("0")}.x)`:E.getByOffset("global_idx"),O?`${A.type.value}(${A.getByOffset("0")}.x)`:A.getByOffset("global_idx"))):T=`
            let outputIndices = ${_.offsetToIndices("global_idx * 4u")};
            let offsetA = ${E.broadcastedIndicesToOffset("outputIndices",_)};
            let offsetB = ${A.broadcastedIndicesToOffset("outputIndices",_)};
            ${_.setByOffset("global_idx",v(s||B?E.getByOffset("offsetA / 4u"):`${E.type.value}(${E.getByOffset("offsetA / 4u")}[offsetA % 4u])`,s||R?A.getByOffset("offsetB / 4u"):`${A.type.value}(${A.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else T=_.setByOffset("global_idx",v(E.getByOffset("global_idx"),A.getByOffset("global_idx")));else{if(!a)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let x=(O,B,R="")=>{let D=`aData[indexA${B}][componentA${B}]`,S=`bData[indexB${B}][componentB${B}]`;return`
            let outputIndices${B} = ${_.offsetToIndices(`global_idx * 4u + ${B}u`)};
            let offsetA${B} = ${E.broadcastedIndicesToOffset(`outputIndices${B}`,_)};
            let offsetB${B} = ${A.broadcastedIndicesToOffset(`outputIndices${B}`,_)};
            let indexA${B} = offsetA${B} / 4u;
            let indexB${B} = offsetB${B} / 4u;
            let componentA${B} = offsetA${B} % 4u;
            let componentB${B} = offsetB${B} % 4u;
            ${O}[${B}] = ${R}(${g(D,S)});
          `};f===9?T=`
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
        ${e.registerUniform("vec_size","u32").declareVariables(E,A,_)}

        ${m??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${T}
      }`},Dh=(e,t,r,n,i,a,s=r.dataType)=>{let o=r.dims.map(Number),u=n.dims.map(Number),p=!F.areEqual(o,u),f=o,m=F.size(o),g=!1,v=!1,_=[p];if(p){let E=ii.calcShape(o,u,!1);if(!E)throw new Error("Can't perform binary op on the given tensors");f=E.slice(),m=F.size(f);let A=F.size(o)===1,T=F.size(u)===1,x=o.length>0&&o[o.length-1]%4===0,O=u.length>0&&u[u.length-1]%4===0;_.push(A),_.push(T),_.push(x),_.push(O);let B=1;for(let R=1;R<f.length;R++){let D=o[o.length-R],S=u[u.length-R];if(D===S)B*=D;else break}B%4===0?(v=!0,g=!0):(A||T||x||O)&&(g=!0)}else g=!0;return _.push(g),{name:e,shaderCache:{hint:t+_.map(E=>E.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:E=>Nh(E,o,u,f,g,p,v,i,r.dataType,n.dataType,s,a),getRunData:()=>({outputs:[{dims:f,dataType:s}],dispatchGroup:{x:Math.ceil(m/64/4)},programUniforms:[{type:12,data:Math.ceil(F.size(f)/4)},...ce(o,u,f)]})}},er=(e,t,r,n,i,a)=>{e.compute(Dh(t,i??"",e.inputs[0],e.inputs[1],r,n,a))},Jw=e=>{er(e,"Add",(t,r)=>`${t}+${r}`)},eb=e=>{er(e,"Div",(t,r)=>`${t}/${r}`)},tb=e=>{er(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},rb=e=>{er(e,"Mul",(t,r)=>`${t}*${r}`)},nb=e=>{let t=K("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;er(e,"Pow",{scalar:(r,n)=>`pow_custom(${r},${n})`,vector:(r,n)=>`pow_vector_custom(${r},${n})`},`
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
      `)},ib=e=>{er(e,"Sub",(t,r)=>`${t}-${r}`)},ab=e=>{er(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},sb=e=>{er(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},ob=e=>{er(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},ub=e=>{er(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),Uh,Lh,lb,db,n$=Y(()=>{"use strict";ge(),$e(),et(),Te(),Uh=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,n=e[r],i=n.dataType,a=n.dims.length;e.forEach((s,o)=>{if(o!==r){if(s.dataType!==i)throw new Error("input tensors should be one type");if(s.dims.length!==a)throw new Error("input tensors should have the same shape");s.dims.forEach((u,p)=>{if(p!==t&&u!==n.dims[p])throw new Error("non concat dimensions must match")})}})},Lh=(e,t,r,n,i=0)=>{let a=e.reduce((T,x)=>T+F.size(x.dims),0),s=new Array(e.length),o=new Array(e.length),u=new Array(e.length),p=0,f=i,m=[],g=[],v=[{type:12,data:a}];for(let T=0;T<e.length;++T)s[T]=p,o[T]=f,p+=F.size(e[T].dims),f+=e[T].dims[t],g.push(e[T].dims.length),u[T]=K(`input${T}`,n,g[T]),m.push("rank"),v.push({type:12,data:s[T]}),v.push({type:12,data:o[T]});for(let T=0;T<e.length;++T)v.push(...ce(e[T].dims));v.push(...ce(r));let _=de("output",n,r.length),E=u.map((T,x)=>{let O=`
        let inputOffset = ${`global_idx - uniforms.inputOffset${x}`};
        var outputIndices = ${T.offsetToIndices("inputOffset")};
        ${_.indicesGet("outputIndices",t)} += uniforms.outputAxisOffset${x};
        ${_.setByIndices("outputIndices",T.getByOffset("inputOffset"))}`;return e.length===1?O:x===0?`if (inputIndex == 0u) {${O}}`:x===e.length-1?`else {${O}}`:`else if (inputIndex == ${x}u) {${O}}`}).join(`
`),A=T=>`

  ${(()=>{T.registerUniform("outputSize","u32");for(let x=0;x<e.length;x++)T.registerUniform(`inputOffset${x}`,"u32"),T.registerUniform(`outputAxisOffset${x}`,"u32");return T.declareVariables(...u,_)})()}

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
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:r,dataType:n}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:v}),getShaderSource:A}},lb=(e,t)=>{let r=e.inputs,n=r[0].dims,i=F.normalizeAxis(t.axis,n.length);Uh(r,i);let a=n.slice();a[i]=r.reduce((p,f)=>p+(f.dims.length>i?f.dims[i]:0),0);let s=r.filter(p=>F.size(p.dims)>0);if(s.length===0){e.output(0,a);return}let o=e.deviceLimits.maxStorageBuffersPerShaderStage-1,u=0;for(let p=0;p<s.length;p+=o){let f=s.slice(p,p+o);e.compute(Lh(f,i,a,r[0].dataType,u),{inputs:f,outputs:[0]}),u+=f.reduce((m,g)=>m+g.dims[i],0)}},db=e=>qe({axis:e.axis})}),kn,In,Cn,Yp,zn=Y(()=>{"use strict";ge(),$e(),kn=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},In=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},Cn=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},Yp=e=>{let t=(e==null?void 0:e.activation)||"";if(t==="HardSigmoid"){let[r,n]=(e==null?void 0:e.activation_params)||[.2,.5];return{activation:t,alpha:r,beta:n}}else if(t==="Clip"){let[r,n]=(e==null?void 0:e.activation_params)||[My,Ny];return{activation:t,clipMax:n,clipMin:r}}else if(t==="LeakyRelu"){let[r]=(e==null?void 0:e.activation_params)||[.01];return{activation:t,alpha:r}}return{activation:t}}}),gt,pb,Qp=Y(()=>{"use strict";gt=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},pb=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),cb,i$=Y(()=>{"use strict";cb=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),Ga,Xp,Jp=Y(()=>{"use strict";ge(),$e(),Te(),zn(),Ga=(e,t,r,n,i)=>{let a=n-r;return`
      ${Array.from({length:r}).map((s,o)=>`
      if (${pe(t.shape,o,t.rank)} != 1) {
        ${t.indicesSet(e,o,pe(i,o+a,n))}
      } else {
        ${t.indicesSet(e,o,0)}
      }`).join("")}
`},Xp=(e,t,r,n,i=!1,a)=>{let s=e[0].dims,o=e[1].dims,u=s[s.length-2],p=o[o.length-1],f=s[s.length-1],m=Je(p),g=Je(f),v=Je(u),_=F.size(r)/m/v,E=e.length>2,A=n?n.slice(0,-2):r.slice(0,-2),T=[F.size(A),u,p],x=[{type:12,data:_},{type:12,data:u},{type:12,data:p},{type:12,data:f}];In(t,x),x.push(...ce(A,s,o)),E&&x.push(...ce(e[2].dims)),x.push(...ce(T));let O=B=>{let R=Hp("batch_dims",e[0].dataType,A.length),D=K("a",e[0].dataType,s.length,g),S=K("b",e[1].dataType,o.length,m),k=de("output",e[0].dataType,T.length,m),G=ct(k.type.tensor),j=kn(t,k.type.value,G),J=[D,S],Q="";if(E){let se=i?m:1;J.push(K("bias",e[2].dataType,e[2].dims.length,se)),Q=`${i?`value += bias[col / ${se}];`:`value += ${k.type.value}(bias[row + i]);`}`}let V=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];Cn(t,V);let N=()=>{let se=`var a_data: ${D.type.value};`;for(let ue=0;ue<g;ue++)se+=`
              let b_data${ue} = b[(b_offset + (k + ${ue}) * uniforms.N + col) / ${m}];`;for(let ue=0;ue<v;ue++){se+=`a_data = a[(a_offset + (row + ${ue}) * uniforms.K + k) / ${g}];`;for(let le=0;le<g;le++)se+=`
            values[${ue}] = fma(${S.type.value}(a_data${g===1?"":`[${le}]`}), b_data${le}, values[${ue}]);
`}return se};return`
  ${B.registerUniforms(V).registerInternalVariables(R).declareVariables(...J,k)}
  ${B.mainStart()}
    ${B.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${m})) * ${m};
    var index1 = global_idx / (uniforms.N / ${m});
    let stride1 = uniforms.M / ${v};
    let row = (index1 % stride1) * ${v};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${R.offsetToIndices("batch")};`}

    var a_indices: ${D.type.indices};
    ${Ga("a_indices",D,D.rank-2,R.rank,"batch_indices")}
    ${D.indicesSet("a_indices",D.rank-2,0)}
    ${D.indicesSet("a_indices",D.rank-1,0)}
    let a_offset = ${D.indicesToOffset("a_indices")};

    var b_indices: ${S.type.indices};
    ${Ga("b_indices",S,S.rank-2,R.rank,"batch_indices")}
    ${S.indicesSet("b_indices",S.rank-2,0)}
    ${S.indicesSet("b_indices",S.rank-1,0)}
    let b_offset = ${S.indicesToOffset("b_indices")};
    var values: array<${k.type.value}, ${v}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${g}) {
      ${N()}
    }
    for (var i = 0u; i < ${v}u; i++) {
      var value = values[i];
      ${Q}
      ${j}
      let cur_indices = ${k.type.indices}(batch, row + i, col);
      let offset = ${k.indicesToOffset("cur_indices")};
      ${k.setByOffset(`offset / ${m}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${m};${g};${v};${i}`,inputDependencies:E?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:x}),getShaderSource:O}}}),Ph,Wh,Jd,ad,Gh,ep,qh,Mo,ec=Y(()=>{"use strict";ge(),$e(),Te(),zn(),Jp(),Qp(),Ph=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,Wh=(e,t)=>e?`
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
        }`,Jd=(e,t,r="f32",n,i=!1,a=32,s=!1,o=32)=>{let u=t[1]*e[1],p=t[0]*e[0],f=i?u:a,m=i?a:u,g=f/t[0],v=a/t[1];if(!((i&&g===4&&e[1]===4||!i&&(g===3||g===4))&&f%t[0]===0&&a%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${i} is true, innerElementSize ${g} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${g} must be 3 or 4.
  tileAWidth ${f} must be divisible by workgroupSize[0]${t[0]}. tileInner ${a} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${g}<${r}>, ${f/g}>, ${m}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${p/e[0]}>, ${a}>;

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
          ${Ph(i,n)}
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

          ${Wh(i,g)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},ad=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,Gh=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",ep=(e,t,r="f32",n,i=!1,a=32,s=!1,o=32,u=!1)=>{let p=e[1]*t[1],f=e[0]*t[0],m=i?p:a,g=i?a:p;if(!(g%t[1]===0&&m%t[0]===0&&a%t[1]===0))throw new Error(`tileAHight ${g} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${m} must be divisible by workgroupSize[0]${t[0]}, tileInner ${a} must be divisible by workgroupSize[1]${t[1]}`);let v=g/t[1],_=m/t[0],E=a/t[1],A=u?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${p};
    let globalColStart = i32(workgroupId.x) * ${f};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${g}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${m}; inputCol = inputCol + ${t[0]}) {
          ${ad(i,n)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${a}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${f}; inputCol = inputCol + ${t[0]}) {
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
let globalRowStart = i32(workgroupId.y) * ${p};

let tileRowA = i32(localId.y) * ${v};
let tileColA = i32(localId.x) * ${_};
let tileRowB = i32(localId.y) * ${E};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${v}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${_}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${ad(i,n)}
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
      ${Gh(i)}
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
  var<workgroup> mm_Bsub : array<array<${r}, ${f}>, ${a}>;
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
`},qh=(e,t,r,n,i=!1)=>{let[a,s,o,u]=n,p=ct(n[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${gt(e,p)} {
      var value = ${gt(e,p)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${s.type.indices};
        ${Ga("aIndices",s,s.rank-2,a.rank,"batchIndices")}
        ${s.indicesSet("aIndices",s.rank-2,"u32(row)")}
        ${s.indicesSet("aIndices",s.rank-1,"u32(colIn)")}
        value = ${s.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${gt(e,p)} {
      var value = ${gt(e,p)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${o.type.indices};
        ${Ga("bIndices",o,o.rank-2,a.rank,"batchIndices")}
        ${o.indicesSet("bIndices",o.rank-2,"u32(row)")}
        ${o.indicesSet("bIndices",o.rank-1,"u32(colIn)")}
        value = ${o.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${gt(e,p)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${i?"bias[colIn]":`${gt(e,p)}(bias[row])`};`:""}
        ${r}
        ${u.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},Mo=(e,t,r,n,i=!1,a)=>{let s=e[0].dims,o=e[1].dims,u=s.slice(0,-2),p=o.slice(0,-2),f=n?n.slice(0,-2):r.slice(0,-2),m=F.size(f),g=s[s.length-2],v=s[s.length-1],_=o[o.length-1],E=v%4===0&&_%4===0,A=g<=8?[4,1,1]:[4,4,1],T=[8,8,1],x=[Math.ceil(_/T[0]/A[0]),Math.ceil(g/T[1]/A[1]),Math.ceil(m/T[2]/A[2])],O=E?4:1,B=[...u,g,v/O],R=B.length,D=[...p,v,_/O],S=D.length,k=[m,g,_/O],G=[{type:6,data:g},{type:6,data:_},{type:6,data:v}];In(t,G),G.push(...ce(f,B,D));let j=["rank","rank"],J=e.length>2;J&&(G.push(...ce(e[2].dims)),j.push("rank")),G.push(...ce(k));let Q=V=>{let N=f.length,se=Hp("batchDims",e[0].dataType,N,1),ue=ct(e[0].dataType),le=K("a",e[0].dataType,R,O),ne=K("b",e[1].dataType,S,O),ie=de("result",e[0].dataType,k.length,O),Pe=[le,ne];if(J){let Ae=i?O:1;Pe.push(K("bias",e[2].dataType,e[2].dims.length,Ae))}let W=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];Cn(t,W);let re=ct(ie.type.tensor),oe=kn(t,ie.type.value,re),Z=qh(O,J,oe,[se,le,ne,ie],i);return`
  ${V.registerUniforms(W).registerInternalVariables(se).declareVariables(...Pe,ie)}
  ${Z}
  ${E?Jd(A,T,ue,se):ep(A,T,ue,se)}
                   `};return{name:"MatMul",shaderCache:{hint:`${A};${t.activation};${E};${i}`,inputDependencies:j},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:x[0],y:x[1],z:x[2]},programUniforms:G}),getShaderSource:Q}}}),Vh,fb,a$=Y(()=>{"use strict";ge(),Cr(),Te(),zn(),Qp(),i$(),ec(),Vh=(e,t,r,n,i=!1,a,s=4,o=4,u=4,p="f32")=>{let f=G=>{switch(G){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${p}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${G} is not supported.`)}},m=G=>{switch(G){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${G} is not supported.`)}},g=e?`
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
    `,_=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",E=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",A=e?"row":"col",T=e?"col":"row",x=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${A} / outWidth;
    let outCol = ${A} % outWidth;

    let WRow = ${T} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${T} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${T} % inChannels;
    var resData = ${gt(s,p)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${_} && xCol >= 0 && xCol < ${E}) {
      ${g}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${f(s)}
    }
    return resData;`,O=e?t&&n?`
    let col = colIn * ${s};
    ${x}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${x}
    }
    return ${gt(s,p)}(0.0);`:n&&r?`
    let col = colIn * ${s};
    ${x}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${x}
    }
    return ${gt(s,p)}(0.0);`,B=e?n&&r?m(o):`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${m(o)}
    }
    return ${gt(o,p)}(0.0);`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${m(o)}
    }
    return ${gt(o,p)}(0.0);`,R=gt(u,p),D=gt(e?s:o,p),S=gt(e?o:s,p),k=kn(a,R,p);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${D} {
      ${e?O:B}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${S} {
      ${e?B:O}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${R}) {
      let col = colIn * ${u};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${v}
      ${pb(i)}
      ${k}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},fb=(e,t,r,n,i,a,s,o,u)=>{let p=t.format==="NHWC",f=p?e[0].dims[3]:e[0].dims[1],m=r[0],g=p?r[2]:r[3],v=p?r[1]:r[2],_=p?r[3]:r[1],E=p&&(f%4===0||f%3===0)&&_%4===0,A=p?_:g*v,T=p?g*v:_,x=[8,8,1],O=n<=8?[4,1,1]:[4,4,1],B=[Math.ceil(A/x[0]/O[0]),Math.ceil(T/x[1]/O[1]),Math.ceil(m/x[2]/O[2])];Le("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${B}`);let R=E?p&&f%4!==0?3:4:1,D=x[1]*O[1],S=x[0]*O[0],k=Math.max(x[0]*R,x[1]),G=n%D===0,j=i%S===0,J=a%k===0,Q=E?[R,4,4]:[1,1,1],V=[{type:6,data:n},{type:6,data:i},{type:6,data:a},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];In(t,V),V.push(...ce(e[0].dims,e[1].dims));let N=["rank","rank"];s&&(V.push(...ce(e[2].dims)),N.push("rank")),V.push(...ce(r));let se=ue=>{let le=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];Cn(t,le);let ne=E?4:1,ie=ct(e[0].dataType),Pe=`
      fn setOutputAtIndex(flatIndex : i32, value : ${E?`vec4<${ie}>`:ie}) {
        result[flatIndex] = ${E?`vec4<${ie}>`:ie}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${E?`vec4<${ie}>`:ie}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${E?"/ 4":""}, value);
      }`,W=K("x",e[0].dataType,e[0].dims.length,R===3?1:R),re=K("w",e[1].dataType,e[1].dims.length,ne),oe=[W,re],Z=de("result",e[0].dataType,r.length,ne);if(s){let Ae=K("bias",e[2].dataType,e[2].dims.length,ne);oe.push(Ae),Pe+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${E?`vec4<${ie}>`:ie} {
          return bias[coords.${p?"w":"y"}${E?"/ 4":""}];
        }`}return`
        ${cb("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${ue.registerUniforms(le).declareVariables(...oe,Z)}
        ${Pe}
        ${Vh(p,G,j,J,s,t,Q[0],Q[1],Q[2],ie)}
        ${E?Jd(O,x,ie,void 0,!p,k):ep(O,x,ie,void 0,!p,k,!1,void 0,o)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${R};${E};${G};${j};${J};${D};${S};${k}`,inputDependencies:N},getRunData:()=>({outputs:[{dims:u?u(r):r,dataType:e[0].dataType}],dispatchGroup:{x:B[0],y:B[1],z:B[2]},programUniforms:V}),getShaderSource:se}}}),Fh,sd,Aa,Hh,od,jh,hb,mb,s$=Y(()=>{"use strict";ge(),Cr(),$e(),Te(),zn(),Qp(),Fh=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},sd=e=>typeof e=="number"?[e,e,e]:e,Aa=(e,t)=>t<=1?e:e+(e-1)*(t-1),Hh=(e,t,r,n=1)=>{let i=Aa(t,n);return Math.floor((e[0]*(r-1)-r+i)/2)},od=(e,t,r,n,i)=>{i==null&&(i=Hh(e,t[0],n[0]));let a=[0,0,0,r];for(let s=0;s<3;s++)e[s]+2*i>=t[s]&&(a[s]=Math.trunc((e[s]-t[s]+2*i)/n[s]+1));return a},jh=(e,t,r,n,i,a,s,o,u,p)=>{let f,m,g,v;if(e==="VALID"&&(e=0),typeof e=="number"){f={top:e,bottom:e,left:e,right:e,front:e,back:e};let _=od([t,r,n,1],[o,u,p],1,[i,a,s],e);m=_[0],g=_[1],v=_[2]}else if(Array.isArray(e)){if(!e.every((E,A,T)=>E===T[0]))throw Error(`Unsupported padding parameter: ${e}`);f={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let _=od([t,r,n,1],[o,u,p],1,[i,a,s],e[0]);m=_[0],g=_[1],v=_[2]}else if(e==="SAME_UPPER"){m=Math.ceil(t/i),g=Math.ceil(r/a),v=Math.ceil(n/s);let _=(m-1)*i+o-t,E=(g-1)*a+u-r,A=(v-1)*s+p-n,T=Math.floor(_/2),x=_-T,O=Math.floor(E/2),B=E-O,R=Math.floor(A/2),D=A-R;f={top:O,bottom:B,left:R,right:D,front:T,back:x}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:f,outDepth:m,outHeight:g,outWidth:v}},hb=(e,t,r,n,i,a=!1,s="channelsLast")=>{let o,u,p,f,m;if(s==="channelsLast")[o,u,p,f,m]=e;else if(s==="channelsFirst")[o,m,u,p,f]=e;else throw new Error(`Unknown dataFormat ${s}`);let[g,,v,_,E]=t,[A,T,x]=sd(r),[O,B,R]=sd(n),D=Aa(v,O),S=Aa(_,B),k=Aa(E,R),{padInfo:G,outDepth:j,outHeight:J,outWidth:Q}=jh(i,u,p,f,A,T,x,D,S,k),V=a?g*m:g,N=[0,0,0,0,0];return s==="channelsFirst"?N=[o,V,j,J,Q]:s==="channelsLast"&&(N=[o,j,J,Q,V]),{batchSize:o,dataFormat:s,inDepth:u,inHeight:p,inWidth:f,inChannels:m,outDepth:j,outHeight:J,outWidth:Q,outChannels:V,padInfo:G,strideDepth:A,strideHeight:T,strideWidth:x,filterDepth:v,filterHeight:_,filterWidth:E,effectiveFilterDepth:D,effectiveFilterHeight:S,effectiveFilterWidth:k,dilationDepth:O,dilationHeight:B,dilationWidth:R,inShape:e,outShape:N,filterShape:t}},mb=(e,t,r,n,i,a)=>{let s=a==="channelsLast",o=s?e[0].dims[3]:e[0].dims[1],u=!1,p=[64,1,1],f={x:r.map((x,O)=>O)},m=[Math.ceil(Fh(f.x.map(x=>r[x]))/p[0]),1,1];Le("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${m}`);let g=u?s&&o%4!==0?3:4:1,v=F.size(r),_=[{type:12,data:v},{type:12,data:n},{type:12,data:i},{type:12,data:t.strides},{type:12,data:t.dilations}];In(t,_),_.push(...ce(e[0].dims,e[1].dims));let E=["rank","rank"],A=e.length===3;A&&(_.push(...ce(e[2].dims)),E.push("rank")),_.push(...ce(r));let T=x=>{let O=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:n.length},{name:"pads",type:"u32",length:i.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];Cn(t,O);let B=u?4:1,R=ct(e[0].dataType),D=K("x",e[0].dataType,e[0].dims.length,g===3?1:g),S=K("W",e[1].dataType,e[1].dims.length,B),k=[D,S],G=de("result",e[0].dataType,r.length,B),j="";if(A){let V=K("bias",e[2].dataType,e[2].dims.length,B);k.push(V),j+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${u?`vec4<${R}>`:R} {
          return bias[${s?pe("coords",4,5):pe("coords",1,5)}${u?"/ 4":""}];
        }`}let J=gt(g,R),Q=kn(t,J,R);return`
            ${j}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${R} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${D.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${R} {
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

              var value = ${R}(0);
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
                      ${s?`let xValues = vec4<${R}>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<${R}>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<${R}>(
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
                      ${s?`let xValues = vec2<${R}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<${R}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<${R}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${s?`let xValues = vec3<${R}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<${R}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<${R}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${A?"value = value + getBiasByOutputCoords(coords)":""};
              ${Q}
              result[global_idx] = ${R}(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${s};${g};${A}`,inputDependencies:E},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:m[0],y:m[1],z:m[2]},programUniforms:_}),getShaderSource:T}}}),gb,yb,o$=Y(()=>{"use strict";ge(),$e(),Te(),zn(),gb=(e,t,r,n)=>{let i=e.length>2,a=i?"value += b[output_channel];":"",s=e[0].dims,o=e[1].dims,u=t.format==="NHWC",p=u?r[3]:r[1],f=p/t.group,m=u&&f>=4?Je(p):1,g=F.size(r)/m,v=[{type:12,data:g},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:f}];In(t,v),v.push(...ce(s,[o[0],o[1],o[2],o[3]/m]));let _=i?["rank","rank","rank"]:["rank","rank"];v.push(...ce([r[0],r[1],r[2],r[3]/m]));let E=A=>{let T=de("output",e[0].dataType,r.length,m),x=ct(T.type.tensor),O=kn(t,T.type.value,x),B=K("x",e[0].dataType,s.length),R=K("w",e[1].dataType,o.length,m),D=[B,R];i&&D.push(K("b",e[2].dataType,e[2].dims,m));let S=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];Cn(t,S);let k=u?`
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
            let wVal = ${R.get("wHeight","wWidth","wInChannel","output_channel")};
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
            let wVal = ${R.get("output_channel","wInChannel","wHeight","wWidth")};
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
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${m}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:v}),getShaderSource:E}},yb=(e,t,r,n)=>{let i=e.length>2,a=Je(r[3]),s=Je(r[2]),o=F.size(r)/a/s,u=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/a],p=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/a],f=[r[0],r[1],r[2],r[3]/a],m=[{type:12,data:o},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];In(t,m),m.push(...ce(u,p,f));let g=(s-1)*t.strides[1]+p[1],v=_=>{let E=de("output",e[0].dataType,f.length,a),A=ct(E.type.tensor),T=kn(t,E.type.value,A),x=K("x",e[0].dataType,u.length,a),O=K("w",e[1].dataType,p.length,a),B=[x,O];i&&B.push(K("b",e[2].dataType,e[2].dims,a));let R=i?"value += b[output_channel];":"",D=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return Cn(t,D),`
  ${_.registerUniforms(D).declareVariables(...B,E)}
  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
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
    for (var w_height: u32 = 0u; w_height < ${p[0]}; w_height++) {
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
        for (var w_width: u32 = 0u; w_width < ${p[1]}; w_width++) {
          let w_val = ${O.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${s}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${s}u; i++) {
      var value = values[i];
      ${R}
      ${T}
      ${E.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${a};${s};${g};${p[0]};${p[1]}`,inputDependencies:i?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:m}),getShaderSource:v}}}),Kh,mo,Zh,go,tp,ud,Yh,Qh,rp,u$=Y(()=>{"use strict";$e(),a$(),s$(),ec(),o$(),zn(),Jp(),Wr(),Kh=(e,t,r,n,i,a)=>{let s=e[0],o=e.slice(a?1:2,a?3:4),u=o.length,p=t[0],f=t.slice(2).map((g,v)=>g+(g-1)*(r[v]-1)),m=o.map((g,v)=>g+n[v]+n[v+u]).map((g,v)=>Math.floor((g-f[v]+i[v])/i[v]));return m.splice(0,0,s),m.splice(a?3:1,0,p),m},mo=[2,3,1,0],Zh=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],n=e[1].dims[1]*t.group;if(r!==n)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let i=e[0].dims.length-2;if(t.dilations.length!==i)throw new Error(`dilations should be ${i}D`);if(t.strides.length!==i)throw new Error(`strides should be ${i}D`);if(t.pads.length!==i*2)throw new Error(`pads should be ${i*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},go=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let a=2;a<t[1].dims.length;++a)r[a-2]===0&&(r[a-2]=t[1].dims[a]);let n=e.pads.slice();Bo.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,n,e.format==="NHWC",e.autoPad);let i=Object.assign({},e);return Object.assign(i,{kernelShape:r,pads:n}),i},tp=e=>{let t=Yp(e),r=e.format,n=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],i=e.dilations,a=e.group,s=e.kernel_shape,o=e.pads,u=e.strides,p=e.w_is_const();return{autoPad:n,format:r,dilations:i,group:a,kernelShape:s,pads:o,strides:u,wIsConst:p,...t,cacheKey:`${e.format};${t.activation};`}},ud=(e,t,r,n)=>{let i=r.format==="NHWC",a=Kh(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,i);if(r.group!==1){let D=[t[0]];if(i){let S=e.kernelCustomData.wT??e.compute(Pt(t[1],mo),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=S),D.push(S)}else D.push(t[1]);t.length===3&&D.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&i&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(yb(D,r,a,n),{inputs:D}):e.compute(gb(D,r,a,n),{inputs:D});return}let s=t.length===3,o=t[0].dims[i?1:2],u=t[0].dims[i?2:3],p=t[0].dims[i?3:1],f=t[1].dims[2],m=t[1].dims[3],g=a[i?1:2],v=a[i?2:3],_=a[i?3:1],E=i&&f===o&&m===u&&r.pads[0]===0&&r.pads[1]===0;if(E||f===1&&m===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let D=a[0],S,k,G,j=[];if(i){let V=e.kernelCustomData.wT??e.compute(Pt(t[1],mo),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=V),E){let N=o*u*p;S=t[0].reshape([1,D,N]),k=V.reshape([1,N,_]),G=[1,D,_]}else S=t[0].reshape([D,o*u,p]),k=V.reshape([1,p,_]),G=[D,g*v,_];j.push(S),j.push(k)}else S=t[0].reshape([D,p,o*u]),k=t[1].reshape([1,_,p]),G=[D,_,g*v],j.push(k),j.push(S);s&&j.push(t[2]);let J=G[2],Q=j[0].dims[j[0].dims.length-1];J<8&&Q<8?e.compute(Xp(j,r,a,G,i,n),{inputs:j}):e.compute(Mo(j,r,a,G,i,n),{inputs:j});return}let A=!0,T=e.kernelCustomData.wT??e.compute(Pt(t[1],mo),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=T);let x=[t[0],T];s&&x.push(t[2]);let O=i?g*v:_,B=i?_:g*v,R=f*m*p;e.compute(fb(x,r,a,O,B,R,s,A,n),{inputs:x})},Yh=(e,t)=>{let r=t.format==="NHWC",n=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&n.push(e.inputs[2]);let i=[0,t.pads[0],0,t.pads[1]],a=[1].concat(t.strides),s=[1].concat(t.dilations),o=[1].concat(t.kernelShape),u=go({...t,pads:i,strides:a,dilations:s,kernelShape:o},n);ud(e,n,u,p=>r?[p[0],p[2],p[3]]:[p[0],p[1],p[3]])},Qh=(e,t,r)=>{let n=r.format==="NHWC"?"channelsLast":"channelsFirst",i=go(r,t),a=r.autoPad==="NOTSET"?r.pads:r.autoPad,s=hb(t[0].dims,t[1].dims,r.strides,r.dilations,a,!1,n);e.compute(mb(t,i,s.outShape,[s.filterDepth,s.filterHeight,s.filterWidth],[s.padInfo.front,s.padInfo.top,s.padInfo.left],n))},rp=(e,t)=>{if(Zh(e.inputs,t),e.inputs[0].dims.length===3)Yh(e,t);else if(e.inputs[0].dims.length===5)Qh(e,e.inputs,t);else{let r=go(t,e.inputs);ud(e,e.inputs,r)}}}),wb,l$=Y(()=>{"use strict";ge(),Cr(),$e(),Te(),wb=(e,t,r)=>{let n=e.length>2,i=t.outputShape,a=t.format==="NHWC",s=t.group,o=e[1].dims,u=o[2]/s,p=o[3],f=a?Je(u):1,m=a&&p===1&&u>=4,g=m?Math.floor(u/4)*4:Math.floor(u/f)*f,v=u-g,_=a?Je(p):1,E=a?p===1?f:_:1,A=F.size(i)/_,T=[Math.ceil(A/64),1,1];Le("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${T}`);let x=["rank","rank"],O=[t.strides[0],t.strides[1]],B=[t.kernelShape[a?1:2],t.kernelShape[a?2:3]],R=[t.dilations[0],t.dilations[1]],D=[B[0]+(t.dilations[0]<=1?0:(t.kernelShape[a?1:2]-1)*(t.dilations[0]-1)),B[1]+(t.dilations[1]<=1?0:(t.kernelShape[a?2:3]-1)*(t.dilations[1]-1))],S=[D[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),D[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],k=[{type:12,data:A},{type:12,data:O},{type:12,data:B},{type:12,data:R},{type:12,data:D},{type:6,data:S},{type:12,data:g},{type:12,data:u},{type:12,data:p},...ce(e[0].dims,e[1].dims)];n&&(k.push(...ce(e[2].dims)),x.push("rank")),k.push(...ce(i));let G=j=>{let J=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:O.length},{name:"filter_dims",type:"u32",length:B.length},{name:"dilations",type:"u32",length:B.length},{name:"effective_filter_dims",type:"u32",length:D.length},{name:"pads",type:"i32",length:S.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],Q=ct(e[0].dataType),V=a?1:2,N=a?2:3,se=a?3:1,ue=K("W",e[1].dataType,e[1].dims.length,E),le=K("Dy",e[0].dataType,e[0].dims.length,f),ne=[le,ue];n&&ne.push(K("bias",e[2].dataType,[i[se]].length,_));let ie=de("result",e[0].dataType,i.length,_),Pe=()=>{let oe="";if(m)f===4?oe+=`
        let xValue = ${le.getByOffset("x_offset")};
        let wValue = ${ue.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:f===2?oe+=`
          dotProd = dotProd + dot(vec4<${Q}>(${le.getByOffset("x_offset")}, ${le.getByOffset("x_offset + 1u")}), vec4<${Q}>(${ue.getByOffset("w_offset")}, ${ue.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:f===1&&(oe+=`
          dotProd = dotProd + dot(vec4<${Q}>(${le.getByOffset("x_offset")}, ${le.getByOffset("x_offset + 1u")}, ${le.getByOffset("x_offset + 2u")}, ${le.getByOffset("x_offset + 3u")}), vec4<${Q}>(${ue.getByOffset("w_offset")}, ${ue.getByOffset("w_offset + 1u")}, ${ue.getByOffset("w_offset + 2u")}, ${ue.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(oe+=`
                  let xValue = ${a?le.getByOffset(`${le.indicesToOffset(`${le.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${f}`):le.get("batch","inputChannel","idyR","idyC")};
        `,f===1)oe+=`
          let w_offset = ${ue.indicesToOffset(`${ue.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${ue.getByOffset(`w_offset / ${E}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let Z=0;Z<f;Z++)oe+=`
            let wValue${Z} = ${ue.getByOffset(`${ue.indicesToOffset(`${ue.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${Z}, wOutChannel)`)} / ${E}`)};
            dotProd = dotProd + xValue[${Z}] * wValue${Z};`;return oe},W=()=>{if(v===0)return"";if(!m)throw new Error(`packInputAs4 ${m} is not true.`);let oe="";if(f===1){oe+="dotProd = dotProd";for(let Z=0;Z<v;Z++)oe+=`
            + ${le.getByOffset(`x_offset + ${Z}`)} * ${ue.getByOffset(`w_offset + ${Z}`)}`;oe+=";"}else if(f===2){if(v!==2)throw new Error(`Invalid inputChannelsRemainder ${v}.`);oe+=`
          let xValue = ${le.getByOffset("x_offset")};
          let wValue = ${ue.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return oe},re=`
            let outputIndices = ${ie.offsetToIndices(`global_idx * ${_}`)};
            let batch = ${ie.indicesGet("outputIndices",0)};
            let d1 = ${ie.indicesGet("outputIndices",se)};
            let r = ${ie.indicesGet("outputIndices",V)};
            let c = ${ie.indicesGet("outputIndices",N)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${ie.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${Q}(dyRCorner) + ${Q}(wR)) / ${Q}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${Q}(uniforms.Dy_shape[${V}]) || fract(dyR) > 0.0 ||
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
                let dyC = (${Q}(dyCCorner) + ${Q}(wC)) / ${Q}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${Q}(uniforms.Dy_shape[${N}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${m?`
                var x_offset = ${le.indicesToOffset(`${le.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${f};
                var w_offset = ${ue.indicesToOffset(`${ue.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${E};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${m?4:f}) {
                  ${Pe()}
                  inputChannel = inputChannel + ${m?4:f};
                }
                ${W()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${n?` + bias[d1 / ${_}]`:""};
            ${ie.setByOffset("global_idx","value")};
          `;return`
    ${j.registerUniforms(J).declareVariables(...ne,ie)}
      ${j.mainStart()}
      ${j.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${re}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${f}${E}${_}${m}${v}`,inputDependencies:x},getRunData:()=>({dispatchGroup:{x:T[0],y:T[1],z:T[2]},outputs:[{dims:r?r(i):i,dataType:e[0].dataType}],programUniforms:k}),getShaderSource:G}}}),Xh,Jh,em,ld,bb,tm,dd,rm,vb,d$=Y(()=>{"use strict";l$(),zn(),Wr(),Xh=(e,t,r,n,i,a)=>(e-1)*t+r+(n-1)*i+1-a,Jh=(e,t,r,n,i)=>{let a=Math.floor(e/2);t==="SAME_UPPER"?(r[n]=a,r[i]=e-a):t==="SAME_LOWER"&&(r[n]=e-a,r[i]=a)},em=(e,t,r,n,i,a,s,o,u,p)=>{let f=e.length-2,m=p.length===0;u.length<f&&u.push(...Array(f-u.length).fill(0));let g=e[0],v=t[o?3:1]*i;for(let _=0,E=e.length-f-(o?1:0);_<f;++_,++E){let A=e[E],T=m?A*s[_]:p[_],x=Xh(A,s[_],a[_],t[E],r[_],T);Jh(x,n,a,_,_+f),m&&p.push(s[_]*(A-1)+u[_]+(t[E]-1)*r[_]+1-a[_]-a[_+f])}p.splice(0,0,g),p.splice(o?3:1,0,v)},ld=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((m,g)=>m*g,1)===0){r.length=0;for(let m=2;m<t[1].dims.length;++m)r.push(t[1].dims[m])}let n=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(n?3:1,0,t[1].dims[1]);let i=e.pads.slice(),a=e.outputShape.slice(),s=e.outputPadding.slice(),o=t[0].dims,u=e.dilations.slice();if(u.reduce((m,g)=>m+g,0)===0){let m=t[0].dims.length-2;u=new Array(m).fill(1)}let p=e.strides.slice();if(p.reduce((m,g)=>m+g,0)===0){let m=t[0].dims.length-2;p=new Array(m).fill(1)}em(o,r,u,e.autoPad,e.group,i,p,n,s,a);let f=Object.assign({},e);return Object.assign(f,{kernelShape:r,pads:i,outputPadding:s,outputShape:a,dilations:u,strides:p}),f},bb=e=>{let t=Yp(e),r=e.format,n=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],i=e.dilations,a=e.group??1,s=e.kernelShape,o=e.pads,u=e.strides,p=e.wIsConst(),f=e.outputPadding,m=e.outputShape;return{autoPad:n,format:r,dilations:i,group:a,kernelShape:s,outputPadding:f,outputShape:m,pads:o,strides:u,wIsConst:p,...t,cacheKey:`${e.format};${t.activation};`}},tm=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],n=e[1].dims[0];if(r!==n)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let i=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==i))throw new Error("invalid bias");let a=e[0].dims.length-2;if(t.dilations.reduce((s,o)=>s+o,0)>0&&t.dilations.length!==a)throw new Error(`dilations should be ${a}D`);if(t.strides.reduce((s,o)=>s+o,0)>0&&t.strides.length!==a)throw new Error(`strides should be ${a}D`);if(t.pads.reduce((s,o)=>s+o,0)>0&&t.pads.length!==a*2)throw new Error(`pads should be ${a*2}D`);if(t.outputPadding.length!==a&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${a}D`);if(t.kernelShape.reduce((s,o)=>s+o,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},dd=(e,t,r,n)=>{let i=e.kernelCustomData.wT??e.compute(Pt(t[1],[2,3,0,1]),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=i);let a=[t[0],i];t.length===3&&a.push(t[2]),e.compute(wb(a,r,n),{inputs:a})},rm=(e,t)=>{let r=t.format==="NHWC",n=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&n.push(e.inputs[2]);let i=t.kernelShape;(i.length===0||i[0]===0)&&(i=[e.inputs[1].dims[2]]);let a=t.dilations;(a.length===0||a[0]===0)&&(a=[1]);let s=t.strides;(s.length===0||s[0]===0)&&(s=[1]);let o=t.pads;o.length===0&&(o=[0,0]),o=[0,o[0],0,o[1]],s=[1].concat(s),a=[1].concat(a),i=[1].concat(i);let u=t.outputPadding;u=[0].concat(u);let p=ld({...t,pads:o,strides:s,dilations:a,kernelShape:i,outputPadding:u},n);dd(e,n,p,f=>r?[f[0],f[2],f[3]]:[f[0],f[1],f[3]])},vb=(e,t)=>{if(tm(e.inputs,t),e.inputs[0].dims.length===3)rm(e,t);else{let r=ld(t,e.inputs);dd(e,e.inputs,r)}}}),nm,_b,$b,p$=Y(()=>{"use strict";ge(),$e(),et(),Te(),nm=(e,t,r,n)=>{let i=F.size(t),a=t.length,s=K("input",e,a),o=de("output",e,a),u=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),p=F.normalizeAxis(u,a),f=m=>{let g=` i32(${s.indicesGet("inputIndices","uniforms.axis")}) `,v=pe("uniforms.input_shape","uniforms.axis",a),_=n.reverse?g+(n.exclusive?" + 1":""):"0",E=n.reverse?v:g+(n.exclusive?"":" + 1");return`
                ${m.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(s,o)}
                ${m.mainStart()}
                  ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${o.offsetToIndices("global_idx")};
                  var sum = ${o.type.value}(0);
                  let first : i32 = ${_};
                  let last : i32 = ${E};
                  for (var i : i32 = first; i < last; i++) {
                    ${s.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${s.getByIndices("inputIndices")};
                  }
                  ${o.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:n.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:[{type:12,data:i},{type:12,data:p},...ce(t,t)]}),getShaderSource:f}},_b=(e,t)=>{let r=e.inputs[0].dims,n=e.inputs[0].dataType,i=e.inputs[1];e.compute(nm(n,r,i,t),{inputs:[0]})},$b=e=>{let t=e.exclusive===1,r=e.reverse===1;return qe({exclusive:t,reverse:r})}}),im,am,sm,xb,Tb,c$=Y(()=>{"use strict";ge(),$e(),et(),Te(),im=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},am=(e,t,r,n)=>{let i=[];i.push(`fn perm(i: ${n.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let a=0;a<t;++a)i.push(r.indicesSet("a",e[a],`i[${a}]`));return i.push("return a;}"),i.join(`
`)},sm=(e,t)=>{let r,n,i,a,s,o,u=t.format==="NHWC",p=t.blocksize,f=t.mode==="DCR";u?([r,n,i,a]=e.dims,s=f?[r,n,i,p,p,a/p**2]:[r,n,i,a/p**2,p,p],o=f?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,n,i,a]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],s=f?[r,p,p,a/p**2,n,i]:[r,a/p**2,p,p,n,i],o=f?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let m=e.reshape(s),g=m.dims.length,v=e.dataType,_=K("a",v,g),E=de("output",v,g),A=T=>`
  ${T.registerUniform("output_size","u32").declareVariables(_,E)}

  ${am(o,g,_,E)}

  ${T.mainStart()}
    ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${E.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${E.setByOffset("global_idx",_.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:T=>{let x=u?[r,n*p,i*p,a/p**2]:[r,a/p**2,n*p,i*p],O=F.size(x),B=m.dims,R=F.sortBasedOnPerm(B,o);return{outputs:[{dims:x,dataType:T[0].dataType}],dispatchGroup:{x:Math.ceil(O/64)},programUniforms:[{type:12,data:O},...ce(B,R)]}},getShaderSource:A}},xb=(e,t)=>{im(e.inputs),e.compute(sm(e.inputs[0],t))},Tb=e=>qe({blocksize:e.blocksize,mode:e.mode,format:e.format})}),Tr,Oa,yo,pd,zr,om,um,lm,cd,fd,hd,dm,pm,md,cm,Sb,Eb,f$=Y(()=>{"use strict";ge(),$e(),et(),Te(),Tr=256,Oa=512,yo=2*Math.PI,pd=e=>{let t=[],r=e;for(let n of[4,2,3,5])for(;r%n===0;)t.push(n),r/=n;return r===1?t:void 0},zr=e=>{let t=e.toPrecision(9);return/[.eE]/.test(t)?t:`${t}.0`},om=(e,t,r,n,i)=>{let a=r/e,s=Oa-n,o=p=>`smem[${s}u + base + ${p*t}u]`,u=`  for (var t = local_idx; t < ${a}u; t += ${Tr}u) {
`;u+=`    let twiddleIndex = t % ${t}u;
    let angleUnit = f32(twiddleIndex);
`,u+=`    var leg: array<vec2<f32>, 5>;
`;for(let p=0;p<e;p++){let f=`${n}u + t + ${p*a}u`;if(p===0)u+=`    leg[0] = smem[${f}];
`;else{let m=i*yo*p/(e*t);u+=`    { let a = ${zr(m)} * angleUnit; leg[${p}] = cmul(smem[${f}], vec2<f32>(cos(a), sin(a))); }
`}}if(u+=`    let base = (t / ${t}u) * ${t*e}u + twiddleIndex;
`,e===2)u+=`    ${o(0)} = leg[0] + leg[1];
    ${o(1)} = leg[0] - leg[1];
`;else if(e===4){let p=i<0?"vec2<f32>(oddDiff.y, -oddDiff.x)":"vec2<f32>(-oddDiff.y, oddDiff.x)";u+=`    let evenSum = leg[0] + leg[2]; let evenDiff = leg[0] - leg[2];
`,u+=`    let oddSum = leg[1] + leg[3]; let oddDiff = leg[1] - leg[3];
`,u+=`    let oddRot = ${p};
`,u+=`    ${o(0)} = evenSum + oddSum;
    ${o(1)} = evenDiff + oddRot;
`,u+=`    ${o(2)} = evenSum - oddSum;
    ${o(3)} = evenDiff - oddRot;
`}else for(let p=0;p<e;p++){let f=["leg[0]"];for(let m=1;m<e;m++){let g=i*yo*(m*p)/e,v=zr(Math.cos(g)),_=zr(Math.sin(g));f.push(`vec2<f32>(leg[${m}].x*${v} - leg[${m}].y*${_}, leg[${m}].x*${_} + leg[${m}].y*${v})`)}u+=`    ${o(p)} = ${f.join(" + ")};
`}return`${u}  }
  workgroupBarrier();
`},um=(e,t,r)=>{let n="",i=1,a=0;for(let s of e)n+=om(s,i,t,a,r),i*=s,a=Oa-a;return{code:n,resultOffset:a}},lm=(e,t,r,n,i)=>{let a=e.dims,s=a.length,o=a[s-1],u=a[t],p=r&&n?(u-1)*2:u;i!==void 0&&(p=i);let f=r&&n?1:2,m=n&&!r?Math.floor(p/2)+1:p,g=a.slice();g[t]=m,g[s-1]=f;let v=1;for(let E=t+1;E<s-1;E++)v*=a[E];let _=F.size(a)/o/u;return{dataType:e.dataType,outputDims:g,length:p,signalLength:u,inner:v,batch:_,inputComponents:o,outputComponents:f,outputLength:m,inverse:r,onesided:n}},cd=(e,t)=>[t,e.length,e.inputComponents,e.outputComponents,e.inverse,e.onesided].join(";"),fd=e=>[{type:12,data:e.batch},{type:12,data:e.signalLength},{type:12,data:e.inner},{type:12,data:e.outputLength}],hd=(e,t,r)=>e.registerUniform("batch","u32").registerUniform("signalLength","u32").registerUniform("inner","u32").registerUniform("outputLength","u32").declareVariables(t,r),dm=e=>{let{dataType:t,length:r,inputComponents:n,outputComponents:i,inverse:a,onesided:s}=e,o=pt(t),u=a?1:-1,p=a?1/r:1,f=pd(r),m=g=>{let v=K("x",t,[1]),_=de("y",t,[1]),E=R=>{let D=`inBase + (${R}) * uniforms.inner * ${n}u`,S=`f32(${v.getByOffset(D)})`,k=n===2?`f32(${v.getByOffset(`${D} + 1u`)})`:"0.0";return`vec2<f32>(${S}, ${k})`},A;if(a&&s){let R=Math.floor(r/2)+1,D=r%2===0?`select(provided, provided - 1u, provided == ${R}u)`:"provided";A=`
    let provided = min(uniforms.signalLength, ${R}u);
    for (var i = local_idx; i < ${r}u; i += ${Tr}u) {
      if (i < provided) { smem[i] = ${E("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();
    for (var k = local_idx + 1u; k < ${D}; k += ${Tr}u) {
      let h = smem[k];
      smem[${r}u - k] = vec2<f32>(h.x, -h.y);
    }
    workgroupBarrier();`}else A=`
    let loadCount = min(uniforms.signalLength, ${r}u);
    for (var i = local_idx; i < ${r}u; i += ${Tr}u) {
      if (i < loadCount) { smem[i] = ${E("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();`;let{code:T,resultOffset:x}=um(f,r,u),O=p===1?`smem[${x}u + i]`:`smem[${x}u + i] * ${zr(p)}`,B=i===2?_.setByOffset("off + 1u",`${o}(v.y)`):"";return`
  ${hd(g,v,_)}
  var<workgroup> smem: array<vec2<f32>, ${2*Oa}>;
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${g.mainStart(Tr)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${n}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${i}u;
    ${A}
${T}    for (var i = local_idx; i < uniforms.outputLength; i += ${Tr}u) {
      let v = ${O};
      let off = outBase + i * uniforms.inner * ${i}u;
      ${_.setByOffset("off",`${o}(v.x)`)}
      ${B}
    }
  }`};return{name:"DFT",shaderCache:{hint:cd(e,"fft"),inputDependencies:["type"]},getShaderSource:m,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:fd(e),dispatchGroup:{x:e.batch}})}},pm=e=>{let{dataType:t,length:r,inputComponents:n,outputComponents:i,inverse:a,onesided:s}=e,o=pt(t),u=a?1:-1,p=a?1/r:1,f=m=>{let g=K("x",t,[1]),v=de("y",t,[1]),_=O=>{let B=`inBase + (${O}) * uniforms.inner * ${n}u`,R=`f32(${g.getByOffset(B)})`,D=n===2?`f32(${g.getByOffset(`${B} + 1u`)})`:"0.0";return`vec2<f32>(${R}, ${D})`},E=a&&s?`fn spectrum(inBase: u32, k: u32) -> vec2<f32> {
    let provided = min(uniforms.signalLength, ${Math.floor(r/2)+1}u);
    if (k < provided) { return ${_("k")}; }
    let m = ${r}u - k;
    if (m < provided) {
      let h = ${_("m")};
      return vec2<f32>(h.x, -h.y);
    }
    return vec2<f32>(0.0, 0.0);
  }`:`fn spectrum(inBase: u32, n: u32) -> vec2<f32> {
    if (n < uniforms.signalLength) { return ${_("n")}; }
    return vec2<f32>(0.0, 0.0);
  }`,A=`
      let angle = ${zr(u*yo)} * f32(knMod) / ${zr(r)};
      acc += cmul(spectrum(inBase, n), vec2<f32>(cos(angle), sin(angle)));
      knMod += k;
      if (knMod >= ${r}u) { knMod -= ${r}u; }`,T=i===2?v.setByOffset("off + 1u",`${o}(v.y)`):"",x=p===1?"acc":`acc * ${zr(p)}`;return`
  ${hd(m,g,v)}
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${E}
  ${m.mainStart(Tr)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${n}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${i}u;
    for (var k = local_idx; k < uniforms.outputLength; k += ${Tr}u) {
      var acc = vec2<f32>(0.0, 0.0);
      var knMod = 0u;
      for (var n = 0u; n < ${r}u; n++) {${A}
      }
      let v = ${x};
      let off = outBase + k * uniforms.inner * ${i}u;
      ${v.setByOffset("off",`${o}(v.x)`)}
      ${T}
    }
  }`};return{name:"DFT",shaderCache:{hint:cd(e,"direct"),inputDependencies:["type"]},getShaderSource:f,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:fd(e),dispatchGroup:{x:e.batch}})}},md=e=>{if(!e||e.dataType===0)return;if(F.size(e.dims)!==1)throw new Error("DFT optional scalar inputs must have exactly 1 element.");if(e.dataType===6)return e.getInt32Array()[0];let t=Number(e.getBigInt64Array()[0]);if(!Number.isSafeInteger(t))throw new Error("DFT optional scalar inputs are out of JavaScript safe integer range.");return t},cm=e=>{if(!e||e.length<1)throw new Error("DFT requires at least 1 input.");let t=e[0].dims;if(t.length<2)throw new Error("DFT input must have at least 2 dimensions.");let r=t[t.length-1];if(r!==1&&r!==2)throw new Error("DFT input's innermost dimension must be 1 (real) or 2 (complex).")},Sb=(e,t)=>{cm(e.inputs);let r=e.inputs[0],n=r.dims.length,i=t.inverse!==0,a=t.onesided!==0,s=md(e.inputs[1]);if(s!==void 0&&s<=0)throw new Error("dft_length must be greater than zero.");let o=F.normalizeAxis(md(e.inputs[2])??t.axis,n);if(o===n-1)throw new Error("DFT axis must refer to a signal dimension, not the innermost (real/imaginary) dimension.");if(i&&a&&r.dims[n-1]!==2)throw new Error("Inverse one-sided DFT (IRFFT) requires complex-valued input (innermost dimension 2).");let u=lm(r,o,i,a,s);if(u.length<=0)throw new Error(`Invalid DFT length: ${u.length}`);let p=u.length<=Oa&&pd(u.length)!==void 0?dm(u):pm(u);e.compute(p,{inputs:[0]})},Eb=e=>qe({axis:e.axis??1,inverse:e.inverse??0,onesided:e.onesided??0})}),wo,za,gd,fm,hm,mm,gm,yd,ym,kb,Ib,h$=Y(()=>{"use strict";ge(),$e(),et(),Te(),wo="[a-zA-Z]|\\.\\.\\.",za="("+wo+")+",gd="^"+za+"$",fm="("+za+",)*"+za,hm="^"+fm+"$",mm=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},gm=class{constructor(e,t){var i;this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,n]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(hm)))throw new Error("Invalid LHS term");if(r.split(",").forEach((a,s)=>{let o=e[s].dims.slice();if(!a.match(RegExp(gd)))throw new Error("Invalid LHS term");let u=this.processTerm(a,!0,o,s);this.lhs.push(u)}),n==="")n+=[...this.symbolToInfo.entries()].filter(([a,s])=>s.count===1||a==="...").map(([a])=>a).join("");else if(!n.match(RegExp(za)))throw new Error("Invalid RHS");(i=n.match(RegExp(wo,"g")))==null||i.forEach(a=>{if(a==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let s=this.symbolToInfo.get(a);if(s===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(s.dimValue)}}),this.rhs=this.processTerm(n,!1,this.outputDims)}addSymbol(e,t,r){let n=this.symbolToInfo.get(e);if(n!==void 0){if(n.dimValue!==t&&n.count!==1)throw new Error("Dimension mismatch");n.count++,n.inputIndices.push(r)}else n={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,n)}processTerm(e,t,r,n=-1){let i=r.length,a=!1,s=[],o=0;if(!e.match(RegExp(gd))&&!t&&e!=="")throw new Error("Invalid LHS term");let u=e.match(RegExp(wo,"g")),p=new mm(n);return u==null||u.forEach((f,m)=>{if(f==="..."){if(a)throw new Error("Only one ellipsis is allowed per input term");a=!0;let g=i-u.length+1;if(g<0)throw new Error("Ellipsis out of bounds");if(s=r.slice(o,o+g),this.hasEllipsis){if(this.ellipsisDims.length!==s.length||this.ellipsisDims.toString()!==s.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=s;else throw new Error("Ellipsis must be specified in the LHS");for(let v=0;v<s.length;v++){let _=String.fromCharCode(48+v);p.addSymbol(_,m+v),this.addSymbol(_,r[o++],n)}}else p.addSymbol(f,m+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(f,r[o++],n)}),p}},yd=e=>e+"_max",ym=(e,t,r,n)=>{let i=e.map(p=>p.length).map((p,f)=>K(`input${f}`,t,p)),a=F.size(n),s=de("output",t,n.length),o=[...r.symbolToInfo.keys()].filter(p=>!r.rhs.symbolToIndices.has(p)),u=p=>{let f=[],m="var prod = 1.0;",g="var sum = 0.0;",v="sum += prod;",_=[],E=[],A=[],T=[],x=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((B,R)=>{var D;if(r.rhs.symbolToIndices.has(R)){let S=(D=r.rhs.symbolToIndices.get(R))==null?void 0:D[0];S!==void 0&&r.lhs.forEach((k,G)=>{if(B.inputIndices.includes(G)){let j=k.symbolToIndices.get(R);if(j===void 0)throw new Error("Invalid symbol error");j.forEach(J=>{f.push(`${i[G].indicesSet(`input${G}Indices`,J,s.indicesGet("outputIndices",S))}`)})}})}else r.lhs.forEach((S,k)=>{if(B.inputIndices.includes(k)){let G=S.symbolToIndices.get(R);if(G===void 0)throw new Error("Invalid symbol error");G.forEach(j=>{_.push(`${i[k].indicesSet(`input${k}Indices`,j,`${R}`)}`)}),T.push(`prod *= ${i[k].getByIndices(`input${k}Indices`)};`)}}),E.push(`for(var ${R}: u32 = 0; ${R} < uniforms.${yd(R)}; ${R}++) {`),A.push("}")});let O=x?[...f,`let sum = ${i.map((B,R)=>B.getByIndices(`input${R}Indices`)).join(" * ")};`]:[...f,g,...E,..._,m,...T,v,...A];return`
            ${p.registerUniforms(o.map(B=>({name:`${yd(B)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...i,s)}

            ${p.mainStart()}
            ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${s.offsetToIndices("global_idx")};
            ${i.map((B,R)=>`var input${R}Indices: ${i[R].type.indices};`).join(`
`)}
            ${O.join(`
`)};
            ${s.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let p=o.filter(m=>r.symbolToInfo.has(m)).map(m=>{var g;return{type:12,data:((g=r.symbolToInfo.get(m))==null?void 0:g.dimValue)||0}});p.push({type:12,data:a});let f=e.map((m,g)=>[...ce(m)]).reduce((m,g)=>m.concat(g),p);return f.push(...ce(n)),{outputs:[{dims:n,dataType:t}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:f}},getShaderSource:u}},kb=(e,t)=>{let r=new gm(e.inputs,t.equation),n=r.outputDims,i=e.inputs.map((a,s)=>a.dims);e.compute(ym(i,e.inputs[0].dataType,r,n))},Ib=e=>{let t=e.equation.replace(/\s+/g,"");return qe({equation:t})}}),wm,wd,bm,vm,Cb,m$=Y(()=>{"use strict";ge(),$e(),Te(),wm=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),n=r.length<t.length?0:r.length-t.length,i=t.length<r.length?0:t.length-r.length;for(;n<r.length&&i<t.length;++n,++i)if(r[n]!==t[i]&&r[n]!==1&&t[i]!==1)throw new Error("Expand requires shape to be broadcastable to input")},wd=(e,t)=>{let r=e.length-t.length,n=[];for(let i=0;i<r;++i)n.push(e[i]);for(let i=0;i<t.length;++i)n.push(t[i]===1?e[i+r]:t[i]);return n},bm=(e,t)=>e.length>t.length?wd(e,t):wd(t,e),vm=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),n=bm(t,r),i=e[0].dataType,a=i===9||F.size(t)===1,s=i===9||t.length>0&&t[t.length-1]%4===0?4:1,o=a||n.length>0&&n[n.length-1]%4===0?4:1,u=Math.ceil(F.size(n)/o),p=m=>{let g=K("input",i,t.length,s),v=de("output",i,n.length,o),_;if(i===9){let E=(A,T,x="")=>`
          let outputIndices${T} = ${v.offsetToIndices(`outputOffset + ${T}u`)};
          let offset${T} = ${g.broadcastedIndicesToOffset(`outputIndices${T}`,v)};
          let index${T} = offset${T} / 4u;
          let component${T} = offset${T} % 4u;
          ${A}[${T}] = ${x}(${g.getByOffset(`index${T}`)}[component${T}]);
        `;_=`
        let outputOffset = global_idx * ${o};
        var data = vec4<u32>(0);
        ${E("data",0,"u32")}
        ${E("data",1,"u32")}
        ${E("data",2,"u32")}
        ${E("data",3,"u32")}
        ${v.setByOffset("global_idx","data")}
      }`}else _=`
        let outputIndices = ${v.offsetToIndices(`global_idx * ${o}`)};
        let inputOffset = ${g.broadcastedIndicesToOffset("outputIndices",v)};
        let data = ${v.type.value}(${g.getByOffset(`inputOffset / ${s}`)});
        ${v.setByOffset("global_idx","data")}
      }`;return`
    ${m.registerUniform("vec_size","u32").declareVariables(g,v)}
    ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${_}`},f=[{type:12,data:u},...ce(t,n)];return{name:"Expand",shaderCache:{hint:`${n.length};${s}${o}`,inputDependencies:["rank"]},getShaderSource:p,getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:f})}},Cb=e=>{wm(e.inputs),e.compute(vm(e.inputs),{inputs:[0]})}}),_m,Ab,g$=Y(()=>{"use strict";ge(),$e(),Te(),Zp(),_m=e=>{let t=e[0].dataType,r=F.size(e[0].dims),n=F.size(e[1].dims),i=n%4===0,a=s=>{let o=K("x",t,[1],4),u=K("bias",t,[1],4),p=de("y",t,[1],4),f=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],m=v=>`
      let bias${v}_offset: u32 = (global_idx * 4 + ${v}) % uniforms.bias_size;
      let bias${v} = ${u.getByOffset(`bias${v}_offset / 4`)}[bias${v}_offset % 4];`,g=i?`
      let bias = ${u.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${m(0)}${m(1)}${m(2)}${m(3)}
      let bias = ${o.type.value}(bias0, bias1, bias2, bias3);`;return`${s.registerUniforms(f).declareVariables(o,u,p)}

    ${Qd(pt(t))}

    ${s.mainStart(ai)}
      ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${o.getByOffset("global_idx")};
      ${g}
      let x_in = x + bias;
      ${p.setByOffset("global_idx",Xd("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${i}`,inputDependencies:["type","type"]},getShaderSource:a,getRunData:s=>({outputs:[{dims:s[0].dims,dataType:s[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:n}],dispatchGroup:{x:Math.ceil(r/ai/4)}})}},Ab=e=>{e.inputs.length<2||F.size(e.inputs[1].dims)===0?Kw(e):e.compute(_m(e.inputs))}}),$m,xm,Ob,zb,y$=Y(()=>{"use strict";ge(),$e(),et(),Te(),$m=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},xm=(e,t)=>{let r=e[0].dims,n=e[1].dims,i=r.length,a=F.normalizeAxis(t.axis,i),s=r.slice(0);s.splice(a,1,...n);let o=r[a],u=e[0].dataType===9?4:1,p=Math.ceil(F.size(s)/u),f=[{type:12,data:p},{type:6,data:o},{type:12,data:a},...ce(e[0].dims,e[1].dims,s)],m=g=>{let v=K("data",e[0].dataType,e[0].dims.length,u),_=K("inputIndices",e[1].dataType,e[1].dims.length),E=de("output",e[0].dataType,s.length,u),A=x=>{let O=n.length,B=`var indicesIndices${x}  = ${_.type.indices}(0);`;for(let R=0;R<O;R++)B+=`${O>1?`indicesIndices${x}[${R}]`:`indicesIndices${x}`} = ${s.length>1?`outputIndices${x}[uniforms.axis + ${R}]`:`outputIndices${x}`};`;B+=`
          var idx${x} = ${_.getByIndices(`indicesIndices${x}`)};
          if (idx${x} < 0) {
            idx${x} = idx${x} + uniforms.axisDimLimit;
          }
          var dataIndices${x} : ${v.type.indices};
        `;for(let R=0,D=0;R<i;R++)R===a?(B+=`${i>1?`dataIndices${x}[${R}]`:`dataIndices${x}`} = u32(idx${x});`,D+=O):(B+=`${i>1?`dataIndices${x}[${R}]`:`dataIndices${x}`} = ${s.length>1?`outputIndices${x}[${D}]`:`outputIndices${x}`};`,D++);return B},T;if(e[0].dataType===9){let x=(O,B,R="")=>`
          let outputIndices${B} = ${E.offsetToIndices(`outputOffset + ${B}u`)};
          ${A(B)};
          let offset${B} = ${v.indicesToOffset(`dataIndices${B}`)};
          let index${B} = offset${B} / 4u;
          let component${B} = offset${B} % 4u;
          ${O}[${B}] = ${R}(${v.getByOffset(`index${B}`)}[component${B}]);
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
      ${g.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(v,_,E)}
      ${g.mainStart()}
        ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${T}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:s,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:f}),getShaderSource:m}},Ob=e=>qe({axis:e.axis}),zb=(e,t)=>{let r=e.inputs;$m(r),e.compute(xm(e.inputs,t))}}),Tm,Bb,Rb,w$=Y(()=>{"use strict";ge(),$e(),Te(),Tm=(e,t,r,n,i,a,s,o,u)=>{let p=[{type:12,data:a},{type:12,data:n},{type:12,data:i},{type:12,data:r},{type:12,data:s},{type:12,data:o},{type:12,data:u}],f=[a];p.push(...ce(t.dims,f));let m=g=>{let v=K("indices_data",t.dataType,t.dims.length),_=de("input_slice_offsets_data",12,1,1),E=[v,_],A=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:i.length},{name:"sizes_from_slice_dims_data",type:"u32",length:r.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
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
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${i.length}_${r.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:f,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:p}),getShaderSource:m},{inputs:[t],outputs:[-1]})[0]},Bb=(e,t)=>{let r=e.inputs,n=r[0].dims,i=r[0].dataType,a=r[1].dims,s=a[a.length-1],o=F.sizeToDimension(a,a.length-1),u=F.sizeFromDimension(n,t.batchDims+s),p=F.sizeToDimension(n,t.batchDims),f=F.sizeFromDimension(n,t.batchDims),m=o/p,g=new Array(s),v=u;for(let B=0;B<s;++B)g[s-1-B]=v,v*=n[t.batchDims+s-1-B];let _=Tm(e,r[1],g,t.batchDims,n,o,m,f,s),E=t.batchDims+s;if(E>n.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let A=a.slice(0,-1).concat(n.slice(E)),T=F.size(A),x=[{type:12,data:T},{type:12,data:u},...ce(r[0].dims,_.dims,A)],O=B=>{let R=K("data",r[0].dataType,r[0].dims.length),D=K("slice_offsets",12,_.dims.length),S=de("output",r[0].dataType,A.length);return`
          ${B.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(R,D,S)}
            ${B.mainStart()}
            ${B.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:A,dataType:i}],dispatchGroup:{x:Math.ceil(T/64)},programUniforms:x}),getShaderSource:O},{inputs:[r[0],_]})},Rb=e=>({batchDims:e.batch_dims,cacheKey:""})}),Sm,Em,Mb,Nb,b$=Y(()=>{"use strict";ge(),$e(),et(),Te(),Sm=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=F.normalizeAxis(t.quantizeAxis,e[0].dims.length),n=t.blockSize,i=e[0],a=e[2],s=e.length===4?e[3]:void 0;if(a.dims.length!==i.dims.length||!i.dims.map((o,u)=>u===r?Math.ceil(o/n)===a.dims[u]:o===a.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(s){if(s.dataType!==i.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(s.dims.length!==a.dims.length||!s.dims.map((o,u)=>o===a.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},Em=(e,t)=>{let r=e[0].dims,n=e[1].dims,i=r.length,a=F.normalizeAxis(t.gatherAxis,i),s=F.normalizeAxis(t.quantizeAxis,i),o=r.slice(0);o.splice(a,1,...n);let u=F.size(o),p=e[2].dataType,f=e[0].dataType===22,m=[{type:12,data:u},{type:12,data:s},{type:12,data:a},{type:12,data:t.blockSize},...ce(...e.map((v,_)=>v.dims),o)],g=v=>{let _=K("data",e[0].dataType,e[0].dims.length),E=K("inputIndices",e[1].dataType,e[1].dims.length),A=K("scales",e[2].dataType,e[2].dims.length),T=e.length>3?K("zeroPoint",e[3].dataType,e[3].dims.length):void 0,x=de("output",p,o.length),O=[_,E,A];T&&O.push(T);let B=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${v.registerUniforms(B).declareVariables(...O,x)}
        ${v.mainStart()}
        let output_indices = ${x.offsetToIndices("global_idx")};
        var indices_indices = ${E.type.indices}(0);
        ${n.length>1?`
          for (var i: u32 = 0; i < ${n.length}; i++) {
            let index = ${x.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${E.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${x.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${_.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${x.indicesGet("output_indices","i")};
          ${_.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${E.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[a]};
        }
        ${_.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${o.length}; i++) {
          let index = ${x.indicesGet("output_indices",`i + ${n.length} - 1`)};
          ${_.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${_.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${_.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${f?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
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
              let zero_point_vec = ${f?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${pt(p)}(quantized_data - zero_point) * scale;
        ${x.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((v,_)=>_!==1).map(v=>v.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(v,_)=>"rank")},getRunData:()=>({outputs:[{dims:o,dataType:p}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:m}),getShaderSource:g}},Mb=(e,t)=>{let r=e.inputs;Sm(r,t),e.compute(Em(e.inputs,t))},Nb=e=>qe({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),km,Im,Db,Ub,v$=Y(()=>{"use strict";ge(),$e(),et(),Te(),km=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},Im=(e,t)=>{let r=e[0].dims,n=e[0].dataType,i=r.length,a=e[1].dims,s=e[1].dataType,o=F.normalizeAxis(t.axis,i),u=r[o],p=a.slice(0),f=F.size(p),m=K("input",n,i),g=K("indicesInput",s,a.length),v=de("output",n,p.length),_=[{type:12,data:f},{type:6,data:u},{type:12,data:o}];return _.push(...ce(r,a,p)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:p,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:_}),getShaderSource:E=>`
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
  }`}},Db=e=>qe({axis:e.axis}),Ub=(e,t)=>{let r=e.inputs;km(r),e.compute(Im(e.inputs,t))}}),Cm,Am,Lb,Pb,_$=Y(()=>{"use strict";ge(),$e(),Te(),Cm=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},Am=(e,t)=>{let r=e[0].dims.slice(),n=e[1].dims.slice(),[i,a,s]=Ry.getShapeOfGemmResult(r,t.transA,n,t.transB,e.length===3?e[2].dims:void 0),o=[i,a];if(!o)throw new Error("Can't use gemm on the given tensors");let u=16,p=Math.ceil(a/u),f=Math.ceil(i/u),m=!0,g=F.size(o),v=[{type:12,data:m?p:g},{type:12,data:i},{type:12,data:a},{type:12,data:s},{type:1,data:t.alpha},{type:1,data:t.beta}],_=["type","type"];e.length===3&&(v.push(...ce(e[2].dims)),_.push("rank")),v.push(...ce(o));let E=T=>{let x="";t.transA&&t.transB?x="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?x="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?x="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(x="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let O=t.alpha===1?"":"value *= uniforms.alpha;",B=K("a",e[0].dataType,e[0].dims),R=K("b",e[1].dataType,e[1].dims),D=B.type.value,S=null,k=[B,R];e.length===3&&(S=K("c",e[2].dataType,e[2].dims.length),k.push(S));let G=de("output",e[0].dataType,o.length);k.push(G);let j=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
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
  }`},A=T=>{let x=K("a",e[0].dataType,e[0].dims),O=K("b",e[1].dataType,e[1].dims),B=null,R=[x,O];e.length===3&&(B=K("c",e[2].dataType,e[2].dims.length),R.push(B));let D=de("output",e[0].dataType,o.length);R.push(D);let S=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],k="",G="";t.transA&&t.transB?(G=`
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
  ${T.registerUniforms(S).declareVariables(...R)}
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
  }`};return m?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:p*f},programUniforms:v}),getShaderSource:A}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:v}),getShaderSource:E}},Lb=e=>{let t=e.transA,r=e.transB,n=e.alpha,i=e.beta;return{transA:t,transB:r,alpha:n,beta:i,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},Pb=(e,t)=>{Cm(e.inputs),e.compute(Am(e.inputs,t))}}),lr,Sr,pn,cn,Om,zm,Bm,Rm,Mm,Nm,Dm,Um,Wb,Gb,$$=Y(()=>{"use strict";ge(),$e(),et(),Te(),[lr,Sr,pn,cn]=[0,1,2,3],Om=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},zm=`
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
`,Bm=e=>`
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
`,Rm=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,Mm=e=>`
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
`,Nm=(e,t,r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${lr}] = batch;
     indices[${Sr}] = channel;`+(()=>{switch(r.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${pn}] = u32(r);
            indices[${cn}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${pn}] = u32(clamp(r, 0, H - 1));
          indices[${cn}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${pn}] = gs_reflect(r, border[1], border[3]);
          indices[${cn}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${r.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,Dm=(e,t,r)=>(()=>{switch(r.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${lr}], indices[${Sr}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${lr}], indices[${Sr}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${lr}], indices[${Sr}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${lr}], indices[${Sr}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${lr}], indices[${Sr}], border);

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
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${lr}], indices[${Sr}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${r.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,Um=(e,t)=>{let r=K("x",e[0].dataType,e[0].dims.length),n=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],i=K("grid",e[1].dataType,n.length,2),a=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(a=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[lr,Sr,pn,cn]=[0,3,1,2]);let s=de("output",e[0].dataType,a.length),o=r.type.value,u=F.size(a),p=[{type:12,data:u},...ce(e[0].dims,n,a)],f=m=>`
  ${m.registerUniform("output_size","u32").declareVariables(r,i,s)}
  ${zm}
  ${Bm(o)}
  ${Rm(t)}
  ${Mm(t)}
  ${Nm(r,o,t)}

  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${pn}]);
      let W_in = i32(uniforms.x_shape[${cn}]);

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
      var grid_indices = vec3<u32>(indices[${lr}], indices[${pn}], indices[${cn}]);
      let nxy = ${i.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${Dm(s,o,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:m=>{let g=F.size(a);return{outputs:[{dims:a,dataType:m[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:p}},getShaderSource:f}},Wb=(e,t)=>{Om(e.inputs),e.compute(Um(e.inputs,t))},Gb=e=>qe({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),vt,Lm,qb,bd,Pm,Wa,Vb,Fb=Y(()=>{"use strict";ge(),$e(),et(),Fp(),Kp(),Te(),Wr(),vt=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,Lm=(e,t)=>{let r=e[0],n=vt(e,1),i=vt(e,2),a=vt(e,3),s=vt(e,4),o=vt(e,5),u=vt(e,6),p=vt(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let f=r.dims[0],m=r.dims[1],g=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],v=m,_=0,E=0,A=Math.floor(g/t.numHeads);if(u&&p&&F.size(u.dims)&&F.size(p.dims)){if(u.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(u.dims[0]!==f||u.dims[1]!==t.numHeads||u.dims[3]!==A)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(p.dims[0]!==f||p.dims[1]!==t.numHeads||p.dims[3]!==A)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(u.dims[2]!==p.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(p.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');_=u.dims[2],E=u.dims[2]}else if(u&&F.size(u.dims)||p&&F.size(p.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let T;if(n&&F.size(n.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(n.dims.length<3||n.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(n.dims.length===3){if(n.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');T=2,v=n.dims[1]}else if(n.dims.length===5){if(n.dims[2]!==t.numHeads||n.dims[3]!==2||n.dims[4]!==A)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(i)throw new Error('Expect "value" be none when "key" has packed kv format.');T=5,v=n.dims[1]}else{if(n.dims[1]!==t.numHeads||n.dims[3]!==A)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');T=0,v=n.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');T=3}if(a&&F.size(a.dims)>0){if(a.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(n&&n.dims.length===5&&n.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let x=_+v,O=0;if(s&&F.size(s.dims)>0){O=8;let S=s.dims;throw S.length===1?S[0]===f?O=1:S[0]===3*f+2&&(O=3):S.length===2&&S[0]===f&&S[1]===x&&(O=5),O===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let B=!1,R=g;if(i&&F.size(i.dims)>0){if(i.dims.length!==3&&i.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(i.dims.length===3){if(v!==i.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');R=i.dims[2]}else{if(v!==i.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');R=i.dims[1]*i.dims[3],B=!0}}let D=!1;if(s&&F.size(s.dims)>0)throw new Error("Key padding mask is not supported");if(o&&F.size(o.dims)>0){if(o.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(o.dims[0]!==f||o.dims[1]!==t.numHeads||o.dims[2]!==m||o.dims[3]!==x)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:f,sequenceLength:m,pastSequenceLength:_,kvSequenceLength:v,totalSequenceLength:x,maxSequenceLength:E,inputHiddenSize:0,hiddenSize:g,vHiddenSize:R,headSize:A,vHeadSize:Math.floor(R/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:O,scale:t.scale,broadcastResPosBias:D,passPastInKv:B,qkvFormat:T}},qb=e=>qe({...e}),bd=qe({perm:[0,2,1,3]}),Pm=(e,t,r,n,i,a,s)=>{let o=[n,i,a],u=F.size(o),p=[{type:12,data:u},{type:12,data:s},{type:12,data:a}],f=m=>{let g=de("qkv_with_bias",t.dataType,o),v=K("qkv",t.dataType,o),_=K("bias",r.dataType,o),E=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${m.registerUniforms(E).declareVariables(v,_,g)}
  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:o,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:p}),getShaderSource:f},{inputs:[t,r],outputs:[-1]})[0]},Wa=(e,t,r,n,i,a,s,o)=>{let u=a;if(s&&F.size(s.dims)>0){if(n===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return u=Pm(e,a,s,t,n,r*i,o),u=u.reshape([t,n,r,i]),r===1||n===1?u:e.compute(Pt(u,bd.perm),{inputs:[u],outputs:[-1]})[0]}else return a.dims.length===3&&(u=a.reshape([t,n,r,i])),r===1||n===1?u:e.compute(Pt(u,bd.perm),{inputs:[u],outputs:[-1]})[0]},Vb=(e,t)=>{let r=Lm(e.inputs,t),n=e.inputs[0],i=vt(e.inputs,1),a=vt(e.inputs,2),s=vt(e.inputs,3),o=vt(e.inputs,4),u=vt(e.inputs,5),p=vt(e.inputs,6),f=vt(e.inputs,7);if(n.dims.length===5)throw new Error("Packed QKV is not implemented");if((i==null?void 0:i.dims.length)===5)throw new Error("Packed KV is not implemented");let m=i&&a&&i.dims.length===4&&a.dims.length===4,g=Wa(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,n,s,0);if(m)return Fa(e,g,i,a,o,void 0,p,f,u,r);if(!i||!a)throw new Error("key and value must be provided");let v=Wa(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,i,s,r.hiddenSize),_=Wa(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,a,s,2*r.hiddenSize);Fa(e,g,v,_,o,void 0,p,f,u,r)}}),Wm,Gm,qm,Vm,np,Hb,jb,Kb=Y(()=>{"use strict";ge(),$e(),et(),Te(),Wm=e=>{if(!e||e.length<1)throw new Error("too few inputs")},Gm=(e,t)=>{let r=[],n=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(i=>r.push(Number(i))),n=r.length),qe({numOutputs:n,axis:t.axis,splitSizes:r})},qm=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${pe("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,Vm=e=>{let t=e.length,r=[];for(let n=0;n<t;++n){let i=e[n].setByIndices("indices","input[global_idx]");t===1?r.push(i):n===0?r.push(`if (output_number == ${n}u) { ${i} }`):n===t-1?r.push(`else { ${i} }`):r.push(`else if (output_number == ${n}) { ${i} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},np=(e,t)=>{let r=e[0].dims,n=F.size(r),i=e[0].dataType,a=F.normalizeAxis(t.axis,r.length),s=new Array(t.numOutputs),o=K("input",i,r.length),u=new Array(t.numOutputs),p=[],f=[],m=0,g=[{type:12,data:n}];for(let _=0;_<t.numOutputs;_++){m+=t.splitSizes[_],u[_]=m;let E=r.slice();E[a]=t.splitSizes[_],f.push(E),s[_]=de(`output${_}`,i,E.length),p.push({dims:f[_],dataType:e[0].dataType})}g.push({type:12,data:u},...ce(r,...f));let v=_=>`
  ${_.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",u.length).declareVariables(o,...s)}
  ${qm(u.length)}
  ${Vm(s)}

  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${o.offsetToIndices("global_idx")};
    var index = ${o.indicesGet("indices",a)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${pe("uniforms.size_in_split_axis","output_number - 1u",u.length)};
      ${o.indicesSet("indices",a,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:v,getRunData:()=>({outputs:p,dispatchGroup:{x:Math.ceil(n/64)},programUniforms:g})}},Hb=(e,t)=>{Wm(e.inputs);let r=e.inputs.length===1?t:Gm(e.inputs,t);e.compute(np(e.inputs,r),{inputs:[0]})},jb=e=>{let t=e.axis,r=e.splitSizes,n=e.numOutputs<0?r.length:e.numOutputs;if(n!==r.length)throw new Error("numOutputs and splitSizes length must be equal");return qe({axis:t,numOutputs:n,splitSizes:r})}}),Fm,No,Zb,Yb=Y(()=>{"use strict";ge(),$e(),et(),Te(),Fm=(e,t)=>{let[r,n,i,a]=e,{numHeads:s,rotaryEmbeddingDim:o}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!F.areEqual(n.dims,[])&&!F.areEqual(n.dims,[1])&&n.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${n.dims.length}`);if(i.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${i.dims.length}`);if(a.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${a.dims.length}`);if(!F.areEqual(i.dims,a.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(o>0&&s===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let u=r.dims[0],p=r.dims[r.dims.length-2],f=i.dims[0],m=F.sizeFromDimension(r.dims,1)/p,g=o===0?i.dims[1]*2:m/s;if(o>g)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(n.dims.length===2){if(u!==n.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${n.dims[0]}`);if(p!==n.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${n.dims[1]}`)}if(p>f)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported");if(g/2!==i.dims[1]&&o/2!==i.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${i.dims[1]}`)},No=(e,t)=>{let{interleaved:r,numHeads:n,rotaryEmbeddingDim:i,scale:a}=t,s=e[0].dims[0],o=F.sizeFromDimension(e[0].dims,1),u=e[0].dims[e[0].dims.length-2],p=o/u,f=e[2].dims[1],m=i===0?f*2:p/n,g=new Array(s,u,p/m,m-f),v=F.computeStrides(g),_=[{type:1,data:a},{type:12,data:g},{type:12,data:v},...e[0].dims.length===3?new Array({type:12,data:[o,p,m,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[o,m,u*m,1]}):[],...ce(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],E=A=>{let T=K("input",e[0].dataType,e[0].dims.length),x=K("position_ids",e[1].dataType,e[1].dims.length),O=K("cos_cache",e[2].dataType,e[2].dims.length),B=K("sin_cache",e[3].dataType,e[3].dims.length),R=de("output",e[0].dataType,e[0].dims.length);return A.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:g.length},{name:"global_strides",type:"u32",length:v.length},{name:"input_output_strides",type:"u32",length:v.length}]),`
        ${A.declareVariables(T,x,O,B,R)}

        ${A.mainStart(ai)}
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
            ${R.setByOffset("i","re")}
            let im = ${T.getByOffset("i")} * ${B.get("position_id","bsnh[3]")} +
                ${T.getByOffset("j")} * ${O.get("position_id","bsnh[3]")};
            ${R.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${R.setByOffset("k",T.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:qe({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:E,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(F.size(g)/ai)},programUniforms:_})}},Zb=(e,t)=>{Fm(e.inputs,t),e.compute(No(e.inputs,t))}}),Hm,jm,vd,Km,Qb,x$=Y(()=>{"use strict";et(),ge(),Kp(),Fb(),Kb(),Wr(),Yb(),Te(),Hm=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let r=e[0],n=e[1],i=e[2],a=e[3],s=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let o=!1,u=r.dims[0],p=r.dims[1],f=r.dims.length===3?o?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],m=p,g=0,v=!n||n.dims.length===0,_=Math.floor(v?f/(t.numHeads+2*t.kvNumHeads):f/t.numHeads);v&&(f=_*t.numHeads);let E=a&&a.dims.length!==0,A=s&&s.dims.length!==0;if(E&&a.dims.length===4&&a.dims[0]===u&&a.dims[1]!==t.kvNumHeads&&a.dims[2]===t.kvNumHeads&&a.dims[3]===_)throw new Error("BSNH pastKey/pastValue is not supported");if(E&&A){if(a.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(s.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');g=a.dims[2]}else if(E||A)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let T=1;if(n&&n.dims.length>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(n.dims.length<3||n.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(n.dims.length===3){if(r.dims[2]%n.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');m=n.dims[1]}else if(n.dims.length===5){if(n.dims[2]!==t.numHeads||n.dims[3]!==2||n.dims[4]!==_)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(i)throw new Error('Expect "value" be none when "key" has packed kv format.');m=n.dims[1]}else{if(n.dims[1]!==t.numHeads||n.dims[3]!==_)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');m=n.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');T=3}let x=0,O=!1,B=t.kvNumHeads?_*t.kvNumHeads:f;if(i&&i.dims.length>0){if(i.dims.length!==3&&i.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(i.dims.length===3){if(m!==i.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');B=i.dims[2]}else{if(m!==i.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');B=i.dims[1]*i.dims[3],O=!0}}let R=e.length>4?e[5]:void 0;if(R){if(R.dims.length===0)throw new Error("seqlens_k must be at least 1D, got scalar.");let D=R.dims.reduce((S,k)=>S*k,1);if(D!==u)throw new Error(`seqlens_k must have batch_size (${u}) elements, got ${D}.`);for(let S=0;S<R.dims.length;S++)if(R.dims[S]!==1&&R.dims[S]!==u)throw new Error(`seqlens_k has unexpected shape. Each dimension must be 1 or batch_size (${u}), got dims[${S}] = ${R.dims[S]}.`)}return{batchSize:u,sequenceLength:p,pastSequenceLength:g,kvSequenceLength:m,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:f,vHiddenSize:B,headSize:_,vHeadSize:Math.floor(B/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:x,scale:t.scale,broadcastResPosBias:!1,passPastInKv:O,qkvFormat:T}},jm=qe({perm:[0,2,1,3]}),vd=(e,t,r)=>{let n=t,i=r.kvNumHeads;return t.dims.length===3&&r.kvSequenceLength!==0&&(n=t.reshape([r.batchSize,r.kvSequenceLength,i,r.headSize]),n=e.compute(Pt(n,jm.perm),{inputs:[n],outputs:[-1]})[0]),n},Km=(e,t,r,n)=>{let i=7,a=["type","type"],s=[e*t],o=e*t,u=[{type:12,data:o},{type:12,data:t},{type:12,data:e}],p=f=>{let m=K("seq_lens",r.dataType,r.dims),g=K("total_seq_lens",n.dataType,n.dims),v=de("pos_ids",i,s),_=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${f.registerUniforms(_).declareVariables(m,g,v)}
  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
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
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:a},getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:u}),getShaderSource:p}},Qb=(e,t)=>{var B;if(e.inputs.length>14&&e.inputs[14]||e.inputs.length>15&&e.inputs[15])throw new Error("GroupQueryAttention (JSEP): q_norm_weight / k_norm_weight inputs are not supported. The per-head Q/K RMS normalization prologue is implemented only on the CUDA and native WebGPU EPs.");let r=Hm(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(((B=e.inputs[1])==null?void 0:B.dims.length)===5)throw new Error("Packed KV is not implemented");let n=e.inputs[0],i=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,a=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,s=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,o=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,u=e.inputs.length>4?e.inputs[5]:void 0,p=e.inputs.length>5?e.inputs[6]:void 0,f=r.kvNumHeads?r.kvNumHeads:r.numHeads,m=qe({axis:2,numOutputs:3,splitSizes:[r.numHeads*r.headSize,f*r.headSize,f*r.headSize]}),[g,v,_]=!i&&!a?e.compute(np([n],m),{inputs:[n],outputs:[-1,-1,-1]}):[n,i,a],E,A;if(t.doRotary){let R=e.compute(Km(r.batchSize,r.sequenceLength,u,p),{inputs:[u,p],outputs:[-1]})[0],D=e.inputs[7],S=e.inputs[8],k=qe({interleaved:t.rotaryInterleaved!==0,numHeads:r.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),G=[g,R,D,S],j=[-1];E=e.compute(No(G,k),{inputs:G,outputs:j})[0],G.splice(0,1,v);let J=qe({interleaved:t.rotaryInterleaved!==0,numHeads:r.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});A=e.compute(No(G,J),{inputs:G,outputs:j})[0]}let T=Wa(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,t.doRotary?E:g,void 0,0),x=vd(e,t.doRotary?A:v,r),O=vd(e,_,r);Fa(e,T,x,O,void 0,void 0,s,o,void 0,r,u,p)}}),_d,Zm,Ym,Xb,T$=Y(()=>{"use strict";ge(),$e(),Wr(),Te(),_d=(e,t,r,n,i,a,s,o)=>{let u=Je(a),p=u===1?"f32":`vec${u}f`,f=u===1?"vec2f":`mat2x${u}f`,m=i*s,g=64;m===1&&(g=256);let v=[i,s,a/u],_=[i,s,2],E=["rank","type","type"],A=[];A.push(...ce(v,_));let T=x=>{let O=K("x",t.dataType,3,u),B=K("scale",r.dataType,r.dims),R=K("bias",n.dataType,n.dims),D=de("output",1,3,2),S=[O,B,R,D];return`
  var<workgroup> workgroup_shared : array<${f}, ${g}>;
  const workgroup_size = ${g}u;
  ${x.declareVariables(...S)}
  ${x.mainStart(g)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${p}(0);
    var squared_sum = ${p}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${p}(${O.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${f}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${Ur("workgroup_shared[0][0]",u)} / f32(hight * ${u});
      let squared_sum_final = ${Ur("workgroup_shared[0][1]",u)} / f32(hight * ${u});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${o}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${u};${o};${g}`,inputDependencies:E},getRunData:()=>({outputs:[{dims:_,dataType:1}],dispatchGroup:{x:m},programUniforms:A}),getShaderSource:T},{inputs:[t,r,n],outputs:[-1]})[0]},Zm=(e,t,r)=>{let n=t[0].dims,i=n,a=2,s=n[0],o=n[1],u=F.sizeFromDimension(n,a),p=Je(u),f=F.size(i)/p,m=_d(e,t[0],t[1],t[2],s,u,o,r.epsilon),g=[s,o,u/p],v=[s,o],_=["type","none"],E=A=>{let T=K("x",t[0].dataType,g.length,p),x=K("scale_shift",1,v.length,2),O=de("output",t[0].dataType,g.length,p),B=[T,x,O];return`
  ${A.registerUniform("output_size","u32").declareVariables(...B)}
  ${A.mainStart()}
  ${A.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${O.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${x.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${T.getByOffset("global_idx")} * ${O.type.value}(scale_shift.x) + ${O.type.value}(scale_shift.y);
      ${O.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${p}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},...ce(g,v,g)]}),getShaderSource:E},{inputs:[t[0],m]})},Ym=(e,t,r)=>{let n=t[0].dims,i=n,a=n[0],s=n[n.length-1],o=F.sizeFromDimension(n,1)/s,u=Je(s),p=F.size(i)/u,f=[{type:12,data:o},{type:12,data:Math.floor(s/u)}],m=["type","type"],g=!1,v=[0,n.length-1];for(let T=0;T<n.length-2;T++)g=g||n[T+1]!==1,v.push(T+1);g=g&&n[n.length-1]!==1;let _=g?e.compute(Pt(e.inputs[0],v),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:n.length},(T,x)=>n[v[x]])),E=_d(e,_,t[1],t[2],a,o,s,r.epsilon),A=T=>{let x=ct(t[0].dataType),O=u===1?"vec2f":`mat${u}x2f`,B=S=>{let k=S===0?"x":"y",G=u===1?"f32":`vec${u}f`;switch(u){case 1:return`${x}(${G}(scale.${k}))`;case 2:return`vec2<${x}>(${G}(scale[0].${k}, scale[1].${k}))`;case 4:return`vec4<${x}>(${G}(scale[0].${k}, scale[1].${k}, scale[2].${k}, scale[3].${k}))`;default:throw new Error(`Not supported compoents ${u}`)}},R=K("input",t[0].dataType,t[0].dims,u),D=de("output",t[0].dataType,i,u);return`
  @group(0) @binding(0) var<storage, read> input : array<${R.type.storage}>;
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
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${u}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:f}),getShaderSource:A},{inputs:[t[0],E]})},Xb=(e,t)=>{t.format==="NHWC"?Ym(e,e.inputs,t):Zm(e,e.inputs,t)}}),Qm,Xm,Jb,S$=Y(()=>{"use strict";ge(),$e(),Te(),Qm=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},Xm=(e,t,r)=>{let n=t.simplified,i=e[0].dims,a=e[1],s=!n&&e[2],o=i,u=F.normalizeAxis(t.axis,i.length),p=F.sizeToDimension(i,u),f=F.sizeFromDimension(i,u),m=F.size(a.dims),g=s?F.size(s.dims):0;if(m!==f||s&&g!==f)throw new Error(`Size of X.shape()[axis:] == ${f}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${m} and bias size of ${g}`);let v=[];for(let R=0;R<i.length;++R)R<u?v.push(i[R]):v.push(1);let _=Je(f),E=["type","type"],A=[{type:12,data:p},{type:1,data:f},{type:12,data:Math.floor(f/_)},{type:1,data:t.epsilon}];s&&E.push("type");let T=r>1,x=r>2,O=R=>{let D=ct(e[0].dataType),S=[K("x",e[0].dataType,e[0].dims,_),K("scale",a.dataType,a.dims,_)];s&&S.push(K("bias",s.dataType,s.dims,_)),S.push(de("output",e[0].dataType,o,_)),T&&S.push(de("mean_data_output",1,v)),x&&S.push(de("inv_std_output",1,v));let k=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${R.registerUniforms(k).declareVariables(...S)}
  ${R.mainStart()}
    ${R.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${Kd("f32",_)};
    var mean_square_vector = ${Kd("f32",_)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${ti(D,_,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${Ur("mean_vector",_)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${Ur("mean_square_vector",_)} / uniforms.norm_size ${n?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${ti(D,_,"x[j + offset]")};
      let f32scale = ${ti(D,_,"scale[j]")};
      output[j + offset] = ${S[0].type.value}((f32input ${n?"":"- mean"}) * inv_std_dev * f32scale
        ${s?`+ ${ti(D,_,"bias[j]")}`:""}
      );
    }

    ${T?"mean_data_output[global_idx] = mean":""};
    ${x?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},B=[{dims:o,dataType:e[0].dataType}];return T&&B.push({dims:v,dataType:1}),x&&B.push({dims:v,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${_};${r};${n}`,inputDependencies:E},getRunData:()=>({outputs:B,dispatchGroup:{x:Math.ceil(p/64)},programUniforms:A}),getShaderSource:O}},Jb=(e,t)=>{Qm(e.inputs),e.compute(Xm(e.inputs,t,e.outputCount))}}),Jm,e1,E$=Y(()=>{"use strict";$e(),Jp(),ec(),Jm=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},e1=e=>{Jm(e.inputs);let t=ii.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],n=e.inputs[0].dims[e.inputs[0].dims.length-1];if(r<8&&n<8)e.compute(Xp(e.inputs,{activation:""},t));else{let i=t[t.length-2],a=F.size(e.inputs[0].dims.slice(0,-2)),s=F.size(e.inputs[1].dims.slice(0,-2));if(a!==1&&i===1&&s===1){let o=e.inputs[0].reshape([1,a,n]),u=e.inputs[1].reshape([1,n,r]),p=[1,a,r],f=[o,u];e.compute(Mo(f,{activation:""},t,p),{inputs:f})}else e.compute(Mo(e.inputs,{activation:""},t))}}}),eg,tg,rg,t1,r1,k$=Y(()=>{"use strict";ge(),$e(),et(),Te(),eg=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],n=r.dims.length;if(r.dims[n-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let i=Math.floor((t.k+t.blockSize-1)/t.blockSize),a=t.blockSize/8*t.bits,s=e[1];if(!F.areEqual(s.dims,[t.n,i,a]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let o=e[2].dims;if(F.size(o)!==t.n*i)throw new Error("scales input size error.");if(e.length===4){let u=e[3].dims,p=t.n*(t.bits===8?i:Math.floor((i*t.bits+7)/8));if(F.size(u)!==p)throw new Error("zeroPoints input size error.")}},tg=(e,t)=>{let r=e[0].dims,n=r.length,i=r[n-2],a=t.k,s=t.n,o=r.slice(0,n-2),u=F.size(o),p=e[1].dims[2]/4,f=e[0].dataType,m=Je(t.k),g=Je(p),v=Je(s),_=o.concat([i,s]),E=i>1&&s/v%2===0?2:1,A=F.size(_)/v/E,T=64,x=[],O=[u,i,a/m],B=F.convertShape(e[1].dims).slice();B.splice(-1,1,p/g),x.push(...ce(O)),x.push(...ce(B)),x.push(...ce(e[2].dims)),e.length===4&&x.push(...ce(F.convertShape(e[3].dims)));let R=[u,i,s/v];x.push(...ce(R));let D=S=>{let k=O.length,G=K("a",e[0].dataType,k,m),j=K("b",12,B.length,g),J=K("scales",e[2].dataType,e[2].dims.length),Q=[G,j,J],V=e.length===4?K("zero_points",12,e[3].dims.length):void 0;V&&Q.push(V);let N=R.length,se=de("output",e[0].dataType,N,v),ue=ct(e[0].dataType),le=(()=>{switch(m){case 1:return`array<${ue}, 8>`;case 2:return`mat4x2<${ue}>`;case 4:return`mat2x4<${ue}>`;default:throw new Error(`${m}-component is not supported.`)}})(),ne=Math.floor(32/t.bits),ie=Math.floor(ne/8),Pe=()=>{let oe="";for(let Z=0;Z<ie;Z++){let Ae=Z*t.bits*4,ve=Ae+t.bits;oe+=`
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
            b_quantized_values = ${le}(${Array.from({length:4},(nt,Qe)=>`${ue}(b_value_lower[${Qe}]), ${ue}(b_value_upper[${Qe}])`).join(", ")});
            b_dequantized_values = ${m===1?`${le}(${Array.from({length:8},(nt,Qe)=>`(b_quantized_values[${Qe}] - ${V?`zero_point${_e}`:"zero_point"}) * scale${_e}`).join(", ")});`:`(b_quantized_values - ${le}(${Array(8).fill(`${V?`zero_point${_e}`:"zero_point"}`).join(",")})) * scale${_e};`};
            workgroup_shared[local_id.x * ${E} + ${Math.floor(_e/v)}]${v>1?`[${_e%v}]`:""} += ${Array.from({length:8/m},(nt,Qe)=>`${m===1?`a_data${Z>0?Z:""}[${Qe}] * b_dequantized_values[${Qe}]`:`dot(a_data${Z>0?Z:""}[${Qe}], b_dequantized_values[${Qe}])`}`).join(" + ")};
          `}return oe},W=()=>{let oe=`
            var col_index = col * ${v};
            ${V?`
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
            ${V?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            zero_point_word = ${V.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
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
        var<workgroup> workgroup_shared: array<${se.type.value}, ${E*T}>;
        ${S.declareVariables(...Q,se)}
        ${S.mainStart([T,1,1])}
          let output_indices = ${se.offsetToIndices(`(global_idx / ${T}) * ${E}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${T}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/m};
            ${W()}
            for (var word: u32 = 0; word < ${p}; word += ${g}) {
              ${re()}
              for (var i: u32 = 0; i < ${g}; i++) {
                ${Pe()}
                word_offset += ${ne/m};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${E}) {
            var output_value: ${se.type.value} = ${se.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${T}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${E};
            }
            ${se.setByIndices(`${se.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${m};${g};${v};${E};${T}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:_,dataType:f}],dispatchGroup:{x:A},programUniforms:x}),getShaderSource:D}},rg=(e,t)=>{let r=e[0].dims,n=r.length,i=r[n-2],a=t.k,s=t.n,o=r.slice(0,n-2),u=F.size(o),p=e[1].dims[2]/4,f=e[0].dataType,m=Je(t.k),g=Je(p),v=o.concat([i,s]),_=128,E=s%8===0?8:s%4===0?4:1,A=_/E,T=Math.floor(32/t.bits),x=A*g*T,O=x/m,B=x/t.blockSize,R=F.size(v)/E,D=[],S=[u,i,a/m],k=F.convertShape(e[1].dims).slice();k.splice(-1,1,p/g),D.push(...ce(S)),D.push(...ce(k)),D.push(...ce(e[2].dims)),e.length===4&&D.push(...ce(F.convertShape(e[3].dims)));let G=[u,i,s];D.push(...ce(G));let j=J=>{let Q=S.length,V=K("a",e[0].dataType,Q,m),N=K("b",12,k.length,g),se=K("scales",e[2].dataType,e[2].dims.length),ue=[V,N,se],le=e.length===4?K("zero_points",12,e[3].dims.length):void 0;le&&ue.push(le);let ne=G.length,ie=de("output",e[0].dataType,ne),Pe=ct(e[0].dataType),W=()=>{switch(m){case 1:return`
          let a_data0 = vec4<${Pe}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${Pe}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${Pe}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${Pe}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${m}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${V.type.value}, ${O}>;
        var<workgroup> inter_results: array<array<${ie.type.value}, ${A}>, ${E}>;
        ${J.declareVariables(...ue,ie)}
        ${J.mainStart([A,E,1])}
          let output_indices = ${ie.offsetToIndices(`workgroup_index * ${E}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${B} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${O};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${O}; a_offset += ${_})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${V.getByIndices(`${V.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${V.type.value}(0);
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
            let zero_point = ${Pe}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${Pe}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            let scale = ${se.getByOffset("b_row * n_blocks_per_col + block")};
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
                let b_quantized_values = mat2x4<${Pe}>(${Array.from({length:4},(_e,nt)=>`${Pe}(b_value_lower[${nt}]), ${Pe}(b_value_upper[${nt}])`).join(", ")});
                let b_dequantized_values = (b_quantized_values - mat2x4<${Pe}>(${Array(8).fill("zero_point").join(",")})) * scale;
                inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(_e,nt)=>`${`dot(a_data${nt}, b_dequantized_values[${nt}])`}`).join(" + ")};
              }
              word_offset += ${8/m};`}return oe})()}
            }
            workgroupBarrier();
          }

          if (local_idx < ${E}) {
            var output_value: ${ie.type.value} = ${ie.type.value}(0);
            for (var b = 0u; b < ${A}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${ie.setByIndices(`${ie.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${m};${g};${A};${E}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:v,dataType:f}],dispatchGroup:{x:R},programUniforms:D}),getShaderSource:j}},t1=(e,t)=>{eg(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(rg(e.inputs,t)):e.compute(tg(e.inputs,t))},r1=e=>qe(e)}),ng,ig,ag,sg,og,ug,lg,dg,n1,I$=Y(()=>{"use strict";ge(),$e(),Te(),ng=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},ig=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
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
      `},ag=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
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
          `},sg=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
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
          `},og=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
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
          `},ug=(e,t,r)=>{switch(r.mode){case 0:return ig(e,t,r.pads.length);case 1:return ag(e,t,r.pads.length);case 2:return sg(e,t,r.pads.length);case 3:return og(e,t,r.pads.length);default:throw new Error("Invalid mode")}},lg=(e,t)=>{let r=F.padShape(e[0].dims.slice(),t.pads),n=e[0].dims,i=F.size(r),a=[{type:12,data:i},{type:6,data:t.pads}],s=e.length>=3&&e[2].data;t.mode===0&&a.push({type:s?e[2].dataType:1,data:t.value}),a.push(...ce(e[0].dims,r));let o=["rank"],u=p=>{let f=de("output",e[0].dataType,r.length),m=K("x",e[0].dataType,n.length),g=m.type.value,v=ug(f,n.length,t),_=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&_.push({name:"constant_value",type:s?g:"f32"}),`
            ${p.registerUniforms(_).declareVariables(m,f)}
            ${p.mainStart()}
            ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${f.offsetToIndices("global_idx")};

            var value = ${g}(0);
            ${v}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${s}`,inputDependencies:o},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(F.size(r)/64)},programUniforms:a}),getShaderSource:u}},dg=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),n=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,i=e[0].dims.length,a=new Int32Array(2*i).fill(0);if(e.length>=4){let o=e[3].getBigInt64Array();for(let u=0;u<o.length;u++)a[Number(o[u])]=Number(r[u]),a[Number(o[u])+i]=Number(r[u+o.length])}else r.forEach((o,u)=>a[Number(u)]=Number(o));let s=[];return a.forEach(o=>s.push(o)),{mode:t.mode,value:n,pads:s}}else return t},n1=(e,t)=>{ng(e.inputs);let r=dg(e.inputs,t);e.compute(lg(e.inputs,r),{inputs:[0]})}}),Ba,$d,xd,Td,Sd,pg,cg,Ed,kd,i1,a1,Id,s1,o1,Cd,u1,l1,d1,p1,C$=Y(()=>{"use strict";Wt(),ge(),$e(),Te(),Ba=e=>{if(Ye.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},$d=(e,t,r)=>{let n=t.format==="NHWC",i=e.dims.slice();n&&i.splice(1,0,i.pop());let a=Object.hasOwnProperty.call(t,"dilations"),s=t.kernelShape.slice(),o=t.strides.slice(),u=a?t.dilations.slice():[],p=t.pads.slice();Bo.adjustPoolAttributes(r,i,s,o,u,p);let f=Bo.computePoolOutputShape(r,i,o,u,s,p,t.autoPad,t.ceilMode),m=Object.assign({},t);a?Object.assign(m,{kernelShape:s,strides:o,pads:p,dilations:u,cacheKey:t.cacheKey}):Object.assign(m,{kernelShape:s,strides:o,pads:p,cacheKey:t.cacheKey});let g=f.slice();return g.push(g.splice(1,1)[0]),[m,n?g:f]},xd=(e,t)=>{let r=t.format==="NHWC",n=F.size(e),i=F.size(t.kernelShape),a=[{type:12,data:n},{type:12,data:i}],s=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let o=t.kernelShape[t.kernelShape.length-1],u=t.strides[t.strides.length-1],p=t.pads[t.pads.length/2-1],f=t.pads[t.pads.length-1],m=!!(p+f);a.push({type:12,data:o},{type:12,data:u},{type:12,data:p},{type:12,data:f}),s.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let g=!1;if(t.kernelShape.length===2){let v=t.kernelShape[t.kernelShape.length-2],_=t.strides[t.strides.length-2],E=t.pads[t.pads.length/2-2],A=t.pads[t.pads.length-2];g=!!(E+A),a.push({type:12,data:v},{type:12,data:_},{type:12,data:E},{type:12,data:A}),s.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[a,s,!0,m,g]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let o=F.computeStrides(t.kernelShape);a.push({type:12,data:o},{type:12,data:t.pads},{type:12,data:t.strides}),s.push({name:"kernelStrides",type:"u32",length:o.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let u=t.pads.reduce((p,f)=>p+f);return[a,s,!!u,!1,!1]}},Td=(e,t,r,n,i,a,s,o,u,p,f,m)=>{let g=i.format==="NHWC",v=t.type.value,_=de("output",t.type.tensor,n);if(i.kernelShape.length<=2){let E="",A="",T="",x=r-(g?2:1);if(f?E=`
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
            ${e.registerUniforms(u).declareVariables(t,_)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${_.offsetToIndices("global_idx")};
              var xIndices = ${_.offsetToIndices("global_idx")};

              var value = ${v}(${o});
              var pad = 0;
              ${A}
              ${E}
              ${T}
              ${s}

              output[global_idx] = value;
            }`}else{if(g)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let E=i.kernelShape.length,A=i.pads.length,T="";return p?T=`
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
            ${e.registerUniforms(u).declareVariables(t,_)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${_.offsetToIndices("global_idx")};
              var xIndices = ${_.offsetToIndices("global_idx")};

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
            }`}},Sd=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,pg=e=>`${Sd(e)};${e.countIncludePad}`,cg=e=>`${Sd(e)};${e.storageOrder};${e.dilations}`,Ed=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),kd=(e,t,r,n)=>{let[i,a]=$d(t,n,r),s=K("x",t.dataType,t.dims.length),o=s.type.value,u="value += x_val;",p="";i.countIncludePad?p+=`value /= ${o}(uniforms.kernelSize);`:p+=`value /= ${o}(i32(uniforms.kernelSize) - pad);`;let[f,m,g,v,_]=xd(a,i);f.push(...ce(t.dims,a));let E=["rank"];return{name:e,shaderCache:{hint:`${n.cacheKey};${g};${v};${_}`,inputDependencies:E},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(F.size(a)/64)},programUniforms:f}),getShaderSource:A=>Td(A,s,t.dims.length,a.length,i,u,p,0,m,g,v,_)}},i1=e=>{let t=e.count_include_pad!==0,r=Ed(e);if(r.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding/divisor) is not yet implemented in the WebGPU AveragePool kernel");let n={countIncludePad:t,...r,cacheKey:""};return{...n,cacheKey:pg(n)}},a1=(e,t)=>{Ba(e.inputs),e.compute(kd("AveragePool",e.inputs[0],!1,t))},Id={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},s1=e=>{let t=e.format;return{format:t,...Id,cacheKey:t}},o1=(e,t)=>{Ba(e.inputs),e.compute(kd("GlobalAveragePool",e.inputs[0],!0,t))},Cd=(e,t,r,n)=>{let[i,a]=$d(t,n,r),s=`
      value = max(x_val, value);
    `,o="",u=K("x",t.dataType,t.dims.length),p=["rank"],[f,m,g,v,_]=xd(a,i);return f.push(...ce(t.dims,a)),{name:e,shaderCache:{hint:`${n.cacheKey};${g};${v};${_}`,inputDependencies:p},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(F.size(a)/64)},programUniforms:f}),getShaderSource:E=>Td(E,u,t.dims.length,a.length,i,s,o,t.dataType===10?-65504:-1e5,m,g,v,_)}},u1=(e,t)=>{Ba(e.inputs),e.compute(Cd("MaxPool",e.inputs[0],!1,t))},l1=e=>{let t=e.storage_order,r=e.dilations,n=Ed(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(n.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding) is not yet implemented in the WebGPU MaxPool kernel");let i={storageOrder:t,dilations:r,...n,cacheKey:""};return{...i,cacheKey:cg(i)}},d1=e=>{let t=e.format;return{format:t,...Id,cacheKey:t}},p1=(e,t)=>{Ba(e.inputs),e.compute(Cd("GlobalMaxPool",e.inputs[0],!0,t))}}),fg,hg,c1,f1,A$=Y(()=>{"use strict";ge(),$e(),et(),Te(),fg=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,n)=>r===e[2].dims[n]).reduce((r,n)=>r&&n,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((i,a)=>a===t.axis||i===e[0].dims[a]).reduce((i,a)=>i&&a,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],n=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/n)||t.blockSize>Math.ceil(r/(n-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},hg=(e,t)=>{let r=F.normalizeAxis(t.axis,e[0].dims.length),n=e[0].dataType,i=n===3,a=e[0].dims,s=e[1].dataType,o=F.size(a),u=n===3||n===2,p=u?[Math.ceil(F.size(e[0].dims)/4)]:e[0].dims,f=e[1].dims,m=e.length>2?e[2]:void 0,g=m?u?[Math.ceil(F.size(m.dims)/4)]:m.dims:void 0,v=f.length===0||f.length===1&&f[0]===1,_=v===!1&&f.length===1,E=Je(o),A=v&&(!u||E===4),T=A?E:1,x=A&&!u?E:1,O=K("input",u?12:n,p.length,x),B=K("scale",s,f.length),R=m?K("zero_point",u?12:n,g.length):void 0,D=de("output",s,a.length,T),S=[O,B];R&&S.push(R);let k=[p,f];m&&k.push(g);let G=[{type:12,data:o/T},{type:12,data:r},{type:12,data:t.blockSize},...ce(...k,a)],j=J=>{let Q=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${J.registerUniforms(Q).declareVariables(...S,D)}
      ${J.mainStart()}
          ${J.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${D.offsetToIndices("global_idx")};

          // Set input x
          ${u?`
            let input = ${O.getByOffset("global_idx / 4")};
            let x_vec = ${i?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${T===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${O.getByOffset("global_idx")};`};

          // Set scale input
          ${v?`let scale_value= ${B.getByOffset("0")}`:_?`
            let scale_index = ${D.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${B.getByOffset("scale_index")};`:`
            var scale_indices: ${B.type.indices} = output_indices;
            let index = ${B.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${B.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${B.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${R?v?u?`
                let zero_point_input = ${R.getByOffset("0")};
                let zero_point_vec =  ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${R.getByOffset("0")}`:_?u?`
                let zero_point_index = ${D.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${R.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${D.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${R.getByOffset("zero_point_index")};`:u?`
                let zero_point_offset = ${B.indicesToOffset("scale_indices")};
                let zero_point_input = ${R.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${R.getByIndices("scale_indices")};`:`let zero_point_value = ${u?i?"i32":"u32":O.type.value}(0);`};
      // Compute and write output
      ${D.setByOffset("global_idx",`${D.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:R?["rank","rank","rank"]:["rank","rank"]},getShaderSource:j,getRunData:()=>({outputs:[{dims:a,dataType:s}],dispatchGroup:{x:Math.ceil(o/T/64),y:1,z:1},programUniforms:G})}},c1=(e,t)=>{fg(e.inputs,t),e.compute(hg(e.inputs,t))},f1=e=>qe({axis:e.axis,blockSize:e.blockSize})}),mg,gg,h1,O$=Y(()=>{"use strict";Wt(),ge(),Te(),mg=(e,t,r)=>{let n=e===t,i=e<t&&r<0,a=e>t&&r>0;if(n||i||a)throw new Error("Range these inputs' contents are invalid.")},gg=(e,t,r,n)=>{let i=Math.abs(Math.ceil((t-e)/r)),a=[i],s=i,o=[{type:12,data:s},{type:n,data:e},{type:n,data:r},...ce(a)],u=p=>{let f=de("output",n,a.length),m=f.type.value,g=[{name:"outputSize",type:"u32"},{name:"start",type:m},{name:"delta",type:m}];return`
        ${p.registerUniforms(g).declareVariables(f)}
        ${p.mainStart()}
        ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${m}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${n}`},getShaderSource:u,getRunData:()=>({outputs:[{dims:a,dataType:n}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:o})}},h1=e=>{let t=0,r=0,n=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],n=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],n=e.inputs[2].getFloat32Array()[0]),Ye.webgpu.validateInputContent&&mg(t,r,n),e.compute(gg(t,r,n,e.inputs[0].dataType),{inputs:[]})}}),yg,wg,m1,g1,z$=Y(()=>{"use strict";ge(),$e(),et(),Te(),yg=(e,t,r,n)=>{if(e!=="none"&&n!=="i32"&&n!=="u32"&&n!=="f32")throw new Error(`Input ${n} is not supported with reduction ${e}.`);let i=`{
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
                ${i}max(bitcast<f32>(oldValue), (${r}))${a}`;case"min":return n==="i32"||n==="u32"?`atomicMin(&${t}, bitcast<${n}>(${r}));`:`${i}min(bitcast<${n}>(oldValue), (${r}))${a}`;case"mul":return`${i}(bitcast<${n}>(oldValue) * (${r}))${a}`;default:throw new Error(`Reduction ${e} is not supported.`)}},wg=(e,t)=>{let r=e[0].dims,n=e[1].dims,i=r,a=1,s=Math.ceil(F.sizeToDimension(n,n.length-1)/a),o=n[n.length-1],u=F.sizeFromDimension(r,o),p=[{type:12,data:s},{type:12,data:o},{type:12,data:u},...ce(e[1].dims,e[2].dims,i)],f=m=>{let g=K("indices",e[1].dataType,e[1].dims.length),v=K("updates",e[2].dataType,e[2].dims.length,a),_=t.reduction!=="none"&&t.reduction!==""?Wy("output",e[0].dataType,i.length):de("output",e[0].dataType,i.length,a);return`
      ${m.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(g,v,_)}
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
    ${yg(t.reduction,"output[data_offset + i]","value",_.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:p}),getShaderSource:f}},m1=e=>qe({reduction:e.reduction}),g1=(e,t)=>{e.compute(wg(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),bg,vg,_g,Ad,$g,xg,Tg,Sg,Eg,kg,Ig,Cg,Od,Ag,Og,zg,Bg,Rg,y1,w1,B$=Y(()=>{"use strict";ge(),$e(),et(),Te(),bg=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},vg=(e,t,r)=>{t.every(i=>i>=0&&i<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let n=new Array(r).fill(1);return t.forEach((i,a)=>n[i]=e[a]),n},_g=(e,t,r,n,i,a)=>{let[s,o,u]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],p=e[0].dims.length;if(s>0&&e.length>s&&e[s].dims.length>0)e[s].getFloat32Array().forEach(f=>a.push(f));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(o>0&&e.length>o&&e[o].dims.length===1&&e[o].dims[0]>0){if(e[o].getFloat32Array().forEach(f=>n.push(f)),n.length!==0&&n.length!==p&&r>=18&&n.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");bg(n,t),t.axes.length>0&&vg(n,t.axes,p).forEach((f,m)=>n[m]=f)}if(u>0&&e.length>u&&e[u].dims.length===1&&e[u].dims[0]>0&&(e[u].getBigInt64Array().forEach(f=>i.push(Number(f))),i.length!==0&&i.length!==p&&r>=18&&i.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(n.length!==0&&n.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(i.length!==0&&i.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof n<"u"&&typeof i<"u"&&n.length>0&&i.length>p)throw new Error("Resize requires only of scales or sizes to be specified")},Ad=(e,t,r,n)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${n}(big / (${r}));
  let fract = ${n}(big % (${r})) / ${n}(${r});
  return whole + fract;
`,$g=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${Ad("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${Ad("xResized","lengthOriginal - 1","lengthResized - 1",t)}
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
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",xg=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",Tg=(e,t,r)=>{let n=new Array(r).fill(0).concat(new Array(r).fill(1)),i=e.length===0?n:e.slice();return t.length>0?(t.forEach((a,s)=>{n[a]=i[s],n[s+r]=i[t.length+s]}),n):i},Sg=(e,t,r,n)=>{let i=[];if(r.length>0)if(n.length>0){if(e.forEach(a=>i.push(a)),Math.max(...n)>e.length)throw new Error("axes is out of bound");n.forEach((a,s)=>i[a]=r[s])}else r.forEach(a=>i.push(a));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");i=e.map((a,s)=>Math.round(a*t[s]))}return i},Eg=(e,t,r)=>{let n=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(a=>t[a]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(a=>t[a]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let i=e.slice();return r.axes.length>0?(r.axes.forEach(a=>t[a]=n),r.axes.forEach(a=>i[a]=Math.round(e[a]*t[a]))):(t.fill(n,0,t.length),i.forEach((a,s)=>i[s]=Math.round(a*t[s]))),i},kg=(e,t,r,n,i)=>`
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
    }`,Ig=(e,t,r,n,i,a,s)=>`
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
    }`,Cg=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${pe("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,Od=(e,t,r,n)=>e.rank>n?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",Ag=(e,t,r,n,i)=>{let[a,s,o,u]=r.length===2?[-1,0,1,-1]:[0,2,3,1],p=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${p} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(row, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(col, ${r[o]} - 1))`)};
      ${Od(e,u,a,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${p} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${p} = originalIndices[${s}];
      var col:${p} = originalIndices[${o}];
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
      var x11: ${p} = getInputValue(batch, channel, row1, col1);
      var x12: ${p} = getInputValue(batch, channel, row1, col2);
      var x21: ${p} = getInputValue(batch, channel, row2, col1);
      var x22: ${p} = getInputValue(batch, channel, row2, col2);
      var dx1: ${p} = abs(row - ${p}(row1));
      var dx2: ${p} = abs(${p}(row2) - row);
      var dy1: ${p} = abs(col - ${p}(col1));
      var dy2: ${p} = abs(${p}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},Og=(e,t,r,n,i,a,s,o,u,p)=>{let f=r.length===2,m=!0,[g,v]=f?[0,1]:m?[2,3]:[1,2],_=e.type.value,E=A=>{let T=A===g?"row":"col";return`
      fn ${T}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${_} {
        var output_index = ${t.indicesGet("output_indices",A)};
        var originalIdx: ${_} = getOriginalCoordinateFromResizedCoordinate(output_index, ${i[A]},
        ${n[A]}, ${r[A]}, ${a[A]}, ${a[A]} + ${r.length});
        var fractOriginalIdx: ${_} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${o} && (originalIdx < 0 || originalIdx > (${r[A]} - 1))) {
          return ${u};
        }
        var data: array<${_}, 4> = array<${_}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${T}: ${_} = originalIdx + ${_}(i);
          if (${T} < 0 || ${T} >= ${r[A]}) {
            ${p?`coefs[i + 1] = 0.0;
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
  fn getCubicInterpolationCoefs(s: ${_}) -> array<${_}, 4> {
    var absS = abs(s);
    var coeffs: array<${_}, 4> = array<${_}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${_} = 1.0 - absS;
    var twoMinusAbsS: ${_} = 2.0 - absS;
    var onePlusAbsS: ${_} = 1.0 + absS;
    coeffs[0] = ((${s} * onePlusAbsS - 5 * ${s}) * onePlusAbsS + 8 * ${s}) * onePlusAbsS - 4 * ${s};
    coeffs[1] = ((${s} + 2) * absS - (${s} + 3)) * absS * absS + 1;
    coeffs[2] = ((${s} + 2) * oneMinusAbsS - (${s} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${s} * twoMinusAbsS - 5 * ${s}) * twoMinusAbsS + 8 * ${s}) * twoMinusAbsS - 4 * ${s};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${_}, 4>, coefs: array<${_}, 4>) -> ${_} {
    var coefsSum: ${_} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${_} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},zg=(e,t,r,n,i)=>{let[a,s,o,u,p]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],f=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${f} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(depth, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(height, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(width, ${r[u]} - 1))`)};
      ${Od(e,p,a,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${f} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${f} = originalIndices[${s}];
      var height:${f} = originalIndices[${o}];
      var width:${f} = originalIndices[${u}];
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
      var channel: u32 = ${r.length>3?`u32(originalIndices[${p}])`:"0"};
      var batch: u32 =  ${r.length>3?`u32(originalIndices[${a}])`:"0"};

      var x111: ${f} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${f} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${f} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${f} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${f} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${f} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${f} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${f} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${f} = abs(depth - ${f}(depth1));
      var dx2: ${f} = abs(${f}(depth2) - depth);
      var dy1: ${f} = abs(height - ${f}(height1));
      var dy2: ${f} = abs(${f}(height2) - height);
      var dz1: ${f} = abs(width - ${f}(width1));
      var dz2: ${f} = abs(${f}(width2) - width);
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
    }`},Bg=(e,t,r,n,i,a)=>{let s=e.dims,o=Tg(a,t.axes,s.length),u=Sg(s,n,i,t.axes),p=n.slice();n.length===0&&(p=s.map((x,O)=>x===0?1:u[O]/x),t.keepAspectRatioPolicy!=="stretch"&&(u=Eg(s,p,t)));let f=de("output",e.dataType,u.length),m=K("input",e.dataType,s.length),g=F.size(u),v=s.length===u.length&&s.every((x,O)=>x===u[O]),_=t.coordinateTransformMode==="tf_crop_and_resize",E=t.extrapolationValue,A=m.type.value,T=x=>`
      ${v?"":`
      ${$g(t.coordinateTransformMode,A)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${Cg(m,s)};
              ${xg(t.nearestMode,r,A)};
              ${Ig(m,f,s,u,p.length,o.length,_)};
              `;case"linear":return`
              ${kg(f,s,u,p.length,o.length)};
              ${(()=>{if(s.length===2||s.length===4)return`${Ag(m,f,s,_,E)}`;if(s.length===3||s.length===5)return`${zg(m,f,s,_,E)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(s.length===2||s.length===4)return`${Og(m,f,s,u,p,o,t.cubicCoeffA,_,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${x.registerUniform("output_size","u32").registerUniform("scales","f32",p.length).registerUniform("roi","f32",o.length).declareVariables(m,f)}
      ${x.mainStart()}
        ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${v?"output[global_idx] = input[global_idx];":`
        let output_indices = ${f.offsetToIndices("global_idx")};
        var input_indices: ${m.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${m.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${s.length===2||s.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${p.length>0?t.mode==="cubic"?p:p.length:""}|${i.length>0?i:""}|${o.length>0?o:""}|${v}|${t.mode==="nearest"?s.length:s}`,inputDependencies:["rank"]},getShaderSource:T,getRunData:()=>({outputs:[{dims:u,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:[{type:12,data:g},{type:1,data:p},{type:1,data:o},...ce(s,u)]})}},Rg=e=>{let t=e.customDataBuffer;return new Uint32Array(t.buffer,t.byteOffset,1)[0]},y1=(e,t)=>{let r=[],n=[],i=[],a=Rg(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");_g(e.inputs,t,a,r,n,i),e.compute(Bg(e.inputs[0],t,a,r,n,i),{inputs:[0]})},w1=e=>{let t=e.antialias,r=e.axes,n=e.coordinateTransformMode,i=e.cubicCoeffA,a=e.excludeOutside!==0,s=e.extrapolationValue,o=e.keepAspectRatioPolicy,u=e.mode,p=e.nearestMode===""?"simple":e.nearestMode;return qe({antialias:t,axes:r,coordinateTransformMode:n,cubicCoeffA:i,excludeOutside:a,extrapolationValue:s,keepAspectRatioPolicy:o,mode:u,nearestMode:p})}}),Mg,Ng,b1,R$=Y(()=>{"use strict";ge(),$e(),Te(),Mg=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],n=e[2];if(t.dataType!==r.dataType||t.dataType!==n.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let i=t.dims[t.dims.length-1],a=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==i)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==a)throw new Error("Skip must have the same sequence length as input");if(n.dims.length!==1)throw new Error("Gamma must be 1D");if(n.dims[n.dims.length-1]!==i)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let s=e[3];if(s.dims.length!==1)throw new Error("Beta must be 1D");if(s.dims[s.dims.length-1]!==i)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let s=e[4];if(s.dims.length!==1)throw new Error("Bias must be 1D");if(s.dims[s.dims.length-1]!==i)throw new Error("Bias must have the same hidden size as input")}},Ng=(e,t,r,n)=>{let i=t.simplified,a=e[0].dims,s=F.size(a),o=a,u=s,p=a.slice(-1)[0],f=n?a.slice(0,-1).concat(1):[],m=!i&&e.length>3,g=e.length>4,v=n&&r>1,_=n&&r>2,E=r>3,A=64,T=Je(p),x=[{type:12,data:u},{type:12,data:T},{type:12,data:p},{type:1,data:t.epsilon}],O=R=>{let D=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],S=[K("x",e[0].dataType,e[0].dims,T),K("skip",e[1].dataType,e[1].dims,T),K("gamma",e[2].dataType,e[2].dims,T)];m&&S.push(K("beta",e[3].dataType,e[3].dims,T)),g&&S.push(K("bias",e[4].dataType,e[4].dims,T)),S.push(de("output",e[0].dataType,o,T)),v&&S.push(de("mean_output",1,f)),_&&S.push(de("inv_std_output",1,f)),E&&S.push(de("input_skip_bias_sum",e[0].dataType,o,T));let k=ct(e[0].dataType),G=ct(1,T);return`

      ${R.registerUniforms(D).declareVariables(...S)}
      var<workgroup> sum_shared : array<${G}, ${A}>;
      var<workgroup> sum_squared_shared : array<${G}, ${A}>;

      ${R.mainStart([A,1,1])}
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
          let f32_value = ${ti(k,T,"value")};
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
        let mean = ${Ur("sum",T)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${Ur("square_sum",T)} / f32(uniforms.hidden_size) ${i?"":"- mean * mean"} + uniforms.epsilon);
        ${v?"mean_output[global_idx] = mean;":""}
        ${_?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${i?"":`- ${k}(mean)`}) *
            ${k}(inv_std_dev) * gamma[offset1d + i]
            ${m?"+ beta[offset1d + i]":""};
        }
      }`},B=[{dims:o,dataType:e[0].dataType}];return r>1&&B.push({dims:f,dataType:1}),r>2&&B.push({dims:f,dataType:1}),r>3&&B.push({dims:a,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${T};${v};${_};${E}`,inputDependencies:e.map((R,D)=>"type")},getShaderSource:O,getRunData:()=>({outputs:B,dispatchGroup:{x:Math.ceil(u/p)},programUniforms:x})}},b1=(e,t)=>{Mg(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute(Ng(e.inputs,t,e.outputCount,!1),{outputs:r})}}),Dg,Ra,Ug,zd,Lg,Pg,v1,_1,M$=Y(()=>{"use strict";ge(),$e(),et(),Te(),Dg=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,n)=>{if(e[n+1].dataType!==6&&e[n+1].dataType!==7)throw new Error(`Input ${n} must be an array of int32 or int64`)})},Ra=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(n=>r.push(Number(n)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(n=>r.push(Number(n)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},Ug=(e,t)=>{if(e.length>1){let r=Ra(e,1),n=Ra(e,2),i=Ra(e,3);return i.length===0&&(i=[...Array(e[0].dims.length).keys()]),qe({starts:r,ends:n,axes:i})}else return t},zd=(e,t,r,n,i)=>{let a=e;return e<0&&(a+=r[n[t]]),i[t]<0?Math.max(0,Math.min(a,r[n[t]]-1)):Math.max(0,Math.min(a,r[n[t]]))},Lg=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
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
      }`,Pg=(e,t)=>{let r=e[0].dims,n=F.size(r),i=t.axes.length>0?F.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],a=Ra(e,4);a.forEach(T=>T!==0||(()=>{throw new Error("step cannot be 0")})),a.length===0&&(a=Array(i.length).fill(1));let s=t.starts.map((T,x)=>zd(T,x,r,i,a)),o=t.ends.map((T,x)=>zd(T,x,r,i,a));if(i.length!==s.length||i.length!==o.length)throw new Error("start, ends and axes should have the same number of elements");if(i.length!==r.length)for(let T=0;T<r.length;++T)i.includes(T)||(s.splice(T,0,0),o.splice(T,0,r[T]),a.splice(T,0,1));let u=a.map(T=>Math.sign(T));a.forEach((T,x,O)=>{if(T<0){let B=(o[x]-s[x])/T,R=s[x],D=R+B*a[x];s[x]=D,o[x]=R,O[x]=-T}});let p=r.slice(0);i.forEach((T,x)=>{p[T]=Math.ceil((o[T]-s[T])/a[T])});let f={dims:p,dataType:e[0].dataType},m=de("output",e[0].dataType,p.length),g=K("input",e[0].dataType,e[0].dims.length),v=F.size(p),_=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:s.length},{name:"signs",type:"i32",length:u.length},{name:"steps",type:"u32",length:a.length}],E=[{type:12,data:v},{type:12,data:s},{type:6,data:u},{type:12,data:a},...ce(e[0].dims,p)],A=T=>`
      ${T.registerUniforms(_).declareVariables(g,m)}
        ${Lg(g,m,r)}
        ${T.mainStart()}
          ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${m.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${m.setByOffset("global_idx",g.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${u.length}_${s.length}_${a.length}`,inputDependencies:["rank"]},getShaderSource:A,getRunData:()=>({outputs:[f],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:E})}},v1=(e,t)=>{Dg(e.inputs,t);let r=Ug(e.inputs,t);e.compute(Pg(e.inputs,r),{inputs:[0]})},_1=e=>{let t=e.starts,r=e.ends,n=e.axes;return qe({starts:t,ends:r,axes:n})}}),Wg,Gg,$1,x1,N$=Y(()=>{"use strict";ge(),$e(),et(),Wr(),Te(),Wg=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},Gg=(e,t)=>{let r=e.inputs[0],n=r.dims,i=F.size(n),a=n.length,s=F.normalizeAxis(t.axis,a),o=s<n.length-1,u,p=[];o?(p=Array.from({length:a},(S,k)=>k),p[s]=a-1,p[a-1]=s,u=e.compute(Pt(r,p),{inputs:[r],outputs:[-1]})[0]):u=r;let f=u.dims,m=f[a-1],g=i/m,v=Je(m),_=m/v,E=64;g===1&&(E=256);let A=(S,k)=>k===4?`max(max(${S}.x, ${S}.y), max(${S}.z, ${S}.w))`:k===2?`max(${S}.x, ${S}.y)`:k===3?`max(max(${S}.x, ${S}.y), ${S}.z)`:S,T=K("x",u.dataType,u.dims,v),x=de("result",u.dataType,u.dims,v),O=T.type.value,B=ct(u.dataType)==="f32"?`var threadMax = ${O}(-3.4028234663852886e+38f);`:`var threadMax = ${O}(-65504.0h);`,R=S=>`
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
          rowSumShared = ${O}(${Ur("threadShared[0]",v)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${O}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,D=e.compute({name:"Softmax",shaderCache:{hint:`${v};${E}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:f,dataType:u.dataType}],dispatchGroup:{x:g},programUniforms:[{type:6,data:_}]}),getShaderSource:R},{inputs:[u],outputs:[o?-1:0]})[0];o&&e.compute(Pt(D,p),{inputs:[D]})},$1=(e,t)=>{Wg(e.inputs),Gg(e,t)},x1=e=>qe({axis:e.axis})}),Bd,qg,Vg,Fg,T1,D$=Y(()=>{"use strict";ge(),$e(),Te(),Bd=e=>Array.from(e.getBigInt64Array(),Number),qg=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(Bd(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},Vg=(e,t)=>{let r=[];for(let n=0;n<e.length;++n)r.push(e[n]*t[n]);return r},Fg=(e,t)=>{let r=e[0].dims,n=t??Bd(e[1]),i=Vg(r,n),a=F.size(i),s=e[0].dataType,o=K("input",s,r.length),u=de("output",s,i.length),p=f=>`
      const inputShape = ${o.indices(...r)};
      ${f.registerUniform("output_size","u32").declareVariables(o,u)}
      ${f.mainStart()}
      ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${u.offsetToIndices("global_idx")};
      var input_indices: ${o.type.indices};
      for (var i = 0; i < ${r.length}; i++) {
        let input_dim_i = ${o.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${u.indicesGet("output_indices","i")}  % input_dim_i;

        ${o.indicesSet("input_indices","i","input_dim_value")}
      }
      ${u.setByOffset("global_idx",o.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${n}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:[{type:12,data:a},...ce(e[0].dims,i)]}),getShaderSource:p}},T1=e=>{qg(e.inputs),e.compute(Fg(e.inputs),{inputs:[0]})}}),Hg,jg,S1,U$=Y(()=>{"use strict";ge(),$e(),Te(),Hg=(e,t,r,n,i)=>{let a=de("output_data",i,r.length,4),s=K("a_data",t[1].dataType,t[1].dims.length,4),o=K("b_data",t[2].dataType,t[2].dims.length,4),u=K("c_data",t[0].dataType,t[0].dims.length,4),p,f=(m,g,v)=>`select(${g}, ${m}, ${v})`;if(!n)p=a.setByOffset("global_idx",f(s.getByOffset("global_idx"),o.getByOffset("global_idx"),u.getByOffset("global_idx")));else{let m=(g,v,_="")=>{let E=`a_data[index_a${v}][component_a${v}]`,A=`b_data[index_b${v}][component_b${v}]`,T=`bool(c_data[index_c${v}] & (0xffu << (component_c${v} * 8)))`;return`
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
            ${g}[${v}] = ${_}(${f(E,A,T)});
          `};i===9?p=`
            var data = vec4<u32>(0);
            ${m("data",0,"u32")}
            ${m("data",1,"u32")}
            ${m("data",2,"u32")}
            ${m("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:p=`
            ${m("output_data[global_idx]",0)}
            ${m("output_data[global_idx]",1)}
            ${m("output_data[global_idx]",2)}
            ${m("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(u,s,o,a)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${p}
      }`},jg=e=>{let t=e[1].dims,r=e[2].dims,n=e[0].dims,i=e[1].dataType,a=!(F.areEqual(t,r)&&F.areEqual(r,n)),s=t,o=F.size(t);if(a){let p=ii.calcShape(ii.calcShape(t,r,!1),n,!1);if(!p)throw new Error("Can't perform where op on the given tensors");s=p,o=F.size(s)}let u=Math.ceil(o/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:p=>Hg(p,e,s,a,i),getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(o/64/4)},programUniforms:[{type:12,data:u},...ce(n,t,r,s)]})}},S1=e=>{e.compute(jg(e.inputs))}}),E1,L$=Y(()=>{"use strict";X_(),Kp(),J_(),e$(),t$(),r$(),n$(),u$(),d$(),p$(),c$(),f$(),h$(),m$(),g$(),y$(),w$(),b$(),v$(),_$(),$$(),x$(),T$(),S$(),E$(),k$(),Fb(),I$(),C$(),A$(),O$(),z$(),jp(),B$(),Yb(),R$(),M$(),N$(),Kb(),D$(),Wr(),Zp(),U$(),E1=new Map([["Abs",[gw]],["Acos",[yw]],["Acosh",[ww]],["Add",[Jw]],["ArgMax",[cw,Yd]],["ArgMin",[pw,Yd]],["Asin",[bw]],["Asinh",[vw]],["Atan",[_w]],["Atanh",[$w]],["Attention",[fw]],["AveragePool",[a1,i1]],["BatchNormalization",[hw]],["BiasAdd",[mw]],["BiasSplitGelu",[Xw]],["Cast",[Tw,xw]],["Ceil",[Ew]],["Clip",[Sw]],["Concat",[lb,db]],["Conv",[rp,tp]],["ConvTranspose",[vb,bb]],["Cos",[kw]],["Cosh",[Iw]],["CumSum",[_b,$b]],["DepthToSpace",[xb,Tb]],["DequantizeLinear",[c1,f1]],["DFT",[Sb,Eb]],["Div",[eb]],["Einsum",[kb,Ib]],["Elu",[Cw,Pa]],["Equal",[tb]],["Erf",[Aw]],["Exp",[Ow]],["Expand",[Cb]],["FastGelu",[Ab]],["Floor",[zw]],["FusedConv",[rp,tp]],["Gather",[zb,Ob]],["GatherElements",[Ub,Db]],["GatherBlockQuantized",[Mb,Nb]],["GatherND",[Bb,Rb]],["Gelu",[Bw]],["Gemm",[Pb,Lb]],["GlobalAveragePool",[o1,s1]],["GlobalMaxPool",[p1,d1]],["Greater",[ab]],["GreaterOrEqual",[ob]],["GridSample",[Wb,Gb]],["GroupQueryAttention",[Qb]],["HardSigmoid",[Ww,Pw]],["HardSwish",[Gw]],["InstanceNormalization",[Xb]],["LayerNormalization",[Jb]],["LeakyRelu",[Rw,Pa]],["Less",[sb]],["LessOrEqual",[ub]],["Log",[Yw]],["MatMul",[e1]],["MatMulNBits",[t1,r1]],["MaxPool",[u1,l1]],["Mul",[rb]],["MultiHeadAttention",[Vb,qb]],["Neg",[Nw]],["Not",[Mw]],["Pad",[n1]],["Pow",[nb]],["QuickGelu",[Qw,Pa]],["Range",[h1]],["Reciprocal",[Dw]],["ReduceMin",[sw]],["ReduceMean",[tw]],["ReduceMax",[aw]],["ReduceSum",[uw]],["ReduceProd",[ow]],["ReduceL1",[rw]],["ReduceL2",[nw]],["ReduceLogSum",[dw]],["ReduceLogSumExp",[iw]],["ReduceSumSquare",[lw]],["Relu",[Uw]],["Resize",[y1,w1]],["RotaryEmbedding",[Zb]],["ScatterND",[g1,m1]],["Sigmoid",[Lw]],["Sin",[qw]],["Sinh",[Vw]],["Slice",[v1,_1]],["SkipLayerNormalization",[b1]],["Split",[Hb,jb]],["Sqrt",[Fw]],["Softmax",[$1,x1]],["Sub",[ib]],["Tan",[Hw]],["Tanh",[jw]],["ThresholdedRelu",[Zw,Pa]],["Tile",[T1]],["Transpose",[qy,Vy]],["Where",[S1]]])}),k1,P$=Y(()=>{"use strict";Wt(),Cr(),Te(),k1=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,n,i){Ft(e.programInfo.name);let a=this.backend.device,s=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let o=[];for(let p of t)o.push({binding:o.length,resource:{buffer:p.buffer}});for(let p of r)o.push({binding:o.length,resource:{buffer:p.buffer}});i&&o.push({binding:o.length,resource:i});let u=a.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:o,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let p={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:u,dispatchGroup:n};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(p)}s.setPipeline(e.computePipeline),s.setBindGroup(0,u),s.dispatchWorkgroups(...n),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),Lt(e.programInfo.name)}dispose(){}build(e,t){Ft(e.name);let r=this.backend.device,n=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(p=>{r.features.has(p.feature)&&n.push(`enable ${p.extension};`)});let i=Gy(t,this.backend.device.limits),a=e.getShaderSource(i),s=`${n.join(`
`)}
${i.additionalImplementations}
${a}`,o=r.createShaderModule({code:s,label:e.name});Le("verbose",()=>`[WebGPU] ${e.name} shader code: ${s}`);let u=r.createComputePipeline({compute:{module:o,entryPoint:"main"},layout:"auto",label:e.name});return Lt(e.name),{programInfo:e,computePipeline:u,uniformVariablesInfo:i.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,n=typeof e=="number"?1:e.z||1,i=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=i&&r<=i&&n<=i)return[t,r,n];let a=t*r*n,s=Math.ceil(Math.sqrt(a));if(s>i){if(s=Math.ceil(Math.cbrt(a)),s>i)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[s,s,s]}else return[s,s,1]}}}),I1={};oi(I1,{WebGpuBackend:()=>C1});var Kg,Zg,Yg,C1,W$=Y(()=>{"use strict";Wt(),ge(),Cr(),Dy(),Y_(),L$(),P$(),Kg=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let n=0;n<e.length;++n){let i=e[n].dataType;switch(t[n]){case"none":{r.push("");break}case"type":{r.push(`${i}`);break}case"rank":{let a=e[n].dims.length;r.push(`${i};${a}`);break}case"dims":{let a=e[n].dims.join(",");r.push(`${i};${a}`);break}default:throw new Error(`unsupported input dependency: ${t[n]}`)}}return r.join("|")},Zg=(e,t,r)=>{var i,a;let n=e.name;return(i=e.shaderCache)!=null&&i.hint&&(n+="["+e.shaderCache.hint+"]"),n+=":"+r+`:${Kg(t,((a=e.shaderCache)==null?void 0:a.inputDependencies)??new Array(t.length).fill("dims"))}`,n},Yg=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},C1=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],n={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r},i=o=>t.features.has(o)&&r.push(o)&&!0;i("chromium-experimental-timestamp-query-inside-passes")||i("timestamp-query"),i("shader-f16"),i("subgroups"),this.device=await t.requestDevice(n);let a=t,s=t.info??(typeof a.requestAdapterInfo=="function"?await a.requestAdapterInfo():void 0);this.adapterInfo=new Yg(s),this.gpuDataManager=Py(this),this.programManager=new k1(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,qp(e.logLevel,!!e.debug),this.device.onuncapturederror=o=>{o.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${o.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!0}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){var e;typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose(),this.device&&((e=this.env)!=null&&e.webgpu)&&this.device.lost.then(()=>{delete this.env.webgpu.device})}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;Ft(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{var n;let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let i=0;i<t.length/2;i++){let a=r[i],s=a.kernelId,o=this.kernels.get(s),u=o.kernelType,p=o.kernelName,f=a.programName,m=a.inputTensorViews,g=a.outputTensorViews,v=t[i*2],_=t[i*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=v);let E=Number(v-this.queryTimeBase),A=Number(_-this.queryTimeBase);if(!Number.isSafeInteger(E)||!Number.isSafeInteger(A))throw new RangeError("incorrect timestamp range");if((n=this.env.webgpu.profiling)!=null&&n.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:m.map(T=>({dims:T.dims,dataType:Er(T.dataType)})),outputsMetadata:g.map(T=>({dims:T.dims,dataType:Er(T.dataType)})),kernelId:s,kernelType:u,kernelName:p,programName:f,startTime:E,endTime:A});else{let T="";m.forEach((O,B)=>{T+=`input[${B}]: [${O.dims}] | ${Er(O.dataType)}, `});let x="";g.forEach((O,B)=>{x+=`output[${B}]: [${O.dims}] | ${Er(O.dataType)}, `}),console.log(`[profiling] kernel "${s}|${u}|${p}|${f}" ${T}${x}start time: ${E} ns, execution time: ${A-E} ns`)}Ao("GPU",`${f}::${v}::${_}`)}e.unmap(),this.pendingQueries.delete(e)}),Lt()}run(e,t,r,n,i,a){Ft(e.name);let s=[];for(let x=0;x<t.length;++x){let O=t[x].data;if(O===0)continue;let B=this.gpuDataManager.get(O);if(!B)throw new Error(`no GPU data for input: ${O}`);s.push(B)}let{outputs:o,dispatchGroup:u,programUniforms:p}=e.getRunData(t),f=r.length===0?o.map((x,O)=>O):r;if(f.length!==o.length)throw new Error(`Output size ${f.length} must be equal to ${o.length}.`);let m=[],g=[];for(let x=0;x<o.length;++x){if(!Number.isInteger(f[x])||f[x]<-3||f[x]>=a)throw new Error(`Invalid output index: ${f[x]}`);if(f[x]===-3)continue;let O=f[x]===-1,B=f[x]===-2,R=O||B?i(o[x].dataType,o[x].dims):n(f[x],o[x].dataType,o[x].dims);if(m.push(R),R.data===0)continue;let D=this.gpuDataManager.get(R.data);if(!D)throw new Error(`no GPU data for output: ${R.data}`);if(O&&this.temporaryData.push(D),B){let S=this.kernelPersistentData.get(this.currentKernelId);S||(S=[],this.kernelPersistentData.set(this.currentKernelId,S)),S.push(D)}g.push(D)}if(s.length!==t.length||g.length!==m.length){if(g.length===0)return Lt(e.name),m;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let v;if(p){let x=0,O=[];p.forEach(S=>{let k=typeof S.data=="number"?[S.data]:S.data;if(k.length===0)return;let G=S.type===10?2:4,j,J;S.type===10?(J=k.length>4?16:k.length>2?8:k.length*G,j=k.length>4?16:G*k.length):(J=k.length<=2?k.length*G:16,j=16),x=Math.ceil(x/J)*J,O.push(x);let Q=S.type===10?8:4;x+=k.length>4?Math.ceil(k.length/Q)*j:k.length*G});let B=16;x=Math.ceil(x/B)*B;let R=new ArrayBuffer(x);p.forEach((S,k)=>{let G=O[k],j=typeof S.data=="number"?[S.data]:S.data;if(S.type===6)new Int32Array(R,G,j.length).set(j);else if(S.type===12)new Uint32Array(R,G,j.length).set(j);else if(S.type===10)new Uint16Array(R,G,j.length).set(j);else if(S.type===1)new Float32Array(R,G,j.length).set(j);else throw new Error(`Unsupported uniform type: ${Er(S.type)}`)});let D=this.gpuDataManager.create(x,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(D.buffer,0,R,0,x),this.gpuDataManager.release(D.id),v={offset:0,size:x,buffer:D.buffer}}let _=this.programManager.normalizeDispatchGroupSize(u),E=_[1]===1&&_[2]===1,A=Zg(e,t,E),T=this.programManager.getArtifact(A);if(T||(T=this.programManager.build(e,_),this.programManager.setArtifact(A,T),Le("info",()=>`[artifact] key: ${A}, programName: ${e.name}`)),p&&T.uniformVariablesInfo){if(p.length!==T.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${T.uniformVariablesInfo.length}, got ${p.length} in program "${T.programInfo.name}".`);for(let x=0;x<p.length;x++){let O=p[x],B=O.type,R=typeof O.data=="number"?1:O.data.length,[D,S]=T.uniformVariablesInfo[x];if(B!==D||R!==S)throw new Error(`Uniform variable ${x} mismatch: expect type ${D} with size ${S}, got type ${B} with size ${R} in program "${T.programInfo.name}".`)}}if(Le("info",()=>`[ProgramManager] run "${e.name}" (key=${A}) with ${_[0]}x${_[1]}x${_[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let x={kernelId:this.currentKernelId,programName:T.programInfo.name,inputTensorViews:t,outputTensorViews:m};this.pendingKernels.push(x),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(x)}return this.programManager.run(T,s,g,_,v),Lt(e.name),m}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,n){let i=E1.get(e);if(!i)throw new Error(`kernel not implemented: ${e}`);let a={kernelType:e,kernelName:n,kernelEntry:i[0],attributes:[i[1],r]};this.kernels.set(t,a)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let n=this.kernels.get(e);if(!n)throw new Error(`kernel not created: ${e}`);let i=n.kernelType,a=n.kernelName,s=n.kernelEntry,o=n.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${i}] ${a}" is not allowed to be called recursively`);this.currentKernelId=e,o[0]&&(o[1]=o[0](o[1]),o[0]=void 0),Le("info",()=>`[WebGPU] Start to run kernel "[${i}] ${a}"...`);let u=this.env.debug;this.temporaryData=[];try{return u&&this.device.pushErrorScope("validation"),s(t,o[1]),0}catch(p){return r.push(Promise.resolve(`[WebGPU] Kernel "[${i}] ${a}" failed. ${p}`)),1}finally{u&&r.push(this.device.popErrorScope().then(p=>p?`GPU validation error for kernel "[${i}] ${a}": ${p.message}`:null));for(let p of this.temporaryData)this.gpuDataManager.release(p.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,n){let i=this.sessionExternalDataMapping.get(e);i||(i=new Map,this.sessionExternalDataMapping.set(e,i));let a=i.get(t),s=this.gpuDataManager.registerExternalBuffer(r,n,a);return i.set(t,[s,r]),s}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let n=await jd(this,e,t);return Vp(n.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){var e;this.queryType="none",(((e=this.env.webgpu.profiling)==null?void 0:e.mode)==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){Le("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){Le("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){Le("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let n=0;n<r;n++){let i=this.getComputePassEncoder(),a=e[n];this.writeTimestamp(this.pendingDispatchNumber*2),i.setPipeline(a.computePipeline),i.setBindGroup(0,a.bindGroup),i.dispatchWorkgroups(...a.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[n]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),A1={};oi(A1,{init:()=>O1});var bo,Qg,O1,G$=Y(()=>{"use strict";ge(),Cr(),$e(),Z_(),bo=class z1{constructor(t,r,n,i){this.module=t,this.dataType=r,this.data=n,this.dims=i}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=F.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=F.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=F.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=F.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(F.size(t)!==F.size(this.dims))throw new Error("Invalid new shape");return new z1(this.module,this.dataType,this.data,t)}},Qg=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo,this.deviceLimits=t.device.limits;let n=e.PTR_SIZE,i=r/e.PTR_SIZE,a=n===4?"i32":"i64";this.opKernelContext=Number(e.getValue(n*i++,a));let s=Number(e.getValue(n*i++,a));this.outputCount=Number(e.getValue(n*i++,a)),this.customDataOffset=Number(e.getValue(n*i++,"*")),this.customDataSize=Number(e.getValue(n*i++,a));let o=[];for(let u=0;u<s;u++){let p=Number(e.getValue(n*i++,a)),f=Number(e.getValue(n*i++,"*")),m=Number(e.getValue(n*i++,a)),g=[];for(let v=0;v<m;v++)g.push(Number(e.getValue(n*i++,a)));o.push(new bo(e,p,f,g))}this.inputs=o}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){var s;let r=((s=t==null?void 0:t.inputs)==null?void 0:s.map(o=>typeof o=="number"?this.inputs[o]:o))??this.inputs,n=(t==null?void 0:t.outputs)??[],i=(o,u,p)=>new bo(this.module,u,this.output(o,p),p),a=(o,u)=>{let p=_n(o,u);if(!p)throw new Error(`Unsupported data type: ${o}`);let f=p>0?this.backend.gpuDataManager.create(p).id:0;return new bo(this.module,o,f,u)};return this.backend.run(e,r,n,i,a,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let n=this.module.PTR_SIZE,i=n===4?"i32":"i64",a=this.module.stackAlloc((1+t.length)*n);this.module.setValue(a,t.length,i);for(let s=0;s<t.length;s++)this.module.setValue(a+n*(s+1),t[s],i);return this.module._JsepOutput(this.opKernelContext,e,a)}catch(n){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${n}`)}finally{this.module.stackRestore(r)}}},O1=async(e,t,r,n)=>{let i=t.jsepInit;if(!i)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let a=(W$(),Va(I1)).WebGpuBackend,s=new a;await s.initialize(r,n),i("webgpu",[s,o=>s.alloc(Number(o)),o=>s.free(o),(o,u,p,f=!1)=>{if(f)Le("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(o)}, dst=${Number(u)}, size=${Number(p)}`),s.memcpy(Number(o),Number(u));else{Le("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(o)}, gpuDataId=${Number(u)}, size=${Number(p)}`);let m=t.HEAPU8.subarray(Number(o>>>0),Number(o>>>0)+Number(p));s.upload(Number(u),m)}},async(o,u,p)=>{Le("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${o}, dataOffset=${u}, size=${p}`),await s.download(Number(o),()=>t.HEAPU8.subarray(Number(u)>>>0,Number(u+p)>>>0))},(o,u,p)=>s.createKernel(o,Number(u),p,t.UTF8ToString(t._JsepGetNodeName(Number(u)))),o=>s.releaseKernel(o),(o,u,p,f)=>{Le("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${p}, kernel=${o}, contextDataOffset=${u}`);let m=new Qg(t,s,Number(u));return s.computeKernel(Number(o),m,f)},()=>s.captureBegin(),()=>s.captureEnd(),()=>s.replay()])}else{let a=new Ly(r);i("webnn",[a,()=>a.reserveTensorId(),s=>a.releaseTensorId(s),async(s,o,u,p,f)=>a.ensureTensor(s,o,u,p,f),(s,o)=>{a.uploadTensor(s,o)},async(s,o)=>a.downloadTensor(s,o),(s,o)=>a.registerMLContext(s,o),!!r.trace])}}}),Xg,tc,rc,Br,Jg,Rd,Do,nc,ic,Ma,e0,fn,B1,R1,Md,ac,sc,oc,M1=Y(()=>{"use strict";Wt(),H_(),j_(),ge(),On(),Lp(),Gp(),Xg=(e,t)=>{je()._OrtInit(e,t)!==0&&Ge("Can't initialize onnxruntime.")},tc=async e=>{Xg(e.wasm.numThreads,zo(e.logLevel))},rc=async(e,t)=>{var n,i;(i=(n=je()).asyncInit)==null||i.call(n);let r=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(r){if(typeof r.limits!="object"||typeof r.features!="object"||typeof r.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let a=e.webgpu.powerPreference;if(a!==void 0&&a!=="low-power"&&a!=="high-performance")throw new Error(`Invalid powerPreference setting: "${a}"`);let s=e.webgpu.forceFallbackAdapter;if(s!==void 0&&typeof s!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${s}"`);if(r=await navigator.gpu.requestAdapter({powerPreference:a,forceFallbackAdapter:s}),!r)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let a=(G$(),Va(A1)).init;t==="webgpu"&&await a("webgpu",je(),e,r),t==="webnn"&&await a("webnn",je(),e)}},Br=new Map,Jg=e=>{let t=je(),r=t.stackSave();try{let n=t.PTR_SIZE,i=t.stackAlloc(2*n);t._OrtGetInputOutputCount(e,i,i+n)!==0&&Ge("Can't get session input/output count.");let a=n===4?"i32":"i64";return[Number(t.getValue(i,a)),Number(t.getValue(i+n,a))]}finally{t.stackRestore(r)}},Rd=(e,t)=>{let r=je(),n=r.stackSave(),i=0;try{let a=r.PTR_SIZE,s=r.stackAlloc(2*a);r._OrtGetInputOutputMetadata(e,t,s,s+a)!==0&&Ge("Can't get session input/output metadata.");let o=Number(r.getValue(s,"*"));i=Number(r.getValue(s+a,"*"));let u=r.HEAP32[i/4];if(u===0)return[o,0];let p=r.HEAPU32[i/4+1],f=[];for(let m=0;m<p;m++){let g=Number(r.getValue(i+8+m*a,"*"));f.push(g!==0?r.UTF8ToString(g):Number(r.getValue(i+8+(m+p)*a,"*")))}return[o,u,f]}finally{r.stackRestore(n),i!==0&&r._OrtFree(i)}},Do=e=>{let t=je(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},nc=async(e,t)=>{var m,g,v,_;let r,n,i=je();Array.isArray(e)?[r,n]=e:e.buffer===i.HEAPU8.buffer?[r,n]=[e.byteOffset,e.byteLength]:[r,n]=Do(e);let a=0,s=0,o=0,u=[],p=[],f=[];try{if([s,u]=await By(t),(t==null?void 0:t.externalData)&&i.mountExternalData){let k=[];for(let G of t.externalData){let j=typeof G=="string"?G:G.path,J=typeof G=="string"?G:G.data;k.push(Wo(J).then(Q=>{i.mountExternalData(j,Q)}))}await Promise.all(k)}for(let k of(t==null?void 0:t.executionProviders)??[])if((typeof k=="string"?k:k.name)==="webnn"){if(i.shouldTransferToMLTensor=!1,typeof k!="string"){let G=k,j=G==null?void 0:G.context,J=G==null?void 0:G.gpuDevice,Q=G==null?void 0:G.deviceType,V=G==null?void 0:G.powerPreference;j?i.currentContext=j:J?i.currentContext=await i.webnnCreateMLContext(J):i.currentContext=await i.webnnCreateMLContext({deviceType:Q,powerPreference:V})}else i.currentContext=await i.webnnCreateMLContext();break}a=await i._OrtCreateSession(r,n,s),(m=i.webgpuOnCreateSession)==null||m.call(i,a),a===0&&Ge("Can't create a session."),(g=i.jsepOnCreateSession)==null||g.call(i),i.currentContext&&(i.webnnRegisterMLContext(a,i.currentContext),i.currentContext=void 0,i.shouldTransferToMLTensor=!0);let[E,A]=Jg(a),T=!!(t!=null&&t.enableGraphCapture),x=[],O=[],B=[],R=[],D=[];for(let k=0;k<E;k++){let[G,j,J]=Rd(a,k);G===0&&Ge("Can't get an input name."),p.push(G);let Q=i.UTF8ToString(G);x.push(Q),B.push(j===0?{name:Q,isTensor:!1}:{name:Q,isTensor:!0,type:Er(j),shape:J})}for(let k=0;k<A;k++){let[G,j,J]=Rd(a,k+E);G===0&&Ge("Can't get an output name."),f.push(G);let Q=i.UTF8ToString(G);O.push(Q),R.push(j===0?{name:Q,isTensor:!1}:{name:Q,isTensor:!0,type:Er(j),shape:J});{if(T&&(t==null?void 0:t.preferredOutputLocation)===void 0){D.push("gpu-buffer");continue}let V=typeof(t==null?void 0:t.preferredOutputLocation)=="string"?t.preferredOutputLocation:((v=t==null?void 0:t.preferredOutputLocation)==null?void 0:v[Q])??"cpu",N=i.webnnIsGraphOutput;if(V==="cpu"&&N&&N(a,Q)){D.push("ml-tensor-cpu-output");continue}if(V!=="cpu"&&V!=="cpu-pinned"&&V!=="gpu-buffer"&&V!=="ml-tensor")throw new Error(`Not supported preferred output location: ${V}.`);if(T&&V!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${V}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);D.push(V)}}let S=null;return D.some(k=>k==="gpu-buffer"||k==="ml-tensor"||k==="ml-tensor-cpu-output")&&(o=i._OrtCreateBinding(a),o===0&&Ge("Can't create IO binding."),S={handle:o,outputPreferredLocations:D,outputPreferredLocationsEncoded:D.map(k=>k==="ml-tensor-cpu-output"?"ml-tensor":k).map(k=>Hd(k))}),Br.set(a,[a,p,f,S,T,!1]),[a,x,O,B,R]}catch(E){throw p.forEach(A=>i._OrtFree(A)),f.forEach(A=>i._OrtFree(A)),o!==0&&i._OrtReleaseBinding(o)!==0&&Ge("Can't release IO binding."),a!==0&&i._OrtReleaseSession(a)!==0&&Ge("Can't release session."),E}finally{i._free(r),s!==0&&i._OrtReleaseSessionOptions(s)!==0&&Ge("Can't release session options."),u.forEach(E=>i._free(E)),(_=i.unmountExternalData)==null||_.call(i)}},ic=e=>{var u,p,f;let t=je(),r=Br.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[n,i,a,s,o]=r;s&&(o&&t._OrtClearBoundOutputs(s.handle)!==0&&Ge("Can't clear bound outputs."),t._OrtReleaseBinding(s.handle)!==0&&Ge("Can't release IO binding.")),(u=t.jsepOnReleaseSession)==null||u.call(t,e),(p=t.webnnOnReleaseSession)==null||p.call(t,e),(f=t.webgpuOnReleaseSession)==null||f.call(t,e),i.forEach(m=>t._OrtFree(m)),a.forEach(m=>t._OrtFree(m)),t._OrtReleaseSession(n)!==0&&Ge("Can't release session."),Br.delete(e)},Ma=new Map,e0=1,fn=new Map,B1=e=>{let t=je(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a LoRA adapter. failed to allocate a buffer of size ${e.byteLength}.`);try{t.HEAPU8.set(e,r);let n=t._OrtCreateLoraAdapter(r,e.byteLength);n===0&&Ge("Can't create a LoRA adapter.");let i=e0++;return Ma.set(i,n),i}finally{t._free(r)}},R1=e=>{let t=je(),r=Ma.get(e);if(r===void 0)throw new Error(`cannot release LoRA adapter. invalid adapter id: ${e}`);if(fn.has(e))throw new Error(`cannot release LoRA adapter. the adapter is used by a run in progress. adapter id: ${e}`);t._OrtReleaseLoraAdapter(r)!==0&&Ge("Can't release LoRA adapter."),Ma.delete(e)},Md=async(e,t,r,n,i,a,s=!1)=>{if(!e){t.push(0);return}let o=je(),u=o.PTR_SIZE,p=e[0],f=e[1],m=e[3],g=m,v,_;if(p==="string"&&(m==="gpu-buffer"||m==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(s&&m!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${a} when enableGraphCapture is true.`);if(m==="gpu-buffer"){let T=e[2].gpuBuffer;_=_n(vn(p),f);{let x=o.jsepRegisterBuffer;if(!x)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');v=x(n,a,T,_)}}else if(m==="ml-tensor"){let T=e[2].mlTensor;_=_n(vn(p),f);let x=o.webnnRegisterMLTensor;if(!x)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');v=x(n,T,vn(p),f)}else{let T=e[2];if(Array.isArray(T)){_=u*T.length,v=o._malloc(_),r.push(v);for(let x=0;x<T.length;x++){if(typeof T[x]!="string")throw new TypeError(`tensor data at index ${x} is not a string`);o.setValue(v+x*u,tr(T[x],r),"*")}}else{let x=o.webnnIsGraphInput,O=o.webnnIsGraphOutput;if(p!=="string"&&x&&O){let B=o.UTF8ToString(i);if(x(n,B)||O(n,B)){let R=vn(p);_=_n(R,f),g="ml-tensor";let D=o.webnnCreateTemporaryTensor,S=o.webnnUploadTensor;if(!D||!S)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let k=await D(n,R,f);S(k,new Uint8Array(T.buffer,T.byteOffset,T.byteLength)),v=k}else _=T.byteLength,v=o._malloc(_),r.push(v),o.HEAPU8.set(new Uint8Array(T.buffer,T.byteOffset,_),v)}else _=T.byteLength,v=o._malloc(_),r.push(v),o.HEAPU8.set(new Uint8Array(T.buffer,T.byteOffset,_),v)}}let E=o.stackSave(),A=o.stackAlloc(4*f.length);try{f.forEach((x,O)=>o.setValue(A+O*u,x,u===4?"i32":"i64"));let T=o._OrtCreateTensor(vn(p),v,_,A,f.length,Hd(g));T===0&&Ge(`Can't create tensor for input/output. session=${n}, index=${a}.`),t.push(T)}finally{o.stackRestore(E)}},ac=async(e,t,r,n,i,a,s=[])=>{var N,se,ue,le;let o=je(),u=o.PTR_SIZE,p=Br.get(e);if(!p)throw new Error(`cannot run inference. invalid session id: ${e}`);let f=p[0],m=p[1],g=p[2],v=p[3],_=p[4],E=p[5],A=[];if(s.length>0){if(v)throw new Error("LoRA adapters are not supported for a session that uses IO binding, e.g. when an output is preferred to be on GPU, or when the WebNN execution provider produces an output.");for(let ne of s){let ie=Ma.get(ne);if(ie===void 0)throw new Error(`cannot run inference. invalid LoRA adapter id: ${ne}`);A.push(ie)}}let T=t.length,x=n.length,O=0,B=[],R=[],D=[],S=[],k=[],G=o.stackSave(),j=o.stackAlloc(T*u),J=o.stackAlloc(T*u),Q=o.stackAlloc(x*u),V=o.stackAlloc(x*u);try{for(let W of s)fn.set(W,(fn.get(W)??0)+1);[O,B]=zy(a,A),Tn("wasm prepareInputOutputTensor");for(let W=0;W<T;W++)await Md(r[W],R,S,e,m[t[W]],t[W],_);for(let W=0;W<x;W++)await Md(i[W],D,S,e,g[n[W]],T+n[W],_);Sn("wasm prepareInputOutputTensor");for(let W=0;W<T;W++)o.setValue(j+W*u,R[W],"*"),o.setValue(J+W*u,m[t[W]],"*");for(let W=0;W<x;W++)o.setValue(Q+W*u,D[W],"*"),o.setValue(V+W*u,g[n[W]],"*");if(v&&!E){let{handle:W,outputPreferredLocations:re,outputPreferredLocationsEncoded:oe}=v;if(m.length!==T)throw new Error(`input count from feeds (${T}) is expected to be always equal to model's input count (${m.length}).`);Tn("wasm bindInputsOutputs");for(let Z=0;Z<T;Z++){let Ae=t[Z];await o._OrtBindInput(W,m[Ae],R[Z])!==0&&Ge(`Can't bind input[${Z}] for session=${e}.`)}for(let Z=0;Z<x;Z++){let Ae=n[Z];(N=i[Z])!=null&&N[3]?(k.push(D[Z]),o._OrtBindOutput(W,g[Ae],D[Z],0)!==0&&Ge(`Can't bind pre-allocated output[${Z}] for session=${e}.`)):o._OrtBindOutput(W,g[Ae],0,oe[Ae])!==0&&Ge(`Can't bind output[${Z}] to ${re[Z]} for session=${e}.`)}Sn("wasm bindInputsOutputs"),Br.set(e,[f,m,g,v,_,!0])}(se=o.jsepOnRunStart)==null||se.call(o,f),(ue=o.webnnOnRunStart)==null||ue.call(o,f);let ne;v?ne=await o._OrtRunWithBinding(f,v.handle,x,Q,O):ne=await o._OrtRun(f,J,j,T,V,x,Q,O),ne!==0&&Ge("failed to call OrtRun().");let ie=[],Pe=[];Tn("wasm ProcessOutputTensor");for(let W=0;W<x;W++){let re=Number(o.getValue(Q+W*u,"*"));if(re===D[W]||k.includes(D[W])){ie.push(i[W]),re!==D[W]&&o._OrtReleaseTensor(re)!==0&&Ge("Can't release tensor.");continue}let oe=o.stackSave(),Z=o.stackAlloc(4*u),Ae=!1,ve,_e=0;try{o._OrtGetTensorData(re,Z,Z+u,Z+2*u,Z+3*u)!==0&&Ge(`Can't access output tensor data on index ${W}.`);let nt=u===4?"i32":"i64",Qe=Number(o.getValue(Z,nt));_e=o.getValue(Z+u,"*");let wt=o.getValue(Z+u*2,"*"),Gt=Number(o.getValue(Z+u*3,nt)),Se=[];for(let ke=0;ke<Gt;ke++)Se.push(Number(o.getValue(wt+ke*u,nt)));o._OrtFree(wt)!==0&&Ge("Can't free memory for tensor dims.");let ye=Se.reduce((ke,be)=>ke*be,1);ve=Er(Qe);let ze=v==null?void 0:v.outputPreferredLocations[n[W]];if(ve==="string"){if(ze==="gpu-buffer"||ze==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let ke=[];for(let be=0;be<ye;be++){let Ve=o.getValue(_e+be*u,"*"),ot=o.getValue(_e+(be+1)*u,"*"),$t=be===ye-1?void 0:ot-Ve;ke.push(o.UTF8ToString(Ve,$t))}ie.push([ve,Se,ke,"cpu"])}else if(ze==="gpu-buffer"&&ye>0){let ke=o.jsepGetBuffer;if(!ke)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let be=ke(_e),Ve=_n(Qe,ye);if(Ve===void 0||!Pp(ve))throw new Error(`Unsupported data type: ${ve}`);Ae=!0,ie.push([ve,Se,{gpuBuffer:be,download:o.jsepCreateDownloader(be,Ve,ve),dispose:()=>{o._OrtReleaseTensor(re)!==0&&Ge("Can't release tensor.")}},"gpu-buffer"])}else if(ze==="ml-tensor"&&ye>0){let ke=o.webnnEnsureTensor,be=o.webnnIsGraphInputOutputTypeSupported;if(!ke||!be)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(_n(Qe,ye)===void 0||!Wp(ve))throw new Error(`Unsupported data type: ${ve}`);if(!be(e,ve,!1))throw new Error(`preferredLocation "ml-tensor" for ${ve} output is not supported by current WebNN Context.`);let Ve=await ke(e,_e,Qe,Se,!1);Ae=!0,ie.push([ve,Se,{mlTensor:Ve,download:o.webnnCreateMLTensorDownloader(_e,ve),dispose:()=>{o.webnnReleaseTensorId(_e),o._OrtReleaseTensor(re)}},"ml-tensor"])}else if(ze==="ml-tensor-cpu-output"&&ye>0){let ke=o.webnnCreateMLTensorDownloader(_e,ve)(),be=ie.length;Ae=!0,Pe.push((async()=>{let Ve=[be,await ke];return o.webnnReleaseTensorId(_e),o._OrtReleaseTensor(re),Ve})()),ie.push([ve,Se,[],"cpu"])}else{let ke=Po(ve),be=new ke(ye);new Uint8Array(be.buffer,be.byteOffset,be.byteLength).set(o.HEAPU8.subarray(_e,_e+be.byteLength)),ie.push([ve,Se,be,"cpu"])}}finally{o.stackRestore(oe),ve==="string"&&_e&&o._free(_e),Ae||o._OrtReleaseTensor(re)}}v&&!_&&(o._OrtClearBoundOutputs(v.handle)!==0&&Ge("Can't clear bound outputs."),Br.set(e,[f,m,g,v,_,!1]));for(let[W,re]of await Promise.all(Pe))ie[W][2]=re;return Sn("wasm ProcessOutputTensor"),ie}finally{(le=o.webnnOnRunEnd)==null||le.call(o,f),o.stackRestore(G),R.forEach(ne=>o._OrtReleaseTensor(ne)),D.forEach(ne=>o._OrtReleaseTensor(ne)),S.forEach(ne=>o._free(ne)),O!==0&&o._OrtReleaseRunOptions(O),B.forEach(ne=>o._free(ne));for(let ne of s){let ie=fn.get(ne)-1;ie===0?fn.delete(ne):fn.set(ne,ie)}}},sc=e=>{let t=je(),r=Br.get(e);if(!r)throw new Error("invalid session id");let n=r[0],i=t._OrtEndProfiling(n);i===0&&Ge("Can't get an profile file name."),t._OrtFree(i)},oc=e=>{let t=[];for(let r of e){let n=r[2];!Array.isArray(n)&&"buffer"in n&&t.push(n.buffer)}return t}}),dr,kt,Qn,Na,Da,vo,Nd,_o,hn,mn,t0,N1,D1,U1,L1,P1,W1,G1,q1,V1,uc=Y(()=>{"use strict";Wt(),M1(),On(),Dp(),Gp(),dr=()=>!!Ye.wasm.proxy&&typeof document<"u",Qn=!1,Na=!1,Da=!1,_o=new Map,hn=(e,t)=>{let r=_o.get(e);r?r.push(t):_o.set(e,[t])},mn=()=>{if(Qn||!Na||Da||!kt)throw new Error("worker not ready")},t0=e=>{switch(e.data.type){case"init-wasm":Qn=!1,e.data.err?(Da=!0,Nd[1](e.data.err)):(Na=!0,Nd[0]()),vo&&(URL.revokeObjectURL(vo),vo=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=_o.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},N1=async()=>{if(!Na){if(Qn)throw new Error("multiple calls to 'initWasm()' detected.");if(Da)throw new Error("previous call to 'initWasm()' failed.");if(Qn=!0,dr())return new Promise((e,t)=>{kt==null||kt.terminate(),Ay().then(([r,n])=>{try{kt=n,kt.onerror=a=>t(a),kt.onmessage=t0,Nd=[e,t];let i={type:"init-wasm",in:Ye};!i.in.wasm.wasmPaths&&(r||Fd)&&(i.in.wasm.wasmPaths={wasm:new URL("/assets/ort-wasm-simd-threaded.jsep-Dt5UNR3U.wasm",import.meta.url).href}),kt.postMessage(i),vo=r}catch(i){t(i)}},t)});try{await Up(Ye.wasm),await tc(Ye),Na=!0}catch(e){throw Da=!0,e}finally{Qn=!1}}},D1=async e=>{if(dr())return mn(),new Promise((t,r)=>{hn("init-ep",[t,r]);let n={type:"init-ep",in:{epName:e,env:Ye}};kt.postMessage(n)});await rc(Ye,e)},U1=async e=>dr()?(mn(),new Promise((t,r)=>{hn("copy-from",[t,r]);let n={type:"copy-from",in:{buffer:e}};kt.postMessage(n,[e.buffer])})):Do(e),L1=async(e,t)=>{if(dr()){if(t!=null&&t.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return mn(),new Promise((r,n)=>{hn("create",[r,n]);let i={type:"create",in:{model:e,options:{...t}}},a=[];e instanceof Uint8Array&&a.push(e.buffer),kt.postMessage(i,a)})}else return nc(e,t)},P1=async e=>{if(dr())return mn(),new Promise((t,r)=>{hn("release",[t,r]);let n={type:"release",in:e};kt.postMessage(n)});ic(e)},W1=async e=>{if(dr())throw new Error("LoRA adapter is not supported for proxy.");let t=typeof e=="string"?await Wo(e):e;return B1(t)},G1=async e=>{if(dr())throw new Error("LoRA adapter is not supported for proxy.");R1(e)},q1=async(e,t,r,n,i,a,s)=>{if(dr()){if(s.length>0)throw new Error("LoRA adapter is not supported for proxy.");if(r.some(o=>o[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(i.some(o=>o))throw new Error("pre-allocated output tensor is not supported for proxy.");return mn(),new Promise((o,u)=>{hn("run",[o,u]);let p=r,f={type:"run",in:{sessionId:e,inputIndices:t,inputs:p,outputIndices:n,options:a}};kt.postMessage(f,oc(p))})}else return ac(e,t,r,n,i,a,s)},V1=async e=>{if(dr())return mn(),new Promise((t,r)=>{hn("end-profiling",[t,r]);let n={type:"end-profiling",in:e};kt.postMessage(n)});sc(e)}}),lc,F1=Y(()=>{"use strict";Wt(),uc(),lc=class{async loadAdapter(e){Ft(),this.adapterId=await W1(e),Lt()}async dispose(){return G1(this.adapterId)}}}),Dd,r0,H1,q$=Y(()=>{"use strict";Wt(),F1(),uc(),ge(),Np(),Gp(),Dd=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},r0=e=>{switch(e[3]){case"cpu":return new nr(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!Pp(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:n,dispose:i}=e[2];return nr.fromGpuBuffer(r,{dataType:t,dims:e[1],download:n,dispose:i})}case"ml-tensor":{let t=e[0];if(!Wp(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:n,dispose:i}=e[2];return nr.fromMLTensor(r,{dataType:t,dims:e[1],download:n,dispose:i})}default:throw new Error(`invalid data location: ${e[3]}`)}},H1=class{async fetchModelAndCopyToWasmMemory(e){return U1(await Wo(e))}async loadModel(e,t){Ft();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await L1(r,t),Lt()}async dispose(){return P1(this.sessionId)}async run(e,t,r,n=[]){Ft();let i=n.map(v=>{if(!(v instanceof lc))throw new Error("LoRA adapter was not created by the WebAssembly backend.");return v.adapterId}),a=[],s=[];Object.entries(e).forEach(v=>{let _=v[0],E=v[1],A=this.inputNames.indexOf(_);if(A===-1)throw new Error(`invalid input '${_}'`);a.push(E),s.push(A)});let o=[],u=[];Object.entries(t).forEach(v=>{let _=v[0],E=v[1],A=this.outputNames.indexOf(_);if(A===-1)throw new Error(`invalid output '${_}'`);o.push(E),u.push(A)});let p=a.map((v,_)=>Dd(v,()=>`input "${this.inputNames[s[_]]}"`)),f=o.map((v,_)=>v?Dd(v,()=>`output "${this.outputNames[u[_]]}"`):null),m=await q1(this.sessionId,s,p,u,f,r,i),g={};for(let v=0;v<m.length;v++)g[this.outputNames[u[v]]]=o[v]??r0(m[v]);return Lt(),g}startProfiling(){}endProfiling(){V1(this.sessionId)}}}),j1,V$=Y(()=>{"use strict";j1=e=>{if(e!=null&&e.epContextDataRead)throw new Error('session option "epContextDataRead" is not supported by ONNX Runtime Web')}}),K1={};oi(K1,{OnnxruntimeWebAssemblyBackend:()=>ap,initializeFlags:()=>ip,wasmBackend:()=>Z1});var ip,ap,Z1,F$=Y(()=>{"use strict";Wt(),F1(),uc(),q$(),V$(),ip=()=>{(typeof Ye.wasm.initTimeout!="number"||Ye.wasm.initTimeout<0)&&(Ye.wasm.initTimeout=0);let e=Ye.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),Ye.wasm.simd=!1),typeof Ye.wasm.proxy!="boolean"&&(Ye.wasm.proxy=!1),typeof Ye.wasm.trace!="boolean"&&(Ye.wasm.trace=!1),typeof Ye.wasm.numThreads!="number"||!Number.isInteger(Ye.wasm.numThreads)||Ye.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)Ye.wasm.numThreads=1;else{let t=typeof navigator>"u"?k_("node:os").cpus().length:navigator.hardwareConcurrency;Ye.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},ap=class{async init(e){ip(),await N1(),await D1(e)}async createInferenceSessionHandler(e,t){j1(t);let r=new H1;return await r.loadModel(e,t),r}async createLoraAdapterHandler(e){let t=new lc;return await t.loadAdapter(e),t}},Z1=new ap});Wt();Wt();Wt();var H$="1.31.1";{let e=(F$(),Va(K1)).wasmBackend;ei("webgpu",e,5),ei("webnn",e,5),ei("cpu",e,10),ei("wasm",e,10)}Object.defineProperty(Ye.versions,"web",{value:H$,enumerable:!0});/**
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
 */Ye.wasm.wasmPaths="https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/";Ye.wasm.numThreads=1;const Be=e=>document.getElementById(e),Go=Be("fileInput"),Lr=Be("dropzone"),Y1=Be("editor"),j$="https://huggingface.co/vlad-grig/realesr-general-x4v3-onnx/resolve/main/onnx/model_fp16.onnx",n0="https://huggingface.co/vlad-grig/realesr-general-x4v3-onnx/resolve/main/onnx/model.onnx",K$="https://huggingface.co/fazicreations134/pixlume-ai-models/resolve/main/modnet.onnx",Z$="https://huggingface.co/fazicreations134/pixlume-ai-models/resolve/main/gfpgan.onnx";let Ir=null,Q1="image",ri=null,Uo=3840,sp="image/png",En=null,Dt=null,pr=null,gn=null,Ud=null,Ld=null,So="",op=!1,X1=!1,i0=!1,dc=!1,up="free";const J1=document.createElement("div");J1.innerHTML=`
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
`;const a0=document.querySelector(".controls");a0.insertBefore(J1,a0.querySelector(".primary-button"));Be("bgToggle").onchange=e=>{op=e.target.checked};Be("portraitToggle").onchange=e=>{X1=e.target.checked};Be("cropToggle").onchange=e=>{i0=e.target.checked,Be("cropOptions").style.display=i0?"flex":"none"};Be("cropRatio").onchange=e=>{up=e.target.value};let kr=null;function Y$(e,t){const r=document.createElement("canvas"),n=e.naturalWidth||e.width,i=e.naturalHeight||e.height;let a=n/i;if(t!=="free"){const f=t.split(":").map(Number);a=f[0]/f[1]}let s=0,o=0,u=n,p=i;return n/i>a?(u=i*a,s=(n-u)/2):(p=n/a,o=(i-p)/2),r.width=Math.round(u),r.height=Math.round(p),r.getContext("2d").drawImage(e,s,o,u,p,0,0,r.width,r.height),r}Be("applyCrop").onclick=()=>{if(Ir){if(up==="free"){kr=null,Ut("Original image dimensions restored.");return}kr=Y$(Ir,up),Be("preview").src=kr.toDataURL("image/png"),Be("fileMeta").textContent=`${kr.width} × ${kr.height} px · Cropped`,Ut("Crop applied successfully.")}};Be("resetCrop").onclick=()=>{kr=null,Ir&&(Be("preview").src=ri,Be("fileMeta").textContent=`${Ir.naturalWidth} × ${Ir.naturalHeight} px`),Ut("Crop reset.")};Be("browseBtn").onclick=()=>Go.click();Lr.onclick=e=>{e.target.id!=="browseBtn"&&Go.click()};["dragenter","dragover"].forEach(e=>{Lr.addEventListener(e,t=>{t.preventDefault(),Lr.classList.add("drag")})});["dragleave","drop"].forEach(e=>{Lr.addEventListener(e,t=>{t.preventDefault(),Lr.classList.remove("drag")})});Lr.addEventListener("drop",e=>{var r;const t=(r=e.dataTransfer.files)==null?void 0:r[0];t&&ev(t)});Go.addEventListener("change",e=>{var r;const t=(r=e.target.files)==null?void 0:r[0];t&&ev(t)});function ev(e){if(!["image/png","image/jpeg","image/webp"].includes(e.type))return Ut("Please choose PNG, JPG or WebP.");if(e.size>25*1024*1024)return Ut("Please use an image smaller than 25 MB.");const t=URL.createObjectURL(e),r=new Image;r.onload=()=>{ri&&URL.revokeObjectURL(ri),ri=t,Ir=r,kr=null,Q1=e.name.replace(/\.[^.]+$/,"")||"image",Be("preview").src=t,Be("fileMeta").textContent=`${r.naturalWidth} × ${r.naturalHeight} px · ${(e.size/1048576).toFixed(2)} MB`,Lr.classList.add("hidden"),Y1.classList.remove("hidden"),Be("upscaleBtn").disabled=!1,Be("result").classList.add("hidden"),Dt&&URL.revokeObjectURL(Dt),pr&&URL.revokeObjectURL(pr),Dt=null,pr=null,En=null,Ut("Image ready.")},r.onerror=()=>{URL.revokeObjectURL(t),Ut("Image could not be opened.")},r.src=t}Be("removeBtn").onclick=()=>{Ir=null,kr=null,Go.value="",Y1.classList.add("hidden"),Lr.classList.remove("hidden"),Be("result").classList.add("hidden"),Be("upscaleBtn").disabled=!0,[ri,Dt,pr].forEach(e=>{e&&URL.revokeObjectURL(e)}),ri=null,Dt=null,pr=null,En=null};document.querySelectorAll(".resolution").forEach(e=>{e.onclick=()=>{document.querySelectorAll(".resolution").forEach(t=>{t.classList.remove("active")}),e.classList.add("active"),Uo=Number(e.dataset.size)}});document.querySelectorAll(".format").forEach(e=>{e.onclick=()=>{document.querySelectorAll(".format").forEach(t=>{t.classList.remove("active")}),e.classList.add("active"),sp=e.dataset.format}});function Ut(e){Be("status").textContent=e}function Mr(e,t){Be("progress").classList.remove("hidden"),Be("progressBar").style.width=`${e}%`,Be("progressPct").textContent=`${Math.round(e)}%`,Be("progressText").textContent=t}async function Q$(){if(gn)return gn;Ut("Loading upscaler model...");try{return navigator.gpu?(gn=await hp.create(j$,{executionProviders:["webgpu"]}),So="WebGPU"):(gn=await ni.create(n0,{executionProviders:["wasm"]}),So="WASM CPU"),gn}catch(e){return console.warn("WebGPU failed. Trying WASM.",e),gn=await ni.create(n0,{executionProviders:["wasm"]}),So="WASM CPU",gn}}async function X$(){return Ud||(Ut("Loading MODNet background model..."),Ud=await ni.create(K$,{executionProviders:["wasm"]})),Ud}async function J$(){return Ld||(Ut("Loading GFPGAN portrait model..."),Ld=await ni.create(Z$,{executionProviders:["wasm"]})),Ld}function tv(e,t=null,r=!1){const n=t||e.width,i=t||e.height,a=document.createElement("canvas");a.width=n,a.height=i;const s=a.getContext("2d",{willReadFrequently:!0});s.drawImage(e,0,0,n,i);const o=s.getImageData(0,0,n,i).data,u=n*i,p=new Float32Array(u*3);for(let f=0;f<u;f++)for(let m=0;m<3;m++){const g=o[f*4+m]/255;p[m*u+f]=r?g*2-1:g}return new nr("float32",p,[1,3,i,n])}function e2(e,t=!1){const r=e.dims,n=r[r.length-2],i=r[r.length-1];r[1];const a=n*i,s=document.createElement("canvas");s.width=i,s.height=n;const o=s.getContext("2d"),u=o.createImageData(i,n);for(let p=0;p<a;p++){for(let f=0;f<3;f++){let m=e.data[f*a+p];t&&(m=(m+1)/2),u.data[p*4+f]=Math.max(0,Math.min(255,Math.round(m*255)))}u.data[p*4+3]=255}return o.putImageData(u,0,0),s}async function t2(e){var a;const t=await X$(),n=tv(e,512,!0);let i;try{i=await t.run({[t.inputNames[0]]:n});const s=i[t.outputNames[0]],o=document.createElement("canvas");o.width=s.dims[s.dims.length-1],o.height=s.dims[s.dims.length-2];const u=o.getContext("2d"),p=u.createImageData(o.width,o.height);for(let g=0;g<s.data.length;g++){let v=s.data[g];v=Math.max(0,Math.min(1,v));const _=Math.round(v*255);p.data[g*4]=255,p.data[g*4+1]=255,p.data[g*4+2]=255,p.data[g*4+3]=_}u.putImageData(p,0,0);const f=document.createElement("canvas");f.width=e.width,f.height=e.height;const m=f.getContext("2d");return m.drawImage(e,0,0),m.globalCompositeOperation="destination-in",m.drawImage(o,0,0,f.width,f.height),m.globalCompositeOperation="source-over",f}finally{(a=n.dispose)==null||a.call(n),i&&Object.values(i).forEach(s=>{var o;return(o=s.dispose)==null?void 0:o.call(s)})}}async function r2(e){var i;const t=await J$(),r=tv(e,512,!0);let n;try{n=await t.run({[t.inputNames[0]]:r});const a=e2(n[t.outputNames[0]],!0),s=document.createElement("canvas");s.width=e.width,s.height=e.height;const o=s.getContext("2d");return o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high",o.drawImage(a,0,0,s.width,s.height),s}finally{(i=r.dispose)==null||i.call(r),n&&Object.values(n).forEach(a=>{var s;return(s=a.dispose)==null?void 0:s.call(a)})}}function n2(e){const t=e.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,e.width,e.height).data,r=e.width*e.height,n=new Float32Array(r*3);for(let i=0;i<r;i++)n[i]=t[i*4]/255,n[r+i]=t[i*4+1]/255,n[r*2+i]=t[i*4+2]/255;return new rr("float32",n,[1,3,e.height,e.width])}function i2(e){const[,,t,r]=e.dims,n=e.data,i=t*r,a=document.createElement("canvas");a.width=r,a.height=t;const s=a.getContext("2d"),o=s.createImageData(r,t);for(let u=0;u<i;u++)o.data[u*4]=Math.max(0,Math.min(255,Math.round(n[u]*255))),o.data[u*4+1]=Math.max(0,Math.min(255,Math.round(n[i+u]*255))),o.data[u*4+2]=Math.max(0,Math.min(255,Math.round(n[i*2+u]*255))),o.data[u*4+3]=255;return s.putImageData(o,0,0),a}async function a2(e,t){var i;const r=n2(t);let n;try{return n=await e.run({[e.inputNames[0]]:r}),i2(n[e.outputNames[0]])}finally{(i=r.dispose)==null||i.call(r),n&&Object.values(n).forEach(a=>{var s;return(s=a.dispose)==null?void 0:s.call(a)})}}async function s2(e,t,r){const s=t.width*4,o=t.height*4,u=r/Math.max(s,o),p=document.createElement("canvas");p.width=Math.max(1,Math.round(s*u)),p.height=Math.max(1,Math.round(o*u));const f=p.getContext("2d"),m=Math.ceil(t.width/484),g=Math.ceil(t.height/484),v=m*g;let _=0;for(let E=0;E<t.height;E+=484)for(let A=0;A<t.width;A+=484){const T=Math.max(0,A-16),x=Math.max(0,E-16),O=Math.min(t.width,A+484+16),B=Math.min(t.height,E+484+16),R=document.createElement("canvas");R.width=O-T,R.height=B-x,R.getContext("2d").drawImage(t,T,x,R.width,R.height,0,0,R.width,R.height);let D;try{D=await a2(e,R);const S=(A-T)*4,k=(E-x)*4,G=Math.min(484,t.width-A)*4,j=Math.min(484,t.height-E)*4;f.drawImage(D,S,k,G,j,Math.round(A*4*u),Math.round(E*4*u),Math.round(G*u),Math.round(j*u))}finally{R.width=1,R.height=1,D&&(D.width=1,D.height=1)}_++,Mr(10+_/v*70,`Upscaling ${_}/${v} tiles...`),await new Promise(S=>setTimeout(S,0))}return p}function s0(e,t){return new Promise((r,n)=>{e.toBlob(i=>i?r(i):n(new Error("Image export failed.")),t,t==="image/jpeg"?.94:void 0)})}const pc=document.createElement("div");pc.className="px-compare";pc.innerHTML=`
  <button id="showBefore">Original Image</button>
  <button id="showAfter">Enhanced Image</button>
`;Be("result").insertBefore(pc,Be("result").querySelector(".result-image"));Be("showBefore").onclick=()=>{pr&&(dc=!0,Be("resultPreview").src=pr)};Be("showAfter").onclick=()=>{Dt&&(dc=!1,Be("resultPreview").src=Dt)};Be("upscaleBtn").onclick=async()=>{if(!Ir)return;Be("upscaleBtn").disabled=!0,Be("result").classList.add("hidden");let e=null,t=null;try{e=document.createElement("canvas");const r=kr||Ir;e.width=r.width||r.naturalWidth,e.height=r.height||r.naturalHeight,e.getContext("2d").drawImage(r,0,0);const n=await s0(e,"image/png");X1&&(Mr(5,"Enhancing portrait with GFPGAN..."),e=await r2(e)),Mr(10,"Loading upscaler...");const i=await Q$(),a=Math.max(e.width,e.height),s=Math.min(1,Uo/4/a),o=document.createElement("canvas");o.width=Math.max(1,Math.round(e.width*s)),o.height=Math.max(1,Math.round(e.height*s));const u=o.getContext("2d");if(u.imageSmoothingEnabled=!0,u.imageSmoothingQuality="high",u.drawImage(e,0,0,o.width,o.height),Mr(15,"AI upscaling..."),t=await s2(i,o,Uo),o.width=1,o.height=1,op){Mr(85,"Removing background with MODNet...");const f=await t2(t);t.width=1,t.height=1,t=f}Mr(95,"Preparing final image...");let p=sp;op&&sp==="image/jpeg"&&(p="image/png",Ut("Transparent background requires PNG. Exporting PNG.")),En=await s0(t,p),Dt&&URL.revokeObjectURL(Dt),pr&&URL.revokeObjectURL(pr),Dt=URL.createObjectURL(En),pr=URL.createObjectURL(n),Be("resultPreview").src=Dt,Be("resultMeta").textContent=`${t.width} × ${t.height} px · ${(En.size/1048576).toFixed(2)} MB · ${So}`,Be("result").classList.remove("hidden"),dc=!1,Mr(100,"Finished"),Ut("Image processing completed.")}catch(r){console.error("Processing error:",r),Ut(`Processing failed: ${r.message||"Device memory or model error."}`),Mr(0,"Processing failed")}finally{t&&(t.width=1,t.height=1),Be("upscaleBtn").disabled=!1}};Be("downloadBtn").onclick=()=>{if(!Dt)return;const e=En.type==="image/jpeg"?"jpg":En.type==="image/webp"?"webp":"png",t=document.createElement("a");t.href=Dt,t.download=`${Q1}-pixlume-${Uo}.${e}`,t.click()};
