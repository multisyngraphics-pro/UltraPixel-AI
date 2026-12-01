var Av=Object.defineProperty;var Ov=(e,t,r)=>t in e?Av(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var ul=(e,t,r)=>Ov(e,typeof t!="symbol"?t+"":t,r);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function r(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=r(i);fetch(i.href,a)}})();/*!
 * ONNX Runtime Web v1.31.1
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var tp=Object.defineProperty,zv=Object.getOwnPropertyDescriptor,Bv=Object.getOwnPropertyNames,Rv=Object.prototype.hasOwnProperty,Mv=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),Be=(e,t,r)=>()=>{if(r)throw r[0];try{return e&&(t=e(e=0)),t}catch(n){throw r=[n],n}},Ga=(e,t)=>{for(var r in t)tp(e,r,{get:t[r],enumerable:!0})},Nv=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Bv(t))!Rv.call(e,i)&&i!==r&&tp(e,i,{get:()=>t[i],enumerable:!(n=zv(t,i))||n.enumerable});return e},$o=e=>Nv(tp({},"__esModule",{value:!0}),e),Gn,br,ll,Kn,dl,Zg,Yg,rp=Be(()=>{"use strict";Gn=new Map,br=[],ll=new WeakMap,Kn=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let n=Gn.get(e);if(n===void 0)Gn.set(e,{backend:t,priority:r});else{if(n.priority>r)return;if(n.priority===r&&n.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let i=br.indexOf(e);i!==-1&&br.splice(i,1);for(let a=0;a<br.length;a++)if(Gn.get(br[a]).priority<=r){br.splice(a,0,e);return}br.push(e)}return}throw new TypeError("not a valid backend")},dl=async e=>{let t=Gn.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{if(!r){let n=t.backend,i=ll.get(n);t.initPromise=i?i.then(async()=>n.init(e),async()=>n.init(e)):n.init(e),ll.set(n,t.initPromise)}return await t.initPromise,t.initialized=!0,t.backend}catch(n){return r||(t.error=`${n}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},Zg=async e=>{let t=e.executionProviders||[],r=t.map(u=>typeof u=="string"?u:u.name),n=r.length===0?br:r,i,a=[],s=new Set;for(let u of n){let c=await dl(u);typeof c=="string"?a.push({name:u,err:c}):(i||(i=c),i===c&&s.add(u))}if(!i)throw new Error(`no available backend found. ERR: ${a.map(u=>`[${u.name}] ${u.err}`).join(", ")}`);for(let{name:u,err:c}of a)r.includes(u)&&console.warn(`removing requested execution provider "${u}" from session options because it is not available: ${c}`);let o=t.filter(u=>s.has(typeof u=="string"?u:u.name));return[i,new Proxy(e,{get:(u,c)=>c==="executionProviders"?o:Reflect.get(u,c)})]},Yg=async()=>{let e=[];for(let r of br){if(typeof Gn.get(r).backend.createLoraAdapterHandler!="function")continue;let n=await dl(r);if(typeof n!="string")return n;e.push({name:r,err:n})}let t=e.length===0?"":` ERR: ${e.map(r=>`[${r.name}] ${r.err}`).join(", ")}`;throw new Error(`no available backend supports LoRA adapters.${t}`)}}),Dv=Be(()=>{"use strict";rp()}),Qg,Uv=Be(()=>{"use strict";Qg="1.31.1"}),pl,ht,Xg=Be(()=>{"use strict";Uv(),pl="warning",ht={wasm:{},webgl:{},webgpu:{},versions:{common:Qg},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);pl=e}},get logLevel(){return pl}},Object.defineProperty(ht,"logLevel",{enumerable:!0})}),rt,Lv=Be(()=>{"use strict";Xg(),rt=ht}),Md,cl,Or,zr,wn,bn,np=Be(()=>{"use strict";Xg(),Md=(e,t)=>{(typeof ht.trace>"u"?!ht.wasm.trace:!ht.trace)||console.timeStamp(`${e}::ORT::${t}`)},cl=(e,t)=>{var i;let r=((i=new Error().stack)==null?void 0:i.split(/\r\n|\r|\n/g))||[],n=!1;for(let a=0;a<r.length;a++){if(n&&!r[a].includes("TRACE_FUNC")){let s=`FUNC_${e}::${r[a].trim().split(" ")[1]}`;t&&(s+=`::${t}`),Md("CPU",s);return}r[a].includes("TRACE_FUNC")&&(n=!0)}},Or=e=>{(typeof ht.trace>"u"?!ht.wasm.trace:!ht.trace)||cl("BEGIN",e)},zr=e=>{(typeof ht.trace>"u"?!ht.wasm.trace:!ht.trace)||cl("END",e)},wn=e=>{(typeof ht.trace>"u"?!ht.wasm.trace:!ht.trace)||console.time(`ORT::${e}`)},bn=e=>{(typeof ht.trace>"u"?!ht.wasm.trace:!ht.trace)||console.timeEnd(`ORT::${e}`)}}),ip,Jg=Be(()=>{"use strict";rp(),np(),ip=class e0{constructor(t,r){this.backend=t,this.handler=r}static async create(t){if(Or(),typeof t!="string"&&!(t instanceof Uint8Array))throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let r=await Yg(),n=await r.createLoraAdapterHandler(t);return zr(),new e0(r,n)}async release(){return this.handler.dispose()}}}),t0,r0,Pv=Be(()=>{"use strict";t0=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let n=r.getContext("2d");if(n!=null){let i,a;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[3]):(i=e.dims[3],a=e.dims[2]);let s=(t==null?void 0:t.format)!==void 0?t.format:"RGB",o=t==null?void 0:t.norm,u,c;o===void 0||o.mean===void 0?u=[255,255,255,255]:typeof o.mean=="number"?u=[o.mean,o.mean,o.mean,o.mean]:(u=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(u[3]=o.mean[3])),o===void 0||o.bias===void 0?c=[0,0,0,0]:typeof o.bias=="number"?c=[o.bias,o.bias,o.bias,o.bias]:(c=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(c[3]=o.bias[3]));let h=a*i,m=0,g=h,v=h*2,$=-1;s==="RGBA"?(m=0,g=h,v=h*2,$=h*3):s==="RGB"?(m=0,g=h,v=h*2):s==="RBG"&&(m=0,v=h,g=h*2);for(let E=0;E<a;E++)for(let A=0;A<i;A++){let T=(e.data[m++]-c[0])*u[0],x=(e.data[g++]-c[1])*u[1],O=(e.data[v++]-c[2])*u[2],B=$===-1?255:(e.data[$++]-c[3])*u[3];n.fillStyle="rgba("+T+","+x+","+O+","+B+")",n.fillRect(A,E,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},r0=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),n;if(r!=null){let i,a,s;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[1],s=e.dims[3]):(i=e.dims[3],a=e.dims[2],s=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",u=t==null?void 0:t.norm,c,h;u===void 0||u.mean===void 0?c=[255,255,255,255]:typeof u.mean=="number"?c=[u.mean,u.mean,u.mean,u.mean]:(c=[u.mean[0],u.mean[1],u.mean[2],255],u.mean[3]!==void 0&&(c[3]=u.mean[3])),u===void 0||u.bias===void 0?h=[0,0,0,0]:typeof u.bias=="number"?h=[u.bias,u.bias,u.bias,u.bias]:(h=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(h[3]=u.bias[3]));let m=a*i;if(t!==void 0&&(t.format!==void 0&&s===4&&t.format!=="RGBA"||s===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let g=4,v=0,$=1,E=2,A=3,T=0,x=m,O=m*2,B=-1;o==="RGBA"?(T=0,x=m,O=m*2,B=m*3):o==="RGB"?(T=0,x=m,O=m*2):o==="RBG"&&(T=0,O=m,x=m*2),n=r.createImageData(i,a);for(let M=0;M<a*i;v+=g,$+=g,E+=g,A+=g,M++)n.data[v]=(e.data[T++]-h[0])*c[0],n.data[$]=(e.data[x++]-h[1])*c[1],n.data[E]=(e.data[O++]-h[2])*c[2],n.data[A]=B===-1?255:(e.data[B++]-h[3])*c[3]}else throw new Error("Can not access image data");return n}}),Xs,n0,i0,a0,s0,o0,Wv=Be(()=>{"use strict";ap(),Xs=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:n}=t,i=t.norm??{mean:255,bias:0},a,s;typeof i.mean=="number"?a=[i.mean,i.mean,i.mean,i.mean]:a=[i.mean[0],i.mean[1],i.mean[2],i.mean[3]??255],typeof i.bias=="number"?s=[i.bias,i.bias,i.bias,i.bias]:s=[i.bias[0],i.bias[1],i.bias[2],i.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",u=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",c=r*n,h=u==="RGBA"?new Float32Array(c*4):new Float32Array(c*3),m=4,g=0,v=1,$=2,E=3,A=0,T=c,x=c*2,O=-1;o==="RGB"&&(m=3,g=0,v=1,$=2,E=-1),u==="RGBA"?O=c*3:u==="RBG"?(A=0,x=c,T=c*2):u==="BGR"&&(x=0,T=c,A=c*2);for(let B=0;B<c;B++,g+=m,$+=m,v+=m,E+=m)h[A++]=(e[g]+s[0])/a[0],h[T++]=(e[v]+s[1])/a[1],h[x++]=(e[$]+s[2])/a[2],O!==-1&&E!==-1&&(h[O++]=(e[E]+s[3])/a[3]);return u==="RGBA"?new Mt("float32",h,[1,4,r,n]):new Mt("float32",h,[1,3,r,n])},n0=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,n=typeof ImageData<"u"&&e instanceof ImageData,i=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,a=typeof e=="string",s,o=t??{},u=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},c=h=>typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||h instanceof OffscreenCanvas?h.getContext("2d"):null;if(r){let h=u();h.width=e.width,h.height=e.height;let m=c(h);if(m!=null){let g=e.height,v=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(g=t.resizedHeight,v=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=g,o.width=v}else o.tensorFormat="RGBA",o.height=g,o.width=v;m.drawImage(e,0,0),s=m.getImageData(0,0,v,g).data}else throw new Error("Can not access image data")}else if(n){let h,m;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(h=t.resizedHeight,m=t.resizedWidth):(h=e.height,m=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=h,o.width=m,t!==void 0){let g=u();g.width=m,g.height=h;let v=c(g);if(v!=null)v.putImageData(e,0,0),s=v.getImageData(0,0,m,h).data;else throw new Error("Can not access image data")}else s=e.data}else if(i){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let h=u();h.width=e.width,h.height=e.height;let m=c(h);if(m!=null){let g=e.height,v=e.width;return m.drawImage(e,0,0,v,g),s=m.getImageData(0,0,v,g).data,o.height=g,o.width=v,Xs(s,o)}else throw new Error("Can not access image data")}else{if(a)return new Promise((h,m)=>{let g=u(),v=c(g);if(!e||!v)return m();let $=new Image;$.crossOrigin="Anonymous",$.src=e,$.onload=()=>{g.width=$.width,g.height=$.height,v.drawImage($,0,0,g.width,g.height);let E=v.getImageData(0,0,g.width,g.height);o.height=g.height,o.width=g.width,h(Xs(E.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(s!==void 0)return Xs(s,o);throw new Error("Input data provided is not supported - aborted tensor creation")},i0=(e,t)=>{let{width:r,height:n,download:i,dispose:a}=t,s=[1,n,r,4];return new Mt({location:"texture",type:"float32",texture:e,dims:s,download:i,dispose:a})},a0=(e,t)=>{let{dataType:r,dims:n,download:i,dispose:a}=t;return new Mt({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:n,download:i,dispose:a})},s0=(e,t)=>{let{dataType:r,dims:n,download:i,dispose:a}=t;return new Mt({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:n,download:i,dispose:a})},o0=(e,t,r)=>new Mt({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),cn,Ba,fl,u0,Gv=Be(()=>{"use strict";cn=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),Ba=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),fl=!1,u0=()=>{if(!fl){fl=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,n=typeof r<"u"&&r.from;e&&(cn.set("int64",BigInt64Array),Ba.set(BigInt64Array,"int64")),t&&(cn.set("uint64",BigUint64Array),Ba.set(BigUint64Array,"uint64")),n?(cn.set("float16",r),Ba.set(r,"float16")):cn.set("float16",Uint16Array)}}}),l0,d0,qv=Be(()=>{"use strict";ap(),l0=e=>{let t=1;for(let r=0;r<e.length;r++){let n=e[r];if(typeof n!="number"||!Number.isSafeInteger(n))throw new TypeError(`dims[${r}] must be an integer, got: ${n}`);if(n<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${n}`);t*=n}return t},d0=(e,t)=>{switch(e.location){case"cpu":return new Mt(e.type,e.data,t);case"cpu-pinned":return new Mt({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new Mt({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new Mt({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new Mt({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),Mt,ap=Be(()=>{"use strict";Pv(),Wv(),Gv(),qv(),Mt=class{constructor(e,t,r){u0();let n,i;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,n=e.type,i=e.dims,e.location){case"cpu-pinned":{let s=cn.get(n);if(!s)throw new TypeError(`unsupported type "${n}" to create tensor from pinned buffer`);if(!(e.data instanceof s))throw new TypeError(`buffer should be of type ${s.name}`);this.cpuData=e.data;break}case"texture":{if(n!=="float32")throw new TypeError(`unsupported type "${n}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(n!=="float32"&&n!=="float16"&&n!=="int32"&&n!=="int64"&&n!=="uint32"&&n!=="uint8"&&n!=="bool"&&n!=="uint4"&&n!=="int4")throw new TypeError(`unsupported type "${n}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(n!=="float32"&&n!=="float16"&&n!=="int32"&&n!=="int64"&&n!=="uint32"&&n!=="uint64"&&n!=="int8"&&n!=="uint8"&&n!=="bool"&&n!=="uint4"&&n!=="int4")throw new TypeError(`unsupported type "${n}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let s,o;if(typeof e=="string")if(n=e,o=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");s=t}else{let u=cn.get(e);if(u===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&u===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${u.name} as data.`);e==="uint64"||e==="int64"?s=u.from(t,BigInt):s=u.from(t)}else if(t instanceof u)s=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")s=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&u!==Uint16Array)s=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${n} tensor's data must be type of ${u}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let u=typeof e[0];if(u==="string")n="string",s=e;else if(u==="boolean")n="bool",s=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${u}.`)}else if(e instanceof Uint8ClampedArray)n="uint8",s=Uint8Array.from(e);else{let u=Ba.get(e.constructor);if(u===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);n=u,s=e}if(o===void 0)o=[s.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");i=o,this.cpuData=s,this.dataLocation="cpu"}let a=l0(i);if(this.cpuData&&a!==this.cpuData.length&&!((n==="uint4"||n==="int4")&&Math.ceil(a/2)===this.cpuData.length))throw new Error(`Tensor's size(${a}) does not match data length(${this.cpuData.length}).`);this.type=n,this.dims=i,this.size=a}static async fromImage(e,t){return n0(e,t)}static fromTexture(e,t){return i0(e,t)}static fromGpuBuffer(e,t){return a0(e,t)}static fromMLTensor(e,t){return s0(e,t)}static fromPinnedBuffer(e,t,r){return o0(e,t,r)}toDataURL(e){return t0(this,e)}toImageData(e){return r0(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return d0(this,e)}}}),er,p0=Be(()=>{"use strict";ap(),er=Mt}),c0,Vv=Be(()=>{"use strict";rp(),Jg(),p0(),np(),c0=class f0{constructor(t,r){this.handler=t,this.backend=r}async run(t,r,n){Or(),wn("InferenceSession.run");let i={},a={};if(typeof t!="object"||t===null||t instanceof er||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let s=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof er)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");s=!1;for(let h of r){if(typeof h!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(h)===-1)throw new RangeError(`'fetches' contains invalid output name: ${h}.`);i[h]=null}if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else{let h=!1,m=Object.getOwnPropertyNames(r);for(let g of this.outputNames)if(m.indexOf(g)!==-1){let v=r[g];(v===null||v instanceof er)&&(h=!0,s=!1,i[g]=v)}if(h){if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else a=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let h of this.inputNames)if(typeof t[h]>"u")throw new Error(`input '${h}' is missing in 'feeds'.`);if(s)for(let h of this.outputNames)i[h]=null;let o;if(a.activeLoraAdapters!==void 0){if(!Array.isArray(a.activeLoraAdapters))throw new TypeError("'activeLoraAdapters' must be an array.");o=a.activeLoraAdapters.map(h=>{if(!(h instanceof ip))throw new TypeError("'activeLoraAdapters' must be an array of LoraAdapter objects.");if(h.backend!==this.backend)throw new Error("LoRA adapter was created by a different backend than the session.");return h.handler})}let u=await this.handler.run(t,i,a,o),c={};for(let h in u)if(Object.hasOwnProperty.call(u,h)){let m=u[h];m instanceof er?c[h]=m:c[h]=new er(m.type,m.data,m.dims)}return bn("InferenceSession.run"),zr(),c}async release(){return this.handler.dispose()}static async create(t,r,n,i){Or(),wn("InferenceSession.create");let a,s={};if(typeof t=="string"){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let h=t,m=0,g=t.byteLength;if(typeof r=="object"&&r!==null)s=r;else if(typeof r=="number"){if(m=r,!Number.isSafeInteger(m))throw new RangeError("'byteOffset' must be an integer.");if(m<0||m>=h.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${h.byteLength}).`);if(g=t.byteLength-m,typeof n=="number"){if(g=n,!Number.isSafeInteger(g))throw new RangeError("'byteLength' must be an integer.");if(g<=0||m+g>h.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${h.byteLength-m}].`);if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else if(typeof n<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");a=new Uint8Array(h,m,g)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,u]=await Zg(s),c=await o.createInferenceSessionHandler(a,u);return bn("InferenceSession.create"),zr(),new f0(c,o)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),sp,Fv=Be(()=>{"use strict";Vv(),sp=c0}),h0,Hv=Be(()=>{"use strict";Jg(),h0=ip}),jv=Be(()=>{"use strict"}),Kv=Be(()=>{"use strict"}),Zv=Be(()=>{"use strict"}),Yv=Be(()=>{"use strict"}),Qv={};Ga(Qv,{InferenceSession:()=>sp,LoraAdapter:()=>h0,TRACE:()=>Md,TRACE_EVENT_BEGIN:()=>wn,TRACE_EVENT_END:()=>bn,TRACE_FUNC_BEGIN:()=>Or,TRACE_FUNC_END:()=>zr,Tensor:()=>er,env:()=>rt,registerBackend:()=>Kn});var Mr=Be(()=>{"use strict";Dv(),Lv(),Fv(),Hv(),p0(),jv(),Kv(),np(),Zv(),Yv()}),op=Be(()=>{"use strict"}),m0={};Ga(m0,{default:()=>g0});var hl,ml,g0,Xv=Be(()=>{"use strict";var e;z0(),Sn(),up(),hl="ort-wasm-proxy-worker",ml=((e=globalThis.self)==null?void 0:e.name)===hl,ml&&(self.onmessage=t=>{let{type:r,in:n}=t.data;try{switch(r){case"init-wasm":lp(n.wasm).then(()=>{hp(n).then(()=>{postMessage({type:r})},i=>{postMessage({type:r,err:i})})},i=>{postMessage({type:r,err:i})});break;case"init-ep":{let{epName:i,env:a}=n;mp(a,i).then(()=>{postMessage({type:r})},s=>{postMessage({type:r,err:s})});break}case"copy-from":{let{buffer:i}=n,a=So(i);postMessage({type:r,out:a});break}case"create":{let{model:i,options:a}=n;gp(i,a).then(s=>{postMessage({type:r,out:s})},s=>{postMessage({type:r,err:s})});break}case"release":yp(n),postMessage({type:r});break;case"run":{let{sessionId:i,inputIndices:a,inputs:s,outputIndices:o,options:u}=n;wp(i,a,s,o,new Array(o.length).fill(null),u).then(c=>{c.some(h=>h[3]!=="cpu")?postMessage({type:r,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:r,out:c},vp([...s,...c]))},c=>{postMessage({type:r,err:c})});break}case"end-profiling":bp(n),postMessage({type:r});break;default:}}catch(i){postMessage({type:r,err:i})}}),g0=ml?null:t=>new Worker(t??zt,{type:"module",name:hl})}),y0={};Ga(y0,{default:()=>w0});async function Bc(e={}){var Oc,zc;var t=e,r=!!globalThis.window,n=!!globalThis.WorkerGlobalScope,i=n&&((Oc=self.name)==null?void 0:Oc.startsWith("em-pthread"));t.mountExternalData=(d,p)=>{d.startsWith("./")&&(d=d.substring(2)),(t.md||(t.md=new Map)).set(d,p)},t.unmountExternalData=()=>{delete t.md,delete t.af,delete t.$e,delete t.bf},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let a=()=>{let d=p=>(...y)=>{let w=st;return y=p(...y),st!=w?new Promise((I,z)=>{Hr={resolve:I,reject:z}}):y};(p=>{for(let y of p)t[y]=d(t[y])})("_OrtAppendExecutionProvider _OrtAppendExecutionProviderV2 _OrtCreateSession _OrtRun _OrtRunWithBinding _OrtBindInput".split(" ")),typeof jsepRunAsync<"u"&&(t._OrtRun=jsepRunAsync(t._OrtRun),t._OrtRunWithBinding=jsepRunAsync(t._OrtRunWithBinding)),a=void 0};t.asyncInit=()=>{a==null||a()};var s,o,u=(d,p)=>{throw p},c=import.meta.url,h="";if(r||n){try{h=new URL(".",c).href}catch{}n&&(o=d=>{var p=new XMLHttpRequest;return p.open("GET",d,!1),p.responseType="arraybuffer",p.send(null),new Uint8Array(p.response)}),s=async d=>{if(D(d))return new Promise((y,w)=>{var I=new XMLHttpRequest;I.open("GET",d,!0),I.responseType="arraybuffer",I.onload=()=>{I.status==200||I.status==0&&I.response?y(I.response):w(I.status)},I.onerror=w,I.send(null)});var p=await fetch(d,{credentials:"same-origin"});if(p.ok)return p.arrayBuffer();throw Error(p.status+" : "+p.url)}}var m,g,v,$,E,A,T=console.log.bind(console),x=console.error.bind(console),O=T,B=x,M=!1,D=d=>d.startsWith("file://");function S(){Vt.buffer!=G.buffer&&W()}if(i){let d=function(p){try{var y=p.data,w=y.gd;if(w==="load"){let I=[];self.onmessage=z=>I.push(z),A=()=>{postMessage({gd:"loaded"});for(let z of I)d(z);self.onmessage=d};for(let z of y.Ce)t[z]&&!t[z].proxy||(t[z]=(...L)=>{postMessage({gd:"callHandler",Be:z,args:L})},z=="print"&&(O=t[z]),z=="printErr"&&(B=t[z]));Vt=y.Ue,W(),g=y.Ve,Ae(),Qs()}else if(w==="run"){(function(I){var z=(S(),N)[I+52>>>2>>>0];I=(S(),N)[I+56>>>2>>>0],Zs(z,z-I),me(z)})(y.cd),ca(y.cd,0,0,1,0,0),ni(),qr(y.cd),k||(As(),k=!0);try{nr(y.He,y.rd)}catch(I){if(I!="unwind")throw I}}else y.target!=="setimmediate"&&(w==="checkMailbox"?k&&dr():w&&(B(`worker: received unknown command ${w}`),B(y)))}catch(I){throw Vs(),I}};var k=!1;self.onunhandledrejection=p=>{throw p.reason||p},self.onmessage=d}var G,j,J,Q,V,N,se,ue,le,ne,ie,Le=!1;function W(){var d=Vt.buffer;t.HEAP8=G=new Int8Array(d),J=new Int16Array(d),t.HEAPU8=j=new Uint8Array(d),Q=new Uint16Array(d),t.HEAP32=V=new Int32Array(d),t.HEAPU32=N=new Uint32Array(d),se=new Float32Array(d),ue=new Float64Array(d),le=new BigInt64Array(d),ne=new BigUint64Array(d)}function re(){Le=!0,i?A():wr.ic()}function oe(d){throw B(d="Aborted("+d+")"),M=!0,d=new WebAssembly.RuntimeError(d+". Build with -sASSERTIONS for more info."),E==null||E(d),d}function Z(){return{a:{qa:G1,f:Po,E:Wo,j:Go,p:qo,l:Vo,fa:Fo,b:Ho,da:jo,hc:li,r:Ko,ea:fi,Wa:hi,dc:mi,fc:gi,Xa:yi,Ua:wi,Na:bi,Ta:vi,oa:_i,ec:$i,bc:xi,Va:Ti,cc:Si,ab:Zo,Da:Yo,Yb:Qo,Wb:Jo,Ca:tu,O:ru,K:nu,Xb:iu,ka:pu,Zb:cu,Qa:fu,$b:mu,Ga:gu,Ub:yu,Ea:wu,Pa:qr,Za:bu,V:xu,n:Iu,c:Wr,sb:Cu,w:Au,N:Ou,B:zu,k:Bu,o:Bi,tb:Ru,J:Mu,T:Nu,g:Du,u:Uu,m:Lu,i:Pu,Ka:Wu,La:Gu,Ma:qu,Ia:Di,Ja:Ui,Vb:Li,cb:Fu,$a:ju,U:Ku,rb:Zu,Fa:Yu,_a:Hu,Z:Qu,Ya:Xu,ac:Ju,I:Vu,fb:el,$:hr,pa:An,_b:Gi,eb:tl,db:qi,nb:Ka,A:Zi,sa:Za,ra:Ya,pb:Qa,_:Yi,v:Xa,mb:Ja,lb:es,kb:ts,ob:rs,ib:ns,hb:is,gb:as,Ra:Xi,Sa:Ji,gc:be,Y:ea,Ha:ta,ma:ra,Oa:na,la:ia,Hb:kv,va:_v,Ib:Ev,wa:vv,H:ov,e:H1,s:V1,x:q1,D:nv,Kb:yv,W:gv,z:Y1,xa:wv,ba:$v,ha:mv,Lb:hv,Ba:K1,za:lv,Nb:pv,ya:fv,Ob:dv,ua:Sv,ca:bv,d:F1,C:Z1,q:j1,Gb:Iv,t:X1,y:av,F:Q1,G:J1,L:sv,Pb:uv,R:xv,ia:rv,aa:Tv,Rb:tv,Aa:ev,Mb:cv,Qb:iv,h:os,a:Vt,bb:ze,Jb:us,X:ls,M:ds,na:ps,Fb:cs,ja:fs,S:hs,Cb:ms,Db:gs,xb:ys,yb:ws,P:bs,zb:vs,Ab:_s,ta:$s,Tb:xs,qb:Ts,Q:Ss,jb:Es,Eb:ks,ub:Is,vb:rl,wb:aa,ga:nl,Bb:il,Sb:al}}}async function Ae(){function d(w,I){var z=wr=w.exports;w={};for(let[L,U]of Object.entries(z))typeof U=="function"?(z=vu(U),w[L]=z):w[L]=U;return wr=w,wr=(function(){var L=wr,U=X=>te=>X(te)>>>0,q=X=>()=>X()>>>0;return(L=Object.assign({},L)).jc=U(L.jc),L.Uc=q(L.Uc),L.Wc=U(L.Wc),L.Id=(X=>(te,we)=>X(te,we)>>>0)(L.Id),L.Nd=U(L.Nd),L.Od=q(L.Od),L.Sd=U(L.Sd),L})(),$t.push(wr.zd),Cs=(w=wr).jc,As=w.kc,t._OrtInit=w.lc,t._OrtGetLastError=w.mc,t._OrtCreateSessionOptions=w.nc,t._OrtAppendExecutionProvider=w.oc,t._OrtGetEpDevices=w.pc,t._OrtEpDevice_EpName=w.qc,t._OrtAppendExecutionProviderV2=w.rc,t._OrtAddFreeDimensionOverride=w.sc,t._OrtAddSessionConfigEntry=w.tc,t._OrtReleaseSessionOptions=w.uc,t._OrtCreateSession=w.vc,t._OrtReleaseSession=w.wc,t._OrtGetInputOutputCount=w.xc,t._OrtGetInputOutputMetadata=w.yc,t._OrtFree=w.zc,t._OrtCreateTensor=w.Ac,t._OrtGetTensorData=w.Bc,t._OrtReleaseTensor=w.Cc,t._OrtCreateLoraAdapter=w.Dc,t._OrtReleaseLoraAdapter=w.Ec,t._OrtCreateRunOptions=w.Fc,t._OrtAddRunConfigEntry=w.Gc,t._OrtRunOptionsAddActiveLoraAdapter=w.Hc,t._OrtReleaseRunOptions=w.Ic,t._OrtCreateBinding=w.Jc,t._OrtBindInput=w.Kc,t._OrtBindOutput=w.Lc,t._OrtClearBoundOutputs=w.Mc,t._OrtReleaseBinding=w.Nc,t._OrtRunWithBinding=w.Oc,t._OrtRun=w.Pc,t._OrtEndProfiling=w.Qc,Os=t._OrtCreateWebGpuInstance=w.Rc,t._wgpuCreateInstance=w.Sc,sa=t._OrtGetWebGpuDevice=w.Tc,Dn=w.Uc,St=t._free=w.Vc,yr=t._malloc=w.Wc,zs=t._wgpuBufferRelease=w.Xc,Bs=w.Yc,Rs=w.Zc,Ms=w._c,Ns=w.$c,Ds=w.ad,Us=w.dd,Ls=w.ed,Ps=w.od,Ws=w.pd,Gs=w.qd,oa=w.sd,ua=w.td,la=w.ud,da=w.vd,Xr=w.wd,pa=w.xd,qs=w.yd,ca=w.Bd,Vs=w.Cd,Fs=w.Dd,Hs=w.Ed,fa=w.Fd,js=w.Gd,Ks=w.Hd,ha=w.Id,Ce=w.Jd,Jr=w.Kd,Zs=w.Ld,me=w.Md,Un=w.Nd,he=w.Od,ma=w.Pd,Ln=w.Qd,l=w.Rd,f=w.Sd,_=w.Td,b=w.Ud,C=w.Vd,R=w.Wd,P=w.Xd,H=w.Yd,ee=w.Zd,ae=w._d,xe=w.$d,Re=w.ae,Ve=w.be,Fe=w.ce,jt=w.de,Pn=w.ee,Ys=w.fe,Wn=w.ge,nc=w.he,ic=w.ie,ac=w.je,sc=w.ke,oc=w.le,uc=w.me,lc=w.oe,dc=w.pe,pc=w.qe,cc=w.re,fc=w.se,hc=w.te,mc=w.ue,gc=w.Ie,yc=w.Je,wc=w.Ke,bc=w.Le,vc=w.Me,_c=w.Ne,$c=w.Oe,xc=w.Pe,Tc=w.Qe,Sc=w.Re,Ec=w.Te,kc=w.vf,Ic=w.wf,Cc=w.xf,Ac=w.yf,g=I,wr}var p,y=Z();return t.instantiateWasm?new Promise(w=>{t.instantiateWasm(y,(I,z)=>{w(d(I,z))})}):i?d(new WebAssembly.Instance(g,Z()),g):(ie??(ie=t.locateFile?t.locateFile?t.locateFile("ort-wasm-simd-threaded.asyncify.wasm",h):h+"ort-wasm-simd-threaded.asyncify.wasm":new URL("/assets/ort-wasm-simd-threaded.asyncify-AkdHdxrx.wasm",import.meta.url).href),p=await(async function(w){var I=ie;if(!m&&!D(I))try{var z=fetch(I,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(z,w)}catch(L){B(`wasm streaming compile failed: ${L}`),B("falling back to ArrayBuffer instantiation")}return(async function(L,U){try{var q=await(async function(X){if(!m)try{var te=await s(X);return new Uint8Array(te)}catch{}if(X==ie&&m)X=new Uint8Array(m);else{if(!o)throw"both async and sync fetching of the wasm failed";X=o(X)}return X})(L);return await WebAssembly.instantiate(q,U)}catch(X){B(`failed to asynchronously prepare wasm: ${X}`),oe(X)}})(I,w)})(y),d(p.instance,p.module))}class ve{constructor(p){ul(this,"name","ExitStatus");this.message=`Program terminated with exit(${p})`,this.status=p}}var _e=d=>{d.terminate(),d.onmessage=()=>{}},nt=[],Ye=0,wt=null,Pt=d=>{qe.length==0&&(ai(),ii(qe[0]));var p=qe.pop();if(!p)return 6;ot.push(p),tr[d.cd]=p,p.cd=d.cd;var y={gd:"run",He:d.Ge,rd:d.rd,cd:d.cd};return p.postMessage(y,d.we),0},Se=0,ye=(d,p,...y)=>{var w,I=16*y.length,z=he(),L=Un(I),U=L>>>3;for(w of y)typeof w=="bigint"?((S(),le)[U++>>>0]=1n,(S(),le)[U++>>>0]=w):((S(),le)[U++>>>0]=0n,(S(),ue)[U++>>>0]=w);return d=Fs(d,0,I,L,p),me(z),d};function ze(d){if(i)return ye(0,1,d);if(v=d,!(0<Se)){for(var p of ot)_e(p);for(p of qe)_e(p);qe=[],ot=[],tr={},M=!0}u(0,new ve(d))}function ke(d){if(i)return ye(1,0,d);be(d)}var be=d=>{if(v=d,i)throw ke(d),"unwind";ze(d)},qe=[],ot=[],$t=[],tr={},rr=d=>{var p=d.cd;delete tr[p],qe.push(d),ot.splice(ot.indexOf(d),1),d.cd=0,Hs(p)};function ni(){$t.forEach(d=>d())}var ii=d=>new Promise(p=>{d.onmessage=I=>{var z=I.data;if(I=z.gd,z.nd&&z.nd!=Dn()){var L=tr[z.nd];L?L.postMessage(z,z.we):B(`Internal error! Worker sent a message "${I}" to target pthread ${z.nd}, but that thread no longer exists!`)}else I==="checkMailbox"?dr():I==="spawnThread"?Pt(z):I==="cleanupThread"?ut(()=>{rr(tr[z.Se])}):I==="loaded"?(d.loaded=!0,p(d)):z.target==="setimmediate"?d.postMessage(z):I==="uncaughtException"?d.onerror(z.error):I==="callHandler"?t[z.Be](...z.args):I&&B(`worker sent an unknown command ${I}`)},d.onerror=I=>{throw B(`worker sent an error! ${I.filename}:${I.lineno}: ${I.message}`),I};var y,w=[];for(y of[])t.propertyIsEnumerable(y)&&w.push(y);d.postMessage({gd:"load",Ce:w,Ue:Vt,Ve:g})});function ai(){var d=new Worker((()=>{let p=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new p("ort.webgpu.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});qe.push(d)}var Vt,nr=(d,p)=>{Se=0,d=b(d,p),0<Se?v=d:fa(d)},In=[],lr=0,it=d=>-9007199254740992>d||9007199254740992<d?NaN:Number(d);function Po(d){var p=new Dr(d>>>=0);return(S(),G)[p.hd+12>>>0]==0&&(si(p,!0),lr--),oi(p,!1),In.push(p),f(d)}var It=0,Wo=()=>{Ce(0,0);var d=In.pop();ma(d.Ad),It=0};function si(d,p){p=p?1:0,(S(),G)[d.hd+12>>>0]=p}function oi(d,p){p=p?1:0,(S(),G)[d.hd+13>>>0]=p}class Dr{constructor(p){this.Ad=p,this.hd=p-24}}var Ur=d=>{var p=It;if(!p)return Jr(0),0;var y=new Dr(p);(S(),N)[y.hd+16>>>2>>>0]=p;var w=(S(),N)[y.hd+4>>>2>>>0];if(!w)return Jr(0),p;for(var I of d){if(I===0||I===w)break;if(l(I,w,y.hd+16))return Jr(I),p}return Jr(w),p};function Go(){return Ur([])}function qo(d){return Ur([d>>>0])}function Vo(d,p,y,w){return Ur([d>>>0,p>>>0,y>>>0,w>>>0])}var Fo=()=>{var d=In.pop();d||oe("no exception to throw");var p=d.Ad;throw(S(),G)[d.hd+13>>>0]==0&&(In.push(d),oi(d,!0),si(d,!1),lr++),Ln(p),It=p};function Ho(d,p,y){var w=new Dr(d>>>=0);throw p>>>=0,y>>>=0,(S(),N)[w.hd+16>>>2>>>0]=0,(S(),N)[w.hd+4>>>2>>>0]=p,(S(),N)[w.hd+8>>>2>>>0]=y,Ln(d),lr++,It=d}var jo=()=>lr;function ui(d,p,y,w){return i?ye(2,1,d,p,y,w):li(d,p,y,w)}function li(d,p,y,w){if(d>>>=0,p>>>=0,y>>>=0,w>>>=0,!globalThis.SharedArrayBuffer)return 6;var I=[];return i&&I.length===0?ui(d,p,y,w):(d={Ge:y,cd:d,rd:w,we:I},i?(d.gd="spawnThread",postMessage(d,I),0):Pt(d))}function Ko(d){throw It||(It=d>>>0),It}var di=globalThis.TextDecoder&&new TextDecoder,pi=(d,p,y,w)=>{if(y=p+y,w)return y;for(;d[p]&&!(p>=y);)++p;return p},ci=(d,p=0,y,w)=>{if(16<(y=pi(d,p>>>=0,y,w))-p&&d.buffer&&di)return di.decode(d.buffer instanceof ArrayBuffer?d.subarray(p,y):d.slice(p,y));for(w="";p<y;){var I=d[p++];if(128&I){var z=63&d[p++];if((224&I)==192)w+=String.fromCharCode((31&I)<<6|z);else{var L=63&d[p++];65536>(I=(240&I)==224?(15&I)<<12|z<<6|L:(7&I)<<18|z<<12|L<<6|63&d[p++])?w+=String.fromCharCode(I):(I-=65536,w+=String.fromCharCode(55296|I>>10,56320|1023&I))}}else w+=String.fromCharCode(I)}return w},Ke=(d,p,y)=>(d>>>=0)?ci((S(),j),d,p,y):"";function fi(d,p,y){return i?ye(3,1,d,p,y):0}function hi(d,p){if(i)return ye(4,1,d,p)}function mi(d,p){if(i)return ye(5,1,d,p)}function gi(d,p,y){if(i)return ye(6,1,d,p,y)}function yi(d,p,y){return i?ye(7,1,d,p,y):0}function wi(d,p){if(i)return ye(8,1,d,p)}function bi(d,p,y){if(i)return ye(9,1,d,p,y)}function vi(d,p,y,w){if(i)return ye(10,1,d,p,y,w)}function _i(d,p,y,w){if(i)return ye(11,1,d,p,y,w)}function $i(d,p,y,w){if(i)return ye(12,1,d,p,y,w)}function xi(d){if(i)return ye(13,1,d)}function Ti(d,p){if(i)return ye(14,1,d,p)}function Si(d,p,y){if(i)return ye(15,1,d,p,y)}var Zo=()=>oe(""),at=d=>{d>>>=0;for(var p="";;){var y=(S(),j)[d++>>>0];if(!y)return p;p+=String.fromCharCode(y)}},Lr={},Pr={},Ct=class extends Error{constructor(d){super(d),this.name="BindingError"}};function dt(d,p,y={}){return(function(w,I,z={}){var L=I.name;if(!w)throw new Ct(`type "${L}" must have a positive integer typeid pointer`);if(Pr.hasOwnProperty(w)){if(z.De)return;throw new Ct(`Cannot register type '${L}' twice`)}Pr[w]=I,Lr.hasOwnProperty(w)&&(I=Lr[w],delete Lr[w],I.forEach(U=>U()))})(d,p,y)}var Ei=(d,p,y)=>{switch(p){case 1:return y?w=>(S(),G)[w>>>0]:w=>(S(),j)[w>>>0];case 2:return y?w=>(S(),J)[w>>>1>>>0]:w=>(S(),Q)[w>>>1>>>0];case 4:return y?w=>(S(),V)[w>>>2>>>0]:w=>(S(),N)[w>>>2>>>0];case 8:return y?w=>(S(),le)[w>>>3>>>0]:w=>(S(),ne)[w>>>3>>>0];default:throw new TypeError(`invalid integer width (${p}): ${d}`)}};function Yo(d,p,y,w,I){d>>>=0,y>>>=0,p=at(p>>>0);let z=L=>L;if(w=w===0n){let L=8*y;z=U=>BigInt.asUintN(L,U),I=z(I)}dt(d,{name:p,bd:z,kd:(L,U)=>(typeof U=="number"&&(U=BigInt(U)),U),jd:Ei(p,y,!w),ld:null})}function Qo(d,p,y,w){dt(d>>>=0,{name:p=at(p>>>0),bd:function(I){return!!I},kd:function(I,z){return z?y:w},jd:function(I){return this.bd((S(),j)[I>>>0])},ld:null})}var ki=[],bt=[0,1,,1,null,1,!0,1,!1,1];function Wr(d){9<(d>>>=0)&&--bt[d+1]===0&&(bt[d]=void 0,ki.push(d))}var Qe=d=>{if(!d)throw new Ct(`Cannot use deleted val. handle = ${d}`);return bt[d]},tt=d=>{switch(d){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let p=ki.pop()||bt.length;return bt[p]=d,bt[p+1]=1,p}};function Gr(d){return this.bd((S(),N)[d>>>2>>>0])}var Xo={name:"emscripten::val",bd:d=>{var p=Qe(d);return Wr(d),p},kd:(d,p)=>tt(p),jd:Gr,ld:null};function Jo(d){return dt(d>>>0,Xo)}var eu=(d,p)=>{switch(p){case 4:return function(y){return this.bd((S(),se)[y>>>2>>>0])};case 8:return function(y){return this.bd((S(),ue)[y>>>3>>>0])};default:throw new TypeError(`invalid float width (${p}): ${d}`)}};function tu(d,p,y){y>>>=0,dt(d>>>=0,{name:p=at(p>>>0),bd:w=>w,kd:(w,I)=>I,jd:eu(p,y),ld:null})}function ru(d,p,y,w,I){d>>>=0,y>>>=0,p=at(p>>>0);let z=U=>U;if(w===0){var L=32-8*y;z=U=>U<<L>>>L,I=z(I)}dt(d,{name:p,bd:z,kd:(U,q)=>q,jd:Ei(p,y,w!==0),ld:null})}function nu(d,p,y){function w(z){var L=(S(),N)[z>>>2>>>0];return z=(S(),N)[z+4>>>2>>>0],new I((S(),G).buffer,z,L)}var I=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][p];dt(d>>>=0,{name:y=at(y>>>0),bd:w,jd:w},{De:!0})}var ft=(d,p,y)=>{var w=(S(),j);if(p>>>=0,0<y){var I=p;y=p+y-1;for(var z=0;z<d.length;++z){var L=d.codePointAt(z);if(127>=L){if(p>=y)break;w[p++>>>0]=L}else if(2047>=L){if(p+1>=y)break;w[p++>>>0]=192|L>>6,w[p++>>>0]=128|63&L}else if(65535>=L){if(p+2>=y)break;w[p++>>>0]=224|L>>12,w[p++>>>0]=128|L>>6&63,w[p++>>>0]=128|63&L}else{if(p+3>=y)break;w[p++>>>0]=240|L>>18,w[p++>>>0]=128|L>>12&63,w[p++>>>0]=128|L>>6&63,w[p++>>>0]=128|63&L,z++}}w[p>>>0]=0,d=p-I}else d=0;return d},xt=d=>{for(var p=0,y=0;y<d.length;++y){var w=d.charCodeAt(y);127>=w?p++:2047>=w?p+=2:55296<=w&&57343>=w?(p+=4,++y):p+=3}return p};function iu(d,p){dt(d>>>=0,{name:p=at(p>>>0),bd(y){var w=(S(),N)[y>>>2>>>0];return w=Ke(y+4,w,!0),St(y),w},kd(y,w){w instanceof ArrayBuffer&&(w=new Uint8Array(w));var I=typeof w=="string";if(!(I||ArrayBuffer.isView(w)&&w.BYTES_PER_ELEMENT==1))throw new Ct("Cannot pass non-string to std::string");var z=I?xt(w):w.length,L=yr(4+z+1),U=L+4;return(S(),N)[L>>>2>>>0]=z,I?ft(w,U,z+1):(S(),j).set(w,U>>>0),y!==null&&y.push(St,L),L},jd:Gr,ld(y){St(y)}})}var Ii=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,au=(d,p,y)=>{if(d>>>=1,16<(p=pi((S(),Q),d,p/2,y))-d&&Ii)return Ii.decode((S(),Q).slice(d,p));for(y="";d<p;++d){var w=(S(),Q)[d>>>0];y+=String.fromCharCode(w)}return y},su=(d,p,y)=>{if(y??(y=2147483647),2>y)return 0;var w=p;y=(y-=2)<2*d.length?y/2:d.length;for(var I=0;I<y;++I){var z=d.charCodeAt(I);(S(),J)[p>>>1>>>0]=z,p+=2}return(S(),J)[p>>>1>>>0]=0,p-w},ou=d=>2*d.length,uu=(d,p,y)=>{var w="";d>>>=2;for(var I=0;!(I>=p/4);I++){var z=(S(),N)[d+I>>>0];if(!z&&!y)break;w+=String.fromCodePoint(z)}return w},lu=(d,p,y)=>{if(p>>>=0,y??(y=2147483647),4>y)return 0;var w=p;y=w+y-4;for(var I=0;I<d.length;++I){var z=d.codePointAt(I);if(65535<z&&I++,(S(),V)[p>>>2>>>0]=z,(p+=4)+4>y)break}return(S(),V)[p>>>2>>>0]=0,p-w},du=d=>{for(var p=0,y=0;y<d.length;++y)65535<d.codePointAt(y)&&y++,p+=4;return p};function pu(d,p,y){if(d>>>=0,p>>>=0,y=at(y>>>=0),p===2)var w=au,I=su,z=ou;else w=uu,I=lu,z=du;dt(d,{name:y,bd:L=>{var U=(S(),N)[L>>>2>>>0];return U=w(L+4,U*p,!0),St(L),U},kd:(L,U)=>{if(typeof U!="string")throw new Ct(`Cannot pass non-string to C++ string type ${y}`);var q=z(U),X=yr(4+q+p);return(S(),N)[X>>>2>>>0]=q/p,I(U,X+4,q+p),L!==null&&L.push(St,X),X},jd:Gr,ld(L){St(L)}})}function cu(d,p){dt(d>>>=0,{Ee:!0,name:p=at(p>>>0),bd:()=>{},kd:()=>{}})}function fu(d){ca(d>>>0,!n,1,!r,131072,!1),ni()}var ut=d=>{if(!M)try{if(d(),!(0<Se))try{i?Dn()&&fa(v):be(v)}catch(p){p instanceof ve||p=="unwind"||u(0,p)}}catch(p){p instanceof ve||p=="unwind"||u(0,p)}},hu=!Atomics.waitAsync||((zc=globalThis.navigator)==null?void 0:zc.userAgent)&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function qr(d){d>>>=0,hu||(Atomics.waitAsync((S(),V),d>>>2,d).value.then(dr),d+=128,Atomics.store((S(),V),d>>>2,1))}var dr=()=>ut(()=>{var d=Dn();d&&(qr(d),Ks())});function mu(d,p){(d>>>=0)==p>>>0?setTimeout(dr):i?postMessage({nd:d,gd:"checkMailbox"}):(d=tr[d])&&d.postMessage({gd:"checkMailbox"})}var Vr=[];function gu(d,p,y,w,I){for(p>>>=0,I>>>=0,Vr.length=0,y=I>>>3,w=I+w>>>3;y<w;){var z;z=(S(),le)[y++>>>0]?(S(),le)[y++>>>0]:(S(),ue)[y++>>>0],Vr.push(z)}return(p?sl[p]:W1[d])(...Vr)}var yu=()=>{Se=0};function wu(d){d>>>=0,i?postMessage({gd:"cleanupThread",Se:d}):rr(tr[d])}function bu(d){}var pr=d=>{try{d()}catch(p){oe(p)}};function vu(d){var p=(...y)=>{cr.push(d);try{return d(...y)}finally{M||(cr.pop(),st&&yt===1&&cr.length===0&&(yt=0,Se+=1,pr(Ic),typeof Fibers<"u"&&Fibers.df()))}};return Oi.set(d,p),p}var yt=0,st=null,Ci=0,cr=[],Fr=new Map,Ai=new Map,Oi=new Map,_u=0,Hr=null,$u=[],zi=d=>(function(p){if(!M){if(yt===0){var y=!1,w=!1;p((I=0)=>{if(!M&&(Ci=I,y=!0,w)){yt=2,pr(()=>Cc(st)),typeof MainLoop<"u"&&MainLoop.Ae&&MainLoop.resume(),I=!1;try{var z=(function(){var q=(S(),V)[st+8>>>2>>>0];return q=Ai.get(q),q=Oi.get(q),--Se,q()})()}catch(q){z=q,I=!0}var L=!1;if(!st){var U=Hr;U&&(Hr=null,(I?U.reject:U.resolve)(z),L=!0)}if(I&&!L)throw z}}),w=!0,y||(yt=1,st=(function(){var I=yr(65548),z=I+12;if((S(),N)[I>>>2>>>0]=z,(S(),N)[I+4>>>2>>>0]=z+65536,z=cr[0],!Fr.has(z)){var L=_u++;Fr.set(z,L),Ai.set(L,z)}return z=Fr.get(z),(S(),V)[I+8>>>2>>>0]=z,I})(),typeof MainLoop<"u"&&MainLoop.Ae&&MainLoop.pause(),pr(()=>kc(st)))}else yt===2?(yt=0,pr(Ac),St(st),st=null,$u.forEach(ut)):oe(`invalid state: ${yt}`);return Ci}})(p=>{d().then(p)});function xu(d){return d>>>=0,zi(async()=>{var p=await Qe(d);return tt(p)})}var jr=[],Tu=d=>{var p=jr.length;return jr.push(d),p},Su=(d,p)=>{for(var y=Array(d),w=0;w<d;++w){var I=w,z=(S(),N)[p+4*w>>>2>>>0],L=Pr[z];if(L===void 0)throw d=`parameter ${w}`,z=Cs(z),p=at(z),St(z),new Ct(`${d} has unknown type ${p}`);y[I]=L}return y},Eu=(d,p,y)=>{var w=[];return d=d(w,y),w.length&&((S(),N)[p>>>2>>>0]=tt(w)),d},ku={},fr=d=>{var p=ku[d];return p===void 0?at(d):p};function Iu(d,p,y){var[w,...I]=Su(d,p>>>0);p=w.kd.bind(w);var z=I.map(q=>q.jd.bind(q));d--;var L={toValue:Qe};switch(d=z.map((q,X)=>{var te=`argFromPtr${X}`;return L[te]=q,`${te}(args${X?"+"+8*X:""})`}),y){case 0:var U="toValue(handle)";break;case 2:U="new (toValue(handle))";break;case 3:U="";break;case 1:L.getStringOrSymbol=fr,U="toValue(handle)[getStringOrSymbol(methodName)]"}return U+=`(${d})`,w.Ee||(L.toReturnWire=p,L.emval_returnValue=Eu,U=`return emval_returnValue(toReturnWire, destructorsRef, ${U})`),U=`return function (handle, methodName, destructorsRef, args) {
  ${U}
  }`,y=new Function(Object.keys(L),U)(...Object.values(L)),U=`methodCaller<(${I.map(q=>q.name)}) => ${w.name}>`,Tu(Object.defineProperty(y,"name",{value:U}))}function Cu(d,p){return p>>>=0,(d=Qe(d>>>0))==Qe(p)}function Au(d){return(d>>>=0)?(d=fr(d),tt(globalThis[d])):tt(globalThis)}function Ou(d){return d=fr(d>>>0),tt(t[d])}function zu(d,p){return p>>>=0,d=Qe(d>>>0),p=Qe(p),tt(d[p])}function Bu(d){9<(d>>>=0)&&(bt[d+1]+=1)}function Bi(d,p,y,w,I){return jr[d>>>0](p>>>0,y>>>0,w>>>0,I>>>0)}function Ru(d,p,y,w,I){return Bi(d>>>0,p>>>0,y>>>0,w>>>0,I>>>0)}function Mu(){return tt([])}function Nu(d){d=Qe(d>>>0);for(var p=Array(d.length),y=0;y<d.length;y++)p[y]=d[y];return tt(p)}function Du(d){return tt(fr(d>>>0))}function Uu(){return tt({})}function Lu(d){for(var p=Qe(d>>>=0);p.length;){var y=p.pop();p.pop()(y)}Wr(d)}function Pu(d,p,y){p>>>=0,y>>>=0,d=Qe(d>>>0),p=Qe(p),y=Qe(y),d[p]=y}function Wu(d,p){d=it(d),p>>>=0,d=new Date(1e3*d),(S(),V)[p>>>2>>>0]=d.getUTCSeconds(),(S(),V)[p+4>>>2>>>0]=d.getUTCMinutes(),(S(),V)[p+8>>>2>>>0]=d.getUTCHours(),(S(),V)[p+12>>>2>>>0]=d.getUTCDate(),(S(),V)[p+16>>>2>>>0]=d.getUTCMonth(),(S(),V)[p+20>>>2>>>0]=d.getUTCFullYear()-1900,(S(),V)[p+24>>>2>>>0]=d.getUTCDay(),d=(d.getTime()-Date.UTC(d.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(S(),V)[p+28>>>2>>>0]=d}var Ri=d=>d%4==0&&(d%100!=0||d%400==0),Mi=[0,31,60,91,121,152,182,213,244,274,305,335],Ni=[0,31,59,90,120,151,181,212,243,273,304,334];function Gu(d,p){d=it(d),p>>>=0,d=new Date(1e3*d),(S(),V)[p>>>2>>>0]=d.getSeconds(),(S(),V)[p+4>>>2>>>0]=d.getMinutes(),(S(),V)[p+8>>>2>>>0]=d.getHours(),(S(),V)[p+12>>>2>>>0]=d.getDate(),(S(),V)[p+16>>>2>>>0]=d.getMonth(),(S(),V)[p+20>>>2>>>0]=d.getFullYear()-1900,(S(),V)[p+24>>>2>>>0]=d.getDay();var y=(Ri(d.getFullYear())?Mi:Ni)[d.getMonth()]+d.getDate()-1|0;(S(),V)[p+28>>>2>>>0]=y,(S(),V)[p+36>>>2>>>0]=-60*d.getTimezoneOffset(),y=new Date(d.getFullYear(),6,1).getTimezoneOffset();var w=new Date(d.getFullYear(),0,1).getTimezoneOffset();d=0|(y!=w&&d.getTimezoneOffset()==Math.min(w,y)),(S(),V)[p+32>>>2>>>0]=d}function qu(d){d>>>=0;var p=new Date((S(),V)[d+20>>>2>>>0]+1900,(S(),V)[d+16>>>2>>>0],(S(),V)[d+12>>>2>>>0],(S(),V)[d+8>>>2>>>0],(S(),V)[d+4>>>2>>>0],(S(),V)[d>>>2>>>0],0),y=(S(),V)[d+32>>>2>>>0],w=p.getTimezoneOffset(),I=new Date(p.getFullYear(),6,1).getTimezoneOffset(),z=new Date(p.getFullYear(),0,1).getTimezoneOffset(),L=Math.min(z,I);return 0>y?(S(),V)[d+32>>>2>>>0]=+(I!=z&&L==w):0<y!=(L==w)&&(I=Math.max(z,I),p.setTime(p.getTime()+6e4*((0<y?L:I)-w))),(S(),V)[d+24>>>2>>>0]=p.getDay(),y=(Ri(p.getFullYear())?Mi:Ni)[p.getMonth()]+p.getDate()-1|0,(S(),V)[d+28>>>2>>>0]=y,(S(),V)[d>>>2>>>0]=p.getSeconds(),(S(),V)[d+4>>>2>>>0]=p.getMinutes(),(S(),V)[d+8>>>2>>>0]=p.getHours(),(S(),V)[d+12>>>2>>>0]=p.getDate(),(S(),V)[d+16>>>2>>>0]=p.getMonth(),(S(),V)[d+20>>>2>>>0]=p.getYear(),d=p.getTime(),BigInt(isNaN(d)?-1:d/1e3)}function Di(d,p,y,w,I,z,L){return i?ye(16,1,d,p,y,w,I,z,L):-52}function Ui(d,p,y,w,I,z){if(i)return ye(17,1,d,p,y,w,I,z)}var Ft={},Vu=()=>performance.timeOrigin+performance.now();function Li(d,p){if(i)return ye(18,1,d,p);if(Ft[d]&&(clearTimeout(Ft[d].id),delete Ft[d]),!p)return 0;var y=setTimeout(()=>{delete Ft[d],ut(()=>js(d,performance.timeOrigin+performance.now()))},p);return Ft[d]={id:y,cf:p},0}function Fu(d,p,y,w){d>>>=0,p>>>=0,y>>>=0,w>>>=0;var I=new Date().getFullYear(),z=new Date(I,0,1).getTimezoneOffset();I=new Date(I,6,1).getTimezoneOffset();var L=Math.max(z,I);(S(),N)[d>>>2>>>0]=60*L,(S(),V)[p>>>2>>>0]=+(z!=I),d=(p=U=>{var q=Math.abs(U);return`UTC${0<=U?"-":"+"}${String(Math.floor(q/60)).padStart(2,"0")}${String(q%60).padStart(2,"0")}`})(z),p=p(I),I<z?(ft(d,y,17),ft(p,w,17)):(ft(d,w,17),ft(p,y,17))}var Hu=()=>Date.now();function ju(d,p,y){return y>>>=0,0<=d&&3>=d?(d===0?d=Date.now():d=performance.timeOrigin+performance.now(),d=Math.round(1e6*d),(S(),le)[y>>>3>>>0]=BigInt(d),0):28}var Kr=[],Pi=(d,p)=>{Kr.length=0;for(var y;y=(S(),j)[d++>>>0];){var w=y!=105;p+=(w&=y!=112)&&p%8?4:0,Kr.push(y==112?(S(),N)[p>>>2>>>0]:y==106?(S(),le)[p>>>3>>>0]:y==105?(S(),V)[p>>>2>>>0]:(S(),ue)[p>>>3>>>0]),p+=w?8:4}return Kr};function Ku(d,p,y){return d>>>=0,p=Pi(p>>>0,y>>>0),sl[d](...p)}function Zu(d,p,y){return d>>>=0,p=Pi(p>>>0,y>>>0),sl[d](...p)}var Yu=()=>{};function Qu(d,p){return B(Ke(d>>>0,p>>>0))}var Xu=()=>{throw Se+=1,"unwind"};function Ju(){return 4294901760}var el=()=>1,hr=()=>navigator.hardwareConcurrency,Wt={},Wi=d=>{var p=xt(d)+1,y=yr(p);return y&&ft(d,y,p),y},Cn=d=>{var p;return(p=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(d))?+p[1]:(p=/:(\d+):\d+(?:\)|$)/.exec(d))?2147483648|+p[1]:0},Zr=d=>{for(var p of d)(d=Cn(p))&&(Wt[d]=p)};function tl(){var d=Error().stack.toString().split(`
`);return d[0]=="Error"&&d.shift(),Zr(d),Wt.ne=Cn(d[3]),Wt.Fe=d,Wt.ne}function An(d){if(!(d=Wt[d>>>0]))return 0;var p;if(p=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(d))d=p[1];else if(p=/^\s+at (.*) \(.*\)$/.exec(d))d=p[1];else{if(!(p=/^(.+?)@/.exec(d)))return 0;d=p[1]}return St(An.ve??0),An.ve=Wi(d),An.ve}function Gi(d){d>>>=0;var p=(S(),j).length;if(d<=p||4294901760<d)return!1;for(var y=1;4>=y;y*=2){var w=p*(1+.2/y);w=Math.min(w,d+100663296);e:{w=(Math.min(4294901760,65536*Math.ceil(Math.max(d,w)/65536))-Vt.buffer.byteLength+65535)/65536|0;try{Vt.grow(w),W();var I=1;break e}catch{}I=void 0}if(I)return!0}return!1}function qi(d,p,y){if(d>>>=0,p>>>=0,Wt.ne==d)var w=Wt.Fe;else(w=Error().stack.toString().split(`
`))[0]=="Error"&&w.shift(),Zr(w);for(var I=3;w[I]&&Cn(w[I])!=d;)++I;for(d=0;d<y&&w[d+I];++d)(S(),V)[p+4*d>>>2>>>0]=Cn(w[d+I]);return d}var At=d=>{var p=xt(d)+1,y=Un(p);return ft(d,y,p),y},mr=d=>(S(),N)[d>>>2>>>0]+4294967296*(S(),V)[d+4>>>2>>>0],lt=[],Vi=(d,p)=>{lt[d>>>0]=p},Gt=[],Yr=[],gr=(d,p)=>{Yr[d]=new Promise(y=>p.finally(()=>y(d)))},fe=d=>{if(d)return lt[d>>>0]},On=(d,p)=>{for(d=(S(),N)[d>>>2>>>0];d;d=(S(),N)[d>>>2>>>0])p[(S(),V)[d+4>>>2>>>0]](d)},zn=(d,p,y)=>{(S(),N)[d>>>2>>>0]=p,(S(),N)[d+4>>>2>>>0]=y},Fi=d=>{var p=(S(),N)[d>>>2>>>0];return d=(S(),N)[d+4>>>2>>>0],Ke(p,d)},Tt=d=>{var p=(S(),N)[d>>>2>>>0];return d=(S(),N)[d+4>>>2>>>0],p?Ke(p,d):d===0?"":void 0},Bn=d=>{var p=Tt(d+4),y=(y=(S(),N)[d+12>>>2>>>0])?fe(y):"auto";if(d+=16){var w=fe((S(),N)[d+4>>>2>>>0]),I=(S(),N)[d+16>>>2>>>0],z=(S(),N)[d+20>>>2>>>0];if(I){for(var L={},U=0;U<I;++U){var q=z+24*U;L[Fi(q+4)]=(S(),ue)[q+16>>>3>>>0]}I=L}else I=void 0;d={module:w,constants:I,entryPoint:Tt(d+8)}}else d=void 0;return{label:p,layout:y,compute:d}},Ot=(d,p)=>{function y(z,L,U,q=0){z=d[z]??q,(S(),N)[L+U>>>2>>>0]=z}function w(z,L,U,q=0){L+=U,z=d[z]??q,(S(),N)[L>>>2>>>0]=z,q=(S(),N)[L>>>2>>>0],(S(),N)[L+4>>>2>>>0]=(z-q)/4294967296}var I=(S(),N)[p>>>2>>>0];y("maxTextureDimension1D",p,4),y("maxTextureDimension2D",p,8),y("maxTextureDimension3D",p,12),y("maxTextureArrayLayers",p,16),y("maxBindGroups",p,20),y("maxBindGroupsPlusVertexBuffers",p,24),y("maxBindingsPerBindGroup",p,28),y("maxDynamicUniformBuffersPerPipelineLayout",p,32),y("maxDynamicStorageBuffersPerPipelineLayout",p,36),y("maxSampledTexturesPerShaderStage",p,40),y("maxSamplersPerShaderStage",p,44),y("maxStorageBuffersPerShaderStage",p,48),y("maxStorageTexturesPerShaderStage",p,52),y("maxUniformBuffersPerShaderStage",p,56),y("minUniformBufferOffsetAlignment",p,80),y("minStorageBufferOffsetAlignment",p,84),w("maxUniformBufferBindingSize",p,64),w("maxStorageBufferBindingSize",p,72),y("maxVertexBuffers",p,88),w("maxBufferSize",p,96),y("maxVertexAttributes",p,104),y("maxVertexBufferArrayStride",p,108),y("maxInterStageShaderVariables",p,112),y("maxColorAttachments",p,116),y("maxColorAttachmentBytesPerSample",p,120),y("maxComputeWorkgroupStorageSize",p,124),y("maxComputeInvocationsPerWorkgroup",p,128),y("maxComputeWorkgroupSizeX",p,132),y("maxComputeWorkgroupSizeY",p,136),y("maxComputeWorkgroupSizeZ",p,140),y("maxComputeWorkgroupsPerDimension",p,144),y("maxImmediateSize",p,148),I!==0&&(S(),y("maxStorageBuffersInVertexStage",I,8,d.maxStorageBuffersPerShaderStage),y("maxStorageBuffersInFragmentStage",I,16,d.maxStorageBuffersPerShaderStage),y("maxStorageTexturesInVertexStage",I,12,d.maxStorageTexturesPerShaderStage),y("maxStorageTexturesInFragmentStage",I,20,d.maxStorageTexturesPerShaderStage))},Qr=(d,p)=>{(S(),N)[p+52>>>2>>>0]=d.subgroupMinSize,(S(),N)[p+56>>>2>>>0]=d.subgroupMaxSize;var y=Wi(d.vendor+d.architecture+d.device+d.description),w=xt(d.vendor);zn(p+4,y,w),y+=w,w=xt(d.architecture),zn(p+12,y,w),y+=w,w=xt(d.device),zn(p+20,y,w),y+=w,w=xt(d.description),zn(p+28,y,w),y+=w,(S(),V)[p+36>>>2>>>0]=2,y=d.isFallbackAdapter?3:4,(S(),V)[p+40>>>2>>>0]=y,(S(),N)[p+44>>>2>>>0]=0,(S(),N)[p+48>>>2>>>0]=0,On(p,{327739:I=>{let z=0,L=0;if(d.subgroupMatrixConfigs){z=d.subgroupMatrixConfigs.length,L=yr(20*z);for(let[U,q]of d.subgroupMatrixConfigs.entries()){let X=L+20*U,te=Er.indexOf(q.componentType),we=Er.indexOf(q.resultComponentType);(S(),V)[X>>>2>>>0]=te,(S(),V)[X+4>>>2>>>0]=we,(S(),N)[X+8>>>2>>>0]=q.M,(S(),N)[X+12>>>2>>>0]=q.N,(S(),N)[X+16>>>2>>>0]=q.K}}(S(),N)[I+12>>>2>>>0]=L,(S(),N)[I+8>>>2>>>0]=z}})},Hi=[,,"uniform","storage","read-only-storage"],qa=[,"validation","out-of-memory","internal"],Va=[,"compatibility","core"],ji={1:"core-features-and-limits",2:"depth-clip-control",3:"depth32float-stencil8",4:"texture-compression-bc",5:"texture-compression-bc-sliced-3d",6:"texture-compression-etc2",7:"texture-compression-astc",8:"texture-compression-astc-sliced-3d",9:"timestamp-query",10:"indirect-first-instance",11:"shader-f16",12:"rg11b10ufloat-renderable",13:"bgra8unorm-storage",14:"float32-filterable",15:"float32-blendable",16:"clip-distances",17:"dual-source-blending",18:"subgroups",19:"texture-formats-tier1",20:"texture-formats-tier2",21:"primitive-index",22:"texture-component-swizzle",23:"subgroup-size-control",327692:"chromium-experimental-unorm16-texture-formats",327729:"chromium-experimental-multi-draw-indirect",327732:"chromium-experimental-subgroup-matrix"},Ki=[,"low-power","high-performance"],Fa=[,"occlusion","timestamp"],Ha=[,,"filtering","non-filtering","comparison"],Oe=[,,"write-only","read-only","read-write"],Er=[,"f32","f16","u32","i32","u8","i8"],ja=[,"r8unorm","r8snorm","r8uint","r8sint","r16unorm","r16snorm","r16uint","r16sint","r16float","rg8unorm","rg8snorm","rg8uint","rg8sint","r32float","r32uint","r32sint","rg16unorm","rg16snorm","rg16uint","rg16sint","rg16float","rgba8unorm","rgba8unorm-srgb","rgba8snorm","rgba8uint","rgba8sint","bgra8unorm","bgra8unorm-srgb","rgb10a2uint","rgb10a2unorm","rg11b10ufloat","rgb9e5ufloat","rg32float","rg32uint","rg32sint","rgba16unorm","rgba16snorm","rgba16uint","rgba16sint","rgba16float","rgba32float","rgba32uint","rgba32sint","stencil8","depth16unorm","depth24plus","depth24plus-stencil8","depth32float","depth32float-stencil8","bc1-rgba-unorm","bc1-rgba-unorm-srgb","bc2-rgba-unorm","bc2-rgba-unorm-srgb","bc3-rgba-unorm","bc3-rgba-unorm-srgb","bc4-r-unorm","bc4-r-snorm","bc5-rg-unorm","bc5-rg-snorm","bc6h-rgb-ufloat","bc6h-rgb-float","bc7-rgba-unorm","bc7-rgba-unorm-srgb","etc2-rgb8unorm","etc2-rgb8unorm-srgb","etc2-rgb8a1unorm","etc2-rgb8a1unorm-srgb","etc2-rgba8unorm","etc2-rgba8unorm-srgb","eac-r11unorm","eac-r11snorm","eac-rg11unorm","eac-rg11snorm","astc-4x4-unorm","astc-4x4-unorm-srgb","astc-5x4-unorm","astc-5x4-unorm-srgb","astc-5x5-unorm","astc-5x5-unorm-srgb","astc-6x5-unorm","astc-6x5-unorm-srgb","astc-6x6-unorm","astc-6x6-unorm-srgb","astc-8x5-unorm","astc-8x5-unorm-srgb","astc-8x6-unorm","astc-8x6-unorm-srgb","astc-8x8-unorm","astc-8x8-unorm-srgb","astc-10x5-unorm","astc-10x5-unorm-srgb","astc-10x6-unorm","astc-10x6-unorm-srgb","astc-10x8-unorm","astc-10x8-unorm-srgb","astc-10x10-unorm","astc-10x10-unorm-srgb","astc-12x10-unorm","astc-12x10-unorm-srgb","astc-12x12-unorm","astc-12x12-unorm-srgb"],Ee=[,,"float","unfilterable-float","depth","sint","uint"],Rn=[,"1d","2d","2d-array","cube","cube-array","3d"],Ie={undefined:1,unknown:1,destroyed:2};function Ka(d,p,y,w,I,z){p=it(p),y=it(y),w>>>=0,I>>>=0,z>>>=0;var L=fe(d>>>0);if(d={},z){var U=(S(),N)[z+12>>>2>>>0];if(U){var q=(S(),N)[z+16>>>2>>>0];d.requiredFeatures=Array.from((S(),N).subarray(q>>>2>>>0,q+4*U>>>2>>>0),te=>ji[te])}if(U=(S(),N)[z+20>>>2>>>0]){let te=function(Me,je,en,ga=!1){je+=en,(je=(S(),N)[je>>>2>>>0])==4294967295||ga&&je==0||(X[Me]=je)},we=function(Me,je,en){je+=en,en=(S(),N)[je>>>2>>>0];var ga=(S(),N)[je+4>>>2>>>0];en==4294967295&&ga==4294967295||(X[Me]=mr(je))};q=(S(),N)[U>>>2>>>0];var X={};te("maxTextureDimension1D",U,4),te("maxTextureDimension2D",U,8),te("maxTextureDimension3D",U,12),te("maxTextureArrayLayers",U,16),te("maxBindGroups",U,20),te("maxBindGroupsPlusVertexBuffers",U,24),te("maxBindingsPerBindGroup",U,28),te("maxDynamicUniformBuffersPerPipelineLayout",U,32),te("maxDynamicStorageBuffersPerPipelineLayout",U,36),te("maxSampledTexturesPerShaderStage",U,40),te("maxSamplersPerShaderStage",U,44),te("maxStorageBuffersPerShaderStage",U,48),te("maxStorageTexturesPerShaderStage",U,52),te("maxUniformBuffersPerShaderStage",U,56),te("minUniformBufferOffsetAlignment",U,80),te("minStorageBufferOffsetAlignment",U,84),we("maxUniformBufferBindingSize",U,64),we("maxStorageBufferBindingSize",U,72),te("maxVertexBuffers",U,88),we("maxBufferSize",U,96),te("maxVertexAttributes",U,104),te("maxVertexBufferArrayStride",U,108),te("maxInterStageShaderVariables",U,112),te("maxColorAttachments",U,116),te("maxColorAttachmentBytesPerSample",U,120),te("maxComputeWorkgroupStorageSize",U,124),te("maxComputeInvocationsPerWorkgroup",U,128),te("maxComputeWorkgroupSizeX",U,132),te("maxComputeWorkgroupSizeY",U,136),te("maxComputeWorkgroupSizeZ",U,140),te("maxComputeWorkgroupsPerDimension",U,144),te("maxImmediateSize",U,148,!0),q!==0&&(S(),"maxStorageBuffersInVertexStage"in GPUSupportedLimits.prototype&&(te("maxStorageBuffersInVertexStage",q,8),te("maxStorageTexturesInVertexStage",q,12),te("maxStorageBuffersInFragmentStage",q,16),te("maxStorageTexturesInFragmentStage",q,20))),d.requiredLimits=X}(U=(S(),N)[z+24>>>2>>>0])&&(U={label:Tt(U+4)},d.defaultQueue=U),d.label=Tt(z+4)}Se+=1,gr(p,L.requestDevice(d).then(te=>{--Se,ut(()=>{lt[I>>>0]=te.queue,lt[w>>>0]=te,Se+=1,gr(y,te.lost.then(we=>{ut(()=>{te.onuncapturederror=()=>{};var Me=he(),je=At(we.message);ua(y,Ie[we.reason],je),me(Me)}),--Se})),te.onuncapturederror=we=>{var Me=5;we.error instanceof GPUValidationError?Me=2:we.error instanceof GPUOutOfMemoryError?Me=3:we.error instanceof GPUInternalError&&(Me=4);var je=he();we=At(we.error.message),qs(w,Me,we),me(je)},"adapterInfo"in te||(te.adapterInfo=L.info),pa(p,1,w,0)})},te=>{--Se,ut(()=>{var we=he(),Me=At(te.message);pa(p,3,w,Me),y&&ua(y,4,Me),me(we)})}))}function Zi(d){var p=fe(d>>>=0),y=Gt[d];if(y){for(var w=0;w<y.length;++w)y[w]();delete Gt[d]}p.destroy()}function Za(d,p,y){y>>>=0;var w=fe(d>>>=0);y==4294967295&&(y=void 0);try{var I=w.getMappedRange(p>>>0,y)}catch{return 0}var z=ha(16,I.byteLength);return(S(),j).set(new Uint8Array(I),z>>>0),Gt[d].push(()=>St(z)),z}function Ya(d,p,y){y>>>=0;var w=fe(d>>>=0);y==4294967295&&(y=void 0);try{var I=w.getMappedRange(p>>>0,y)}catch{return 0}var z=ha(16,I.byteLength);return(S(),j).fill(0,z,I.byteLength),Gt[d].push(()=>{new Uint8Array(I).set((S(),j).subarray(z>>>0,z+I.byteLength>>>0)),St(z)}),z}function Qa(d,p,y,w,I){d>>>=0,p=it(p),y=it(y),I>>>=0;var z=fe(d);Gt[d]=[],I==4294967295&&(I=void 0),Se+=1,gr(p,z.mapAsync(y,w>>>0,I).then(()=>{--Se,ut(()=>{la(p,1,0)})},L=>{--Se,ut(()=>{he();var U=At(L.message);la(p,L.name==="AbortError"?4:L.name==="OperationError"?3:0,U),delete Gt[d]})}))}function Yi(d){var p=fe(d>>>=0),y=Gt[d];if(y){for(var w=0;w<y.length;++w)y[w]();delete Gt[d],p.unmap()}}function Xa(d){delete lt[d>>>0]}function Ja(d,p,y){d>>>=0,p>>>=0,y>>>=0;var w=!!(S(),N)[p+32>>>2>>>0];p={label:Tt(p+4),usage:(S(),N)[p+16>>>2>>>0],size:mr(p+24),mappedAtCreation:w},d=fe(d);try{var I=d.createBuffer(p)}catch{return!1}return lt[y>>>0]=I,w&&(Gt[y]=[]),!0}function es(d,p,y,w){d>>>=0,p=it(p),w>>>=0,y=Bn(y>>>0),d=fe(d),Se+=1,gr(p,d.createComputePipelineAsync(y).then(I=>{--Se,ut(()=>{lt[w>>>0]=I,oa(p,1,w,0)})},I=>{--Se,ut(()=>{var z=he(),L=At(I.message);oa(p,I.reason==="validation"?3:I.reason==="internal"?4:0,w,L),me(z)})}))}function ts(d,p,y){d>>>=0,p>>>=0,y>>>=0;var w=(S(),N)[p>>>2>>>0],I=(S(),V)[w+4>>>2>>>0];p={label:Tt(p+4),code:""},I===2&&(p.code=Fi(w+8)),d=fe(d).createShaderModule(p),lt[y>>>0]=d}var rs=d=>{(d=fe(d)).onuncapturederror=null,d.destroy()};function ns(d,p){p=it(p),d=fe(d>>>0),Se+=1,gr(p,d.popErrorScope().then(y=>{--Se,ut(()=>{var w=5;y?y instanceof GPUValidationError?w=2:y instanceof GPUOutOfMemoryError?w=3:y instanceof GPUInternalError&&(w=4):w=1;var I=he(),z=y?At(y.message):0;da(p,1,w,z),me(I)})},y=>{--Se,ut(()=>{var w=he(),I=At(y.message);da(p,1,5,I),me(w)})}))}function is(d,p,y,w){if(p=it(p),w>>>=0,y>>>=0){var I={featureLevel:Va[(S(),V)[y+4>>>2>>>0]],powerPreference:Ki[(S(),V)[y+8>>>2>>>0]],forceFallbackAdapter:!!(S(),N)[y+12>>>2>>>0]};(d=(S(),N)[y>>>2>>>0])!==0&&(S(),I.ff=!!(S(),N)[d+8>>>2>>>0])}"gpu"in navigator?(Se+=1,gr(p,navigator.gpu.requestAdapter(I).then(z=>{--Se,ut(()=>{if(z)lt[w>>>0]=z,Xr(p,1,w,0);else{var L=he(),U=At("WebGPU not available on this browser (requestAdapter returned null)");Xr(p,3,w,U),me(L)}})},z=>{--Se,ut(()=>{var L=he(),U=At(z.message);Xr(p,4,w,U),me(L)})}))):(I=he(),d=At("WebGPU not available on this browser (navigator.gpu is not available)"),Xr(p,3,w,d),me(I))}function as(d,p,y){return d>>>=0,p>>>=0,y>>>=0,zi(async()=>{var w=[];if(y){var I=(S(),V)[y>>>2>>>0];w.length=p+1,w[p]=new Promise(U=>setTimeout(U,I,0))}else w.length=p;for(var z=0;z<p;++z){var L=mr(d+8*z);if(!(L in Yr))return L;w[z]=Yr[L]}return w=await Promise.race(w),delete Yr[w],w})}var Mn,Nn={},Qi=()=>{var w;if(!Mn){var d,p={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(((w=globalThis.navigator)==null?void 0:w.language)??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(d in Nn)Nn[d]===void 0?delete p[d]:p[d]=Nn[d];var y=[];for(d in p)y.push(`${d}=${p[d]}`);Mn=y}return Mn};function Xi(d,p){if(i)return ye(19,1,d,p);d>>>=0,p>>>=0;var y,w=0,I=0;for(y of Qi()){var z=p+w;(S(),N)[d+I>>>2>>>0]=z,w+=ft(y,z,1/0)+1,I+=4}return 0}function Ji(d,p){if(i)return ye(20,1,d,p);d>>>=0,p>>>=0;var y=Qi();for(var w of((S(),N)[d>>>2>>>0]=y.length,d=0,y))d+=xt(w)+1;return(S(),N)[p>>>2>>>0]=d,0}function ea(d){return i?ye(21,1,d):52}function ta(d,p,y,w,I){return i?ye(22,1,d,p,y,w,I):52}function ra(d,p,y,w){return i?ye(23,1,d,p,y,w):52}function na(d,p,y,w){return i?ye(24,1,d,p,y,w):70}var ss=[null,[],[]];function ia(d,p,y,w){if(i)return ye(25,1,d,p,y,w);p>>>=0,y>>>=0,w>>>=0;for(var I=0,z=0;z<y;z++){var L=(S(),N)[p>>>2>>>0],U=(S(),N)[p+4>>>2>>>0];p+=8;for(var q=0;q<U;q++){var X=d,te=(S(),j)[L+q>>>0],we=ss[X];te===0||te===10?((X===1?O:B)(ci(we)),we.length=0):we.push(te)}I+=U}return(S(),N)[w>>>2>>>0]=I,0}function os(d){return d>>>0}function us(d,p){return Ot(fe(d>>>0).limits,p>>>0),1}function ls(d,p){return fe(d>>>0).features.has(ji[p])}function ds(d){return BigInt(fe(d>>>0).size)}function ps(d){return BigInt(fe(d>>>0).usage)}function cs(d,p){if(d>>>=0,p>>>=0){var y=Tt(p+4);y={label:y,timestampWrites:p=(p=(S(),N)[p+12>>>2>>>0])!==0?{querySet:fe((S(),N)[p+4>>>2>>>0]),beginningOfPassWriteIndex:(S(),N)[p+8>>>2>>>0],endOfPassWriteIndex:(S(),N)[p+12>>>2>>>0]}:void 0}}return p=fe(d),d=Ds(0),y=p.beginComputePass(y),lt[d>>>0]=y,d}function fs(d,p,y,w){y=it(y),(w=it(w))==-1&&(w=void 0),(d=fe(d>>>0)).clearBuffer(fe(p>>>0),y,w)}function hs(d,p,y,w,I,z){y=it(y),I=it(I),z=it(z),fe(d>>>0).copyBufferToBuffer(fe(p>>>0),y,fe(w>>>0),I,z)}function ms(d){var p=fe(d>>>0);return d=Ms(0),p=p.finish(),lt[d>>>0]=p,d}function gs(d,p,y,w,I,z){z=it(z),fe(d>>>0).resolveQuerySet(fe(p>>>0),y,w,fe(I>>>0),z)}function ys(d,p,y,w){fe(d>>>0).dispatchWorkgroups(p,y,w)}function ws(d,p,y){y=it(y),fe(d>>>0).dispatchWorkgroupsIndirect(fe(p>>>0),y)}function bs(d){fe(d>>>0).end()}function vs(d,p,y,w,I){w>>>=0,I>>>=0,d=fe(d>>>0),y=fe(y>>>0),w==0?d.setBindGroup(p,y):d.setBindGroup(p,y,(S(),N),I>>>2,w)}function _s(d,p){fe(d>>>0).setPipeline(fe(p>>>0))}function $s(d,p,y){fe(d>>>0).ef(fe(p>>>0),y)}function xs(d,p){function y(I){var z=(S(),N)[I+8>>>2>>>0],L=(S(),N)[I+32>>>2>>>0],U=(S(),N)[I+36>>>2>>>0],q=0;return On(I,{14:X=>{q=(S(),N)[X+8>>>2>>>0]}}),z?((L=mr(I+24))==-1&&(L=void 0),z={buffer:fe(z),offset:mr(I+16),size:L}):z=fe(L||U||q),{binding:(S(),N)[I+4>>>2>>>0],resource:z}}d>>>=0,p={label:Tt((p>>>=0)+4),layout:fe((S(),N)[p+12>>>2>>>0]),entries:(function(I,z){for(var L=[],U=0;U<I;++U)L.push(y(z+40*U));return L})((S(),N)[p+16>>>2>>>0],(S(),N)[p+20>>>2>>>0])},d=fe(d);var w=Bs(0);return Vi(w,d.createBindGroup(p)),w}function Ts(d,p){function y(q){var X=(S(),N)[q+4>>>2>>>0];if(X)return{type:Hi[X],hasDynamicOffset:!!(S(),N)[q+8>>>2>>>0],minBindingSize:mr(q+16)}}function w(q){if(q=(S(),N)[q+4>>>2>>>0])return{type:Ha[q]}}function I(q){var X=(S(),N)[q+4>>>2>>>0];if(X)return{sampleType:Ee[X],viewDimension:Rn[(S(),V)[q+8>>>2>>>0]],multisampled:!!(S(),N)[q+12>>>2>>>0]}}function z(q){var X=(S(),N)[q+4>>>2>>>0];if(X)return{access:Oe[X],format:ja[(S(),V)[q+8>>>2>>>0]],viewDimension:Rn[(S(),V)[q+12>>>2>>>0]]}}function L(q){var X={binding:(S(),N)[q+4>>>2>>>0],visibility:(S(),N)[q+8>>>2>>>0],buffer:y(q+24),sampler:w(q+48),texture:I(q+56),storageTexture:z(q+72)};return On(q,{13:()=>{X.externalTexture={}}}),X}d>>>=0,p={label:Tt((p>>>=0)+4),entries:(function(q,X){for(var te=[],we=0;we<q;++we)te.push(L(X+88*we));return te})((S(),N)[p+12>>>2>>>0],(S(),N)[p+16>>>2>>>0])},d=fe(d);var U=Rs(0);return Vi(U,d.createBindGroupLayout(p)),U}function Ss(d,p){var y;return d>>>=0,(p>>>=0)&&(y={label:Tt(p+4)}),p=fe(d),d=Ns(0),y=p.createCommandEncoder(y),lt[d>>>0]=y,d}function Es(d,p){d>>>=0,p>>>=0;for(var y=(S(),N)[p+12>>>2>>>0],w=(S(),N)[p+16>>>2>>>0],I=[],z=0;z<y;++z)I.push(fe((S(),N)[w+4*z>>>2>>>0]));return p={label:Tt(p+4),bindGroupLayouts:I,immediateSize:(S(),N)[p+20>>>2>>>0]},y=fe(d),d=Us(0),p=y.createPipelineLayout(p),lt[d>>>0]=p,d}function ks(d,p){d>>>=0,p>>>=0,p={type:Fa[(S(),V)[p+12>>>2>>>0]],count:(S(),N)[p+16>>>2>>>0]};var y=fe(d);return d=Ls(0),p=y.createQuerySet(p),lt[d>>>0]=p,d}function Is(d,p){return Qr(fe(d>>>0).adapterInfo,p>>>0),1}var Ht={"core-features-and-limits":1,"depth-clip-control":2,"depth32float-stencil8":3,"texture-compression-bc":4,"texture-compression-bc-sliced-3d":5,"texture-compression-etc2":6,"texture-compression-astc":7,"texture-compression-astc-sliced-3d":8,"timestamp-query":9,"indirect-first-instance":10,"shader-f16":11,"rg11b10ufloat-renderable":12,"bgra8unorm-storage":13,"float32-filterable":14,"float32-blendable":15,"clip-distances":16,"dual-source-blending":17,subgroups:18,"texture-formats-tier1":19,"texture-formats-tier2":20,"primitive-index":21,"texture-component-swizzle":22,"subgroup-size-control":23,"chromium-experimental-unorm16-texture-formats":327692,"chromium-experimental-multi-draw-indirect":327729,"chromium-experimental-subgroup-matrix":327732};function rl(d,p){p>>>=0;var y=fe(d>>>0);d=yr(4*y.features.size);var w=0,I=0;for(let z of y.features)0<=(y=Ht[z])&&((S(),V)[d+w>>>2>>>0]=y,w+=4,I++);(S(),N)[p+4>>>2>>>0]=d,(S(),N)[p>>>2>>>0]=I}function aa(d,p){return Ot(fe(d>>>0).limits,p>>>0),1}function nl(d,p){fe(d>>>0).pushErrorScope(qa[p])}function il(d,p,y){p>>>=0,y>>>=0,d=fe(d>>>0),p=Array.from((S(),V).subarray(y>>>2>>>0,y+4*p>>>2>>>0),w=>fe(w)),d.submit(p)}function al(d,p,y,w,I){y=it(y),w>>>=0,I>>>=0,d=fe(d>>>0),p=fe(p>>>0),w=(S(),j).subarray(w>>>0,w+I>>>0),d.writeBuffer(p,y,w,0,I)}i||(function(){for(var d=t.numThreads-1;d--;)ai();nt.push(async()=>{var p=(async function(){if(!i)return Promise.all(qe.map(ii))})();Ye++,await p,--Ye==0&&wt&&(p=wt,wt=null,p())})})(),i||(Vt=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),W()),t.wasmBinary&&(m=t.wasmBinary),t.stackSave=()=>he(),t.stackRestore=d=>me(d),t.stackAlloc=d=>Un(d),t.setValue=function(d,p,y="i8"){switch(y.endsWith("*")&&(y="*"),y){case"i1":case"i8":(S(),G)[d>>>0]=p;break;case"i16":(S(),J)[d>>>1>>>0]=p;break;case"i32":(S(),V)[d>>>2>>>0]=p;break;case"i64":(S(),le)[d>>>3>>>0]=BigInt(p);break;case"float":(S(),se)[d>>>2>>>0]=p;break;case"double":(S(),ue)[d>>>3>>>0]=p;break;case"*":(S(),N)[d>>>2>>>0]=p;break;default:oe(`invalid type for setValue: ${y}`)}},t.getValue=function(d,p="i8"){switch(p.endsWith("*")&&(p="*"),p){case"i1":case"i8":return(S(),G)[d>>>0];case"i16":return(S(),J)[d>>>1>>>0];case"i32":return(S(),V)[d>>>2>>>0];case"i64":return(S(),le)[d>>>3>>>0];case"float":return(S(),se)[d>>>2>>>0];case"double":return(S(),ue)[d>>>3>>>0];case"*":return(S(),N)[d>>>2>>>0];default:oe(`invalid type for getValue: ${p}`)}},t.UTF8ToString=Ke,t.stringToUTF8=ft,t.lengthBytesUTF8=xt;var Cs,As,Os,sa,Dn,St,yr,zs,Bs,Rs,Ms,Ns,Ds,Us,Ls,Ps,Ws,Gs,oa,ua,la,da,Xr,pa,qs,ca,Vs,Fs,Hs,fa,js,Ks,ha,Ce,Jr,Zs,me,Un,he,ma,Ln,l,f,_,b,C,R,P,H,ee,ae,xe,Re,Ve,Fe,jt,Pn,Ys,Wn,nc,ic,ac,sc,oc,uc,lc,dc,pc,cc,fc,hc,mc,gc,yc,wc,bc,vc,_c,$c,xc,Tc,Sc,Ec,kc,Ic,Cc,Ac,wr,W1=[ze,ke,ui,fi,hi,mi,gi,yi,wi,bi,vi,_i,$i,xi,Ti,Si,Di,Ui,Li,Xi,Ji,ea,ta,ra,na,ia],sl={1428092:(d,p,y,w,I)=>{if(t===void 0||!t.md)return 1;if((d=Ke(Number(d>>>0))).startsWith("./")&&(d=d.substring(2)),!(d=t.md.get(d)))return 2;if(p=Number(p>>>0),y=Number(y>>>0),w=Number(w>>>0),p+y>d.byteLength)return 3;try{let z=d.subarray(p,p+y);switch(I){case 0:(S(),j).set(z,w>>>0);break;case 1:t.xe?t.xe(w,z):t.Ze(w,z);break;default:return 4}return 0}catch{return 4}},1428916:()=>typeof navigator<"u"&&navigator.gpu?1:0,1428988:(d,p,y)=>{t.ze(d,(S(),j).subarray(p>>>0,p+y>>>0))},1429052:()=>t.Xe(),1429094:d=>{t.ye(d)},1429131:()=>typeof wasmOffsetConverter<"u"};function G1(){return typeof wasmOffsetConverter<"u"}function q1(d,p,y,w){var I=he();try{return Fe(d,p,y,w)}catch(z){if(me(I),z!==z+0)throw z;Ce(1,0)}}function V1(d,p,y){var w=he();try{return Re(d,p,y)}catch(I){if(me(w),I!==I+0)throw I;Ce(1,0)}}function F1(d){var p=he();try{ee(d)}catch(y){if(me(p),y!==y+0)throw y;Ce(1,0)}}function H1(d,p){var y=he();try{return b(d,p)}catch(w){if(me(y),w!==w+0)throw w;Ce(1,0)}}function j1(d,p,y){var w=he();try{_(d,p,y)}catch(I){if(me(w),I!==I+0)throw I;Ce(1,0)}}function K1(d,p,y,w){var I=he();try{return nc(d,p,y,w)}catch(z){if(me(I),z!==z+0)throw z;Ce(1,0)}}function Z1(d,p){var y=he();try{jt(d,p)}catch(w){if(me(y),w!==w+0)throw w;Ce(1,0)}}function Y1(d,p,y,w,I,z,L){var U=he();try{return xe(d,p,y,w,I,z,L)}catch(q){if(me(U),q!==q+0)throw q;Ce(1,0)}}function Q1(d,p,y,w,I,z){var L=he();try{C(d,p,y,w,I,z)}catch(U){if(me(L),U!==U+0)throw U;Ce(1,0)}}function X1(d,p,y,w){var I=he();try{P(d,p,y,w)}catch(z){if(me(I),z!==z+0)throw z;Ce(1,0)}}function J1(d,p,y,w,I,z,L){var U=he();try{Ys(d,p,y,w,I,z,L)}catch(q){if(me(U),q!==q+0)throw q;Ce(1,0)}}function ev(d,p,y,w,I,z,L){var U=he();try{Wn(d,p,y,w,I,z,L)}catch(q){if(me(U),q!==q+0)throw q;Ce(1,0)}}function tv(d,p,y,w,I,z,L,U){var q=he();try{cc(d,p,y,w,I,z,L,U)}catch(X){if(me(q),X!==X+0)throw X;Ce(1,0)}}function rv(d,p,y,w,I,z,L,U,q,X,te,we){var Me=he();try{ic(d,p,y,w,I,z,L,U,q,X,te,we)}catch(je){if(me(Me),je!==je+0)throw je;Ce(1,0)}}function nv(d,p,y,w,I){var z=he();try{return Pn(d,p,y,w,I)}catch(L){if(me(z),L!==L+0)throw L;Ce(1,0)}}function iv(d,p,y,w,I,z){var L=he();try{fc(d,p,y,w,I,z)}catch(U){if(me(L),U!==U+0)throw U;Ce(1,0)}}function av(d,p,y,w,I){var z=he();try{ae(d,p,y,w,I)}catch(L){if(me(z),L!==L+0)throw L;Ce(1,0)}}function sv(d,p,y,w,I,z,L,U){var q=he();try{Ve(d,p,y,w,I,z,L,U)}catch(X){if(me(q),X!==X+0)throw X;Ce(1,0)}}function ov(d){var p=he();try{return hc(d)}catch(y){if(me(p),y!==y+0)throw y;Ce(1,0)}}function uv(d,p,y,w,I,z,L,U,q){var X=he();try{R(d,p,y,w,I,z,L,U,q)}catch(te){if(me(X),te!==te+0)throw te;Ce(1,0)}}function lv(d,p,y){var w=he();try{return H(d,p,y)}catch(I){if(me(w),I!==I+0)throw I;Ce(1,0)}}function dv(d,p){var y=he();try{return Sc(d,p)}catch(w){if(me(y),w!==w+0)throw w;return Ce(1,0),0n}}function pv(d,p,y,w){var I=he();try{return mc(d,p,y,w)}catch(z){if(me(I),z!==z+0)throw z;Ce(1,0)}}function cv(d,p,y,w,I,z,L){var U=he();try{Ec(d,p,y,w,I,z,L)}catch(q){if(me(U),q!==q+0)throw q;Ce(1,0)}}function fv(d){var p=he();try{return ac(d)}catch(y){if(me(p),y!==y+0)throw y;return Ce(1,0),0n}}function hv(d,p,y,w,I){var z=he();try{return gc(d,p,y,w,I)}catch(L){if(me(z),L!==L+0)throw L;Ce(1,0)}}function mv(d,p,y,w,I,z){var L=he();try{return yc(d,p,y,w,I,z)}catch(U){if(me(L),U!==U+0)throw U;Ce(1,0)}}function gv(d,p,y,w,I,z){var L=he();try{return dc(d,p,y,w,I,z)}catch(U){if(me(L),U!==U+0)throw U;Ce(1,0)}}function yv(d,p,y,w,I,z){var L=he();try{return wc(d,p,y,w,I,z)}catch(U){if(me(L),U!==U+0)throw U;Ce(1,0)}}function wv(d,p,y,w,I,z,L,U){var q=he();try{return pc(d,p,y,w,I,z,L,U)}catch(X){if(me(q),X!==X+0)throw X;Ce(1,0)}}function bv(d,p,y,w,I){var z=he();try{return bc(d,p,y,w,I)}catch(L){if(me(z),L!==L+0)throw L;return Ce(1,0),0n}}function vv(d,p,y,w){var I=he();try{return vc(d,p,y,w)}catch(z){if(me(I),z!==z+0)throw z;Ce(1,0)}}function _v(d,p,y,w){var I=he();try{return _c(d,p,y,w)}catch(z){if(me(I),z!==z+0)throw z;Ce(1,0)}}function $v(d,p,y,w,I,z,L,U,q,X,te,we){var Me=he();try{return $c(d,p,y,w,I,z,L,U,q,X,te,we)}catch(je){if(me(Me),je!==je+0)throw je;Ce(1,0)}}function xv(d,p,y,w,I,z,L,U,q,X,te){var we=he();try{xc(d,p,y,w,I,z,L,U,q,X,te)}catch(Me){if(me(we),Me!==Me+0)throw Me;Ce(1,0)}}function Tv(d,p,y,w,I,z,L,U,q,X,te,we,Me,je,en,ga){var Cv=he();try{Tc(d,p,y,w,I,z,L,U,q,X,te,we,Me,je,en,ga)}catch(ol){if(me(Cv),ol!==ol+0)throw ol;Ce(1,0)}}function Sv(d,p,y){var w=he();try{return oc(d,p,y)}catch(I){if(me(w),I!==I+0)throw I;return Ce(1,0),0n}}function Ev(d,p,y){var w=he();try{return sc(d,p,y)}catch(I){if(me(w),I!==I+0)throw I;Ce(1,0)}}function kv(d,p,y){var w=he();try{return uc(d,p,y)}catch(I){if(me(w),I!==I+0)throw I;Ce(1,0)}}function Iv(d,p,y,w){var I=he();try{lc(d,p,y,w)}catch(z){if(me(I),z!==z+0)throw z;Ce(1,0)}}function Qs(){if(0<Ye)wt=Qs;else if(i)$==null||$(t),re();else{for(var d=nt;0<d.length;)d.shift()(t);0<Ye?wt=Qs:(t.calledRun=!0,M||(re(),$==null||$(t)))}}return i||(wr=await Ae(),Qs()),t.PTR_SIZE=4,t.webgpuInit=d=>{let p=new WeakMap,y,w,I=1;t.webgpuRegisterDevice=U=>{if(w!==void 0)throw Error("another WebGPU EP inference session is being created.");if(U){var q=p.get(U);if(!q){let X=((te,we=0)=>{var Me=Gs(we);return we=Ws(we,Me),lt[Me>>>0]=te.queue,lt[we>>>0]=te,we})(U,q=Os());q=[I++,q,X],p.set(U,q)}return y=U,w=q[0],q}y=void 0,w=0};let z=new Map;t.webgpuOnCreateSession=U=>{if(w!==void 0){var q=w;if(w=void 0,U){let X=sa(q);z.set(U,X),q===0&&d(y??fe(X))}y=void 0}},t.webgpuOnReleaseSession=U=>{z.delete(U)};let L=Symbol("gpuBufferMetadata");t.webgpuRegisterBuffer=(U,q,X)=>{if(X)return U[L]=[X,NaN],X;if(X=U[L])return X[1]++,X[0];if((q=z.get(q))===void 0)throw Error("Invalid session handle passed to webgpuRegisterBuffer");return q=((te,we=0)=>(te.mapState==="unmapped"||oe(),we=Ps(we),lt[we>>>0]=te,we))(U,q),U[L]=[q,1],q},t.webgpuUnregisterBuffer=U=>{let q=U[L];if(!q)throw Error("Buffer is not registered");q[1]--,q[1]===0&&(zs(q[0]),delete U[L])},t.webgpuGetBuffer=U=>fe(U),t.webgpuCreateDownloader=(U,q,X)=>{if((X=z.get(X))===void 0)throw Error("Invalid session handle passed to webgpuRegisterBuffer");let te=fe(X),we=16*Math.ceil(Number(q)/16);return async()=>{let Me=te.createBuffer({size:we,usage:9});try{let je=te.createCommandEncoder();return je.copyBufferToBuffer(U,0,Me,0,we),te.queue.submit([je.finish()]),await Me.mapAsync(GPUMapMode.READ),Me.getMappedRange().slice(0,q)}finally{Me.destroy()}}},t.xe=(U,q)=>{var X=q.buffer;let te=q.byteOffset,we=q.byteLength;if(q=16*Math.ceil(Number(we)/16),U=fe(U),!y){var Me=sa(w);y=fe(Me)}let je=(Me=y.createBuffer({mappedAtCreation:!0,size:q,usage:6})).getMappedRange();new Uint8Array(je).set(new Uint8Array(X,te,we)),Me.unmap(),(X=y.createCommandEncoder()).copyBufferToBuffer(Me,0,U,0,q),y.queue.submit([X.finish()]),Me.destroy()}},t.webnnInit=d=>{let p=d[0];[t.Xe,t.ye,t.webnnEnsureTensor,t.ze,t.webnnDownloadTensor,t.We,t.webnnEnableTraceEvent]=d.slice(1),t.webnnReleaseTensorId=t.ye,t.webnnUploadTensor=t.ze,t.webnnRegisterMLContext=t.We,t.webnnOnRunStart=y=>p.onRunStart(y),t.webnnOnRunEnd=p.onRunEnd.bind(p),t.webnnOnReleaseSession=y=>{p.onReleaseSession(y)},t.webnnCreateMLTensorDownloader=(y,w)=>p.createMLTensorDownloader(y,w),t.webnnRegisterMLTensor=(y,w,I,z)=>p.registerMLTensor(y,w,I,z),t.webnnCreateMLContext=y=>p.createMLContext(y),t.webnnRegisterGraphInput=p.registerGraphInput.bind(p),t.webnnIsGraphInput=p.isGraphInput.bind(p),t.webnnRegisterGraphOutput=p.registerGraphOutput.bind(p),t.webnnIsGraphOutput=p.isGraphOutput.bind(p),t.webnnCreateTemporaryTensor=p.createTemporaryTensor.bind(p),t.webnnIsGraphInputOutputTypeSupported=p.isGraphInputOutputTypeSupported.bind(p)},Le?t:new Promise((d,p)=>{$=d,E=p})}var w0,Rc,Jv=Be(()=>{"use strict";var e,t;w0=Bc,Rc=(t=(e=globalThis.self)==null?void 0:e.name)==null?void 0:t.startsWith("em-pthread"),Rc&&Bc()}),gl,Nd,Mc,zt,b0,Js,Nc,Dc,yl,Uc,wl,v0,bl,_0,up=Be(()=>{"use strict";op(),gl=typeof location>"u"?void 0:location.origin,Nd=import.meta.url>"file:"&&import.meta.url<"file;",Mc=()=>{if(Nd){let e=URL;return new URL(new e("ort.webgpu.bundle.min.mjs",import.meta.url).href,gl).href}return import.meta.url},zt=Mc(),b0=()=>{if(zt&&!zt.startsWith("blob:"))return zt.substring(0,zt.lastIndexOf("/")+1)},Js=(e,t)=>{try{let r=t??zt;return(r?new URL(e,r):new URL(e)).origin===gl}catch{return!1}},Nc=(e,t)=>{let r=t??zt;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},Dc=(e,t)=>`${t??"./"}${e}`,yl=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},Uc=async e=>(await import(e)).default,wl=(Xv(),$o(m0)).default,v0=async()=>{if(!zt)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(Js(zt))return[void 0,wl()];let e=await yl(zt);return[e,wl(e)]},bl=(Jv(),$o(y0)).default,_0=async(e,t,r,n)=>{let i=bl&&!(e||t);if(i)if(zt)i=Js(zt)||n&&!r;else if(n&&!r)i=!0;else throw new Error("cannot determine the script source URL.");if(i)return[void 0,bl];{let a="ort-wasm-simd-threaded.asyncify.mjs",s=e??Nc(a,t),o=r&&s&&!Js(s,t),u=o?await yl(s):s??Dc(a,t);return[o?u:void 0,await Uc(u)]}}}),vl,eo,ya,_l,Lc,Pc,Wc,lp,De,Sn=Be(()=>{"use strict";up(),eo=!1,ya=!1,_l=!1,Lc=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Pc=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},Wc=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},lp=async e=>{if(eo)return Promise.resolve();if(ya)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(_l)throw new Error("previous call to 'initializeWebAssembly()' failed.");ya=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!Wc())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!Pc())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let n=Lc();r>1&&!n&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let i=e.wasmPaths,a=typeof i=="string"?i:void 0,s=i==null?void 0:i.mjs,o=(s==null?void 0:s.href)??s,u=i==null?void 0:i.wasm,c=(u==null?void 0:u.href)??u,h=e.wasmBinary,[m,g]=await _0(o,a,r>1,!!h||!!c),v=!1,$=[];if(t>0&&$.push(new Promise(E=>{setTimeout(()=>{v=!0,E()},t)})),$.push(new Promise((E,A)=>{let T={numThreads:r};if(h)T.wasmBinary=h,T.locateFile=x=>x;else if(c||a)T.locateFile=x=>c??a+x;else if(o&&o.indexOf("blob:")!==0)T.locateFile=x=>new URL(x,o).href;else if(m){let x=b0();x&&(T.locateFile=O=>x+O)}g(T).then(x=>{ya=!1,eo=!0,vl=x,E(),m&&URL.revokeObjectURL(m)},x=>{ya=!1,_l=!0,A(x)})})),await Promise.race($),v)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},De=()=>{if(eo&&vl)return vl;throw new Error("WebAssembly is not initialized yet.")}}),Rt,xo,Ne,dp=Be(()=>{"use strict";Sn(),Rt=(e,t)=>{let r=De(),n=r.lengthBytesUTF8(e)+1,i=r._malloc(n);return r.stringToUTF8(e,i,n),t.push(i),i},xo=(e,t,r,n)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([i,a])=>{let s=t?t+i:i;if(typeof a=="object")xo(a,s+".",r,n);else if(typeof a=="string"||typeof a=="number")n(s,a.toString());else if(typeof a=="boolean")n(s,a?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof a}`)})},Ne=e=>{let t=De(),r=t.stackSave();try{let n=t.PTR_SIZE,i=t.stackAlloc(2*n);t._OrtGetLastError(i,i+n);let a=Number(t.getValue(i,n===4?"i32":"i64")),s=t.getValue(i+n,"*"),o=s?t.UTF8ToString(s):"";throw new Error(`${e} ERROR_CODE: ${a}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(r)}}}),$0,e_=Be(()=>{"use strict";Sn(),dp(),$0=(e,t)=>{let r=De(),n=0,i=[],a=e||{};try{if((e==null?void 0:e.logSeverityLevel)===void 0)a.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if((e==null?void 0:e.logVerbosityLevel)===void 0)a.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);(e==null?void 0:e.terminate)===void 0&&(a.terminate=!1);let s=0;(e==null?void 0:e.tag)!==void 0&&(s=Rt(e.tag,i)),n=r._OrtCreateRunOptions(a.logSeverityLevel,a.logVerbosityLevel,!!a.terminate,s),n===0&&Ne("Can't create run options."),(e==null?void 0:e.extra)!==void 0&&xo(e.extra,"",new WeakSet,(o,u)=>{let c=Rt(o,i),h=Rt(u,i);r._OrtAddRunConfigEntry(n,c,h)!==0&&Ne(`Can't set a run config entry: ${o} - ${u}.`)});for(let o of t)r._OrtRunOptionsAddActiveLoraAdapter(n,o)!==0&&Ne("Can't add an active LoRA adapter.");return[n,i]}catch(s){throw n!==0&&r._OrtReleaseRunOptions(n),i.forEach(o=>r._free(o)),s}}}),Gc,qc,Vc,qn,ir,Fc,Hc,jc,x0,t_=Be(()=>{"use strict";Sn(),dp(),Gc=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},qc=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Vc=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},qn=(e,t,r,n)=>{let i=Rt(t,n),a=Rt(r,n);De()._OrtAddSessionConfigEntry(e,i,a)!==0&&Ne(`Can't set a session config entry: ${t} - ${r}.`)},ir=(e,t,r,n)=>{let i=Rt(t,n),a=Rt(r,n);e.push([i,a])},Fc=9,Hc=()=>{let e=De(),t=e.stackSave();try{let r=e.stackAlloc(e.PTR_SIZE),n=e.stackAlloc(e.PTR_SIZE),i=e._OrtGetEpDevices(r,n);if(i===Fc)return;i!==0&&Ne("Can't get execution provider devices.");let a=Number(e.getValue(r,"*")),s=Number(e.getValue(n,"*")),o=new Map;for(let u=0;u<s;u++){let c=Number(e.getValue(a+u*e.PTR_SIZE,"*")),h=e.UTF8ToString(e._OrtEpDevice_EpName(c)),m=o.get(h);m?m.push(c):o.set(h,[c])}return o}finally{e.stackRestore(t)}},jc=async(e,t,r)=>{let n=t.executionProviders;for(let i of n){let a=typeof i=="string"?i:i.name,s=[],o;switch(a){case"webnn":if(a="WEBNN",qn(e,"session.disable_quant_qdq","1",r),qn(e,"session.disable_qdq_constant_folding","1",r),typeof i!="string"){let g=i==null?void 0:i.deviceType;g&&qn(e,"deviceType",g,r)}break;case"webgpu":{a="WebGPU";let g=Hc();if(g!==void 0&&(a="WebGpuExecutionProvider",o=g.get(a),o===void 0)){let E=[...g.keys()].join(", ")||"(none)";throw new Error(`no execution provider device is registered for: ${a}. registered: ${E}.`)}let v;if(typeof i!="string"){let E=i;if(E.device)if(typeof GPUDevice<"u"&&E.device instanceof GPUDevice)v=E.device;else throw new Error("Invalid GPU device set in WebGPU EP options.");let{enableGraphCapture:A}=t;if(typeof A=="boolean"&&A&&ir(s,"enableGraphCapture","1",r),typeof E.preferredLayout=="string"&&ir(s,"preferredLayout",E.preferredLayout,r),E.forceCpuNodeNames){let T=Array.isArray(E.forceCpuNodeNames)?E.forceCpuNodeNames:[E.forceCpuNodeNames];ir(s,"forceCpuNodeNames",T.join(`
`),r)}E.validationMode&&ir(s,"validationMode",E.validationMode,r),typeof E.enableMatmulFp32Accumulation=="boolean"&&ir(s,"enableMatmulFp32Accumulation",E.enableMatmulFp32Accumulation?"1":"0",r);for(let T of["storageBufferCacheMode","uniformBufferCacheMode","queryResolveBufferCacheMode","defaultBufferCacheMode"]){let x=E[T];if(x){if(x!=="disabled"&&x!=="lazyRelease"&&x!=="simple"&&x!=="bucket")throw new Error(`${T} must be one of 'disabled', 'lazyRelease', 'simple' or 'bucket': ${x}`);ir(s,T,x,r)}}}let $=De().webgpuRegisterDevice(v);if($){let[E,A,T]=$;ir(s,"deviceId",E.toString(),r),ir(s,"webgpuInstance",A.toString(),r),ir(s,"webgpuDevice",T.toString(),r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${a}`)}let u=s.length,c=0,h=0;if(u>0){c=De()._malloc(u*De().PTR_SIZE),r.push(c),h=De()._malloc(u*De().PTR_SIZE),r.push(h);for(let g=0;g<u;g++)De().setValue(c+g*De().PTR_SIZE,s[g][0],"*"),De().setValue(h+g*De().PTR_SIZE,s[g][1],"*")}let m;if(o!==void 0){let g=De()._malloc(De().PTR_SIZE);r.push(g),De().setValue(g,o[0],"*"),m=await De()._OrtAppendExecutionProviderV2(e,g,1,c,h,u)}else{let g=Rt(a,r);m=await De()._OrtAppendExecutionProvider(e,g,c,h,u)}m!==0&&Ne(`Can't append execution provider: ${a}.`)}},x0=async e=>{let t=De(),r=0,n=[],i=e||{};Vc(i);try{let a=Gc(i.graphOptimizationLevel??"all"),s=qc(i.executionMode??"sequential"),o=typeof i.logId=="string"?Rt(i.logId,n):0,u=i.logSeverityLevel??2;if(!Number.isInteger(u)||u<0||u>4)throw new Error(`log severity level is not valid: ${u}`);let c=i.logVerbosityLevel??0;if(!Number.isInteger(c)||c<0||c>4)throw new Error(`log verbosity level is not valid: ${c}`);let h=typeof i.optimizedModelFilePath=="string"?Rt(i.optimizedModelFilePath,n):0;if(r=t._OrtCreateSessionOptions(a,!!i.enableCpuMemArena,!!i.enableMemPattern,s,!!i.enableProfiling,0,o,u,c,h),r===0&&Ne("Can't create session options."),i.executionProviders&&await jc(r,i,n),i.enableGraphCapture!==void 0){if(typeof i.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${i.enableGraphCapture}`);qn(r,"enableGraphCapture",i.enableGraphCapture.toString(),n)}if(i.freeDimensionOverrides)for(let[m,g]of Object.entries(i.freeDimensionOverrides)){if(typeof m!="string")throw new Error(`free dimension override name must be a string: ${m}`);if(typeof g!="number"||!Number.isInteger(g)||g<0)throw new Error(`free dimension override value must be a non-negative integer: ${g}`);let v=Rt(m,n);t._OrtAddFreeDimensionOverride(r,v,g)!==0&&Ne(`Can't set a free dimension override: ${m} - ${g}.`)}return i.extra!==void 0&&xo(i.extra,"",new WeakSet,(m,g)=>{qn(r,m,g,n)}),[r,n]}catch(a){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&Ne("Can't release session options."),n.forEach(s=>t._free(s)),a}}}),fn,wo,jn,La,To,pp,cp,Dd,ti=Be(()=>{"use strict";fn=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},wo=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},jn=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],n=typeof t=="number"?t:t.reduce((i,a)=>i*a,1);return r>0?Math.ceil(n*r):void 0},La=e=>{switch(e){case"float16":return typeof Float16Array<"u"?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},To=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},pp=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",cp=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Dd=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),No,fp=Be(()=>{"use strict";op(),No=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),n=r?parseInt(r,10):0;if(n<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let i=t.body.getReader(),a;try{a=new ArrayBuffer(n)}catch(o){if(o instanceof RangeError){let u=Math.ceil(n/65536);a=new WebAssembly.Memory({initial:u,maximum:u}).buffer}else throw o}let s=0;for(;;){let{done:o,value:u}=await i.read();if(o)break;let c=u.byteLength;new Uint8Array(a,s,c).set(u),s+=c}return new Uint8Array(a,0,n)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),T0,r_=Be(()=>{"use strict";ti(),T0=(e,t)=>new(La(t))(e)}),Kc,Zc,Yc,Qc,S0,Xc,_t,E0=Be(()=>{"use strict";ti(),Kc=["V","I","W","E","F"],Zc=(e,t)=>{console.log(`[${Kc[e]},${new Date().toISOString()}]${t}`)},S0=(e,t)=>{Yc=e,Qc=t},Xc=(e,t)=>{let r=To(e),n=To(Yc);r>=n&&Zc(r,typeof t=="function"?t():t)},_t=(...e)=>{Qc&&Xc(...e)}}),$l,Jc,xl,ef,Tl,tf,Sl,El,kl,rf,k0,n_=Be(()=>{"use strict";ti(),E0(),$l=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),Jc=(e,t)=>{if(t==="int32")return e;let r=$l.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let n=r/8;if(e.byteLength%n!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${n}.`);let i=e.byteLength/n,a=new(La(t))(e.buffer,e.byteOffset,i);switch(t){case"int64":case"uint64":{let s=new Int32Array(i);for(let o=0;o<i;o++){let u=a[o];if(u>2147483647n||u<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");s[o]=Number(u)}return new Uint8Array(s.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&a.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let s=Int32Array.from(a,Number);return new Uint8Array(s.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},xl=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,n=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let i=BigInt64Array.from(n,BigInt);return new Uint8Array(i.buffer)}case"uint64":{if(n.some(a=>a<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let i=BigUint64Array.from(n,BigInt);return new Uint8Array(i.buffer)}case"int8":{if(n.some(a=>a<-128||a>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let i=Int8Array.from(n,Number);return new Uint8Array(i.buffer)}case"uint8":{if(n.some(i=>i<0||i>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(n,Number)}case"uint32":{if(n.some(a=>a<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let i=Uint32Array.from(n,Number);return new Uint8Array(i.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},ef=1,Tl=()=>ef++,tf=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),Sl=(e,t)=>{let r=$l.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((n,i)=>n*i)*r/8):0},El=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:n,dataType:i,shape:a,fallbackDataType:s}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=n,this.dataType=i,this.tensorShape=a,this.fallbackDataType=s}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Sl(this.dataType,this.tensorShape)}destroy(){_t("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=xl(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return new Uint8Array(r).buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((n,i)=>n===r[i])}setIsDataConverted(e){this.isDataConverted=e}},kl=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,n){let i=this.tensorManager.getMLContext(e),a=this.tensorManager.getMLOpSupportLimits(e),s;if(!(a!=null&&a.input.dataTypes.includes(t))){if(s=tf.get(t),!s||!(a!=null&&a.input.dataTypes.includes(s)))throw new Error(`WebNN backend does not support data type: ${t}`);_t("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${s}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(i,t,r))return this.wrapper.tensor;if(n){if(this.wrapper.byteLength!==Sl(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,o,!0,!0,s),n&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=Jc(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else _t("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){var t,r;if(this.activeUpload){let n=(t=this.wrapper)!=null&&t.isDataConverted?xl(this.activeUpload,(r=this.wrapper)==null?void 0:r.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(n):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(n);return}else return n.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},rf=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=Tl();return this.tensorTrackersById.set(e,new kl(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,n,i){_t("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${n}, copyOld: ${i}}`);let a=this.tensorTrackersById.get(t);if(!a)throw new Error("Tensor not found.");return a.ensureTensor(e,r,n,i)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){_t("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t==null?void 0:t.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,n){let i=this.getMLContext(e),a=Tl(),s=new El({sessionId:e,context:i,tensor:t,dataType:r,shape:n});return this.tensorTrackersById.set(a,new kl(this,s)),this.externalTensors.add(s),a}async getCachedTensor(e,t,r,n,i,a,s){let o=this.getMLContext(e);for(let[c,h]of this.freeTensors.entries())if(h.canReuseTensor(o,t,r)){_t("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}`);let m=this.freeTensors.splice(c,1)[0];return m.sessionId=e,m}_t("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}}`);let u=await o.createTensor({dataType:s??t,shape:r,dimensions:r,usage:n,writable:i,readable:a});return new El({sessionId:e,context:o,tensor:u,dataType:t,shape:r,fallbackDataType:s})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},k0=(...e)=>new rf(...e)}),I0={};Ga(I0,{WebNNBackend:()=>C0});var wa,nf,C0,i_=Be(()=>{"use strict";ti(),Sn(),r_(),n_(),E0(),wa=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),nf=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),n=Object.keys(t).sort();return r.length===n.length&&r.every((i,a)=>i===n[a]&&e[i]===t[i])},C0=class{constructor(e){this.tensorManager=k0(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,S0(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){_t("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){_t("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)_t("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(n=>n.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let n=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:n}),n}}else if(e===void 0){let r=this.mlContextCache.findIndex(n=>n.options===void 0&&n.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let n=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:n}),n}}let t=this.mlContextCache.findIndex(r=>nf(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let n=this.mlContextCache.findIndex(i=>i.mlContext===t);n!==-1&&this.mlContextCache.splice(n,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){_t("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,n,i){let a=wa.get(r);if(!a)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,a,n,i)}async createTemporaryTensor(e,t,r){_t("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let n=wa.get(t);if(!n)throw new Error(`Unsupported ONNX data type: ${t}`);let i=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,i,n,r,!1);let a=this.temporarySessionTensorIds.get(e);return a?a.push(i):this.temporarySessionTensorIds.set(e,[i]),i}uploadTensor(e,t){if(!De().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");_t("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return T0(r,t)}}registerMLTensor(e,t,r,n){let i=wa.get(r);if(!i)throw new Error(`Unsupported ONNX data type: ${r}`);let a=this.tensorManager.registerTensor(e,t,i,n);return _t("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${i}, dimensions: ${n}} -> {tensorId: ${a}}`),a}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let n=wa.get(fn(t)),i=this.mlOpSupportLimitsBySessionId.get(e);return typeof n>"u"?!1:r?!!(i!=null&&i.input.dataTypes.includes(n)):!!(i!=null&&i.output.dataTypes.includes(n))}flush(){}}}),af,hp,mp,kr,sf,Il,So,gp,yp,ba,of,tn,A0,O0,Cl,wp,bp,vp,z0=Be(()=>{"use strict";Mr(),e_(),t_(),ti(),Sn(),dp(),fp(),af=(e,t)=>{De()._OrtInit(e,t)!==0&&Ne("Can't initialize onnxruntime.")},hp=async e=>{af(e.wasm.numThreads,To(e.logLevel))},mp=async(e,t)=>{var n,i;(i=(n=De()).asyncInit)==null||i.call(n);let r=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(r){if(typeof r.limits!="object"||typeof r.features!="object"||typeof r.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let a=e.webgpu.powerPreference;if(a!==void 0&&a!=="low-power"&&a!=="high-performance")throw new Error(`Invalid powerPreference setting: "${a}"`);let s=e.webgpu.forceFallbackAdapter;if(s!==void 0&&typeof s!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${s}"`);if(r=await navigator.gpu.requestAdapter({powerPreference:a,forceFallbackAdapter:s}),!r)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");if(t==="webgpu"&&De().webgpuInit(a=>{e.webgpu.device=a}),t==="webnn"){let a=new(i_(),$o(I0)).WebNNBackend(e);De().webnnInit([a,()=>a.reserveTensorId(),s=>a.releaseTensorId(s),async(s,o,u,c,h)=>a.ensureTensor(s,o,u,c,h),(s,o)=>{a.uploadTensor(s,o)},async(s,o)=>a.downloadTensor(s,o),(s,o)=>a.registerMLContext(s,o),!!e.trace])}},kr=new Map,sf=e=>{let t=De(),r=t.stackSave();try{let n=t.PTR_SIZE,i=t.stackAlloc(2*n);t._OrtGetInputOutputCount(e,i,i+n)!==0&&Ne("Can't get session input/output count.");let a=n===4?"i32":"i64";return[Number(t.getValue(i,a)),Number(t.getValue(i+n,a))]}finally{t.stackRestore(r)}},Il=(e,t)=>{let r=De(),n=r.stackSave(),i=0;try{let a=r.PTR_SIZE,s=r.stackAlloc(2*a);r._OrtGetInputOutputMetadata(e,t,s,s+a)!==0&&Ne("Can't get session input/output metadata.");let o=Number(r.getValue(s,"*"));i=Number(r.getValue(s+a,"*"));let u=r.HEAP32[i/4];if(u===0)return[o,0];let c=r.HEAPU32[i/4+1],h=[];for(let m=0;m<c;m++){let g=Number(r.getValue(i+8+m*a,"*"));h.push(g!==0?r.UTF8ToString(g):Number(r.getValue(i+8+(m+c)*a,"*")))}return[o,u,h]}finally{r.stackRestore(n),i!==0&&r._OrtFree(i)}},So=e=>{let t=De(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},gp=async(e,t)=>{var m,g,v,$;let r,n,i=De();Array.isArray(e)?[r,n]=e:e.buffer===i.HEAPU8.buffer?[r,n]=[e.byteOffset,e.byteLength]:[r,n]=So(e);let a=0,s=0,o=0,u=[],c=[],h=[];try{if([s,u]=await x0(t),(t==null?void 0:t.externalData)&&i.mountExternalData){let k=[];for(let G of t.externalData){let j=typeof G=="string"?G:G.path,J=typeof G=="string"?G:G.data;k.push(No(J).then(Q=>{i.mountExternalData(j,Q)}))}await Promise.all(k)}for(let k of(t==null?void 0:t.executionProviders)??[])if((typeof k=="string"?k:k.name)==="webnn"){if(i.shouldTransferToMLTensor=!1,typeof k!="string"){let G=k,j=G==null?void 0:G.context,J=G==null?void 0:G.gpuDevice,Q=G==null?void 0:G.deviceType,V=G==null?void 0:G.powerPreference;j?i.currentContext=j:J?i.currentContext=await i.webnnCreateMLContext(J):i.currentContext=await i.webnnCreateMLContext({deviceType:Q,powerPreference:V})}else i.currentContext=await i.webnnCreateMLContext();break}a=await i._OrtCreateSession(r,n,s),(m=i.webgpuOnCreateSession)==null||m.call(i,a),a===0&&Ne("Can't create a session."),(g=i.jsepOnCreateSession)==null||g.call(i),i.currentContext&&(i.webnnRegisterMLContext(a,i.currentContext),i.currentContext=void 0,i.shouldTransferToMLTensor=!0);let[E,A]=sf(a),T=!!(t!=null&&t.enableGraphCapture),x=[],O=[],B=[],M=[],D=[];for(let k=0;k<E;k++){let[G,j,J]=Il(a,k);G===0&&Ne("Can't get an input name."),c.push(G);let Q=i.UTF8ToString(G);x.push(Q),B.push(j===0?{name:Q,isTensor:!1}:{name:Q,isTensor:!0,type:wo(j),shape:J})}for(let k=0;k<A;k++){let[G,j,J]=Il(a,k+E);G===0&&Ne("Can't get an output name."),h.push(G);let Q=i.UTF8ToString(G);O.push(Q),M.push(j===0?{name:Q,isTensor:!1}:{name:Q,isTensor:!0,type:wo(j),shape:J});{if(T&&(t==null?void 0:t.preferredOutputLocation)===void 0){D.push("gpu-buffer");continue}let V=typeof(t==null?void 0:t.preferredOutputLocation)=="string"?t.preferredOutputLocation:((v=t==null?void 0:t.preferredOutputLocation)==null?void 0:v[Q])??"cpu",N=i.webnnIsGraphOutput;if(V==="cpu"&&N&&N(a,Q)){D.push("ml-tensor-cpu-output");continue}if(V!=="cpu"&&V!=="cpu-pinned"&&V!=="gpu-buffer"&&V!=="ml-tensor")throw new Error(`Not supported preferred output location: ${V}.`);if(T&&V!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${V}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);D.push(V)}}let S=null;return D.some(k=>k==="gpu-buffer"||k==="ml-tensor"||k==="ml-tensor-cpu-output")&&(o=i._OrtCreateBinding(a),o===0&&Ne("Can't create IO binding."),S={handle:o,outputPreferredLocations:D,outputPreferredLocationsEncoded:D.map(k=>k==="ml-tensor-cpu-output"?"ml-tensor":k).map(k=>Dd(k))}),kr.set(a,[a,c,h,S,T,!1]),[a,x,O,B,M]}catch(E){throw c.forEach(A=>i._OrtFree(A)),h.forEach(A=>i._OrtFree(A)),o!==0&&i._OrtReleaseBinding(o)!==0&&Ne("Can't release IO binding."),a!==0&&i._OrtReleaseSession(a)!==0&&Ne("Can't release session."),E}finally{i._free(r),s!==0&&i._OrtReleaseSessionOptions(s)!==0&&Ne("Can't release session options."),u.forEach(E=>i._free(E)),($=i.unmountExternalData)==null||$.call(i)}},yp=e=>{var u,c,h;let t=De(),r=kr.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[n,i,a,s,o]=r;s&&(o&&t._OrtClearBoundOutputs(s.handle)!==0&&Ne("Can't clear bound outputs."),t._OrtReleaseBinding(s.handle)!==0&&Ne("Can't release IO binding.")),(u=t.jsepOnReleaseSession)==null||u.call(t,e),(c=t.webnnOnReleaseSession)==null||c.call(t,e),(h=t.webgpuOnReleaseSession)==null||h.call(t,e),i.forEach(m=>t._OrtFree(m)),a.forEach(m=>t._OrtFree(m)),t._OrtReleaseSession(n)!==0&&Ne("Can't release session."),kr.delete(e)},ba=new Map,of=1,tn=new Map,A0=e=>{let t=De(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a LoRA adapter. failed to allocate a buffer of size ${e.byteLength}.`);try{t.HEAPU8.set(e,r);let n=t._OrtCreateLoraAdapter(r,e.byteLength);n===0&&Ne("Can't create a LoRA adapter.");let i=of++;return ba.set(i,n),i}finally{t._free(r)}},O0=e=>{let t=De(),r=ba.get(e);if(r===void 0)throw new Error(`cannot release LoRA adapter. invalid adapter id: ${e}`);if(tn.has(e))throw new Error(`cannot release LoRA adapter. the adapter is used by a run in progress. adapter id: ${e}`);t._OrtReleaseLoraAdapter(r)!==0&&Ne("Can't release LoRA adapter."),ba.delete(e)},Cl=async(e,t,r,n,i,a,s=!1)=>{if(!e){t.push(0);return}let o=De(),u=o.PTR_SIZE,c=e[0],h=e[1],m=e[3],g=m,v,$;if(c==="string"&&(m==="gpu-buffer"||m==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(s&&m!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${a} when enableGraphCapture is true.`);if(m==="gpu-buffer"){let T=e[2].gpuBuffer;$=jn(fn(c),h);{let x=o.webgpuRegisterBuffer;if(!x)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');v=x(T,n)}}else if(m==="ml-tensor"){let T=e[2].mlTensor;$=jn(fn(c),h);let x=o.webnnRegisterMLTensor;if(!x)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');v=x(n,T,fn(c),h)}else{let T=e[2];if(Array.isArray(T)){$=u*T.length,v=o._malloc($),r.push(v);for(let x=0;x<T.length;x++){if(typeof T[x]!="string")throw new TypeError(`tensor data at index ${x} is not a string`);o.setValue(v+x*u,Rt(T[x],r),"*")}}else{let x=o.webnnIsGraphInput,O=o.webnnIsGraphOutput;if(c!=="string"&&x&&O){let B=o.UTF8ToString(i);if(x(n,B)||O(n,B)){let M=fn(c);$=jn(M,h),g="ml-tensor";let D=o.webnnCreateTemporaryTensor,S=o.webnnUploadTensor;if(!D||!S)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let k=await D(n,M,h);S(k,new Uint8Array(T.buffer,T.byteOffset,T.byteLength)),v=k}else $=T.byteLength,v=o._malloc($),r.push(v),o.HEAPU8.set(new Uint8Array(T.buffer,T.byteOffset,$),v)}else $=T.byteLength,v=o._malloc($),r.push(v),o.HEAPU8.set(new Uint8Array(T.buffer,T.byteOffset,$),v)}}let E=o.stackSave(),A=o.stackAlloc(4*h.length);try{h.forEach((x,O)=>o.setValue(A+O*u,x,u===4?"i32":"i64"));let T=o._OrtCreateTensor(fn(c),v,$,A,h.length,Dd(g));T===0&&Ne(`Can't create tensor for input/output. session=${n}, index=${a}.`),t.push(T)}finally{o.stackRestore(E)}},wp=async(e,t,r,n,i,a,s=[])=>{var N,se,ue,le;let o=De(),u=o.PTR_SIZE,c=kr.get(e);if(!c)throw new Error(`cannot run inference. invalid session id: ${e}`);let h=c[0],m=c[1],g=c[2],v=c[3],$=c[4],E=c[5],A=[];if(s.length>0){if(v)throw new Error("LoRA adapters are not supported for a session that uses IO binding, e.g. when an output is preferred to be on GPU, or when the WebNN execution provider produces an output.");for(let ne of s){let ie=ba.get(ne);if(ie===void 0)throw new Error(`cannot run inference. invalid LoRA adapter id: ${ne}`);A.push(ie)}}let T=t.length,x=n.length,O=0,B=[],M=[],D=[],S=[],k=[],G=o.stackSave(),j=o.stackAlloc(T*u),J=o.stackAlloc(T*u),Q=o.stackAlloc(x*u),V=o.stackAlloc(x*u);try{for(let W of s)tn.set(W,(tn.get(W)??0)+1);[O,B]=$0(a,A),wn("wasm prepareInputOutputTensor");for(let W=0;W<T;W++)await Cl(r[W],M,S,e,m[t[W]],t[W],$);for(let W=0;W<x;W++)await Cl(i[W],D,S,e,g[n[W]],T+n[W],$);bn("wasm prepareInputOutputTensor");for(let W=0;W<T;W++)o.setValue(j+W*u,M[W],"*"),o.setValue(J+W*u,m[t[W]],"*");for(let W=0;W<x;W++)o.setValue(Q+W*u,D[W],"*"),o.setValue(V+W*u,g[n[W]],"*");if(v&&!E){let{handle:W,outputPreferredLocations:re,outputPreferredLocationsEncoded:oe}=v;if(m.length!==T)throw new Error(`input count from feeds (${T}) is expected to be always equal to model's input count (${m.length}).`);wn("wasm bindInputsOutputs");for(let Z=0;Z<T;Z++){let Ae=t[Z];await o._OrtBindInput(W,m[Ae],M[Z])!==0&&Ne(`Can't bind input[${Z}] for session=${e}.`)}for(let Z=0;Z<x;Z++){let Ae=n[Z];(N=i[Z])!=null&&N[3]?(k.push(D[Z]),o._OrtBindOutput(W,g[Ae],D[Z],0)!==0&&Ne(`Can't bind pre-allocated output[${Z}] for session=${e}.`)):o._OrtBindOutput(W,g[Ae],0,oe[Ae])!==0&&Ne(`Can't bind output[${Z}] to ${re[Z]} for session=${e}.`)}bn("wasm bindInputsOutputs"),kr.set(e,[h,m,g,v,$,!0])}(se=o.jsepOnRunStart)==null||se.call(o,h),(ue=o.webnnOnRunStart)==null||ue.call(o,h);let ne;v?ne=await o._OrtRunWithBinding(h,v.handle,x,Q,O):ne=await o._OrtRun(h,J,j,T,V,x,Q,O),ne!==0&&Ne("failed to call OrtRun().");let ie=[],Le=[];wn("wasm ProcessOutputTensor");for(let W=0;W<x;W++){let re=Number(o.getValue(Q+W*u,"*"));if(re===D[W]||k.includes(D[W])){ie.push(i[W]),re!==D[W]&&o._OrtReleaseTensor(re)!==0&&Ne("Can't release tensor.");continue}let oe=o.stackSave(),Z=o.stackAlloc(4*u),Ae=!1,ve,_e=0;try{o._OrtGetTensorData(re,Z,Z+u,Z+2*u,Z+3*u)!==0&&Ne(`Can't access output tensor data on index ${W}.`);let nt=u===4?"i32":"i64",Ye=Number(o.getValue(Z,nt));_e=o.getValue(Z+u,"*");let wt=o.getValue(Z+u*2,"*"),Pt=Number(o.getValue(Z+u*3,nt)),Se=[];for(let ke=0;ke<Pt;ke++)Se.push(Number(o.getValue(wt+ke*u,nt)));o._OrtFree(wt)!==0&&Ne("Can't free memory for tensor dims.");let ye=Se.reduce((ke,be)=>ke*be,1);ve=wo(Ye);let ze=v==null?void 0:v.outputPreferredLocations[n[W]];if(ve==="string"){if(ze==="gpu-buffer"||ze==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let ke=[];for(let be=0;be<ye;be++){let qe=o.getValue(_e+be*u,"*"),ot=o.getValue(_e+(be+1)*u,"*"),$t=be===ye-1?void 0:ot-qe;ke.push(o.UTF8ToString(qe,$t))}ie.push([ve,Se,ke,"cpu"])}else if(ze==="gpu-buffer"&&ye>0){let ke=o.webgpuGetBuffer;if(!ke)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let be=ke(_e),qe=jn(Ye,ye);if(qe===void 0||!pp(ve))throw new Error(`Unsupported data type: ${ve}`);Ae=!0;{o.webgpuRegisterBuffer(be,e,_e);let ot=o.webgpuCreateDownloader(be,qe,e);ie.push([ve,Se,{gpuBuffer:be,download:async()=>{let $t=await ot();return new(La(ve))($t)},dispose:()=>{o._OrtReleaseTensor(re)!==0&&Ne("Can't release tensor.")}},"gpu-buffer"])}}else if(ze==="ml-tensor"&&ye>0){let ke=o.webnnEnsureTensor,be=o.webnnIsGraphInputOutputTypeSupported;if(!ke||!be)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(jn(Ye,ye)===void 0||!cp(ve))throw new Error(`Unsupported data type: ${ve}`);if(!be(e,ve,!1))throw new Error(`preferredLocation "ml-tensor" for ${ve} output is not supported by current WebNN Context.`);let qe=await ke(e,_e,Ye,Se,!1);Ae=!0,ie.push([ve,Se,{mlTensor:qe,download:o.webnnCreateMLTensorDownloader(_e,ve),dispose:()=>{o.webnnReleaseTensorId(_e),o._OrtReleaseTensor(re)}},"ml-tensor"])}else if(ze==="ml-tensor-cpu-output"&&ye>0){let ke=o.webnnCreateMLTensorDownloader(_e,ve)(),be=ie.length;Ae=!0,Le.push((async()=>{let qe=[be,await ke];return o.webnnReleaseTensorId(_e),o._OrtReleaseTensor(re),qe})()),ie.push([ve,Se,[],"cpu"])}else{let ke=La(ve),be=new ke(ye);new Uint8Array(be.buffer,be.byteOffset,be.byteLength).set(o.HEAPU8.subarray(_e,_e+be.byteLength)),ie.push([ve,Se,be,"cpu"])}}finally{o.stackRestore(oe),ve==="string"&&_e&&o._free(_e),Ae||o._OrtReleaseTensor(re)}}v&&!$&&(o._OrtClearBoundOutputs(v.handle)!==0&&Ne("Can't clear bound outputs."),kr.set(e,[h,m,g,v,$,!1]));for(let[W,re]of await Promise.all(Le))ie[W][2]=re;return bn("wasm ProcessOutputTensor"),ie}finally{(le=o.webnnOnRunEnd)==null||le.call(o,h),o.stackRestore(G),r.forEach(ne=>{ne&&ne[3]==="gpu-buffer"&&o.webgpuUnregisterBuffer(ne[2].gpuBuffer)}),i.forEach(ne=>{ne&&ne[3]==="gpu-buffer"&&o.webgpuUnregisterBuffer(ne[2].gpuBuffer)}),M.forEach(ne=>o._OrtReleaseTensor(ne)),D.forEach(ne=>o._OrtReleaseTensor(ne)),S.forEach(ne=>o._free(ne)),O!==0&&o._OrtReleaseRunOptions(O),B.forEach(ne=>o._free(ne));for(let ne of s){let ie=tn.get(ne)-1;ie===0?tn.delete(ne):tn.set(ne,ie)}}},bp=e=>{let t=De(),r=kr.get(e);if(!r)throw new Error("invalid session id");let n=r[0],i=t._OrtEndProfiling(n);i===0&&Ne("Can't get an profile file name."),t._OrtFree(i)},vp=e=>{let t=[];for(let r of e){let n=r[2];!Array.isArray(n)&&"buffer"in n&&t.push(n.buffer)}return t}}),ar,Et,Vn,va,_a,to,Al,ro,rn,nn,uf,B0,R0,M0,N0,D0,U0,L0,P0,W0,_p=Be(()=>{"use strict";Mr(),z0(),Sn(),up(),fp(),ar=()=>!!rt.wasm.proxy&&typeof document<"u",Vn=!1,va=!1,_a=!1,ro=new Map,rn=(e,t)=>{let r=ro.get(e);r?r.push(t):ro.set(e,[t])},nn=()=>{if(Vn||!va||_a||!Et)throw new Error("worker not ready")},uf=e=>{switch(e.data.type){case"init-wasm":Vn=!1,e.data.err?(_a=!0,Al[1](e.data.err)):(va=!0,Al[0]()),to&&(URL.revokeObjectURL(to),to=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=ro.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},B0=async()=>{if(!va){if(Vn)throw new Error("multiple calls to 'initWasm()' detected.");if(_a)throw new Error("previous call to 'initWasm()' failed.");if(Vn=!0,ar())return new Promise((e,t)=>{Et==null||Et.terminate(),v0().then(([r,n])=>{try{Et=n,Et.onerror=a=>t(a),Et.onmessage=uf,Al=[e,t];let i={type:"init-wasm",in:rt};!i.in.wasm.wasmPaths&&(r||Nd)&&(i.in.wasm.wasmPaths={wasm:new URL("/assets/ort-wasm-simd-threaded.asyncify-AkdHdxrx.wasm",import.meta.url).href}),Et.postMessage(i),to=r}catch(i){t(i)}},t)});try{await lp(rt.wasm),await hp(rt),va=!0}catch(e){throw _a=!0,e}finally{Vn=!1}}},R0=async e=>{if(ar())return nn(),new Promise((t,r)=>{rn("init-ep",[t,r]);let n={type:"init-ep",in:{epName:e,env:rt}};Et.postMessage(n)});await mp(rt,e)},M0=async e=>ar()?(nn(),new Promise((t,r)=>{rn("copy-from",[t,r]);let n={type:"copy-from",in:{buffer:e}};Et.postMessage(n,[e.buffer])})):So(e),N0=async(e,t)=>{if(ar()){if(t!=null&&t.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return nn(),new Promise((r,n)=>{rn("create",[r,n]);let i={type:"create",in:{model:e,options:{...t}}},a=[];e instanceof Uint8Array&&a.push(e.buffer),Et.postMessage(i,a)})}else return gp(e,t)},D0=async e=>{if(ar())return nn(),new Promise((t,r)=>{rn("release",[t,r]);let n={type:"release",in:e};Et.postMessage(n)});yp(e)},U0=async e=>{if(ar())throw new Error("LoRA adapter is not supported for proxy.");let t=typeof e=="string"?await No(e):e;return A0(t)},L0=async e=>{if(ar())throw new Error("LoRA adapter is not supported for proxy.");O0(e)},P0=async(e,t,r,n,i,a,s)=>{if(ar()){if(s.length>0)throw new Error("LoRA adapter is not supported for proxy.");if(r.some(o=>o[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(i.some(o=>o))throw new Error("pre-allocated output tensor is not supported for proxy.");return nn(),new Promise((o,u)=>{rn("run",[o,u]);let c=r,h={type:"run",in:{sessionId:e,inputIndices:t,inputs:c,outputIndices:n,options:a}};Et.postMessage(h,vp(c))})}else return wp(e,t,r,n,i,a,s)},W0=async e=>{if(ar())return nn(),new Promise((t,r)=>{rn("end-profiling",[t,r]);let n={type:"end-profiling",in:e};Et.postMessage(n)});bp(e)}}),$p,G0=Be(()=>{"use strict";Mr(),_p(),$p=class{async loadAdapter(e){Or(),this.adapterId=await U0(e),zr()}async dispose(){return L0(this.adapterId)}}}),Ol,lf,q0,a_=Be(()=>{"use strict";Mr(),G0(),_p(),ti(),op(),fp(),Ol=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},lf=e=>{switch(e[3]){case"cpu":return new er(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!pp(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:n,dispose:i}=e[2];return er.fromGpuBuffer(r,{dataType:t,dims:e[1],download:n,dispose:i})}case"ml-tensor":{let t=e[0];if(!cp(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:n,dispose:i}=e[2];return er.fromMLTensor(r,{dataType:t,dims:e[1],download:n,dispose:i})}default:throw new Error(`invalid data location: ${e[3]}`)}},q0=class{async fetchModelAndCopyToWasmMemory(e){return M0(await No(e))}async loadModel(e,t){Or();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await N0(r,t),zr()}async dispose(){return D0(this.sessionId)}async run(e,t,r,n=[]){Or();let i=n.map(v=>{if(!(v instanceof $p))throw new Error("LoRA adapter was not created by the WebAssembly backend.");return v.adapterId}),a=[],s=[];Object.entries(e).forEach(v=>{let $=v[0],E=v[1],A=this.inputNames.indexOf($);if(A===-1)throw new Error(`invalid input '${$}'`);a.push(E),s.push(A)});let o=[],u=[];Object.entries(t).forEach(v=>{let $=v[0],E=v[1],A=this.outputNames.indexOf($);if(A===-1)throw new Error(`invalid output '${$}'`);o.push(E),u.push(A)});let c=a.map((v,$)=>Ol(v,()=>`input "${this.inputNames[s[$]]}"`)),h=o.map((v,$)=>v?Ol(v,()=>`output "${this.outputNames[u[$]]}"`):null),m=await P0(this.sessionId,s,c,u,h,r,i),g={};for(let v=0;v<m.length;v++)g[this.outputNames[u[v]]]=o[v]??lf(m[v]);return zr(),g}startProfiling(){}endProfiling(){W0(this.sessionId)}}}),V0,s_=Be(()=>{"use strict";V0=e=>{if(e!=null&&e.epContextDataRead)throw new Error('session option "epContextDataRead" is not supported by ONNX Runtime Web')}}),F0={};Ga(F0,{OnnxruntimeWebAssemblyBackend:()=>Ld,initializeFlags:()=>Ud,wasmBackend:()=>H0});var Ud,Ld,H0,o_=Be(()=>{"use strict";Mr(),G0(),_p(),a_(),s_(),Ud=()=>{(typeof rt.wasm.initTimeout!="number"||rt.wasm.initTimeout<0)&&(rt.wasm.initTimeout=0);let e=rt.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),rt.wasm.simd=!1),typeof rt.wasm.proxy!="boolean"&&(rt.wasm.proxy=!1),typeof rt.wasm.trace!="boolean"&&(rt.wasm.trace=!1),typeof rt.wasm.numThreads!="number"||!Number.isInteger(rt.wasm.numThreads)||rt.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)rt.wasm.numThreads=1;else{let t=typeof navigator>"u"?Mv("node:os").cpus().length:navigator.hardwareConcurrency;rt.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},Ld=class{async init(e){Ud(),await B0(),await R0(e)}async createInferenceSessionHandler(e,t){V0(t);let r=new q0;return await r.loadModel(e,t),r}async createLoraAdapterHandler(e){let t=new $p;return await t.loadAdapter(e),t}},H0=new Ld});Mr();Mr();Mr();var u_="1.31.1";{let e=(o_(),$o(F0)).wasmBackend;Kn("webgpu",e,5),Kn("webnn",e,5),Kn("cpu",e,10),Kn("wasm",e,10)}Object.defineProperty(rt.versions,"web",{value:u_,enumerable:!0});/*!
 * ONNX Runtime Web v1.31.1
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var xp=Object.defineProperty,l_=Object.getOwnPropertyDescriptor,d_=Object.getOwnPropertyNames,p_=Object.prototype.hasOwnProperty,c_=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),Y=(e,t,r)=>()=>{if(r)throw r[0];try{return e&&(t=e(e=0)),t}catch(n){throw r=[n],n}},ri=(e,t)=>{for(var r in t)xp(e,r,{get:t[r],enumerable:!0})},f_=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of d_(t))!p_.call(e,i)&&i!==r&&xp(e,i,{get:()=>t[i],enumerable:!(n=l_(t,i))||n.enumerable});return e},Pa=e=>f_(xp({},"__esModule",{value:!0}),e),Fn,vr,zl,Zn,Bl,j0,K0,Tp=Y(()=>{"use strict";Fn=new Map,vr=[],zl=new WeakMap,Zn=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let n=Fn.get(e);if(n===void 0)Fn.set(e,{backend:t,priority:r});else{if(n.priority>r)return;if(n.priority===r&&n.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let i=vr.indexOf(e);i!==-1&&vr.splice(i,1);for(let a=0;a<vr.length;a++)if(Fn.get(vr[a]).priority<=r){vr.splice(a,0,e);return}vr.push(e)}return}throw new TypeError("not a valid backend")},Bl=async e=>{let t=Fn.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{if(!r){let n=t.backend,i=zl.get(n);t.initPromise=i?i.then(async()=>n.init(e),async()=>n.init(e)):n.init(e),zl.set(n,t.initPromise)}return await t.initPromise,t.initialized=!0,t.backend}catch(n){return r||(t.error=`${n}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},j0=async e=>{let t=e.executionProviders||[],r=t.map(u=>typeof u=="string"?u:u.name),n=r.length===0?vr:r,i,a=[],s=new Set;for(let u of n){let c=await Bl(u);typeof c=="string"?a.push({name:u,err:c}):(i||(i=c),i===c&&s.add(u))}if(!i)throw new Error(`no available backend found. ERR: ${a.map(u=>`[${u.name}] ${u.err}`).join(", ")}`);for(let{name:u,err:c}of a)r.includes(u)&&console.warn(`removing requested execution provider "${u}" from session options because it is not available: ${c}`);let o=t.filter(u=>s.has(typeof u=="string"?u:u.name));return[i,new Proxy(e,{get:(u,c)=>c==="executionProviders"?o:Reflect.get(u,c)})]},K0=async()=>{let e=[];for(let r of vr){if(typeof Fn.get(r).backend.createLoraAdapterHandler!="function")continue;let n=await Bl(r);if(typeof n!="string")return n;e.push({name:r,err:n})}let t=e.length===0?"":` ERR: ${e.map(r=>`[${r.name}] ${r.err}`).join(", ")}`;throw new Error(`no available backend supports LoRA adapters.${t}`)}}),h_=Y(()=>{"use strict";Tp()}),Z0,m_=Y(()=>{"use strict";Z0="1.31.1"}),Rl,mt,Y0=Y(()=>{"use strict";m_(),Rl="warning",mt={wasm:{},webgl:{},webgpu:{},versions:{common:Z0},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);Rl=e}},get logLevel(){return Rl}},Object.defineProperty(mt,"logLevel",{enumerable:!0})}),Ze,g_=Y(()=>{"use strict";Y0(),Ze=mt}),Eo,Ml,qt,Dt,vn,_n,Sp=Y(()=>{"use strict";Y0(),Eo=(e,t)=>{(typeof mt.trace>"u"?!mt.wasm.trace:!mt.trace)||console.timeStamp(`${e}::ORT::${t}`)},Ml=(e,t)=>{var i;let r=((i=new Error().stack)==null?void 0:i.split(/\r\n|\r|\n/g))||[],n=!1;for(let a=0;a<r.length;a++){if(n&&!r[a].includes("TRACE_FUNC")){let s=`FUNC_${e}::${r[a].trim().split(" ")[1]}`;t&&(s+=`::${t}`),Eo("CPU",s);return}r[a].includes("TRACE_FUNC")&&(n=!0)}},qt=e=>{(typeof mt.trace>"u"?!mt.wasm.trace:!mt.trace)||Ml("BEGIN",e)},Dt=e=>{(typeof mt.trace>"u"?!mt.wasm.trace:!mt.trace)||Ml("END",e)},vn=e=>{(typeof mt.trace>"u"?!mt.wasm.trace:!mt.trace)||console.time(`ORT::${e}`)},_n=e=>{(typeof mt.trace>"u"?!mt.wasm.trace:!mt.trace)||console.timeEnd(`ORT::${e}`)}}),Ep,Q0=Y(()=>{"use strict";Tp(),Sp(),Ep=class X0{constructor(t,r){this.backend=t,this.handler=r}static async create(t){if(qt(),typeof t!="string"&&!(t instanceof Uint8Array))throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let r=await K0(),n=await r.createLoraAdapterHandler(t);return Dt(),new X0(r,n)}async release(){return this.handler.dispose()}}}),J0,ey,y_=Y(()=>{"use strict";J0=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let n=r.getContext("2d");if(n!=null){let i,a;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[3]):(i=e.dims[3],a=e.dims[2]);let s=(t==null?void 0:t.format)!==void 0?t.format:"RGB",o=t==null?void 0:t.norm,u,c;o===void 0||o.mean===void 0?u=[255,255,255,255]:typeof o.mean=="number"?u=[o.mean,o.mean,o.mean,o.mean]:(u=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(u[3]=o.mean[3])),o===void 0||o.bias===void 0?c=[0,0,0,0]:typeof o.bias=="number"?c=[o.bias,o.bias,o.bias,o.bias]:(c=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(c[3]=o.bias[3]));let h=a*i,m=0,g=h,v=h*2,$=-1;s==="RGBA"?(m=0,g=h,v=h*2,$=h*3):s==="RGB"?(m=0,g=h,v=h*2):s==="RBG"&&(m=0,v=h,g=h*2);for(let E=0;E<a;E++)for(let A=0;A<i;A++){let T=(e.data[m++]-c[0])*u[0],x=(e.data[g++]-c[1])*u[1],O=(e.data[v++]-c[2])*u[2],B=$===-1?255:(e.data[$++]-c[3])*u[3];n.fillStyle="rgba("+T+","+x+","+O+","+B+")",n.fillRect(A,E,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},ey=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),n;if(r!=null){let i,a,s;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],a=e.dims[1],s=e.dims[3]):(i=e.dims[3],a=e.dims[2],s=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",u=t==null?void 0:t.norm,c,h;u===void 0||u.mean===void 0?c=[255,255,255,255]:typeof u.mean=="number"?c=[u.mean,u.mean,u.mean,u.mean]:(c=[u.mean[0],u.mean[1],u.mean[2],255],u.mean[3]!==void 0&&(c[3]=u.mean[3])),u===void 0||u.bias===void 0?h=[0,0,0,0]:typeof u.bias=="number"?h=[u.bias,u.bias,u.bias,u.bias]:(h=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(h[3]=u.bias[3]));let m=a*i;if(t!==void 0&&(t.format!==void 0&&s===4&&t.format!=="RGBA"||s===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let g=4,v=0,$=1,E=2,A=3,T=0,x=m,O=m*2,B=-1;o==="RGBA"?(T=0,x=m,O=m*2,B=m*3):o==="RGB"?(T=0,x=m,O=m*2):o==="RBG"&&(T=0,O=m,x=m*2),n=r.createImageData(i,a);for(let M=0;M<a*i;v+=g,$+=g,E+=g,A+=g,M++)n.data[v]=(e.data[T++]-h[0])*c[0],n.data[$]=(e.data[x++]-h[1])*c[1],n.data[E]=(e.data[O++]-h[2])*c[2],n.data[A]=B===-1?255:(e.data[B++]-h[3])*c[3]}else throw new Error("Can not access image data");return n}}),no,ty,ry,ny,iy,ay,w_=Y(()=>{"use strict";kp(),no=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:n}=t,i=t.norm??{mean:255,bias:0},a,s;typeof i.mean=="number"?a=[i.mean,i.mean,i.mean,i.mean]:a=[i.mean[0],i.mean[1],i.mean[2],i.mean[3]??255],typeof i.bias=="number"?s=[i.bias,i.bias,i.bias,i.bias]:s=[i.bias[0],i.bias[1],i.bias[2],i.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",u=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",c=r*n,h=u==="RGBA"?new Float32Array(c*4):new Float32Array(c*3),m=4,g=0,v=1,$=2,E=3,A=0,T=c,x=c*2,O=-1;o==="RGB"&&(m=3,g=0,v=1,$=2,E=-1),u==="RGBA"?O=c*3:u==="RBG"?(A=0,x=c,T=c*2):u==="BGR"&&(x=0,T=c,A=c*2);for(let B=0;B<c;B++,g+=m,$+=m,v+=m,E+=m)h[A++]=(e[g]+s[0])/a[0],h[T++]=(e[v]+s[1])/a[1],h[x++]=(e[$]+s[2])/a[2],O!==-1&&E!==-1&&(h[O++]=(e[E]+s[3])/a[3]);return u==="RGBA"?new Nt("float32",h,[1,4,r,n]):new Nt("float32",h,[1,3,r,n])},ty=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,n=typeof ImageData<"u"&&e instanceof ImageData,i=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,a=typeof e=="string",s,o=t??{},u=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},c=h=>typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||h instanceof OffscreenCanvas?h.getContext("2d"):null;if(r){let h=u();h.width=e.width,h.height=e.height;let m=c(h);if(m!=null){let g=e.height,v=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(g=t.resizedHeight,v=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=g,o.width=v}else o.tensorFormat="RGBA",o.height=g,o.width=v;m.drawImage(e,0,0),s=m.getImageData(0,0,v,g).data}else throw new Error("Can not access image data")}else if(n){let h,m;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(h=t.resizedHeight,m=t.resizedWidth):(h=e.height,m=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=h,o.width=m,t!==void 0){let g=u();g.width=m,g.height=h;let v=c(g);if(v!=null)v.putImageData(e,0,0),s=v.getImageData(0,0,m,h).data;else throw new Error("Can not access image data")}else s=e.data}else if(i){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let h=u();h.width=e.width,h.height=e.height;let m=c(h);if(m!=null){let g=e.height,v=e.width;return m.drawImage(e,0,0,v,g),s=m.getImageData(0,0,v,g).data,o.height=g,o.width=v,no(s,o)}else throw new Error("Can not access image data")}else{if(a)return new Promise((h,m)=>{let g=u(),v=c(g);if(!e||!v)return m();let $=new Image;$.crossOrigin="Anonymous",$.src=e,$.onload=()=>{g.width=$.width,g.height=$.height,v.drawImage($,0,0,g.width,g.height);let E=v.getImageData(0,0,g.width,g.height);o.height=g.height,o.width=g.width,h(no(E.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(s!==void 0)return no(s,o);throw new Error("Input data provided is not supported - aborted tensor creation")},ry=(e,t)=>{let{width:r,height:n,download:i,dispose:a}=t,s=[1,n,r,4];return new Nt({location:"texture",type:"float32",texture:e,dims:s,download:i,dispose:a})},ny=(e,t)=>{let{dataType:r,dims:n,download:i,dispose:a}=t;return new Nt({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:n,download:i,dispose:a})},iy=(e,t)=>{let{dataType:r,dims:n,download:i,dispose:a}=t;return new Nt({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:n,download:i,dispose:a})},ay=(e,t,r)=>new Nt({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),hn,Ra,Nl,sy,b_=Y(()=>{"use strict";hn=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),Ra=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),Nl=!1,sy=()=>{if(!Nl){Nl=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,n=typeof r<"u"&&r.from;e&&(hn.set("int64",BigInt64Array),Ra.set(BigInt64Array,"int64")),t&&(hn.set("uint64",BigUint64Array),Ra.set(BigUint64Array,"uint64")),n?(hn.set("float16",r),Ra.set(r,"float16")):hn.set("float16",Uint16Array)}}}),oy,uy,v_=Y(()=>{"use strict";kp(),oy=e=>{let t=1;for(let r=0;r<e.length;r++){let n=e[r];if(typeof n!="number"||!Number.isSafeInteger(n))throw new TypeError(`dims[${r}] must be an integer, got: ${n}`);if(n<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${n}`);t*=n}return t},uy=(e,t)=>{switch(e.location){case"cpu":return new Nt(e.type,e.data,t);case"cpu-pinned":return new Nt({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new Nt({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new Nt({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new Nt({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),Nt,kp=Y(()=>{"use strict";y_(),w_(),b_(),v_(),Nt=class{constructor(e,t,r){sy();let n,i;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,n=e.type,i=e.dims,e.location){case"cpu-pinned":{let s=hn.get(n);if(!s)throw new TypeError(`unsupported type "${n}" to create tensor from pinned buffer`);if(!(e.data instanceof s))throw new TypeError(`buffer should be of type ${s.name}`);this.cpuData=e.data;break}case"texture":{if(n!=="float32")throw new TypeError(`unsupported type "${n}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(n!=="float32"&&n!=="float16"&&n!=="int32"&&n!=="int64"&&n!=="uint32"&&n!=="uint8"&&n!=="bool"&&n!=="uint4"&&n!=="int4")throw new TypeError(`unsupported type "${n}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(n!=="float32"&&n!=="float16"&&n!=="int32"&&n!=="int64"&&n!=="uint32"&&n!=="uint64"&&n!=="int8"&&n!=="uint8"&&n!=="bool"&&n!=="uint4"&&n!=="int4")throw new TypeError(`unsupported type "${n}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let s,o;if(typeof e=="string")if(n=e,o=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");s=t}else{let u=hn.get(e);if(u===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&u===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${u.name} as data.`);e==="uint64"||e==="int64"?s=u.from(t,BigInt):s=u.from(t)}else if(t instanceof u)s=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")s=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&u!==Uint16Array)s=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${n} tensor's data must be type of ${u}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let u=typeof e[0];if(u==="string")n="string",s=e;else if(u==="boolean")n="bool",s=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${u}.`)}else if(e instanceof Uint8ClampedArray)n="uint8",s=Uint8Array.from(e);else{let u=Ra.get(e.constructor);if(u===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);n=u,s=e}if(o===void 0)o=[s.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");i=o,this.cpuData=s,this.dataLocation="cpu"}let a=oy(i);if(this.cpuData&&a!==this.cpuData.length&&!((n==="uint4"||n==="int4")&&Math.ceil(a/2)===this.cpuData.length))throw new Error(`Tensor's size(${a}) does not match data length(${this.cpuData.length}).`);this.type=n,this.dims=i,this.size=a}static async fromImage(e,t){return ty(e,t)}static fromTexture(e,t){return ry(e,t)}static fromGpuBuffer(e,t){return ny(e,t)}static fromMLTensor(e,t){return iy(e,t)}static fromPinnedBuffer(e,t,r){return ay(e,t,r)}toDataURL(e){return J0(this,e)}toImageData(e){return ey(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return uy(this,e)}}}),ur,ly=Y(()=>{"use strict";kp(),ur=Nt}),dy,__=Y(()=>{"use strict";Tp(),Q0(),ly(),Sp(),dy=class py{constructor(t,r){this.handler=t,this.backend=r}async run(t,r,n){qt(),vn("InferenceSession.run");let i={},a={};if(typeof t!="object"||t===null||t instanceof ur||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let s=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof ur)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");s=!1;for(let h of r){if(typeof h!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(h)===-1)throw new RangeError(`'fetches' contains invalid output name: ${h}.`);i[h]=null}if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else{let h=!1,m=Object.getOwnPropertyNames(r);for(let g of this.outputNames)if(m.indexOf(g)!==-1){let v=r[g];(v===null||v instanceof ur)&&(h=!0,s=!1,i[g]=v)}if(h){if(typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else a=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let h of this.inputNames)if(typeof t[h]>"u")throw new Error(`input '${h}' is missing in 'feeds'.`);if(s)for(let h of this.outputNames)i[h]=null;let o;if(a.activeLoraAdapters!==void 0){if(!Array.isArray(a.activeLoraAdapters))throw new TypeError("'activeLoraAdapters' must be an array.");o=a.activeLoraAdapters.map(h=>{if(!(h instanceof Ep))throw new TypeError("'activeLoraAdapters' must be an array of LoraAdapter objects.");if(h.backend!==this.backend)throw new Error("LoRA adapter was created by a different backend than the session.");return h.handler})}let u=await this.handler.run(t,i,a,o),c={};for(let h in u)if(Object.hasOwnProperty.call(u,h)){let m=u[h];m instanceof ur?c[h]=m:c[h]=new ur(m.type,m.data,m.dims)}return _n("InferenceSession.run"),Dt(),c}async release(){return this.handler.dispose()}static async create(t,r,n,i){qt(),vn("InferenceSession.create");let a,s={};if(typeof t=="string"){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(a=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let h=t,m=0,g=t.byteLength;if(typeof r=="object"&&r!==null)s=r;else if(typeof r=="number"){if(m=r,!Number.isSafeInteger(m))throw new RangeError("'byteOffset' must be an integer.");if(m<0||m>=h.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${h.byteLength}).`);if(g=t.byteLength-m,typeof n=="number"){if(g=n,!Number.isSafeInteger(g))throw new RangeError("'byteLength' must be an integer.");if(g<=0||m+g>h.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${h.byteLength-m}].`);if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else if(typeof n<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");a=new Uint8Array(h,m,g)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,u]=await j0(s),c=await o.createInferenceSessionHandler(a,u);return _n("InferenceSession.create"),Dt(),new py(c,o)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),ko,$_=Y(()=>{"use strict";__(),ko=dy}),cy,x_=Y(()=>{"use strict";Q0(),cy=Ep}),T_=Y(()=>{"use strict"}),S_=Y(()=>{"use strict"}),E_=Y(()=>{"use strict"}),k_=Y(()=>{"use strict"}),I_={};ri(I_,{InferenceSession:()=>ko,LoraAdapter:()=>cy,TRACE:()=>Eo,TRACE_EVENT_BEGIN:()=>vn,TRACE_EVENT_END:()=>_n,TRACE_FUNC_BEGIN:()=>qt,TRACE_FUNC_END:()=>Dt,Tensor:()=>ur,env:()=>Ze,registerBackend:()=>Zn});var Lt=Y(()=>{"use strict";h_(),g_(),$_(),x_(),ly(),T_(),S_(),Sp(),E_(),k_()}),Ip=Y(()=>{"use strict"}),fy={};ri(fy,{default:()=>hy});var Dl,Ul,hy,C_=Y(()=>{"use strict";var e;x1(),En(),Cp(),Dl="ort-wasm-proxy-worker",Ul=((e=globalThis.self)==null?void 0:e.name)===Dl,Ul&&(self.onmessage=t=>{let{type:r,in:n}=t.data;try{switch(r){case"init-wasm":Ap(n.wasm).then(()=>{jp(n).then(()=>{postMessage({type:r})},i=>{postMessage({type:r,err:i})})},i=>{postMessage({type:r,err:i})});break;case"init-ep":{let{epName:i,env:a}=n;Kp(a,i).then(()=>{postMessage({type:r})},s=>{postMessage({type:r,err:s})});break}case"copy-from":{let{buffer:i}=n,a=Ro(i);postMessage({type:r,out:a});break}case"create":{let{model:i,options:a}=n;Zp(i,a).then(s=>{postMessage({type:r,out:s})},s=>{postMessage({type:r,err:s})});break}case"release":Yp(n),postMessage({type:r});break;case"run":{let{sessionId:i,inputIndices:a,inputs:s,outputIndices:o,options:u}=n;Qp(i,a,s,o,new Array(o.length).fill(null),u).then(c=>{c.some(h=>h[3]!=="cpu")?postMessage({type:r,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:r,out:c},Jp([...s,...c]))},c=>{postMessage({type:r,err:c})});break}case"end-profiling":Xp(n),postMessage({type:r});break;default:}}catch(i){postMessage({type:r,err:i})}}),hy=Ul?null:t=>new Worker(t??Bt,{type:"module",name:Dl})}),my={};ri(my,{default:()=>gy});async function df(e={}){var ma,Ln;var t=e,r=!!globalThis.window,n=!!globalThis.WorkerGlobalScope,i=n&&((ma=self.name)==null?void 0:ma.startsWith("em-pthread"));t.mountExternalData=(l,f)=>{l.startsWith("./")&&(l=l.substring(2)),(t.jd||(t.jd=new Map)).set(l,f)},t.unmountExternalData=()=>{delete t.jd,delete t.ke,delete t.je,delete t.le},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let a=l=>async(...f)=>{var _;try{if(t.hd)throw Error("Session already started");let b=t.hd={Vd:f[0],errors:[]},C=await l(...f);if(t.hd!==b)throw Error("Session mismatch");(_=t.pd)==null||_.flush();let R=b.errors;if(0<R.length){let P=await Promise.all(R);if(P=P.filter(H=>H),0<P.length)throw Error(P.join(`
`))}return C}finally{t.hd=null}};t.jsepInit=(l,f)=>{if(l==="webgpu"){[t.pd,t.Ld,t.Pd,t.rd,t.Od,t.ic,t.Qd,t.Sd,t.Md,t.Nd,t.Rd]=f;let _=t.pd;t.jsepRegisterBuffer=(b,C,R,P)=>_.registerBuffer(b,C,R,P),t.jsepGetBuffer=b=>_.getBuffer(b),t.jsepCreateDownloader=(b,C,R)=>_.createDownloader(b,C,R),t.jsepOnCreateSession=b=>{_.onCreateSession(b)},t.jsepOnReleaseSession=b=>{_.onReleaseSession(b)},t.jsepOnRunStart=b=>_.onRunStart(b),t.Td=(b,C)=>{_.upload(b,C)}}else if(l==="webnn"){let _=f[0];[t.ce,t.Cd,t.webnnEnsureTensor,t.Dd,t.webnnDownloadTensor,t.be,t.webnnEnableTraceEvent]=f.slice(1),t.webnnReleaseTensorId=t.Cd,t.webnnUploadTensor=t.Dd,t.webnnRegisterMLContext=t.be,t.webnnOnRunStart=b=>_.onRunStart(b),t.webnnOnRunEnd=_.onRunEnd.bind(_),t.webnnOnReleaseSession=b=>{_.onReleaseSession(b)},t.webnnCreateMLTensorDownloader=(b,C)=>_.createMLTensorDownloader(b,C),t.webnnRegisterMLTensor=(b,C,R,P)=>_.registerMLTensor(b,C,R,P),t.webnnCreateMLContext=b=>_.createMLContext(b),t.webnnRegisterGraphInput=_.registerGraphInput.bind(_),t.webnnIsGraphInput=_.isGraphInput.bind(_),t.webnnRegisterGraphOutput=_.registerGraphOutput.bind(_),t.webnnIsGraphOutput=_.isGraphOutput.bind(_),t.webnnCreateTemporaryTensor=_.createTemporaryTensor.bind(_),t.webnnIsGraphInputOutputTypeSupported=_.isGraphInputOutputTypeSupported.bind(_)}};let s=()=>{let l=f=>(..._)=>{let b=st;return _=f(..._),st!=b?new Promise((C,R)=>{Hr={resolve:C,reject:R}}):_};(f=>{for(let _ of f)t[_]=l(t[_])})("_OrtAppendExecutionProvider _OrtAppendExecutionProviderV2 _OrtCreateSession _OrtRun _OrtRunWithBinding _OrtBindInput".split(" ")),a!==void 0&&(t._OrtRun=a(t._OrtRun),t._OrtRunWithBinding=a(t._OrtRunWithBinding)),s=void 0};t.asyncInit=()=>{s==null||s()};var o,u,c=(l,f)=>{throw f},h=import.meta.url,m="";if(r||n){try{m=new URL(".",h).href}catch{}n&&(u=l=>{var f=new XMLHttpRequest;return f.open("GET",l,!1),f.responseType="arraybuffer",f.send(null),new Uint8Array(f.response)}),o=async l=>{if(S(l))return new Promise((_,b)=>{var C=new XMLHttpRequest;C.open("GET",l,!0),C.responseType="arraybuffer",C.onload=()=>{C.status==200||C.status==0&&C.response?_(C.response):b(C.status)},C.onerror=b,C.send(null)});var f=await fetch(l,{credentials:"same-origin"});if(f.ok)return f.arrayBuffer();throw Error(f.status+" : "+f.url)}}var g,v,$,E,A,T,x=console.log.bind(console),O=console.error.bind(console),B=x,M=O,D=!1,S=l=>l.startsWith("file://");function k(){nr.buffer!=j.buffer&&re()}if(i){let l=function(f){try{var _=f.data,b=_.bd;if(b==="load"){let C=[];self.onmessage=R=>C.push(R),T=()=>{postMessage({bd:"loaded"});for(let R of C)l(R);self.onmessage=l};for(let R of _.Hd)t[R]&&!t[R].proxy||(t[R]=(...P)=>{postMessage({bd:"callHandler",Fd:R,args:P})},R=="print"&&(B=t[R]),R=="printErr"&&(M=t[R]));nr=_.Zd,re(),v=_.$d,ve(),he()}else if(b==="run"){(function(C){var R=(k(),se)[C+52>>>2>>>0];C=(k(),se)[C+56>>>2>>>0],ja(R,R-C),Ee(R)})(_.ad),Hi(_.ad,0,0,1,0,0),ii(),qr(_.ad),G||(Tt(),G=!0);try{In(_.Xd,_.nd)}catch(C){if(C!="unwind")throw C}}else _.target!=="setimmediate"&&(b==="checkMailbox"?G&&dr():b&&(M(`worker: received unknown command ${b}`),M(_)))}catch(C){throw qa(),C}};var G=!1;self.onunhandledrejection=f=>{throw f.reason||f},self.onmessage=l}var j,J,Q,V,N,se,ue,le,ne,ie,Le,W=!1;function re(){var l=nr.buffer;t.HEAP8=j=new Int8Array(l),Q=new Int16Array(l),t.HEAPU8=J=new Uint8Array(l),V=new Uint16Array(l),t.HEAP32=N=new Int32Array(l),t.HEAPU32=se=new Uint32Array(l),ue=new Float32Array(l),le=new Float64Array(l),ne=new BigInt64Array(l),ie=new BigUint64Array(l)}function oe(){W=!0,i?T():Ht.vb()}function Z(l){throw M(l="Aborted("+l+")"),D=!0,l=new WebAssembly.RuntimeError(l+". Build with -sASSERTIONS for more info."),A==null||A(l),l}function Ae(){return{a:{na:il,jb:nl,g:Po,G:Wo,f:Go,o:qo,h:Vo,$:Fo,b:Ho,S:jo,Ja:li,n:Ko,aa:fi,_a:hi,Fa:mi,Ha:gi,$a:yi,Ya:wi,Ra:bi,Xa:vi,la:_i,Ga:$i,Da:xi,Za:Ti,Ea:Si,eb:Zo,ga:Yo,ya:Qo,wa:Jo,fa:tu,N:ru,I:nu,xa:iu,_:pu,za:cu,Ua:fu,Ba:mu,Ka:gu,ua:yu,ha:wu,Ta:qr,bb:bu,Q:xu,r:Iu,c:Wr,kb:Cu,y:Au,M:Ou,D:zu,m:Bu,s:Bi,lb:Ru,J:Mu,R:Nu,j:Du,u:Uu,q:Lu,k:Pu,Oa:Wu,Pa:Gu,Qa:qu,Ma:Di,Na:Ui,va:Li,gb:Fu,db:ju,v:Ku,ba:Zu,ia:Yu,cb:Hu,V:Qu,ab:Xu,Ca:Ju,F:Vu,U:el,ma:Zr,Aa:tl,ib:Cn,hb:An,Va:mr,Wa:lt,Ia:qe,T:Vi,La:Gt,ka:Yr,Sa:gr,ja:On,nb:me,oa:Ks,ob:Zs,pa:js,H:ua,e:Os,t:Cs,w:al,B:Us,pb:Fs,Z:Vs,x:yr,qa:Hs,X:ha,ca,qb:qs,ea:Dn,O:Ls,sb:da,ra:pa,tb:la,L:Gs,Y:fa,d:As,A:St,l:sa,mb:Un,p:Bs,z:Rs,C:zs,E:Ms,K:Ps,sa:oa,P:Ce,da:Ws,W:Jr,ub:Ds,ta:Ns,rb:Xr,i:zn,a:nr,fb:ke}}}async function ve(){function l(b,C){var R=Ht=b.exports;b={};for(let[P,H]of Object.entries(R))typeof H=="function"?(R=vu(H),b[P]=R):b[P]=H;return Ht=b,Ht=(function(){var P=Ht,H=ae=>xe=>ae(xe)>>>0,ee=ae=>()=>ae()>>>0;return(P=Object.assign({},P)).wb=H(P.wb),P.ec=ee(P.ec),P.gc=H(P.gc),P.uc=H(P.uc),P.vc=ee(P.vc),P.zc=H(P.zc),P})(),tr.push(Ht.hc),Fi=(b=Ht).wb,Tt=b.xb,t._OrtInit=b.yb,t._OrtGetLastError=b.zb,t._OrtCreateSessionOptions=b.Ab,t._OrtAppendExecutionProvider=b.Bb,t._OrtGetEpDevices=b.Cb,t._OrtEpDevice_EpName=b.Db,t._OrtAppendExecutionProviderV2=b.Eb,t._OrtAddFreeDimensionOverride=b.Fb,t._OrtAddSessionConfigEntry=b.Gb,t._OrtReleaseSessionOptions=b.Hb,t._OrtCreateSession=b.Ib,t._OrtReleaseSession=b.Jb,t._OrtGetInputOutputCount=b.Kb,t._OrtGetInputOutputMetadata=b.Lb,t._OrtFree=b.Mb,t._OrtCreateTensor=b.Nb,t._OrtGetTensorData=b.Ob,t._OrtReleaseTensor=b.Pb,t._OrtCreateLoraAdapter=b.Qb,t._OrtReleaseLoraAdapter=b.Rb,t._OrtCreateRunOptions=b.Sb,t._OrtAddRunConfigEntry=b.Tb,t._OrtRunOptionsAddActiveLoraAdapter=b.Ub,t._OrtReleaseRunOptions=b.Vb,t._OrtCreateBinding=b.Wb,t._OrtBindInput=b.Xb,t._OrtBindOutput=b.Yb,t._OrtClearBoundOutputs=b.Zb,t._OrtReleaseBinding=b._b,t._OrtRunWithBinding=b.$b,t._OrtRun=b.ac,t._OrtEndProfiling=b.bc,t._JsepOutput=b.cc,t._JsepGetNodeName=b.dc,Bn=b.ec,Ot=t._free=b.fc,Qr=t._malloc=b.gc,Hi=b.jc,qa=b.kc,Va=b.lc,ji=b.mc,Ki=b.nc,Fa=b.oc,Ha=b.pc,Oe=b.qc,Er=b.rc,ja=b.sc,Ee=b.tc,Rn=b.uc,Ie=b.vc,Ka=b.wc,Zi=b.xc,Za=b.yc,Ya=b.zc,Qa=b.Ac,Yi=b.Bc,Xa=b.Cc,Ja=b.Dc,es=b.Ec,ts=b.Fc,rs=b.Gc,ns=b.Hc,is=b.Ic,as=b.Jc,Mn=b.Kc,Nn=b.Lc,Qi=b.Mc,Xi=b.Nc,Ji=b.Oc,ea=b.Pc,ta=b.Qc,ra=b.Rc,na=b.Sc,ss=b.Tc,ia=b.Uc,os=b.Vc,us=b.Wc,ls=b.Xc,ds=b.Yc,ps=b._c,cs=b.$c,fs=b.kd,hs=b.ld,ms=b.qd,gs=b.vd,ys=b.wd,ws=b.xd,bs=b.yd,vs=b.zd,_s=b.Ad,$s=b.Bd,xs=b.Gd,Ts=b.Jd,Ss=b.fe,Es=b.ge,ks=b.he,Is=b.ie,v=C,Ht}var f,_=Ae();return t.instantiateWasm?new Promise(b=>{t.instantiateWasm(_,(C,R)=>{b(l(C,R))})}):i?l(new WebAssembly.Instance(v,Ae()),v):(Le??(Le=t.locateFile?t.locateFile?t.locateFile("ort-wasm-simd-threaded.jsep.wasm",m):m+"ort-wasm-simd-threaded.jsep.wasm":new URL("/assets/ort-wasm-simd-threaded.jsep-Dt5UNR3U.wasm",import.meta.url).href),f=await(async function(b){var C=Le;if(!g&&!S(C))try{var R=fetch(C,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(R,b)}catch(P){M(`wasm streaming compile failed: ${P}`),M("falling back to ArrayBuffer instantiation")}return(async function(P,H){try{var ee=await(async function(ae){if(!g)try{var xe=await o(ae);return new Uint8Array(xe)}catch{}if(ae==Le&&g)ae=new Uint8Array(g);else{if(!u)throw"both async and sync fetching of the wasm failed";ae=u(ae)}return ae})(P);return await WebAssembly.instantiate(ee,H)}catch(ae){M(`failed to asynchronously prepare wasm: ${ae}`),Z(ae)}})(C,b)})(_),l(f.instance,f.module))}class _e{constructor(f){ul(this,"name","ExitStatus");this.message=`Program terminated with exit(${f})`,this.status=f}}var nt=l=>{l.terminate(),l.onmessage=()=>{}},Ye=[],wt=0,Pt=null,Se=l=>{ot.length==0&&(Vt(),ai(ot[0]));var f=ot.pop();if(!f)return 6;$t.push(f),rr[l.ad]=f,f.ad=l.ad;var _={bd:"run",Xd:l.Wd,nd:l.nd,ad:l.ad};return f.postMessage(_,l.ud),0},ye=0,ze=(l,f,..._)=>{var b,C=16*_.length,R=Ie(),P=Rn(C),H=P>>>3;for(b of _)typeof b=="bigint"?((k(),ne)[H++>>>0]=1n,(k(),ne)[H++>>>0]=b):((k(),ne)[H++>>>0]=0n,(k(),le)[H++>>>0]=b);return l=Va(l,0,C,P,f),Ee(R),l};function ke(l){if(i)return ze(0,1,l);if($=l,!(0<ye)){for(var f of $t)nt(f);for(f of ot)nt(f);ot=[],$t=[],rr={},D=!0}c(0,new _e(l))}function be(l){if(i)return ze(1,0,l);qe(l)}var qe=l=>{if($=l,i)throw be(l),"unwind";ke(l)},ot=[],$t=[],tr=[],rr={},ni=l=>{var f=l.ad;delete rr[f],ot.push(l),$t.splice($t.indexOf(l),1),l.ad=0,ji(f)};function ii(){tr.forEach(l=>l())}var ai=l=>new Promise(f=>{l.onmessage=C=>{var R=C.data;if(C=R.bd,R.md&&R.md!=Bn()){var P=rr[R.md];P?P.postMessage(R,R.ud):M(`Internal error! Worker sent a message "${C}" to target pthread ${R.md}, but that thread no longer exists!`)}else C==="checkMailbox"?dr():C==="spawnThread"?Se(R):C==="cleanupThread"?ut(()=>{ni(rr[R.Yd])}):C==="loaded"?(l.loaded=!0,f(l)):R.target==="setimmediate"?l.postMessage(R):C==="uncaughtException"?l.onerror(R.error):C==="callHandler"?t[R.Fd](...R.args):C&&M(`worker sent an unknown command ${C}`)},l.onerror=C=>{throw M(`worker sent an error! ${C.filename}:${C.lineno}: ${C.message}`),C};var _,b=[];for(_ of[])t.propertyIsEnumerable(_)&&b.push(_);l.postMessage({bd:"load",Hd:b,Zd:nr,$d:v})});function Vt(){var l=new Worker((()=>{let f=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new f("ort.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});ot.push(l)}var nr,In=(l,f)=>{ye=0,l=Yi(l,f),0<ye?$=l:Ki(l)},lr=[],it=0;function Po(l){var f=new Dr(l>>>=0);return(k(),j)[f.cd+12>>>0]==0&&(si(f,!0),it--),oi(f,!1),lr.push(f),Ya(l)}var It=0,Wo=()=>{Oe(0,0);var l=lr.pop();Ka(l.od),It=0};function si(l,f){f=f?1:0,(k(),j)[l.cd+12>>>0]=f}function oi(l,f){f=f?1:0,(k(),j)[l.cd+13>>>0]=f}class Dr{constructor(f){this.od=f,this.cd=f-24}}var Ur=l=>{var f=It;if(!f)return Er(0),0;var _=new Dr(f);(k(),se)[_.cd+16>>>2>>>0]=f;var b=(k(),se)[_.cd+4>>>2>>>0];if(!b)return Er(0),f;for(var C of l){if(C===0||C===b)break;if(Za(C,b,_.cd+16))return Er(C),f}return Er(b),f};function Go(){return Ur([])}function qo(l){return Ur([l>>>0])}function Vo(l,f,_,b){return Ur([l>>>0,f>>>0,_>>>0,b>>>0])}var Fo=()=>{var l=lr.pop();l||Z("no exception to throw");var f=l.od;throw(k(),j)[l.cd+13>>>0]==0&&(lr.push(l),oi(l,!0),si(l,!1),it++),Zi(f),It=f};function Ho(l,f,_){var b=new Dr(l>>>=0);throw f>>>=0,_>>>=0,(k(),se)[b.cd+16>>>2>>>0]=0,(k(),se)[b.cd+4>>>2>>>0]=f,(k(),se)[b.cd+8>>>2>>>0]=_,Zi(l),it++,It=l}var jo=()=>it;function ui(l,f,_,b){return i?ze(2,1,l,f,_,b):li(l,f,_,b)}function li(l,f,_,b){if(l>>>=0,f>>>=0,_>>>=0,b>>>=0,!globalThis.SharedArrayBuffer)return 6;var C=[];return i&&C.length===0?ui(l,f,_,b):(l={Wd:_,ad:l,nd:b,ud:C},i?(l.bd="spawnThread",postMessage(l,C),0):Se(l))}function Ko(l){throw It||(It=l>>>0),It}var di=globalThis.TextDecoder&&new TextDecoder,pi=(l,f,_,b)=>{if(_=f+_,b)return _;for(;l[f]&&!(f>=_);)++f;return f},ci=(l,f=0,_,b)=>{if(16<(_=pi(l,f>>>=0,_,b))-f&&l.buffer&&di)return di.decode(l.buffer instanceof ArrayBuffer?l.subarray(f,_):l.slice(f,_));for(b="";f<_;){var C=l[f++];if(128&C){var R=63&l[f++];if((224&C)==192)b+=String.fromCharCode((31&C)<<6|R);else{var P=63&l[f++];65536>(C=(240&C)==224?(15&C)<<12|R<<6|P:(7&C)<<18|R<<12|P<<6|63&l[f++])?b+=String.fromCharCode(C):(C-=65536,b+=String.fromCharCode(55296|C>>10,56320|1023&C))}}else b+=String.fromCharCode(C)}return b},Ke=(l,f,_)=>(l>>>=0)?ci((k(),J),l,f,_):"";function fi(l,f,_){return i?ze(3,1,l,f,_):0}function hi(l,f){if(i)return ze(4,1,l,f)}function mi(l,f){if(i)return ze(5,1,l,f)}function gi(l,f,_){if(i)return ze(6,1,l,f,_)}function yi(l,f,_){return i?ze(7,1,l,f,_):0}function wi(l,f){if(i)return ze(8,1,l,f)}function bi(l,f,_){if(i)return ze(9,1,l,f,_)}function vi(l,f,_,b){if(i)return ze(10,1,l,f,_,b)}function _i(l,f,_,b){if(i)return ze(11,1,l,f,_,b)}function $i(l,f,_,b){if(i)return ze(12,1,l,f,_,b)}function xi(l){if(i)return ze(13,1,l)}function Ti(l,f){if(i)return ze(14,1,l,f)}function Si(l,f,_){if(i)return ze(15,1,l,f,_)}var Zo=()=>Z(""),at=l=>{l>>>=0;for(var f="";;){var _=(k(),J)[l++>>>0];if(!_)return f;f+=String.fromCharCode(_)}},Lr={},Pr={},Ct=class extends Error{constructor(l){super(l),this.name="BindingError"}};function dt(l,f,_={}){return(function(b,C,R={}){var P=C.name;if(!b)throw new Ct(`type "${P}" must have a positive integer typeid pointer`);if(Pr.hasOwnProperty(b)){if(R.Id)return;throw new Ct(`Cannot register type '${P}' twice`)}Pr[b]=C,Lr.hasOwnProperty(b)&&(C=Lr[b],delete Lr[b],C.forEach(H=>H()))})(l,f,_)}var Ei=(l,f,_)=>{switch(f){case 1:return _?b=>(k(),j)[b>>>0]:b=>(k(),J)[b>>>0];case 2:return _?b=>(k(),Q)[b>>>1>>>0]:b=>(k(),V)[b>>>1>>>0];case 4:return _?b=>(k(),N)[b>>>2>>>0]:b=>(k(),se)[b>>>2>>>0];case 8:return _?b=>(k(),ne)[b>>>3>>>0]:b=>(k(),ie)[b>>>3>>>0];default:throw new TypeError(`invalid integer width (${f}): ${l}`)}};function Yo(l,f,_,b,C){l>>>=0,_>>>=0,f=at(f>>>0);let R=P=>P;if(b=b===0n){let P=8*_;R=H=>BigInt.asUintN(P,H),C=R(C)}dt(l,{name:f,Zc:R,ed:(P,H)=>(typeof H=="number"&&(H=BigInt(H)),H),dd:Ei(f,_,!b),gd:null})}function Qo(l,f,_,b){dt(l>>>=0,{name:f=at(f>>>0),Zc:function(C){return!!C},ed:function(C,R){return R?_:b},dd:function(C){return this.Zc((k(),J)[C>>>0])},gd:null})}var ki=[],bt=[0,1,,1,null,1,!0,1,!1,1];function Wr(l){9<(l>>>=0)&&--bt[l+1]===0&&(bt[l]=void 0,ki.push(l))}var Qe=l=>{if(!l)throw new Ct(`Cannot use deleted val. handle = ${l}`);return bt[l]},tt=l=>{switch(l){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let f=ki.pop()||bt.length;return bt[f]=l,bt[f+1]=1,f}};function Gr(l){return this.Zc((k(),se)[l>>>2>>>0])}var Xo={name:"emscripten::val",Zc:l=>{var f=Qe(l);return Wr(l),f},ed:(l,f)=>tt(f),dd:Gr,gd:null};function Jo(l){return dt(l>>>0,Xo)}var eu=(l,f)=>{switch(f){case 4:return function(_){return this.Zc((k(),ue)[_>>>2>>>0])};case 8:return function(_){return this.Zc((k(),le)[_>>>3>>>0])};default:throw new TypeError(`invalid float width (${f}): ${l}`)}};function tu(l,f,_){_>>>=0,dt(l>>>=0,{name:f=at(f>>>0),Zc:b=>b,ed:(b,C)=>C,dd:eu(f,_),gd:null})}function ru(l,f,_,b,C){l>>>=0,_>>>=0,f=at(f>>>0);let R=H=>H;if(b===0){var P=32-8*_;R=H=>H<<P>>>P,C=R(C)}dt(l,{name:f,Zc:R,ed:(H,ee)=>ee,dd:Ei(f,_,b!==0),gd:null})}function nu(l,f,_){function b(R){var P=(k(),se)[R>>>2>>>0];return R=(k(),se)[R+4>>>2>>>0],new C((k(),j).buffer,R,P)}var C=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][f];dt(l>>>=0,{name:_=at(_>>>0),Zc:b,dd:b},{Id:!0})}var ft=(l,f,_)=>{var b=(k(),J);if(f>>>=0,0<_){var C=f;_=f+_-1;for(var R=0;R<l.length;++R){var P=l.codePointAt(R);if(127>=P){if(f>=_)break;b[f++>>>0]=P}else if(2047>=P){if(f+1>=_)break;b[f++>>>0]=192|P>>6,b[f++>>>0]=128|63&P}else if(65535>=P){if(f+2>=_)break;b[f++>>>0]=224|P>>12,b[f++>>>0]=128|P>>6&63,b[f++>>>0]=128|63&P}else{if(f+3>=_)break;b[f++>>>0]=240|P>>18,b[f++>>>0]=128|P>>12&63,b[f++>>>0]=128|P>>6&63,b[f++>>>0]=128|63&P,R++}}b[f>>>0]=0,l=f-C}else l=0;return l},xt=l=>{for(var f=0,_=0;_<l.length;++_){var b=l.charCodeAt(_);127>=b?f++:2047>=b?f+=2:55296<=b&&57343>=b?(f+=4,++_):f+=3}return f};function iu(l,f){dt(l>>>=0,{name:f=at(f>>>0),Zc(_){var b=(k(),se)[_>>>2>>>0];return b=Ke(_+4,b,!0),Ot(_),b},ed(_,b){b instanceof ArrayBuffer&&(b=new Uint8Array(b));var C=typeof b=="string";if(!(C||ArrayBuffer.isView(b)&&b.BYTES_PER_ELEMENT==1))throw new Ct("Cannot pass non-string to std::string");var R=C?xt(b):b.length,P=Qr(4+R+1),H=P+4;return(k(),se)[P>>>2>>>0]=R,C?ft(b,H,R+1):(k(),J).set(b,H>>>0),_!==null&&_.push(Ot,P),P},dd:Gr,gd(_){Ot(_)}})}var Ii=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,au=(l,f,_)=>{if(l>>>=1,16<(f=pi((k(),V),l,f/2,_))-l&&Ii)return Ii.decode((k(),V).slice(l,f));for(_="";l<f;++l){var b=(k(),V)[l>>>0];_+=String.fromCharCode(b)}return _},su=(l,f,_)=>{if(_??(_=2147483647),2>_)return 0;var b=f;_=(_-=2)<2*l.length?_/2:l.length;for(var C=0;C<_;++C){var R=l.charCodeAt(C);(k(),Q)[f>>>1>>>0]=R,f+=2}return(k(),Q)[f>>>1>>>0]=0,f-b},ou=l=>2*l.length,uu=(l,f,_)=>{var b="";l>>>=2;for(var C=0;!(C>=f/4);C++){var R=(k(),se)[l+C>>>0];if(!R&&!_)break;b+=String.fromCodePoint(R)}return b},lu=(l,f,_)=>{if(f>>>=0,_??(_=2147483647),4>_)return 0;var b=f;_=b+_-4;for(var C=0;C<l.length;++C){var R=l.codePointAt(C);if(65535<R&&C++,(k(),N)[f>>>2>>>0]=R,(f+=4)+4>_)break}return(k(),N)[f>>>2>>>0]=0,f-b},du=l=>{for(var f=0,_=0;_<l.length;++_)65535<l.codePointAt(_)&&_++,f+=4;return f};function pu(l,f,_){if(l>>>=0,f>>>=0,_=at(_>>>=0),f===2)var b=au,C=su,R=ou;else b=uu,C=lu,R=du;dt(l,{name:_,Zc:P=>{var H=(k(),se)[P>>>2>>>0];return H=b(P+4,H*f,!0),Ot(P),H},ed:(P,H)=>{if(typeof H!="string")throw new Ct(`Cannot pass non-string to C++ string type ${_}`);var ee=R(H),ae=Qr(4+ee+f);return(k(),se)[ae>>>2>>>0]=ee/f,C(H,ae+4,ee+f),P!==null&&P.push(Ot,ae),ae},dd:Gr,gd(P){Ot(P)}})}function cu(l,f){dt(l>>>=0,{Kd:!0,name:f=at(f>>>0),Zc:()=>{},ed:()=>{}})}function fu(l){Hi(l>>>0,!n,1,!r,131072,!1),ii()}var ut=l=>{if(!D)try{if(l(),!(0<ye))try{i?Bn()&&Ki($):qe($)}catch(f){f instanceof _e||f=="unwind"||c(0,f)}}catch(f){f instanceof _e||f=="unwind"||c(0,f)}},hu=!Atomics.waitAsync||((Ln=globalThis.navigator)==null?void 0:Ln.userAgent)&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function qr(l){l>>>=0,hu||(Atomics.waitAsync((k(),N),l>>>2,l).value.then(dr),l+=128,Atomics.store((k(),N),l>>>2,1))}var dr=()=>ut(()=>{var l=Bn();l&&(qr(l),Ha())});function mu(l,f){(l>>>=0)==f>>>0?setTimeout(dr):i?postMessage({md:l,bd:"checkMailbox"}):(l=rr[l])&&l.postMessage({bd:"checkMailbox"})}var Vr=[];function gu(l,f,_,b,C){for(f>>>=0,C>>>=0,Vr.length=0,_=C>>>3,b=C+b>>>3;_<b;){var R;R=(k(),ne)[_++>>>0]?(k(),ne)[_++>>>0]:(k(),le)[_++>>>0],Vr.push(R)}return(f?aa[f]:rl[l])(...Vr)}var yu=()=>{ye=0};function wu(l){l>>>=0,i?postMessage({bd:"cleanupThread",Yd:l}):ni(rr[l])}function bu(l){}var pr=l=>{try{l()}catch(f){Z(f)}};function vu(l){var f=(..._)=>{cr.push(l);try{return l(..._)}finally{D||(cr.pop(),st&&yt===1&&cr.length===0&&(yt=0,ye+=1,pr(Es),typeof Fibers<"u"&&Fibers.ne()))}};return Oi.set(l,f),f}var yt=0,st=null,Ci=0,cr=[],Fr=new Map,Ai=new Map,Oi=new Map,_u=0,Hr=null,$u=[],zi=l=>(function(f){if(!D){if(yt===0){var _=!1,b=!1;f((C=0)=>{if(!D&&(Ci=C,_=!0,b)){yt=2,pr(()=>ks(st)),typeof MainLoop<"u"&&MainLoop.Ed&&MainLoop.resume(),C=!1;try{var R=(function(){var ee=(k(),N)[st+8>>>2>>>0];return ee=Ai.get(ee),ee=Oi.get(ee),--ye,ee()})()}catch(ee){R=ee,C=!0}var P=!1;if(!st){var H=Hr;H&&(Hr=null,(C?H.reject:H.resolve)(R),P=!0)}if(C&&!P)throw R}}),b=!0,_||(yt=1,st=(function(){var C=Qr(65548),R=C+12;if((k(),se)[C>>>2>>>0]=R,(k(),se)[C+4>>>2>>>0]=R+65536,R=cr[0],!Fr.has(R)){var P=_u++;Fr.set(R,P),Ai.set(P,R)}return R=Fr.get(R),(k(),N)[C+8>>>2>>>0]=R,C})(),typeof MainLoop<"u"&&MainLoop.Ed&&MainLoop.pause(),pr(()=>Ss(st)))}else yt===2?(yt=0,pr(Is),Ot(st),st=null,$u.forEach(ut)):Z(`invalid state: ${yt}`);return Ci}})(f=>{l().then(f)});function xu(l){return l>>>=0,zi(async()=>{var f=await Qe(l);return tt(f)})}var jr=[],Tu=l=>{var f=jr.length;return jr.push(l),f},Su=(l,f)=>{for(var _=Array(l),b=0;b<l;++b){var C=b,R=(k(),se)[f+4*b>>>2>>>0],P=Pr[R];if(P===void 0)throw l=`parameter ${b}`,R=Fi(R),f=at(R),Ot(R),new Ct(`${l} has unknown type ${f}`);_[C]=P}return _},Eu=(l,f,_)=>{var b=[];return l=l(b,_),b.length&&((k(),se)[f>>>2>>>0]=tt(b)),l},ku={},fr=l=>{var f=ku[l];return f===void 0?at(l):f};function Iu(l,f,_){var[b,...C]=Su(l,f>>>0);f=b.ed.bind(b);var R=C.map(ee=>ee.dd.bind(ee));l--;var P={toValue:Qe};switch(l=R.map((ee,ae)=>{var xe=`argFromPtr${ae}`;return P[xe]=ee,`${xe}(args${ae?"+"+8*ae:""})`}),_){case 0:var H="toValue(handle)";break;case 2:H="new (toValue(handle))";break;case 3:H="";break;case 1:P.getStringOrSymbol=fr,H="toValue(handle)[getStringOrSymbol(methodName)]"}return H+=`(${l})`,b.Kd||(P.toReturnWire=f,P.emval_returnValue=Eu,H=`return emval_returnValue(toReturnWire, destructorsRef, ${H})`),H=`return function (handle, methodName, destructorsRef, args) {
  ${H}
  }`,_=new Function(Object.keys(P),H)(...Object.values(P)),H=`methodCaller<(${C.map(ee=>ee.name)}) => ${b.name}>`,Tu(Object.defineProperty(_,"name",{value:H}))}function Cu(l,f){return f>>>=0,(l=Qe(l>>>0))==Qe(f)}function Au(l){return(l>>>=0)?(l=fr(l),tt(globalThis[l])):tt(globalThis)}function Ou(l){return l=fr(l>>>0),tt(t[l])}function zu(l,f){return f>>>=0,l=Qe(l>>>0),f=Qe(f),tt(l[f])}function Bu(l){9<(l>>>=0)&&(bt[l+1]+=1)}function Bi(l,f,_,b,C){return jr[l>>>0](f>>>0,_>>>0,b>>>0,C>>>0)}function Ru(l,f,_,b,C){return Bi(l>>>0,f>>>0,_>>>0,b>>>0,C>>>0)}function Mu(){return tt([])}function Nu(l){l=Qe(l>>>0);for(var f=Array(l.length),_=0;_<l.length;_++)f[_]=l[_];return tt(f)}function Du(l){return tt(fr(l>>>0))}function Uu(){return tt({})}function Lu(l){for(var f=Qe(l>>>=0);f.length;){var _=f.pop();f.pop()(_)}Wr(l)}function Pu(l,f,_){f>>>=0,_>>>=0,l=Qe(l>>>0),f=Qe(f),_=Qe(_),l[f]=_}function Wu(l,f){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),f>>>=0,l=new Date(1e3*l),(k(),N)[f>>>2>>>0]=l.getUTCSeconds(),(k(),N)[f+4>>>2>>>0]=l.getUTCMinutes(),(k(),N)[f+8>>>2>>>0]=l.getUTCHours(),(k(),N)[f+12>>>2>>>0]=l.getUTCDate(),(k(),N)[f+16>>>2>>>0]=l.getUTCMonth(),(k(),N)[f+20>>>2>>>0]=l.getUTCFullYear()-1900,(k(),N)[f+24>>>2>>>0]=l.getUTCDay(),l=(l.getTime()-Date.UTC(l.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(k(),N)[f+28>>>2>>>0]=l}var Ri=l=>l%4==0&&(l%100!=0||l%400==0),Mi=[0,31,60,91,121,152,182,213,244,274,305,335],Ni=[0,31,59,90,120,151,181,212,243,273,304,334];function Gu(l,f){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),f>>>=0,l=new Date(1e3*l),(k(),N)[f>>>2>>>0]=l.getSeconds(),(k(),N)[f+4>>>2>>>0]=l.getMinutes(),(k(),N)[f+8>>>2>>>0]=l.getHours(),(k(),N)[f+12>>>2>>>0]=l.getDate(),(k(),N)[f+16>>>2>>>0]=l.getMonth(),(k(),N)[f+20>>>2>>>0]=l.getFullYear()-1900,(k(),N)[f+24>>>2>>>0]=l.getDay();var _=(Ri(l.getFullYear())?Mi:Ni)[l.getMonth()]+l.getDate()-1|0;(k(),N)[f+28>>>2>>>0]=_,(k(),N)[f+36>>>2>>>0]=-60*l.getTimezoneOffset(),_=new Date(l.getFullYear(),6,1).getTimezoneOffset();var b=new Date(l.getFullYear(),0,1).getTimezoneOffset();l=0|(_!=b&&l.getTimezoneOffset()==Math.min(b,_)),(k(),N)[f+32>>>2>>>0]=l}function qu(l){l>>>=0;var f=new Date((k(),N)[l+20>>>2>>>0]+1900,(k(),N)[l+16>>>2>>>0],(k(),N)[l+12>>>2>>>0],(k(),N)[l+8>>>2>>>0],(k(),N)[l+4>>>2>>>0],(k(),N)[l>>>2>>>0],0),_=(k(),N)[l+32>>>2>>>0],b=f.getTimezoneOffset(),C=new Date(f.getFullYear(),6,1).getTimezoneOffset(),R=new Date(f.getFullYear(),0,1).getTimezoneOffset(),P=Math.min(R,C);return 0>_?(k(),N)[l+32>>>2>>>0]=+(C!=R&&P==b):0<_!=(P==b)&&(C=Math.max(R,C),f.setTime(f.getTime()+6e4*((0<_?P:C)-b))),(k(),N)[l+24>>>2>>>0]=f.getDay(),_=(Ri(f.getFullYear())?Mi:Ni)[f.getMonth()]+f.getDate()-1|0,(k(),N)[l+28>>>2>>>0]=_,(k(),N)[l>>>2>>>0]=f.getSeconds(),(k(),N)[l+4>>>2>>>0]=f.getMinutes(),(k(),N)[l+8>>>2>>>0]=f.getHours(),(k(),N)[l+12>>>2>>>0]=f.getDate(),(k(),N)[l+16>>>2>>>0]=f.getMonth(),(k(),N)[l+20>>>2>>>0]=f.getYear(),l=f.getTime(),BigInt(isNaN(l)?-1:l/1e3)}function Di(l,f,_,b,C,R,P){return i?ze(16,1,l,f,_,b,C,R,P):-52}function Ui(l,f,_,b,C,R){if(i)return ze(17,1,l,f,_,b,C,R)}var Ft={},Vu=()=>performance.timeOrigin+performance.now();function Li(l,f){if(i)return ze(18,1,l,f);if(Ft[l]&&(clearTimeout(Ft[l].id),delete Ft[l]),!f)return 0;var _=setTimeout(()=>{delete Ft[l],ut(()=>Fa(l,performance.timeOrigin+performance.now()))},f);return Ft[l]={id:_,me:f},0}function Fu(l,f,_,b){l>>>=0,f>>>=0,_>>>=0,b>>>=0;var C=new Date().getFullYear(),R=new Date(C,0,1).getTimezoneOffset();C=new Date(C,6,1).getTimezoneOffset();var P=Math.max(R,C);(k(),se)[l>>>2>>>0]=60*P,(k(),N)[f>>>2>>>0]=+(R!=C),l=(f=H=>{var ee=Math.abs(H);return`UTC${0<=H?"-":"+"}${String(Math.floor(ee/60)).padStart(2,"0")}${String(ee%60).padStart(2,"0")}`})(R),f=f(C),C<R?(ft(l,_,17),ft(f,b,17)):(ft(l,b,17),ft(f,_,17))}var Hu=()=>Date.now();function ju(l,f,_){return _>>>=0,0<=l&&3>=l?(l===0?l=Date.now():l=performance.timeOrigin+performance.now(),l=Math.round(1e6*l),(k(),ne)[_>>>3>>>0]=BigInt(l),0):28}var Kr=[],Pi=(l,f)=>{Kr.length=0;for(var _;_=(k(),J)[l++>>>0];){var b=_!=105;f+=(b&=_!=112)&&f%8?4:0,Kr.push(_==112?(k(),se)[f>>>2>>>0]:_==106?(k(),ne)[f>>>3>>>0]:_==105?(k(),N)[f>>>2>>>0]:(k(),le)[f>>>3>>>0]),f+=b?8:4}return Kr};function Ku(l,f,_){return l>>>=0,f=Pi(f>>>0,_>>>0),aa[l](...f)}function Zu(l,f,_){return l>>>=0,f=Pi(f>>>0,_>>>0),aa[l](...f)}var Yu=()=>{};function Qu(l,f){return M(Ke(l>>>0,f>>>0))}var Xu=()=>{throw ye+=1,"unwind"};function Ju(){return 4294901760}var el=()=>navigator.hardwareConcurrency,hr={},Wt=l=>{var f;return(f=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(l))?+f[1]:(f=/:(\d+):\d+(?:\)|$)/.exec(l))?2147483648|+f[1]:0},Wi=l=>{for(var f of l)(l=Wt(f))&&(hr[l]=f)};function Cn(){var l=Error().stack.toString().split(`
`);return l[0]=="Error"&&l.shift(),Wi(l),hr.sd=Wt(l[3]),hr.Ud=l,hr.sd}function Zr(l){if(!(l=hr[l>>>0]))return 0;var f;if(f=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(l))l=f[1];else if(f=/^\s+at (.*) \(.*\)$/.exec(l))l=f[1];else{if(!(f=/^(.+?)@/.exec(l)))return 0;l=f[1]}Ot(Zr.td??0),f=xt(l)+1;var _=Qr(f);return _&&ft(l,_,f),Zr.td=_,Zr.td}function tl(l){l>>>=0;var f=(k(),J).length;if(l<=f||4294901760<l)return!1;for(var _=1;4>=_;_*=2){var b=f*(1+.2/_);b=Math.min(b,l+100663296);e:{b=(Math.min(4294901760,65536*Math.ceil(Math.max(l,b)/65536))-nr.buffer.byteLength+65535)/65536|0;try{nr.grow(b),re();var C=1;break e}catch{}C=void 0}if(C)return!0}return!1}function An(l,f,_){if(l>>>=0,f>>>=0,hr.sd==l)var b=hr.Ud;else(b=Error().stack.toString().split(`
`))[0]=="Error"&&b.shift(),Wi(b);for(var C=3;b[C]&&Wt(b[C])!=l;)++C;for(l=0;l<_&&b[l+C];++l)(k(),N)[f+4*l>>>2>>>0]=Wt(b[l+C]);return l}var Gi,qi={},At=()=>{var b;if(!Gi){var l,f={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(((b=globalThis.navigator)==null?void 0:b.language)??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(l in qi)qi[l]===void 0?delete f[l]:f[l]=qi[l];var _=[];for(l in f)_.push(`${l}=${f[l]}`);Gi=_}return Gi};function mr(l,f){if(i)return ze(19,1,l,f);l>>>=0,f>>>=0;var _,b=0,C=0;for(_ of At()){var R=f+b;(k(),se)[l+C>>>2>>>0]=R,b+=ft(_,R,1/0)+1,C+=4}return 0}function lt(l,f){if(i)return ze(20,1,l,f);l>>>=0,f>>>=0;var _=At();for(var b of((k(),se)[l>>>2>>>0]=_.length,l=0,_))l+=xt(b)+1;return(k(),se)[f>>>2>>>0]=l,0}function Vi(l){return i?ze(21,1,l):52}function Gt(l,f,_,b,C){return i?ze(22,1,l,f,_,b,C):52}function Yr(l,f,_,b){return i?ze(23,1,l,f,_,b):52}function gr(l,f,_,b){return i?ze(24,1,l,f,_,b):70}var fe=[null,[],[]];function On(l,f,_,b){if(i)return ze(25,1,l,f,_,b);f>>>=0,_>>>=0,b>>>=0;for(var C=0,R=0;R<_;R++){var P=(k(),se)[f>>>2>>>0],H=(k(),se)[f+4>>>2>>>0];f+=8;for(var ee=0;ee<H;ee++){var ae=l,xe=(k(),J)[P+ee>>>0],Re=fe[ae];xe===0||xe===10?((ae===1?B:M)(ci(Re)),Re.length=0):Re.push(xe)}C+=H}return(k(),se)[b>>>2>>>0]=C,0}function zn(l){return l>>>0}i||(function(){for(var l=t.numThreads-1;l--;)Vt();Ye.push(async()=>{var f=(async function(){if(!i)return Promise.all(ot.map(ai))})();wt++,await f,--wt==0&&Pt&&(f=Pt,Pt=null,f())})})(),i||(nr=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),re()),t.wasmBinary&&(g=t.wasmBinary),t.stackSave=()=>Ie(),t.stackRestore=l=>Ee(l),t.stackAlloc=l=>Rn(l),t.setValue=function(l,f,_="i8"){switch(_.endsWith("*")&&(_="*"),_){case"i1":case"i8":(k(),j)[l>>>0]=f;break;case"i16":(k(),Q)[l>>>1>>>0]=f;break;case"i32":(k(),N)[l>>>2>>>0]=f;break;case"i64":(k(),ne)[l>>>3>>>0]=BigInt(f);break;case"float":(k(),ue)[l>>>2>>>0]=f;break;case"double":(k(),le)[l>>>3>>>0]=f;break;case"*":(k(),se)[l>>>2>>>0]=f;break;default:Z(`invalid type for setValue: ${_}`)}},t.getValue=function(l,f="i8"){switch(f.endsWith("*")&&(f="*"),f){case"i1":case"i8":return(k(),j)[l>>>0];case"i16":return(k(),Q)[l>>>1>>>0];case"i32":return(k(),N)[l>>>2>>>0];case"i64":return(k(),ne)[l>>>3>>>0];case"float":return(k(),ue)[l>>>2>>>0];case"double":return(k(),le)[l>>>3>>>0];case"*":return(k(),se)[l>>>2>>>0];default:Z(`invalid type for getValue: ${f}`)}},t.UTF8ToString=Ke,t.stringToUTF8=ft,t.lengthBytesUTF8=xt;var Fi,Tt,Bn,Ot,Qr,Hi,qa,Va,ji,Ki,Fa,Ha,Oe,Er,ja,Ee,Rn,Ie,Ka,Zi,Za,Ya,Qa,Yi,Xa,Ja,es,ts,rs,ns,is,as,Mn,Nn,Qi,Xi,Ji,ea,ta,ra,na,ss,ia,os,us,ls,ds,ps,cs,fs,hs,ms,gs,ys,ws,bs,vs,_s,$s,xs,Ts,Ss,Es,ks,Is,Ht,rl=[ke,be,ui,fi,hi,mi,gi,yi,wi,bi,vi,_i,$i,xi,Ti,Si,Di,Ui,Li,mr,lt,Vi,Gt,Yr,gr,On],aa={1124124:(l,f,_,b,C)=>{if(t===void 0||!t.jd)return 1;if((l=Ke(Number(l>>>0))).startsWith("./")&&(l=l.substring(2)),!(l=t.jd.get(l)))return 2;if(f=Number(f>>>0),_=Number(_>>>0),b=Number(b>>>0),f+_>l.byteLength)return 3;try{let R=l.subarray(f,f+_);switch(C){case 0:(k(),J).set(R,b>>>0);break;case 1:t.ae?t.ae(b,R):t.Td(b,R);break;default:return 4}return 0}catch{return 4}},1124948:()=>typeof navigator<"u"&&navigator.de?1:0,1125020:(l,f,_)=>{t.Dd(l,(k(),J).subarray(f>>>0,f+_>>>0))},1125084:()=>t.ce(),1125126:l=>{t.Cd(l)},1125163:()=>{t.Md()},1125194:()=>{t.Nd()},1125223:()=>{t.Rd()},1125248:l=>t.Ld(l),1125281:l=>t.Pd(l),1125313:(l,f,_)=>{t.rd(Number(l),Number(f),Number(_),!0)},1125376:(l,f,_)=>{t.rd(Number(l),Number(f),Number(_))},1125433:()=>typeof wasmOffsetConverter<"u",1125490:l=>{t.ic("Abs",l,void 0)},1125541:l=>{t.ic("Neg",l,void 0)},1125592:l=>{t.ic("Floor",l,void 0)},1125645:l=>{t.ic("Ceil",l,void 0)},1125697:l=>{t.ic("Reciprocal",l,void 0)},1125755:l=>{t.ic("Sqrt",l,void 0)},1125807:l=>{t.ic("Exp",l,void 0)},1125858:l=>{t.ic("Erf",l,void 0)},1125909:l=>{t.ic("Sigmoid",l,void 0)},1125964:(l,f,_)=>{t.ic("HardSigmoid",l,{alpha:f,beta:_})},1126043:l=>{t.ic("HardSwish",l,void 0)},1126100:l=>{t.ic("Log",l,void 0)},1126151:l=>{t.ic("Sin",l,void 0)},1126202:l=>{t.ic("Cos",l,void 0)},1126253:l=>{t.ic("Tan",l,void 0)},1126304:l=>{t.ic("Asin",l,void 0)},1126356:l=>{t.ic("Acos",l,void 0)},1126408:l=>{t.ic("Atan",l,void 0)},1126460:l=>{t.ic("Sinh",l,void 0)},1126512:l=>{t.ic("Cosh",l,void 0)},1126564:l=>{t.ic("Asinh",l,void 0)},1126617:l=>{t.ic("Acosh",l,void 0)},1126670:l=>{t.ic("Atanh",l,void 0)},1126723:l=>{t.ic("Tanh",l,void 0)},1126775:l=>{t.ic("Not",l,void 0)},1126826:(l,f,_)=>{t.ic("Clip",l,{min:f,max:_})},1126895:l=>{t.ic("Clip",l,void 0)},1126947:(l,f)=>{t.ic("Elu",l,{alpha:f})},1127005:l=>{t.ic("Gelu",l,void 0)},1127057:l=>{t.ic("Relu",l,void 0)},1127109:(l,f)=>{t.ic("LeakyRelu",l,{alpha:f})},1127173:(l,f)=>{t.ic("ThresholdedRelu",l,{alpha:f})},1127243:(l,f)=>{t.ic("Cast",l,{to:f})},1127301:l=>{t.ic("Add",l,void 0)},1127352:l=>{t.ic("Sub",l,void 0)},1127403:l=>{t.ic("Mul",l,void 0)},1127454:l=>{t.ic("Div",l,void 0)},1127505:l=>{t.ic("Pow",l,void 0)},1127556:l=>{t.ic("Equal",l,void 0)},1127609:l=>{t.ic("Greater",l,void 0)},1127664:l=>{t.ic("GreaterOrEqual",l,void 0)},1127726:l=>{t.ic("Less",l,void 0)},1127778:l=>{t.ic("LessOrEqual",l,void 0)},1127837:(l,f,_,b,C)=>{t.ic("ReduceMean",l,{keepDims:!!f,noopWithEmptyAxes:!!_,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1128012:(l,f,_,b,C)=>{t.ic("ReduceMax",l,{keepDims:!!f,noopWithEmptyAxes:!!_,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1128186:(l,f,_,b,C)=>{t.ic("ReduceMin",l,{keepDims:!!f,noopWithEmptyAxes:!!_,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1128360:(l,f,_,b,C)=>{t.ic("ReduceProd",l,{keepDims:!!f,noopWithEmptyAxes:!!_,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1128535:(l,f,_,b,C)=>{t.ic("ReduceSum",l,{keepDims:!!f,noopWithEmptyAxes:!!_,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1128709:(l,f,_,b,C)=>{t.ic("ReduceL1",l,{keepDims:!!f,noopWithEmptyAxes:!!_,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1128882:(l,f,_,b,C)=>{t.ic("ReduceL2",l,{keepDims:!!f,noopWithEmptyAxes:!!_,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1129055:(l,f,_,b,C)=>{t.ic("ReduceLogSum",l,{keepDims:!!f,noopWithEmptyAxes:!!_,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1129232:(l,f,_,b,C)=>{t.ic("ReduceSumSquare",l,{keepDims:!!f,noopWithEmptyAxes:!!_,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1129412:(l,f,_,b,C)=>{t.ic("ReduceLogSumExp",l,{keepDims:!!f,noopWithEmptyAxes:!!_,axes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1129592:l=>{t.ic("Where",l,void 0)},1129645:(l,f,_)=>{t.ic("Transpose",l,{perm:f?Array.from((k(),N).subarray(Number(f)>>>0,Number(_)>>>0)):[]})},1129769:(l,f,_,b)=>{t.ic("DepthToSpace",l,{blocksize:f,mode:Ke(_),format:b?"NHWC":"NCHW"})},1129902:(l,f,_,b)=>{t.ic("DepthToSpace",l,{blocksize:f,mode:Ke(_),format:b?"NHWC":"NCHW"})},1130035:(l,f,_,b)=>{t.ic("DFT",l,{axis:f,inverse:_,onesided:b})},1130127:(l,f,_,b,C,R,P,H,ee,ae,xe,Re,Ve,Fe,jt)=>{t.ic("ConvTranspose",l,{format:ee?"NHWC":"NCHW",autoPad:f,dilations:[_],group:b,kernelShape:[C],pads:[R,P],strides:[H],wIsConst:()=>!!(k(),j)[ae>>>0],outputPadding:xe?Array.from((k(),N).subarray(Number(xe)>>>0,Number(Re)>>>0)):[],outputShape:Ve?Array.from((k(),N).subarray(Number(Ve)>>>0,Number(Fe)>>>0)):[],activation:Ke(jt)})},1130560:(l,f,_,b,C,R,P,H,ee,ae,xe,Re,Ve,Fe)=>{t.ic("ConvTranspose",l,{format:H?"NHWC":"NCHW",autoPad:f,dilations:Array.from((k(),N).subarray(Number(_)>>>0,(Number(_)>>>0)+2>>>0)),group:b,kernelShape:Array.from((k(),N).subarray(Number(C)>>>0,(Number(C)>>>0)+2>>>0)),pads:Array.from((k(),N).subarray(Number(R)>>>0,(Number(R)>>>0)+4>>>0)),strides:Array.from((k(),N).subarray(Number(P)>>>0,(Number(P)>>>0)+2>>>0)),wIsConst:()=>!!(k(),j)[ee>>>0],outputPadding:ae?Array.from((k(),N).subarray(Number(ae)>>>0,Number(xe)>>>0)):[],outputShape:Re?Array.from((k(),N).subarray(Number(Re)>>>0,Number(Ve)>>>0)):[],activation:Ke(Fe)})},1131221:(l,f,_,b,C,R,P,H,ee,ae,xe,Re,Ve,Fe,jt)=>{t.ic("ConvTranspose",l,{format:ee?"NHWC":"NCHW",autoPad:f,dilations:[_],group:b,kernelShape:[C],pads:[R,P],strides:[H],wIsConst:()=>!!(k(),j)[ae>>>0],outputPadding:xe?Array.from((k(),N).subarray(Number(xe)>>>0,Number(Re)>>>0)):[],outputShape:Ve?Array.from((k(),N).subarray(Number(Ve)>>>0,Number(Fe)>>>0)):[],activation:Ke(jt)})},1131654:(l,f,_,b,C,R,P,H,ee,ae,xe,Re,Ve,Fe)=>{t.ic("ConvTranspose",l,{format:H?"NHWC":"NCHW",autoPad:f,dilations:Array.from((k(),N).subarray(Number(_)>>>0,(Number(_)>>>0)+2>>>0)),group:b,kernelShape:Array.from((k(),N).subarray(Number(C)>>>0,(Number(C)>>>0)+2>>>0)),pads:Array.from((k(),N).subarray(Number(R)>>>0,(Number(R)>>>0)+4>>>0)),strides:Array.from((k(),N).subarray(Number(P)>>>0,(Number(P)>>>0)+2>>>0)),wIsConst:()=>!!(k(),j)[ee>>>0],outputPadding:ae?Array.from((k(),N).subarray(Number(ae)>>>0,Number(xe)>>>0)):[],outputShape:Re?Array.from((k(),N).subarray(Number(Re)>>>0,Number(Ve)>>>0)):[],activation:Ke(Fe)})},1132315:(l,f)=>{t.ic("GlobalAveragePool",l,{format:f?"NHWC":"NCHW"})},1132406:(l,f,_,b,C,R,P,H,ee,ae,xe,Re,Ve,Fe)=>{t.ic("AveragePool",l,{format:Fe?"NHWC":"NCHW",auto_pad:f,ceil_mode:_,count_include_pad:b,storage_order:C,dilations:R?Array.from((k(),N).subarray(Number(R)>>>0,Number(P)>>>0)):[],kernel_shape:H?Array.from((k(),N).subarray(Number(H)>>>0,Number(ee)>>>0)):[],pads:ae?Array.from((k(),N).subarray(Number(ae)>>>0,Number(xe)>>>0)):[],strides:Re?Array.from((k(),N).subarray(Number(Re)>>>0,Number(Ve)>>>0)):[]})},1132885:(l,f)=>{t.ic("GlobalAveragePool",l,{format:f?"NHWC":"NCHW"})},1132976:(l,f,_,b,C,R,P,H,ee,ae,xe,Re,Ve,Fe)=>{t.ic("AveragePool",l,{format:Fe?"NHWC":"NCHW",auto_pad:f,ceil_mode:_,count_include_pad:b,storage_order:C,dilations:R?Array.from((k(),N).subarray(Number(R)>>>0,Number(P)>>>0)):[],kernel_shape:H?Array.from((k(),N).subarray(Number(H)>>>0,Number(ee)>>>0)):[],pads:ae?Array.from((k(),N).subarray(Number(ae)>>>0,Number(xe)>>>0)):[],strides:Re?Array.from((k(),N).subarray(Number(Re)>>>0,Number(Ve)>>>0)):[]})},1133455:(l,f)=>{t.ic("GlobalMaxPool",l,{format:f?"NHWC":"NCHW"})},1133542:(l,f,_,b,C,R,P,H,ee,ae,xe,Re,Ve,Fe)=>{t.ic("MaxPool",l,{format:Fe?"NHWC":"NCHW",auto_pad:f,ceil_mode:_,count_include_pad:b,storage_order:C,dilations:R?Array.from((k(),N).subarray(Number(R)>>>0,Number(P)>>>0)):[],kernel_shape:H?Array.from((k(),N).subarray(Number(H)>>>0,Number(ee)>>>0)):[],pads:ae?Array.from((k(),N).subarray(Number(ae)>>>0,Number(xe)>>>0)):[],strides:Re?Array.from((k(),N).subarray(Number(Re)>>>0,Number(Ve)>>>0)):[]})},1134017:(l,f)=>{t.ic("GlobalMaxPool",l,{format:f?"NHWC":"NCHW"})},1134104:(l,f,_,b,C,R,P,H,ee,ae,xe,Re,Ve,Fe)=>{t.ic("MaxPool",l,{format:Fe?"NHWC":"NCHW",auto_pad:f,ceil_mode:_,count_include_pad:b,storage_order:C,dilations:R?Array.from((k(),N).subarray(Number(R)>>>0,Number(P)>>>0)):[],kernel_shape:H?Array.from((k(),N).subarray(Number(H)>>>0,Number(ee)>>>0)):[],pads:ae?Array.from((k(),N).subarray(Number(ae)>>>0,Number(xe)>>>0)):[],strides:Re?Array.from((k(),N).subarray(Number(Re)>>>0,Number(Ve)>>>0)):[]})},1134579:(l,f,_,b,C)=>{t.ic("Gemm",l,{alpha:f,beta:_,transA:b,transB:C})},1134683:l=>{t.ic("MatMul",l,void 0)},1134737:(l,f,_,b)=>{t.ic("ArgMax",l,{keepDims:!!f,selectLastIndex:!!_,axis:b})},1134845:(l,f,_,b)=>{t.ic("ArgMin",l,{keepDims:!!f,selectLastIndex:!!_,axis:b})},1134953:(l,f)=>{t.ic("Softmax",l,{axis:f})},1135016:(l,f)=>{t.ic("Concat",l,{axis:f})},1135076:(l,f,_,b,C)=>{t.ic("Split",l,{axis:f,numOutputs:_,splitSizes:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1135232:l=>{t.ic("Expand",l,void 0)},1135286:(l,f)=>{t.ic("Gather",l,{axis:Number(f)})},1135357:(l,f)=>{t.ic("GatherElements",l,{axis:Number(f)})},1135436:(l,f)=>{t.ic("GatherND",l,{batch_dims:Number(f)})},1135515:(l,f,_,b,C,R,P,H,ee,ae,xe)=>{t.ic("Resize",l,{antialias:f,axes:_?Array.from((k(),N).subarray(Number(_)>>>0,Number(b)>>>0)):[],coordinateTransformMode:Ke(C),cubicCoeffA:R,excludeOutside:P,extrapolationValue:H,keepAspectRatioPolicy:Ke(ee),mode:Ke(ae),nearestMode:Ke(xe)})},1135877:(l,f,_,b,C,R,P)=>{t.ic("Slice",l,{starts:f?Array.from((k(),N).subarray(Number(f)>>>0,Number(_)>>>0)):[],ends:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[],axes:R?Array.from((k(),N).subarray(Number(R)>>>0,Number(P)>>>0)):[]})},1136141:l=>{t.ic("Tile",l,void 0)},1136193:(l,f,_)=>{t.ic("InstanceNormalization",l,{epsilon:f,format:_?"NHWC":"NCHW"})},1136307:(l,f,_)=>{t.ic("InstanceNormalization",l,{epsilon:f,format:_?"NHWC":"NCHW"})},1136421:l=>{t.ic("Range",l,void 0)},1136474:(l,f)=>{t.ic("Einsum",l,{equation:Ke(f)})},1136555:(l,f,_,b,C)=>{t.ic("Pad",l,{mode:f,value:_,pads:b?Array.from((k(),N).subarray(Number(b)>>>0,Number(C)>>>0)):[]})},1136698:(l,f,_,b,C,R)=>{t.ic("BatchNormalization",l,{epsilon:f,momentum:_,spatial:!!C,trainingMode:!!b,format:R?"NHWC":"NCHW"})},1136867:(l,f,_,b,C,R)=>{t.ic("BatchNormalization",l,{epsilon:f,momentum:_,spatial:!!C,trainingMode:!!b,format:R?"NHWC":"NCHW"})},1137036:(l,f,_)=>{t.ic("CumSum",l,{exclusive:Number(f),reverse:Number(_)})},1137133:(l,f,_)=>{t.ic("DequantizeLinear",l,{axis:f,blockSize:_})},1137223:(l,f,_,b,C)=>{t.ic("GridSample",l,{align_corners:f,mode:Ke(_),padding_mode:Ke(b),format:C?"NHWC":"NCHW"})},1137393:(l,f,_,b,C)=>{t.ic("GridSample",l,{align_corners:f,mode:Ke(_),padding_mode:Ke(b),format:C?"NHWC":"NCHW"})},1137563:(l,f)=>{t.ic("ScatterND",l,{reduction:Ke(f)})},1137648:(l,f,_,b,C,R,P,H,ee)=>{t.ic("Attention",l,{numHeads:f,isUnidirectional:_,maskFilterValue:b,scale:C,doRotary:R,qkvHiddenSizes:P?Array.from((k(),N).subarray(Number(H)>>>0,Number(H)+P>>>0)):[],pastPresentShareBuffer:!!ee})},1137920:l=>{t.ic("BiasAdd",l,void 0)},1137975:l=>{t.ic("BiasSplitGelu",l,void 0)},1138036:l=>{t.ic("FastGelu",l,void 0)},1138092:(l,f,_,b,C,R,P,H,ee,ae,xe,Re,Ve,Fe,jt,Pn)=>{t.ic("Conv",l,{format:Re?"NHWC":"NCHW",auto_pad:f,dilations:_?Array.from((k(),N).subarray(Number(_)>>>0,Number(b)>>>0)):[],group:C,kernel_shape:R?Array.from((k(),N).subarray(Number(R)>>>0,Number(P)>>>0)):[],pads:H?Array.from((k(),N).subarray(Number(H)>>>0,Number(ee)>>>0)):[],strides:ae?Array.from((k(),N).subarray(Number(ae)>>>0,Number(xe)>>>0)):[],w_is_const:()=>!!(k(),j)[Number(Ve)>>>0],activation:Ke(Fe),activation_params:jt?Array.from((k(),ue).subarray(Number(jt)>>>0,Number(Pn)>>>0)):[]})},1138676:l=>{t.ic("Gelu",l,void 0)},1138728:(l,f,_,b,C,R,P,H,ee)=>{t.ic("GroupQueryAttention",l,{numHeads:f,kvNumHeads:_,scale:b,softcap:C,doRotary:R,rotaryInterleaved:P,smoothSoftmax:H,localWindowSize:ee})},1138945:(l,f,_,b)=>{t.ic("LayerNormalization",l,{axis:f,epsilon:_,simplified:!!b})},1139056:(l,f,_,b)=>{t.ic("LayerNormalization",l,{axis:f,epsilon:_,simplified:!!b})},1139167:(l,f,_,b,C,R)=>{t.ic("MatMulNBits",l,{k:f,n:_,accuracyLevel:b,bits:C,blockSize:R})},1139294:(l,f,_,b,C,R)=>{t.ic("MultiHeadAttention",l,{numHeads:f,isUnidirectional:_,maskFilterValue:b,scale:C,doRotary:R})},1139453:(l,f)=>{t.ic("QuickGelu",l,{alpha:f})},1139517:(l,f,_,b,C)=>{t.ic("RotaryEmbedding",l,{interleaved:!!f,numHeads:_,rotaryEmbeddingDim:b,scale:C})},1139656:(l,f,_)=>{t.ic("SkipLayerNormalization",l,{epsilon:f,simplified:!!_})},1139758:(l,f,_)=>{t.ic("SkipLayerNormalization",l,{epsilon:f,simplified:!!_})},1139860:(l,f,_,b)=>{t.ic("GatherBlockQuantized",l,{gatherAxis:f,quantizeAxis:_,blockSize:b})},1139981:l=>{t.Qd(l)},1140015:(l,f)=>t.Sd(Number(l),Number(f),t.hd.Vd,t.hd.errors)};function nl(l,f,_){return zi(async()=>{await t.Od(Number(l),Number(f),Number(_))})}function il(){return typeof wasmOffsetConverter<"u"}function al(l,f,_,b){var C=Ie();try{return Mn(l,f,_,b)}catch(R){if(Ee(C),R!==R+0)throw R;Oe(1,0)}}function Cs(l,f,_){var b=Ie();try{return is(l,f,_)}catch(C){if(Ee(b),C!==C+0)throw C;Oe(1,0)}}function As(l){var f=Ie();try{rs(l)}catch(_){if(Ee(f),_!==_+0)throw _;Oe(1,0)}}function Os(l,f){var _=Ie();try{return Yi(l,f)}catch(b){if(Ee(_),b!==b+0)throw b;Oe(1,0)}}function sa(l,f,_){var b=Ie();try{Qa(l,f,_)}catch(C){if(Ee(b),C!==C+0)throw C;Oe(1,0)}}function Dn(l,f,_,b){var C=Ie();try{return ea(l,f,_,b)}catch(R){if(Ee(C),R!==R+0)throw R;Oe(1,0)}}function St(l,f){var _=Ie();try{Nn(l,f)}catch(b){if(Ee(_),b!==b+0)throw b;Oe(1,0)}}function yr(l,f,_,b,C,R,P){var H=Ie();try{return as(l,f,_,b,C,R,P)}catch(ee){if(Ee(H),ee!==ee+0)throw ee;Oe(1,0)}}function zs(l,f,_,b,C,R){var P=Ie();try{Xa(l,f,_,b,C,R)}catch(H){if(Ee(P),H!==H+0)throw H;Oe(1,0)}}function Bs(l,f,_,b){var C=Ie();try{es(l,f,_,b)}catch(R){if(Ee(C),R!==R+0)throw R;Oe(1,0)}}function Rs(l,f,_,b,C){var R=Ie();try{ns(l,f,_,b,C)}catch(P){if(Ee(R),P!==P+0)throw P;Oe(1,0)}}function Ms(l,f,_,b,C,R,P){var H=Ie();try{Xi(l,f,_,b,C,R,P)}catch(ee){if(Ee(H),ee!==ee+0)throw ee;Oe(1,0)}}function Ns(l,f,_,b,C,R,P){var H=Ie();try{Ji(l,f,_,b,C,R,P)}catch(ee){if(Ee(H),ee!==ee+0)throw ee;Oe(1,0)}}function Ds(l,f,_,b,C,R,P,H){var ee=Ie();try{ss(l,f,_,b,C,R,P,H)}catch(ae){if(Ee(ee),ae!==ae+0)throw ae;Oe(1,0)}}function Us(l,f,_,b,C){var R=Ie();try{return Qi(l,f,_,b,C)}catch(P){if(Ee(R),P!==P+0)throw P;Oe(1,0)}}function Ls(l,f,_){var b=Ie();try{return ts(l,f,_)}catch(C){if(Ee(b),C!==C+0)throw C;Oe(1,0)}}function Ps(l,f,_,b,C,R,P,H){var ee=Ie();try{ia(l,f,_,b,C,R,P,H)}catch(ae){if(Ee(ee),ae!==ae+0)throw ae;Oe(1,0)}}function Ws(l,f,_,b,C,R,P,H,ee,ae,xe,Re){var Ve=Ie();try{ta(l,f,_,b,C,R,P,H,ee,ae,xe,Re)}catch(Fe){if(Ee(Ve),Fe!==Fe+0)throw Fe;Oe(1,0)}}function Gs(l,f,_){var b=Ie();try{return os(l,f,_)}catch(C){if(Ee(b),C!==C+0)throw C;return Oe(1,0),0n}}function oa(l,f,_,b,C,R,P,H,ee){var ae=Ie();try{Ja(l,f,_,b,C,R,P,H,ee)}catch(xe){if(Ee(ae),xe!==xe+0)throw xe;Oe(1,0)}}function ua(l){var f=Ie();try{return us(l)}catch(_){if(Ee(f),_!==_+0)throw _;Oe(1,0)}}function la(l,f){var _=Ie();try{return xs(l,f)}catch(b){if(Ee(_),b!==b+0)throw b;return Oe(1,0),0n}}function da(l,f,_,b){var C=Ie();try{return ls(l,f,_,b)}catch(R){if(Ee(C),R!==R+0)throw R;Oe(1,0)}}function Xr(l,f,_,b,C,R,P){var H=Ie();try{Ts(l,f,_,b,C,R,P)}catch(ee){if(Ee(H),ee!==ee+0)throw ee;Oe(1,0)}}function pa(l){var f=Ie();try{return ds(l)}catch(_){if(Ee(f),_!==_+0)throw _;return Oe(1,0),0n}}function qs(l,f,_,b,C){var R=Ie();try{return gs(l,f,_,b,C)}catch(P){if(Ee(R),P!==P+0)throw P;Oe(1,0)}}function ca(l,f,_,b,C,R){var P=Ie();try{return ys(l,f,_,b,C,R)}catch(H){if(Ee(P),H!==H+0)throw H;Oe(1,0)}}function Vs(l,f,_,b,C,R){var P=Ie();try{return ra(l,f,_,b,C,R)}catch(H){if(Ee(P),H!==H+0)throw H;Oe(1,0)}}function Fs(l,f,_,b,C,R){var P=Ie();try{return ws(l,f,_,b,C,R)}catch(H){if(Ee(P),H!==H+0)throw H;Oe(1,0)}}function Hs(l,f,_,b,C,R,P,H){var ee=Ie();try{return na(l,f,_,b,C,R,P,H)}catch(ae){if(Ee(ee),ae!==ae+0)throw ae;Oe(1,0)}}function fa(l,f,_,b,C){var R=Ie();try{return bs(l,f,_,b,C)}catch(P){if(Ee(R),P!==P+0)throw P;return Oe(1,0),0n}}function js(l,f,_,b){var C=Ie();try{return vs(l,f,_,b)}catch(R){if(Ee(C),R!==R+0)throw R;Oe(1,0)}}function Ks(l,f,_,b){var C=Ie();try{return _s(l,f,_,b)}catch(R){if(Ee(C),R!==R+0)throw R;Oe(1,0)}}function ha(l,f,_,b,C,R,P,H,ee,ae,xe,Re){var Ve=Ie();try{return $s(l,f,_,b,C,R,P,H,ee,ae,xe,Re)}catch(Fe){if(Ee(Ve),Fe!==Fe+0)throw Fe;Oe(1,0)}}function Ce(l,f,_,b,C,R,P,H,ee,ae,xe){var Re=Ie();try{hs(l,f,_,b,C,R,P,H,ee,ae,xe)}catch(Ve){if(Ee(Re),Ve!==Ve+0)throw Ve;Oe(1,0)}}function Jr(l,f,_,b,C,R,P,H,ee,ae,xe,Re,Ve,Fe,jt,Pn){var Ys=Ie();try{ms(l,f,_,b,C,R,P,H,ee,ae,xe,Re,Ve,Fe,jt,Pn)}catch(Wn){if(Ee(Ys),Wn!==Wn+0)throw Wn;Oe(1,0)}}function Zs(l,f,_){var b=Ie();try{return ps(l,f,_)}catch(C){if(Ee(b),C!==C+0)throw C;Oe(1,0)}}function me(l,f,_){var b=Ie();try{return cs(l,f,_)}catch(C){if(Ee(b),C!==C+0)throw C;Oe(1,0)}}function Un(l,f,_,b){var C=Ie();try{fs(l,f,_,b)}catch(R){if(Ee(C),R!==R+0)throw R;Oe(1,0)}}function he(){if(0<wt)Pt=he;else if(i)E==null||E(t),oe();else{for(var l=Ye;0<l.length;)l.shift()(t);0<wt?Pt=he:(t.calledRun=!0,D||(oe(),E==null||E(t)))}}return i||(Ht=await ve(),he()),t.PTR_SIZE=4,W?t:new Promise((l,f)=>{E=l,A=f})}var gy,pf,A_=Y(()=>{"use strict";var e,t;gy=df,pf=(t=(e=globalThis.self)==null?void 0:e.name)==null?void 0:t.startsWith("em-pthread"),pf&&df()}),Ll,Pd,cf,Bt,yy,io,ff,hf,Pl,mf,Wl,wy,Gl,by,Cp=Y(()=>{"use strict";Ip(),Ll=typeof location>"u"?void 0:location.origin,Pd=import.meta.url>"file:"&&import.meta.url<"file;",cf=()=>{if(Pd){let e=URL;return new URL(new e("ort.bundle.min.mjs",import.meta.url).href,Ll).href}return import.meta.url},Bt=cf(),yy=()=>{if(Bt&&!Bt.startsWith("blob:"))return Bt.substring(0,Bt.lastIndexOf("/")+1)},io=(e,t)=>{try{let r=t??Bt;return(r?new URL(e,r):new URL(e)).origin===Ll}catch{return!1}},ff=(e,t)=>{let r=t??Bt;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},hf=(e,t)=>`${t??"./"}${e}`,Pl=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},mf=async e=>(await import(e)).default,Wl=(C_(),Pa(fy)).default,wy=async()=>{if(!Bt)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(io(Bt))return[void 0,Wl()];let e=await Pl(Bt);return[e,Wl(e)]},Gl=(A_(),Pa(my)).default,by=async(e,t,r,n)=>{let i=Gl&&!(e||t);if(i)if(Bt)i=io(Bt)||n&&!r;else if(n&&!r)i=!0;else throw new Error("cannot determine the script source URL.");if(i)return[void 0,Gl];{let a="ort-wasm-simd-threaded.jsep.mjs",s=e??ff(a,t),o=r&&s&&!io(s,t),u=o?await Pl(s):s??hf(a,t);return[o?u:void 0,await mf(u)]}}}),ql,ao,$a,Vl,gf,yf,wf,Ap,He,En=Y(()=>{"use strict";Cp(),ao=!1,$a=!1,Vl=!1,gf=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},yf=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},wf=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},Ap=async e=>{if(ao)return Promise.resolve();if($a)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(Vl)throw new Error("previous call to 'initializeWebAssembly()' failed.");$a=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!wf())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!yf())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let n=gf();r>1&&!n&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let i=e.wasmPaths,a=typeof i=="string"?i:void 0,s=i==null?void 0:i.mjs,o=(s==null?void 0:s.href)??s,u=i==null?void 0:i.wasm,c=(u==null?void 0:u.href)??u,h=e.wasmBinary,[m,g]=await by(o,a,r>1,!!h||!!c),v=!1,$=[];if(t>0&&$.push(new Promise(E=>{setTimeout(()=>{v=!0,E()},t)})),$.push(new Promise((E,A)=>{let T={numThreads:r};if(h)T.wasmBinary=h,T.locateFile=x=>x;else if(c||a)T.locateFile=x=>c??a+x;else if(o&&o.indexOf("blob:")!==0)T.locateFile=x=>new URL(x,o).href;else if(m){let x=yy();x&&(T.locateFile=O=>x+O)}g(T).then(x=>{$a=!1,ao=!0,ql=x,E(),m&&URL.revokeObjectURL(m)},x=>{$a=!1,Vl=!0,A(x)})})),await Promise.race($),v)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},He=()=>{if(ao&&ql)return ql;throw new Error("WebAssembly is not initialized yet.")}}),Jt,Io,We,Op=Y(()=>{"use strict";En(),Jt=(e,t)=>{let r=He(),n=r.lengthBytesUTF8(e)+1,i=r._malloc(n);return r.stringToUTF8(e,i,n),t.push(i),i},Io=(e,t,r,n)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([i,a])=>{let s=t?t+i:i;if(typeof a=="object")Io(a,s+".",r,n);else if(typeof a=="string"||typeof a=="number")n(s,a.toString());else if(typeof a=="boolean")n(s,a?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof a}`)})},We=e=>{let t=He(),r=t.stackSave();try{let n=t.PTR_SIZE,i=t.stackAlloc(2*n);t._OrtGetLastError(i,i+n);let a=Number(t.getValue(i,n===4?"i32":"i64")),s=t.getValue(i+n,"*"),o=s?t.UTF8ToString(s):"";throw new Error(`${e} ERROR_CODE: ${a}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(r)}}}),vy,O_=Y(()=>{"use strict";En(),Op(),vy=(e,t)=>{let r=He(),n=0,i=[],a=e||{};try{if((e==null?void 0:e.logSeverityLevel)===void 0)a.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if((e==null?void 0:e.logVerbosityLevel)===void 0)a.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);(e==null?void 0:e.terminate)===void 0&&(a.terminate=!1);let s=0;(e==null?void 0:e.tag)!==void 0&&(s=Jt(e.tag,i)),n=r._OrtCreateRunOptions(a.logSeverityLevel,a.logVerbosityLevel,!!a.terminate,s),n===0&&We("Can't create run options."),(e==null?void 0:e.extra)!==void 0&&Io(e.extra,"",new WeakSet,(o,u)=>{let c=Jt(o,i),h=Jt(u,i);r._OrtAddRunConfigEntry(n,c,h)!==0&&We(`Can't set a run config entry: ${o} - ${u}.`)});for(let o of t)r._OrtRunOptionsAddActiveLoraAdapter(n,o)!==0&&We("Can't add an active LoRA adapter.");return[n,i]}catch(s){throw n!==0&&r._OrtReleaseRunOptions(n),i.forEach(o=>r._free(o)),s}}}),bf,vf,_f,an,$f,_y,z_=Y(()=>{"use strict";En(),Op(),bf=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},vf=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},_f=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},an=(e,t,r,n)=>{let i=Jt(t,n),a=Jt(r,n);He()._OrtAddSessionConfigEntry(e,i,a)!==0&&We(`Can't set a session config entry: ${t} - ${r}.`)},$f=async(e,t,r)=>{let n=t.executionProviders;for(let i of n){let a=typeof i=="string"?i:i.name,s=[],o;switch(a){case"webnn":if(a="WEBNN",an(e,"session.disable_quant_qdq","1",r),an(e,"session.disable_qdq_constant_folding","1",r),typeof i!="string"){let g=i==null?void 0:i.deviceType;g&&an(e,"deviceType",g,r)}break;case"webgpu":if(a="JS",typeof i!="string"){let g=i;if(g!=null&&g.preferredLayout){if(g.preferredLayout!=="NCHW"&&g.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${g.preferredLayout}`);an(e,"preferredLayout",g.preferredLayout,r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${a}`)}let u=s.length,c=0,h=0;if(u>0){c=He()._malloc(u*He().PTR_SIZE),r.push(c),h=He()._malloc(u*He().PTR_SIZE),r.push(h);for(let g=0;g<u;g++)He().setValue(c+g*He().PTR_SIZE,s[g][0],"*"),He().setValue(h+g*He().PTR_SIZE,s[g][1],"*")}let m;if(o===void 0){let g=Jt(a,r);m=await He()._OrtAppendExecutionProvider(e,g,c,h,u)}m!==0&&We(`Can't append execution provider: ${a}.`)}},_y=async e=>{let t=He(),r=0,n=[],i=e||{};_f(i);try{let a=bf(i.graphOptimizationLevel??"all"),s=vf(i.executionMode??"sequential"),o=typeof i.logId=="string"?Jt(i.logId,n):0,u=i.logSeverityLevel??2;if(!Number.isInteger(u)||u<0||u>4)throw new Error(`log severity level is not valid: ${u}`);let c=i.logVerbosityLevel??0;if(!Number.isInteger(c)||c<0||c>4)throw new Error(`log verbosity level is not valid: ${c}`);let h=typeof i.optimizedModelFilePath=="string"?Jt(i.optimizedModelFilePath,n):0;if(r=t._OrtCreateSessionOptions(a,!!i.enableCpuMemArena,!!i.enableMemPattern,s,!!i.enableProfiling,0,o,u,c,h),r===0&&We("Can't create session options."),i.executionProviders&&await $f(r,i,n),i.enableGraphCapture!==void 0){if(typeof i.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${i.enableGraphCapture}`);an(r,"enableGraphCapture",i.enableGraphCapture.toString(),n)}if(i.freeDimensionOverrides)for(let[m,g]of Object.entries(i.freeDimensionOverrides)){if(typeof m!="string")throw new Error(`free dimension override name must be a string: ${m}`);if(typeof g!="number"||!Number.isInteger(g)||g<0)throw new Error(`free dimension override value must be a non-negative integer: ${g}`);let v=Jt(m,n);t._OrtAddFreeDimensionOverride(r,v,g)!==0&&We(`Can't set a free dimension override: ${m} - ${g}.`)}return i.extra!==void 0&&Io(i.extra,"",new WeakSet,(m,g)=>{an(r,m,g,n)}),[r,n]}catch(a){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&We("Can't release session options."),n.forEach(s=>t._free(s)),a}}}),mn,xr,gn,Do,Co,zp,Bp,Wd,ge=Y(()=>{"use strict";mn=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},xr=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},gn=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],n=typeof t=="number"?t:t.reduce((i,a)=>i*a,1);return r>0?Math.ceil(n*r):void 0},Do=e=>{switch(e){case"float16":return typeof Float16Array<"u"?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},Co=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},zp=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Bp=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Wd=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),Uo,Rp=Y(()=>{"use strict";Ip(),Uo=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),n=r?parseInt(r,10):0;if(n<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let i=t.body.getReader(),a;try{a=new ArrayBuffer(n)}catch(o){if(o instanceof RangeError){let u=Math.ceil(n/65536);a=new WebAssembly.Memory({initial:u,maximum:u}).buffer}else throw o}let s=0;for(;;){let{done:o,value:u}=await i.read();if(o)break;let c=u.byteLength;new Uint8Array(a,s,c).set(u),s+=c}return new Uint8Array(a,0,n)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),xf,Tf,Sf,Ef,Mp,kf,Ue,Sr=Y(()=>{"use strict";ge(),xf=["V","I","W","E","F"],Tf=(e,t)=>{console.log(`[${xf[e]},${new Date().toISOString()}]${t}`)},Mp=(e,t)=>{Sf=e,Ef=t},kf=(e,t)=>{let r=Co(e),n=Co(Sf);r>=n&&Tf(r,typeof t=="function"?t():t)},Ue=(...e)=>{Ef&&kf(...e)}}),If,Jn,F,Ao,$y,xy,Ty,$e=Y(()=>{"use strict";If=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},Jn=class{static calcShape(e,t,r=!1){let n=e.length,i=t.length;if(n===0)return t;if(i===0)return e;let a=Math.max(e.length,t.length),s=new Array(a);if(r){if(n<2||i<2)return;let o=If.calcMatMulShape([e[n-2],e[n-1]],[t[i-2],t[i-1]]);if(o===void 0)return;[s[a-2],s[a-1]]=o}for(let o=r?3:1;o<=a;o++){let u=n-o<0?1:e[n-o],c=i-o<0?1:t[i-o];if(u!==c&&u>1&&c>1)return;let h=Math.max(u,c);if(u&&c)s[a-o]=Math.max(u,c);else{if(h>1)return;s[a-o]=0}}return s}static isValidBroadcast(e,t){let r=e.length,n=t.length;if(r>n)return!1;for(let i=1;i<=r;i++)if(e[r-i]!==1&&e[r-i]!==t[n-i])return!1;return!0}},F=class bo{static size(t){return bo.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let n=t.length;if(n===0)return[];let i=new Array(n),a=n-1;for(;a>=0;){if(t[a]%r===0){i[a]=t[a]/r;break}if(r%t[a]!==0)throw new Error("cannot convert shape");i[a]=1,r/=t[a],a--}for(a--;a>=0;a--)i[a]=t[a];return i}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return bo.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return bo.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,n){let i=1;for(let a=r;a<n;a++){if(t[a]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");i*=Number(t[a])}return i}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let n=new Array(r);n[r-1]=1,n[r-2]=t[r-1];for(let i=r-3;i>=0;--i)n[i]=n[i+1]*t[i+1];return n}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(n=>this.normalizeAxis(n,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(n=>t[n]):t.slice().reverse()}static padShape(t,r){let n=t.length;return t.map((i,a)=>i+r[a]+r[a+n])}static areEqual(t,r){return t.length!==r.length?!1:t.every((n,i)=>n===r[i])}},Ao=class Ar{static adjustPoolAttributes(t,r,n,i,a,s){if(!t&&n.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let o=0;o<r.length-2;o++)o>=n.length?n.push(r[o+2]):n[o]=r[o+2];for(let o=0;o<n.length;o++)if(o<i.length){if(i[o]<0)throw new Error("strides should be greater than or equal to 1")}else i.push(1);for(let o=0;o<n.length;o++)if(o<a.length){if(a[o]<0)throw new Error("dilations should be greater than or equal to 1")}else a.push(1);for(let o=0;o<n.length*2;o++)if(o<s.length){if(s[o]<0)throw new Error("pad should be greater than or equal to 1")}else s.push(0);for(let o=0;o<n.length;o++){if(n[o]<=0)throw new Error("kernel shapes need to be greater than 0");if(s[o]>=n[o]||s[o+n.length]>=n[o])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,n,i,a,s,o){if(o){if(a.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(i.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let u=0;u<t.length-2;u++)Ar.adjustPadAndReturnShape(t[u+(s?1:2)],r[u],n[u],i[u],a,u,u+t.length-2,o)}}static computePoolOutputShape(t,r,n,i,a,s,o,u=0){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let c=[r[0],r[1]];return Ar.computeShapeHelper(t,r,c,n,i,a,s,o,u),c}static computeConvOutputShape(t,r,n,i,a,s,o){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let u=[t[0],r[0]];return Ar.computeShapeHelper(!1,t,u,n,i,a,s,o),u}static computeShapeHelper(t,r,n,i,a,s,o,u,c=0){if(t)for(let h=0;h<r.length-2;h++)n.push(1);else for(let h=0;h<r.length-2;h++)n.push(Ar.adjustPadAndReturnShape(r[h+2],i[h],a[h],s[h],o,h,h+r.length-2,u,c))}static computeOutputSize(t,r,n,i,a){let s=Math.floor(t/r)+1;return a===1&&(s=Math.ceil(t/r)+1,(s-1)*r>=n+i&&(s-=1)),s}static adjustPadAndReturnShape(t,r,n,i,a,s,o,u,c=0){let h=n*(i-1)+1;if(u&&u!=="NOTSET")switch(u){case"VALID":return a[s]=0,a[o]=0,Ar.computeOutputSize(t-h,r,t,0,c);case"SAME_LOWER":case"SAME_UPPER":if(n!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let m=(Math.floor((t+r-1)/r)-1)*r+i-t;return a[s]=Math.floor(u==="SAME_LOWER"?(m+1)/2:m/2),a[o]=m-a[s],Ar.computeOutputSize(t+a[s]+a[o]-h,r,t,a[s],c)}default:throw new Error("Unsupported AutoPad type")}else return Ar.computeOutputSize(t+a[s]+a[o]-h,r,t,a[s],c)}},$y=class{static getShapeOfGemmResult(e,t,r,n,i){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let a,s,o;t?(a=e[1],s=e[0]):(a=e[0],s=e[1]);let u=-1;if(n?(o=r[0],u=1):(o=r[1],u=0),r[u]!==s)throw new Error("dimension mismatch");if(a<=0||o<=0||s<=0)throw new Error("invalid shape specified");if(i&&!Jn.isValidBroadcast(i,[a,o]))throw new Error("gemm: invalid bias shape for broadcast");return[a,o,s]}},xy=-34028234663852886e22,Ty=34028234663852886e22}),Np,Sy=Y(()=>{"use strict";ge(),Np=(e,t)=>new(Do(t))(e)}),Fl,Cf,Hl,Af,jl,Of,Kl,Zl,Yl,zf,Ey,B_=Y(()=>{"use strict";ge(),Sr(),Fl=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),Cf=(e,t)=>{if(t==="int32")return e;let r=Fl.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let n=r/8;if(e.byteLength%n!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${n}.`);let i=e.byteLength/n,a=new(Do(t))(e.buffer,e.byteOffset,i);switch(t){case"int64":case"uint64":{let s=new Int32Array(i);for(let o=0;o<i;o++){let u=a[o];if(u>2147483647n||u<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");s[o]=Number(u)}return new Uint8Array(s.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&a.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let s=Int32Array.from(a,Number);return new Uint8Array(s.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},Hl=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,n=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let i=BigInt64Array.from(n,BigInt);return new Uint8Array(i.buffer)}case"uint64":{if(n.some(a=>a<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let i=BigUint64Array.from(n,BigInt);return new Uint8Array(i.buffer)}case"int8":{if(n.some(a=>a<-128||a>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let i=Int8Array.from(n,Number);return new Uint8Array(i.buffer)}case"uint8":{if(n.some(i=>i<0||i>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(n,Number)}case"uint32":{if(n.some(a=>a<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let i=Uint32Array.from(n,Number);return new Uint8Array(i.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},Af=1,jl=()=>Af++,Of=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),Kl=(e,t)=>{let r=Fl.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((n,i)=>n*i)*r/8):0},Zl=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:n,dataType:i,shape:a,fallbackDataType:s}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=n,this.dataType=i,this.tensorShape=a,this.fallbackDataType=s}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Kl(this.dataType,this.tensorShape)}destroy(){Ue("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=Hl(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return new Uint8Array(r).buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((n,i)=>n===r[i])}setIsDataConverted(e){this.isDataConverted=e}},Yl=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,n){let i=this.tensorManager.getMLContext(e),a=this.tensorManager.getMLOpSupportLimits(e),s;if(!(a!=null&&a.input.dataTypes.includes(t))){if(s=Of.get(t),!s||!(a!=null&&a.input.dataTypes.includes(s)))throw new Error(`WebNN backend does not support data type: ${t}`);Ue("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${s}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(i,t,r))return this.wrapper.tensor;if(n){if(this.wrapper.byteLength!==Kl(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,o,!0,!0,s),n&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=Cf(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else Ue("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){var t,r;if(this.activeUpload){let n=(t=this.wrapper)!=null&&t.isDataConverted?Hl(this.activeUpload,(r=this.wrapper)==null?void 0:r.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(n):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(n);return}else return n.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},zf=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=jl();return this.tensorTrackersById.set(e,new Yl(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,n,i){Ue("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${n}, copyOld: ${i}}`);let a=this.tensorTrackersById.get(t);if(!a)throw new Error("Tensor not found.");return a.ensureTensor(e,r,n,i)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){Ue("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t==null?void 0:t.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,n){let i=this.getMLContext(e),a=jl(),s=new Zl({sessionId:e,context:i,tensor:t,dataType:r,shape:n});return this.tensorTrackersById.set(a,new Yl(this,s)),this.externalTensors.add(s),a}async getCachedTensor(e,t,r,n,i,a,s){let o=this.getMLContext(e);for(let[c,h]of this.freeTensors.entries())if(h.canReuseTensor(o,t,r)){Ue("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}`);let m=this.freeTensors.splice(c,1)[0];return m.sessionId=e,m}Ue("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}}`);let u=await o.createTensor({dataType:s??t,shape:r,dimensions:r,usage:n,writable:i,readable:a});return new Zl({sessionId:e,context:o,tensor:u,dataType:t,shape:r,fallbackDataType:s})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},Ey=(...e)=>new zf(...e)}),xa,Bf,ky,R_=Y(()=>{"use strict";ge(),En(),Sy(),B_(),Sr(),xa=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),Bf=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),n=Object.keys(t).sort();return r.length===n.length&&r.every((i,a)=>i===n[a]&&e[i]===t[i])},ky=class{constructor(e){this.tensorManager=Ey(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,Mp(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){Ue("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){Ue("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)Ue("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(n=>n.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let n=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:n}),n}}else if(e===void 0){let r=this.mlContextCache.findIndex(n=>n.options===void 0&&n.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let n=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:n}),n}}let t=this.mlContextCache.findIndex(r=>Bf(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let n=this.mlContextCache.findIndex(i=>i.mlContext===t);n!==-1&&this.mlContextCache.splice(n,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){Ue("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,n,i){let a=xa.get(r);if(!a)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,a,n,i)}async createTemporaryTensor(e,t,r){Ue("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let n=xa.get(t);if(!n)throw new Error(`Unsupported ONNX data type: ${t}`);let i=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,i,n,r,!1);let a=this.temporarySessionTensorIds.get(e);return a?a.push(i):this.temporarySessionTensorIds.set(e,[i]),i}uploadTensor(e,t){if(!He().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");Ue("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return Np(r,t)}}registerMLTensor(e,t,r,n){let i=xa.get(r);if(!i)throw new Error(`Unsupported ONNX data type: ${r}`);let a=this.tensorManager.registerTensor(e,t,i,n);return Ue("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${i}, dimensions: ${n}} -> {tensorId: ${a}}`),a}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let n=xa.get(mn(t)),i=this.mlOpSupportLimitsBySessionId.get(e);return typeof n>"u"?!1:r?!!(i!=null&&i.input.dataTypes.includes(n)):!!(i!=null&&i.output.dataTypes.includes(n))}flush(){}}}),Dp=Y(()=>{"use strict"}),Ql,so,oo,Rf,Mf,Xl,Gd,Nf,Iy,M_=Y(()=>{"use strict";Sr(),Dp(),Ql=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),so=[],oo=e=>Math.ceil(Number(e)/16)*16,Rf=e=>{for(let t=0;t<so.length;t++){let r=so[t];if(e<=r)return r}return Math.ceil(e/16)*16},Mf=1,Xl=()=>Mf++,Gd=async(e,t,r,n)=>{let i=oo(r),a=e.device.createBuffer({size:i,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let s=e.getCommandEncoder();e.endComputePass(),s.copyBufferToBuffer(t,0,a,0,i),e.flush(),await a.mapAsync(GPUMapMode.READ);let o=a.getMappedRange();if(n){let u=n();return u.set(new Uint8Array(o,0,r)),u}else return new Uint8Array(o.slice(0,r))}finally{a.destroy()}},Nf=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of Ql)so.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let r=t.buffer,n=t.byteOffset,i=t.byteLength,a=oo(i),s=this.storageCache.get(e);if(!s)throw new Error("gpu data for uploading does not exist");if(Number(s.originalSize)!==i)throw new Error(`inconsistent data size. gpu data size=${s.originalSize}, data size=${i}`);if(a===i&&n%4===0)this.backend.device.queue.writeBuffer(s.gpuData.buffer,0,r,n,i);else{let o=new Uint8Array(a);o.set(t),this.backend.device.queue.writeBuffer(s.gpuData.buffer,0,o,0,a)}Ue("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let n=this.storageCache.get(t);if(!n)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==n.originalSize)throw new Error("inconsistent source and destination gpu data size");let i=oo(r.originalSize),a=this.backend.getCommandEncoder();this.backend.endComputePass(),a.copyBufferToBuffer(r.gpuData.buffer,0,n.gpuData.buffer,0,i)}registerExternalBuffer(e,t,r){let n;if(r){if(n=r[0],e===r[1])return Ue("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${n}, buffer is the same, skip.`),n;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else n=Xl();return this.storageCache.set(n,{gpuData:{id:n,type:0,buffer:e},originalSize:t}),Ue("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${n}, registered.`),n}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),Ue("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=Rf(e),n,i=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,a=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(i||a){let o=(i?this.freeBuffers:this.freeUniformBuffers).get(r);o?o.length>0?n=o.pop():n=this.backend.device.createBuffer({size:r,usage:t}):n=this.backend.device.createBuffer({size:r,usage:t})}else n=this.backend.device.createBuffer({size:r,usage:t});let s={id:Xl(),type:0,buffer:n};return this.storageCache.set(s.id,{gpuData:s,originalSize:Number(e)}),Ue("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${s.id}`),s}get(e){var t;return(t=this.storageCache.get(e))==null?void 0:t.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,r=this.storageCache.get(t);if(!r){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return Ue("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(r.gpuData.buffer),r.originalSize}async download(e,t){let r=this.storageCache.get(Number(e));if(!r)throw new Error("data does not exist");await Gd(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=Ql.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(Ue("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(r=>{r.gpuData.buffer.destroy()}),this.storageCache=new Map)}},Iy=(...e)=>new Nf(...e)}),Df,Ge,et=Y(()=>{"use strict";Df=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},Ge=e=>new Df(e)}),ei,uo,ct,pt,ce,Je,qd,Yn,Br,pe,Ta,K,de,Cy,Up,Uf,Ay,Te=Y(()=>{"use strict";ge(),$e(),ei=64,uo=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},ct=(e,t=1)=>{let r=uo(e,t);return typeof r=="string"?r:r[0]},pt=(e,t=1)=>{let r=uo(e,t);return typeof r=="string"?r:r[1]},ce=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:F.computeStrides(r)})}),t},Je=e=>e%4===0?4:e%2===0?2:1,qd=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,Yn=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,Br=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,pe=(e,t,r,n)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?n==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:n==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,Ta=(e,t,r,n,i)=>{let a=typeof r=="number",s=a?r:r.length,o=[...new Array(s).keys()],u=s<2?"u32":s<=4?`vec${s}<u32>`:`array<u32, ${s}>`,c=uo(t,i),h=typeof c=="string"?c:c[1],m=typeof c=="string"?c:c[0],g={indices:u,value:h,storage:m,tensor:t},v=W=>typeof W=="string"?W:`${W}u`,$={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},E=a?"uniforms.":"",A=`${E}${e}_shape`,T=`${E}${e}_strides`,x="";for(let W=0;W<s-1;W++)x+=`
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
  }`,S=W=>($.indicesToOffset=!0,s<2?W:`i2o_${e}(${W})`),k=(...W)=>s===0?"0u":`${g.indices}(${W.map(v).join(",")})`,G=(W,re)=>s<2?`${W}`:`${pe(W,re,s)}`,j=(W,re,oe)=>s<2?`${W}=${oe};`:`${pe(W,re,s)}=${oe};`,J={},Q=(W,re)=>{$.broadcastedIndicesToOffset=!0;let oe=`${re.name}broadcastedIndicesTo${e}Offset`;if(oe in J)return`${oe}(${W})`;let Z=[];for(let Ae=s-1;Ae>=0;Ae--){let ve=re.indicesGet("outputIndices",Ae+re.rank-s);Z.push(`${G(T,Ae)} * (${ve} % ${G(A,Ae)})`)}return J[oe]=`fn ${oe}(outputIndices: ${re.type.indices}) -> u32 {
             return ${Z.length>0?Z.join("+"):"0u"};
           }`,`${oe}(${W})`},V=(W,re)=>(()=>{if(g.storage===g.value)return`${e}[${W}]=${re};`;if(g.storage==="vec2<u32>"&&g.value==="i32")return`${e}[${W}]=vec2<u32>(u32(${re}), select(0u, 0xFFFFFFFFu, ${re} < 0));`;if(g.storage==="vec2<u32>"&&g.value==="u32")return`${e}[${W}]=vec2<u32>(u32(${re}), 0u);`;if(g.storage==="u32"&&g.value==="vec4<bool>")return`${e}[${W}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${re}));`;throw new Error(`not supported combination of storage type ${g.storage} and value type ${g.value} yet`)})(),N=W=>(()=>{if(g.storage===g.value)return`${e}[${W}]`;if(g.storage==="vec2<u32>"&&g.value==="i32")return`i32(${e}[${W}].x)`;if(g.storage==="vec2<u32>"&&g.value==="u32")return`u32(${e}[${W}].x)`;if(g.storage==="u32"&&g.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${W}] & 0xFFu), bool(${e}[${W}] & 0xFF00u), bool(${e}[${W}] & 0xFF0000u), bool(${e}[${W}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${g.storage} and value type ${g.value} yet`)})(),se=s<2?"":`
  fn get_${e}ByIndices(indices: ${g.indices}) -> ${h} {
    return ${N(`i2o_${e}(indices)`)};
  }`,ue=s<2?"":(()=>{let W=o.map(oe=>`d${oe}: u32`).join(", "),re=o.map(oe=>`d${oe}`).join(", ");return`
  fn get_${e}(${W}) -> ${h} {
    return get_${e}ByIndices(${k(re)});
  }`})(),le=(...W)=>{if(W.length!==s)throw new Error(`indices length must be ${s}`);let re=W.map(v).join(",");return s===0?N("0u"):s===1?N(re[0]):($.get=!0,$.getByIndices=!0,$.indicesToOffset=!0,`get_${e}(${re})`)},ne=W=>s<2?N(W):($.getByIndices=!0,$.indicesToOffset=!0,`get_${e}ByIndices(${W})`),ie=s<2?"":`
  fn set_${e}ByIndices(indices: ${g.indices}, value: ${h}) {
    ${V(`i2o_${e}(indices)`,"value")}
  }`,Le=s<2?"":(()=>{let W=o.map(oe=>`d${oe}: u32`).join(", "),re=o.map(oe=>`d${oe}`).join(", ");return`
  fn set_${e}(${W}, value: ${h}) {
    set_${e}ByIndices(${k(re)}, value);
  }`})();return{impl:()=>{let W=[],re=!1;return $.offsetToIndices&&(W.push(O),re=!0),$.indicesToOffset&&(W.push(D),re=!0),$.broadcastedIndicesToOffset&&(Object.values(J).forEach(oe=>W.push(oe)),re=!0),$.set&&(W.push(Le),re=!0),$.setByIndices&&(W.push(ie),re=!0),$.get&&(W.push(ue),re=!0),$.getByIndices&&(W.push(se),re=!0),!a&&re&&W.unshift(`const ${A} = ${g.indices}(${r.join(",")});`,`const ${T} = ${g.indices}(${F.computeStrides(r).join(",")});`),W.join(`
`)},type:g,offsetToIndices:B,indicesToOffset:S,broadcastedIndicesToOffset:Q,indices:k,indicesGet:G,indicesSet:j,set:(...W)=>{if(W.length!==s+1)throw new Error(`indices length must be ${s}`);let re=W[s];if(typeof re!="string")throw new Error("value must be string");let oe=W.slice(0,s).map(v).join(",");return s===0?V("0u",re):s===1?V(oe[0],re):($.set=!0,$.setByIndices=!0,$.indicesToOffset=!0,`set_${e}(${oe}, ${re})`)},setByOffset:V,setByIndices:(W,re)=>s<2?V(W,re):($.setByIndices=!0,$.indicesToOffset=!0,`set_${e}ByIndices(${W}, ${re});`),get:le,getByOffset:N,getByIndices:ne,usage:n,name:e,strides:T,shape:A,rank:s}},K=(e,t,r,n=1)=>Ta(e,t,r,"input",n),de=(e,t,r,n=1)=>Ta(e,t,r,"output",n),Cy=(e,t,r)=>Ta(e,t,r,"atomicOutput",1),Up=(e,t,r,n=1)=>Ta(e,t,r,"internal",n),Uf=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=ei){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],n=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||n>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${n}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*n>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${n}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let i=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,a=i?`@builtin(global_invocation_id) global_id : vec3<u32>,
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
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},Ay=(e,t)=>new Uf(e,t)}),Lf,Jl,Pf,Wf,Gf,qf,Ut,Oy,zy,Nr=Y(()=>{"use strict";ge(),$e(),et(),Te(),Lf=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},Jl=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),Pf=(e,t)=>F.sortBasedOnPerm(e,Jl(e.length,t)),Wf=(e,t,r,n)=>{let i=`fn perm(i: ${n.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let a=0;a<t;++a)i+=`a[${e[a]}]=i[${a}];`;return i+="return a;}"},Gf=(e,t)=>{let r=[],n=[];for(let i=0;i<e.length;++i)e[i]!==1&&r.push(e[i]),e[t[i]]!==1&&n.push(t[i]);return{newShape:r,newPerm:n}},qf=(e,t)=>{let r=0;for(let n=0;n<e.length;++n)if(t[e[n]]!==1){if(e[n]<r)return!1;r=e[n]}return!0},Ut=(e,t)=>{let r=e.dataType,n=e.dims.length,i=Jl(n,t),a=Pf(e.dims,i),s=e.dims,o=a,u=n<2||qf(i,e.dims),c;if(u)return c=$=>{let E=K("input",r,s,4),A=de("output",r,o,4);return`
  ${$.registerUniform("output_size","u32").declareVariables(E,A)}
  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let $=F.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil($/64/4)},programUniforms:[{type:12,data:Math.ceil($/4)}]}},getShaderSource:c};let{newShape:h,newPerm:m}=Gf(e.dims,i),g=F.areEqual(m,[2,3,1]),v=F.areEqual(m,[3,1,2]);if(h.length===2||g||v){s=g?[h[0],h[1]*h[2]]:v?[h[0]*h[1],h[2]]:h,o=[s[1],s[0]];let $=16;return c=E=>{let A=K("a",r,s.length),T=de("output",r,o.length);return`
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

  ${Wf(i,n,E,A)}

  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${A.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${A.setByOffset("global_idx",E.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let $=F.size(a);return{outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil($/64)},programUniforms:[{type:12,data:$},...ce(s,o)]}},getShaderSource:c}},Oy=(e,t)=>{Lf(e.inputs,t.perm),e.compute(Ut(e.inputs[0],t.perm))},zy=e=>Ge({perm:e.perm})}),Vf,Ff,Hf,jf,Kf,Zf,Yf,Qf,Xf,Jf,Kt,By,Ry,My,Ny,Dy,Uy,Ly,Py,Wy,Gy,N_=Y(()=>{"use strict";ge(),$e(),Te(),Lp(),Nr(),Vf={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},Ff={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},Hf={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},jf={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},Kf=(e,t)=>{let r=[];for(let n=t-e;n<t;++n)r.push(n);return r},Zf=(e,t)=>{let r=[],n=e.length;for(let a=0;a<n;a++)t.indexOf(a)===-1&&r.push(e[a]);let i=t.map(a=>e[a]);return[r,i]},Yf=(e,t)=>{let r=e.length+t.length,n=[],i=0;for(let a=0;a<r;a++)t.indexOf(a)===-1?n.push(e[i++]):n.push(1);return n},Qf=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},Xf=(e,t)=>{let r=[];if(!Qf(e,t)){for(let n=0;n<t;++n)e.indexOf(n)===-1&&r.push(n);e.forEach(n=>r.push(n))}return r},Jf=(e,t,r,n,i,a,s)=>{let o=r[0].dims,u=F.size(a),c=F.size(s),h=K("_A",r[0].dataType,o),m=de("output",i,a),g=64;u===1&&(g=256);let v=`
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

          var bestValue = f32(${Hf[n]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${g}) {
           let candidate = f32(${h.getByOffset("offset + k")});
           bestValue = ${Vf[n]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${g}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${Ff[n]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${m.setByOffset("outputIndex",`${n==="mean"?`${m.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${m.type.storage}(${jf[n]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${g}`,inputDependencies:["type"]},getShaderSource:$,getRunData:()=>({outputs:[{dims:a,dataType:i}],dispatchGroup:{x:u},programUniforms:[{type:12,data:c}]})}},Kt=(e,t,r,n)=>{let i=e.inputs.length===1?r:Vd(e.inputs,r),a=i.axes;a.length===0&&!i.noopWithEmptyAxes&&(a=e.inputs[0].dims.map((v,$)=>$));let s=F.normalizeAxes(a,e.inputs[0].dims.length),o=s,u=e.inputs[0],c=Xf(o,e.inputs[0].dims.length);c.length>0&&(u=e.compute(Ut(e.inputs[0],c),{inputs:[0],outputs:[-1]})[0],o=Kf(o.length,u.dims.length));let[h,m]=Zf(u.dims,o),g=h;i.keepDims&&(g=Yf(h,s)),e.compute(Jf(t,i.cacheKey,[u],n,e.inputs[0].dataType,g,m),{inputs:[u]})},By=(e,t)=>{Kt(e,"ReduceMeanShared",t,"mean")},Ry=(e,t)=>{Kt(e,"ReduceL1Shared",t,"l1")},My=(e,t)=>{Kt(e,"ReduceL2Shared",t,"l2")},Ny=(e,t)=>{Kt(e,"ReduceLogSumExpShared",t,"logSumExp")},Dy=(e,t)=>{Kt(e,"ReduceMaxShared",t,"max")},Uy=(e,t)=>{Kt(e,"ReduceMinShared",t,"min")},Ly=(e,t)=>{Kt(e,"ReduceProdShared",t,"prod")},Py=(e,t)=>{Kt(e,"ReduceSumShared",t,"sum")},Wy=(e,t)=>{Kt(e,"ReduceSumSquareShared",t,"sumSquare")},Gy=(e,t)=>{Kt(e,"ReduceLogSumShared",t,"logSum")}}),Zt,eh,Oo,Vd,Yt,th,rh,nh,ih,ah,sh,oh,uh,lh,dh,Qt,qy,Vy,Fy,Hy,jy,Ky,Zy,Yy,Qy,Xy,Lp=Y(()=>{"use strict";ge(),$e(),et(),Te(),N_(),Zt=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},eh=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],Oo=(e,t,r,n,i,a,s=!1,o=!1)=>{let u=[],c=r[0].dims,h=c.length,m=F.normalizeAxes(i,h),g=!o&&m.length===0;c.forEach((E,A)=>{g||m.indexOf(A)>=0?s&&u.push(1):u.push(E)});let v=u.length,$=F.size(u);return{name:e,shaderCache:t,getShaderSource:E=>{let A=[],T=K("_A",r[0].dataType,h),x=de("output",a,v),O=n(T,x,m),B=O[2];for(let M=0,D=0;M<h;M++)g||m.indexOf(M)>=0?(s&&D++,B=`for(var j${M}: u32 = 0; j${M} < ${c[M]}; j${M}++) {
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
        }`},getRunData:()=>({outputs:[{dims:u,dataType:a}],dispatchGroup:{x:Math.ceil($/64)},programUniforms:[{type:12,data:$},...ce(c,u)]})}},Vd=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(n=>r.push(Number(n))),Ge({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},Yt=(e,t,r,n)=>{let i=e.inputs,a=i.length===1?r:Vd(i,r);e.compute(Oo(t,{hint:a.cacheKey,inputDependencies:["rank"]},[i[0]],a.noopWithEmptyAxes&&a.axes.length===0?eh:n,a.axes,i[0].dataType,a.keepDims,a.noopWithEmptyAxes),{inputs:[0]})},th=(e,t)=>{Zt(e.inputs),Yt(e,"ReduceLogSum",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},rh=(e,t)=>{Zt(e.inputs),Yt(e,"ReduceL1",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},nh=(e,t)=>{Zt(e.inputs),Yt(e,"ReduceL2",t,(r,n)=>[`var t = ${n.type.value}(0); var value = ${n.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},ih=(e,t)=>{Zt(e.inputs),Yt(e,"ReduceLogSumExp",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},ah=(e,t)=>{Zt(e.inputs),Yt(e,"ReduceMax",t,(r,n,i)=>{let a=[];for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&a.push(r.indicesSet("input_indices",s,0));return[`${a.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},sh=(e,t)=>{Zt(e.inputs),Yt(e,"ReduceMean",t,(r,n,i)=>{let a=1;for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&(a*=e.inputs[0].dims[s]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${n.type.value}(sum / ${a});`]})},oh=(e,t)=>{Zt(e.inputs),Yt(e,"ReduceMin",t,(r,n,i)=>{let a=[];for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&a.push(`input_indices[${s}] = 0;`);return[`${a.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},uh=(e,t)=>{Zt(e.inputs),Yt(e,"ReduceProd",t,(r,n)=>[`var value = ${n.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},lh=(e,t)=>{Zt(e.inputs),Yt(e,"ReduceSum",t,(r,n)=>[`var value = ${n.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},dh=(e,t)=>{Zt(e.inputs),Yt(e,"ReduceSumSquare",t,(r,n)=>[`var t = ${n.type.value}(0); var value = ${n.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},Qt=(e,t,r)=>{if(t.length===0)return r;let n=1,i=1;for(let a=0;a<t.length;a++)t.indexOf(a)===-1?n*=e[a]:i*=e[a];return i<32&&n>1024},qy=(e,t)=>{Qt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?sh(e,t):By(e,t)},Vy=(e,t)=>{Qt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?rh(e,t):Ry(e,t)},Fy=(e,t)=>{Qt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?nh(e,t):My(e,t)},Hy=(e,t)=>{Qt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ih(e,t):Ny(e,t)},jy=(e,t)=>{Qt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ah(e,t):Dy(e,t)},Ky=(e,t)=>{Qt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?oh(e,t):Uy(e,t)},Zy=(e,t)=>{Qt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?uh(e,t):Ly(e,t)},Yy=(e,t)=>{Qt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?lh(e,t):Py(e,t)},Qy=(e,t)=>{Qt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?dh(e,t):Wy(e,t)},Xy=(e,t)=>{Qt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?th(e,t):Gy(e,t)}}),ed,Jy,ew,Fd,D_=Y(()=>{"use strict";ge(),et(),Lp(),ed=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},Jy=(e,t)=>{ed(e.inputs);let r=(n,i,a)=>{let s=[];for(let o=0;o<n.rank;o++)(a.indexOf(o)>=0||a.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${n.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${n.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",i.setByOffset("global_idx","best_index")]};e.compute(Oo("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},ew=(e,t)=>{ed(e.inputs);let r=(n,i,a)=>{let s=[];for(let o=0;o<n.rank;o++)(a.indexOf(o)>=0||a.length===0)&&s.push(`input_indices[${o}] = 0;`);return[`${s.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${n.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${n.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",i.setByOffset("global_idx","best_index")]};e.compute(Oo("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},Fd=e=>Ge(e)}),ph,lo,ch,fh,hh,Wa,mh,tw,Pp=Y(()=>{"use strict";ge(),$e(),Dp(),Te(),ph=(e,t)=>{let r=e[0],n=e[1],i=e[2],a=e[3],s=e[4],o=e[5];if(s&&o)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let u=r.dims[0],c=r.dims[1],h=r.dims[2];if(i.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(n.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(n.dims[0]!==h)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(i.dims[0]!==n.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let m=i.dims[0]/3,g=m,v=g;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let O of t.qkvHiddenSizes)if(O%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");m=t.qkvHiddenSizes[0],g=t.qkvHiddenSizes[1],v=t.qkvHiddenSizes[2]}let $=c;if(m!==g)throw new Error("qkv_hidden_sizes first element should be same as the second");if(i.dims[0]!==m+g+v)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let E=0;if(s){if(g!==v)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(s.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(s.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(s.dims[1]!==u)throw new Error('Input "past" second dimension must be batch_size');if(s.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(s.dims[4]!==g/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(E=s.dims[3])}let A=$+E,T=-1,x=0;if(a)throw new Error("Mask not supported");if(s)throw new Error("past is not supported");if(o){if(o.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(o.dims[0]!==u||o.dims[1]!==t.numHeads||o.dims[2]!==c||o.dims[3]!==A)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:u,sequenceLength:c,pastSequenceLength:E,kvSequenceLength:$,totalSequenceLength:A,maxSequenceLength:T,inputHiddenSize:h,hiddenSize:m,vHiddenSize:v,headSize:Math.floor(m/t.numHeads),vHeadSize:Math.floor(v/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:x,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},lo=(e,t,r)=>t&&e?`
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
    `,ch=(e,t,r,n,i,a,s,o)=>{let u=Je(s?1:a),c=64,h=a/u;h<c&&(c=32);let m=Math.ceil(a/u/c),g=[{type:12,data:t},{type:12,data:r},{type:12,data:n},{type:12,data:i},{type:12,data:h},{type:12,data:m}],v=ct(e.dataType,u),$=pt(1,u),E=["type"];s&&E.push("type"),o&&E.push("type");let A=T=>{let x=de("x",e.dataType,e.dims,u),O=[x],B=s?K("seq_lens",s.dataType,s.dims):void 0;B&&O.push(B);let M=o?K("total_sequence_length_input",o.dataType,o.dims):void 0;M&&O.push(M);let D=pt(e.dataType),S=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${c}>;
  var<workgroup> thread_sum: array<f32, ${c}>;
  ${T.registerUniforms(S).declareVariables(...O)}
  ${T.mainStart([c,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${lo(B,M,!1)}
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
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${c};${v};${u}`,inputDependencies:E},getShaderSource:A,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:i,z:t*r},programUniforms:g})}},fh=(e,t,r,n,i,a,s,o,u)=>{let c=s+a.kvSequenceLength,h=[a.batchSize,a.numHeads,a.sequenceLength,c],m=e>1&&n,g=a.kvNumHeads?a.kvNumHeads:a.numHeads,v=m?[a.batchSize,g,c,a.headSize]:void 0,$=a.nReps?a.nReps:1,E=a.scale===0?1/Math.sqrt(a.headSize):a.scale,A=Je(a.headSize),T=a.headSize/A,x=12,O={x:Math.ceil(c/x),y:Math.ceil(a.sequenceLength/x),z:a.batchSize*a.numHeads},B=[{type:12,data:a.sequenceLength},{type:12,data:T},{type:12,data:c},{type:12,data:a.numHeads},{type:12,data:a.headSize},{type:1,data:E},{type:12,data:s},{type:12,data:a.kvSequenceLength},{type:12,data:$}],M=m&&n&&F.size(n.dims)>0,D=["type","type"];M&&D.push("type"),i&&D.push("type"),o&&D.push("type"),u&&D.push("type");let S=[{dims:h,dataType:t.dataType,gpuDataType:0}];m&&S.push({dims:v,dataType:t.dataType,gpuDataType:0});let k=G=>{let j=K("q",t.dataType,t.dims,A),J=K("key",r.dataType,r.dims,A),Q=[j,J];if(M){let ie=K("past_key",n.dataType,n.dims,A);Q.push(ie)}i&&Q.push(K("attention_bias",i.dataType,i.dims));let V=o?K("seq_lens",o.dataType,o.dims):void 0;V&&Q.push(V);let N=u?K("total_sequence_length_input",u.dataType,u.dims):void 0;N&&Q.push(N);let se=de("output",t.dataType,h),ue=[se];m&&ue.push(de("present_key",t.dataType,v,A));let le=pt(1,A),ne=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${x}u;

  var<workgroup> tileQ: array<${j.type.storage}, ${x*x}>;
  var<workgroup> tileK: array<${j.type.storage}, ${x*x}>;
  ${G.registerUniforms(ne).declareVariables(...Q,...ue)}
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
    ${lo(V,N,!0)}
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
        output[outputIdx] = ${se.type.value} (sum * uniforms.alpha) + ${i?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${A};${i!==void 0};${n!==void 0};${e}`,inputDependencies:D},getRunData:()=>({outputs:S,dispatchGroup:O,programUniforms:B}),getShaderSource:k}},hh=(e,t,r,n,i,a,s=void 0,o=void 0)=>{let u=a+i.kvSequenceLength,c=i.nReps?i.nReps:1,h=i.vHiddenSize*c,m=e>1&&n,g=i.kvNumHeads?i.kvNumHeads:i.numHeads,v=m?[i.batchSize,g,u,i.headSize]:void 0,$=[i.batchSize,i.sequenceLength,h],E=12,A={x:Math.ceil(i.vHeadSize/E),y:Math.ceil(i.sequenceLength/E),z:i.batchSize*i.numHeads},T=[{type:12,data:i.sequenceLength},{type:12,data:u},{type:12,data:i.vHeadSize},{type:12,data:i.numHeads},{type:12,data:i.headSize},{type:12,data:h},{type:12,data:a},{type:12,data:i.kvSequenceLength},{type:12,data:c}],x=m&&n&&F.size(n.dims)>0,O=["type","type"];x&&O.push("type"),s&&O.push("type"),o&&O.push("type");let B=[{dims:$,dataType:t.dataType,gpuDataType:0}];m&&B.push({dims:v,dataType:t.dataType,gpuDataType:0});let M=D=>{let S=K("probs",t.dataType,t.dims),k=K("v",r.dataType,r.dims),G=[S,k];x&&G.push(K("past_value",n.dataType,n.dims));let j=s?K("seq_lens",s.dataType,s.dims):void 0;s&&G.push(j);let J=o?K("total_sequence_length_input",o.dataType,o.dims):void 0;o&&G.push(J);let Q=[de("output",t.dataType,$)];m&&Q.push(de("present_value",t.dataType,v));let V=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${E}u;
  var<workgroup> tileQ: array<${S.type.value}, ${E*E}>;
  var<workgroup> tileV: array<${S.type.value}, ${E*E}>;
  ${D.registerUniforms(V).declareVariables(...G,...Q)}
  ${D.mainStart([E,E,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${c===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${c===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${lo(j,J,!0)}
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
  }`};return{name:"AttentionScore",shaderCache:{hint:`${n!==void 0};${e}`,inputDependencies:O},getRunData:()=>({outputs:B,dispatchGroup:A,programUniforms:T}),getShaderSource:M}},Wa=(e,t,r,n,i,a,s,o,u,c,h=void 0,m=void 0)=>{let g=Math.min(e.outputCount,1+(s?1:0)+(o?1:0)),v=g>1?s:void 0,$=g>1?o:void 0,E=g>1?c.pastSequenceLength:0,A=E+c.kvSequenceLength,T=u&&F.size(u.dims)>0?u:void 0,x=[t,r];v&&F.size(v.dims)>0&&x.push(v),T&&x.push(T),h&&x.push(h),m&&x.push(m);let O=e.compute(fh(g,t,r,v,T,c,E,h,m),{inputs:x,outputs:g>1?[-1,1]:[-1]})[0];e.compute(ch(O,c.batchSize,c.numHeads,E,c.sequenceLength,A,h,m),{inputs:h&&m?[O,h,m]:[O],outputs:[]});let B=[O,n];$&&F.size($.dims)>0&&B.push($),h&&B.push(h),m&&B.push(m),e.compute(hh(g,O,n,$,c,E,h,m),{inputs:B,outputs:g>1?[0,2]:[0]})},mh=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],n=t.sequenceLength,i=t.inputHiddenSize,a=t.headSize,s=12,o={x:Math.ceil(t.headSize/s),y:Math.ceil(t.sequenceLength/s),z:t.batchSize*t.numHeads},u=[e.inputs[0],e.inputs[1],e.inputs[2]],c=[{type:12,data:n},{type:12,data:i},{type:12,data:a},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],h=m=>{let g=de("output_q",u[0].dataType,r),v=de("output_k",u[0].dataType,r),$=de("output_v",u[0].dataType,r),E=K("input",u[0].dataType,u[0].dims),A=K("weight",u[1].dataType,u[1].dims),T=K("bias",u[2].dataType,u[2].dims),x=E.type.storage,O=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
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
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:o,programUniforms:c}),getShaderSource:h},{inputs:u,outputs:[-1,-1,-1]})},tw=(e,t)=>{let r=ph(e.inputs,t),[n,i,a]=mh(e,r);return Wa(e,n,i,a,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r)}}),gh,yh,wh,rw,U_=Y(()=>{"use strict";Lt(),ge(),$e(),et(),Te(),gh=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(n,i,a)=>{let s=i.length;if(s!==n.length)throw new Error(`${a}: num dimensions != ${s}`);i.forEach((o,u)=>{if(o!==n[u])throw new Error(`${a}: dim[${u}] do not match`)})};if(e[0].dims.length>1){let n=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,n,"Invalid input scale"),r(e[2].dims,n,"Invalid input B"),r(e[3].dims,n,"Invalid input mean"),r(e[4].dims,n,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},yh=(e,t)=>{let{epsilon:r,spatial:n,format:i}=t,a=e[0].dims,s=n?Je(a[a.length-1]):1,o=i==="NHWC"&&a.length>1?s:1,u=F.size(a)/s,c=n,h=c?a.length:a,m=K("x",e[0].dataType,e[0].dims,s),g=K("scale",e[1].dataType,e[1].dims,o),v=K("bias",e[2].dataType,e[2].dims,o),$=K("inputMean",e[3].dataType,e[3].dims,o),E=K("inputVar",e[4].dataType,e[4].dims,o),A=de("y",e[0].dataType,h,s),T=()=>{let O="";if(n)O=`let cOffset = ${a.length===1?"0u":i==="NHWC"?`outputIndices[${a.length-1}] / ${s}`:"outputIndices[1]"};`;else if(i==="NCHW")O=`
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
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${n}_${s}`,inputDependencies:c?["rank","type","type","type","type"]:void 0},getShaderSource:x,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:c?[{type:12,data:u},...ce(a)]:[{type:12,data:u}]})}},wh=e=>Ge(e),rw=(e,t)=>{let{inputs:r,outputCount:n}=e,i=wh({...t,outputCount:n});if(Ze.webgpu.validateInputContent&&gh(r,i),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(yh(r,i))}}),bh,vh,nw,L_=Y(()=>{"use strict";$e(),Te(),bh=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},vh=e=>{let t=e[0].dims,r=e[0].dims[2],n=F.size(t)/4,i=e[0].dataType,a=K("input",i,t,4),s=K("bias",i,[r],4),o=K("residual",i,t,4),u=de("output",i,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(n/64)}}),getShaderSource:c=>`
  const channels = ${r}u / 4;
  ${c.declareVariables(a,s,o,u)}

  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes(n)}
    let value = ${a.getByOffset("global_idx")}
      + ${s.getByOffset("global_idx % channels")} + ${o.getByOffset("global_idx")};
    ${u.setByOffset("global_idx","value")}
  }`}},nw=e=>{bh(e.inputs),e.compute(vh(e.inputs))}}),_h,Pe,iw,aw,sw,ow,uw,lw,dw,pw,cw,$h,fw,hw,mw,gw,Ma,yw,vo,ww,bw,vw,_w,$w,xw,Tw,Sw,Ew,kw,Iw,Cw,Aw,Ow,zw,Bw,Rw,td,Mw,Hd,jd,Nw,Dw,Uw,xh,Th,Lw,Wp=Y(()=>{"use strict";ge(),$e(),et(),Te(),_h=(e,t,r,n,i,a,s)=>{let o=Math.ceil(t/4),u="";typeof i=="string"?u=`${i}(a)`:u=i("a");let c=K("inputData",r,[o],4),h=de("outputData",n,[o],4),m=[{name:"vec_size",type:"u32"}];return s&&m.push(...s),`
      ${e.registerUniforms(m).declareVariables(c,h)}

  ${a??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${c.getByOffset("global_idx")};
    ${h.setByOffset("global_idx",u)}
  }`},Pe=(e,t,r,n,i,a=e.dataType,s,o)=>{let u=[{type:12,data:Math.ceil(F.size(e.dims)/4)}];return s&&u.push(...s),{name:t,shaderCache:{hint:i,inputDependencies:["type"]},getShaderSource:c=>_h(c,F.size(e.dims),e.dataType,a,r,n,o),getRunData:c=>({outputs:[{dims:e.dims,dataType:a}],dispatchGroup:{x:Math.ceil(F.size(c[0].dims)/64/4)},programUniforms:u})}},iw=e=>{e.compute(Pe(e.inputs[0],"Abs","abs"))},aw=e=>{e.compute(Pe(e.inputs[0],"Acos","acos"))},sw=e=>{e.compute(Pe(e.inputs[0],"Acosh","acosh"))},ow=e=>{e.compute(Pe(e.inputs[0],"Asin","asin"))},uw=e=>{e.compute(Pe(e.inputs[0],"Asinh","asinh"))},lw=e=>{e.compute(Pe(e.inputs[0],"Atan","atan"))},dw=e=>{e.compute(Pe(e.inputs[0],"Atanh","atanh"))},pw=e=>Ge(e),cw=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(Pe(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},$h=e=>{let t,r,n=e.length>=2&&e[1].data!==0,i=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=n?e[1].getFloat32Array()[0]:-34028234663852886e22,r=i?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=n?e[1].getUint16Array()[0]:64511,r=i?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return Ge({min:t,max:r})},fw=(e,t)=>{let r=t||$h(e.inputs),n=pt(e.inputs[0].dataType);e.compute(Pe(e.inputs[0],"Clip",i=>`clamp(${i}, vec4<${n}>(uniforms.min), vec4<${n}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:n},{name:"max",type:n}]),{inputs:[0]})},hw=e=>{e.compute(Pe(e.inputs[0],"Ceil","ceil"))},mw=e=>{e.compute(Pe(e.inputs[0],"Cos","cos"))},gw=e=>{e.compute(Pe(e.inputs[0],"Cosh","cosh"))},Ma=e=>Ge(e),yw=(e,t)=>{let r=pt(e.inputs[0].dataType);e.compute(Pe(e.inputs[0],"Elu",n=>`elu_vf32(${n})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},vo=(e="f32")=>`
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
}`,ww=e=>{let t=pt(e.inputs[0].dataType);e.compute(Pe(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,vo(t)))},bw=e=>{e.compute(Pe(e.inputs[0],"Exp","exp"))},vw=e=>{e.compute(Pe(e.inputs[0],"Floor","floor"))},_w=e=>{let t=pt(e.inputs[0].dataType);e.compute(Pe(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,vo(t)))},$w=(e,t)=>{let r=pt(e.inputs[0].dataType);e.compute(Pe(e.inputs[0],"LeakyRelu",n=>`select(leaky_relu_alpha_ * ${n}, ${n}, ${n} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},xw=e=>{e.compute(Pe(e.inputs[0],"Not",t=>`!${t}`))},Tw=e=>{e.compute(Pe(e.inputs[0],"Neg",t=>`-${t}`))},Sw=e=>{e.compute(Pe(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},Ew=e=>{let t=pt(e.inputs[0].dataType);e.compute(Pe(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},kw=e=>{e.compute(Pe(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},Iw=e=>Ge(e),Cw=(e,t)=>{let r=pt(e.inputs[0].dataType);e.compute(Pe(e.inputs[0],"HardSigmoid",n=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${n} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},Aw=e=>{let t=pt(e.inputs[0].dataType);e.compute(Pe(e.inputs[0],"HardSwish",r=>`${r} * max(vec4<${t}>(0.0), min(vec4<${t}>(1.0), vec4<${t}>(${t}(1.0 / 6.0)) * ${r} + vec4<${t}>(0.5)))`))},Ow=e=>{e.compute(Pe(e.inputs[0],"Sin","sin"))},zw=e=>{e.compute(Pe(e.inputs[0],"Sinh","sinh"))},Bw=e=>{e.compute(Pe(e.inputs[0],"Sqrt","sqrt"))},Rw=e=>{e.compute(Pe(e.inputs[0],"Tan","tan"))},td=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,Mw=e=>{e.compute(Pe(e.inputs[0],"Tanh",td))},Hd=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${td("v")};
}
`,jd=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,Nw=e=>{let t=pt(e.inputs[0].dataType);e.compute(Pe(e.inputs[0],"FastGelu",jd,Hd(t),void 0,e.inputs[0].dataType))},Dw=(e,t)=>{let r=pt(e.inputs[0].dataType);return e.compute(Pe(e.inputs[0],"ThresholdedRelu",n=>`select(vec4<${r}>(0.0), ${n}, ${n} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},Uw=e=>{e.compute(Pe(e.inputs[0],"Log","log"))},xh=(e,t)=>`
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
`,Th=e=>`quick_gelu_impl(${e})`,Lw=(e,t)=>{let r=pt(e.inputs[0].dataType);e.compute(Pe(e.inputs[0],"QuickGelu",Th,xh(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),Sh,Eh,Pw,P_=Y(()=>{"use strict";$e(),Te(),Wp(),Sh=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Eh=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=K("input",e[0].dataType,e[0].dims,4),n=K("bias",e[0].dataType,[e[0].dims[2]],4),i=de("output",e[0].dataType,t,4),a=F.size(t)/4,s=ct(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)}}),getShaderSource:o=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${o.declareVariables(r,n,i)}

  ${vo(s)}

  ${o.mainStart()}
    ${o.guardAgainstOutOfBoundsWorkgroupSizes(a)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${i.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},Pw=e=>{Sh(e.inputs),e.compute(Eh(e.inputs))}}),kh,Ih,Xt,Ww,Gw,qw,Vw,Fw,Hw,jw,Kw,Zw,Yw,W_=Y(()=>{"use strict";ge(),$e(),Te(),kh=(e,t,r,n,i,a,s,o,u,c,h,m)=>{let g,v;typeof o=="string"?g=v=(x,O)=>`${o}((${x}),(${O}))`:typeof o=="function"?g=v=o:(g=o.scalar,v=o.vector);let $=de("outputData",h,n.length,4),E=K("aData",u,t.length,4),A=K("bData",c,r.length,4),T;if(i)if(a){let x=F.size(t)===1,O=F.size(r)===1,B=t.length>0&&t[t.length-1]%4===0,M=r.length>0&&r[r.length-1]%4===0;x||O?T=$.setByOffset("global_idx",v(x?`${E.type.value}(${E.getByOffset("0")}.x)`:E.getByOffset("global_idx"),O?`${A.type.value}(${A.getByOffset("0")}.x)`:A.getByOffset("global_idx"))):T=`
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
      }`},Ih=(e,t,r,n,i,a,s=r.dataType)=>{let o=r.dims.map(Number),u=n.dims.map(Number),c=!F.areEqual(o,u),h=o,m=F.size(o),g=!1,v=!1,$=[c];if(c){let E=Jn.calcShape(o,u,!1);if(!E)throw new Error("Can't perform binary op on the given tensors");h=E.slice(),m=F.size(h);let A=F.size(o)===1,T=F.size(u)===1,x=o.length>0&&o[o.length-1]%4===0,O=u.length>0&&u[u.length-1]%4===0;$.push(A),$.push(T),$.push(x),$.push(O);let B=1;for(let M=1;M<h.length;M++){let D=o[o.length-M],S=u[u.length-M];if(D===S)B*=D;else break}B%4===0?(v=!0,g=!0):(A||T||x||O)&&(g=!0)}else g=!0;return $.push(g),{name:e,shaderCache:{hint:t+$.map(E=>E.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:E=>kh(E,o,u,h,g,c,v,i,r.dataType,n.dataType,s,a),getRunData:()=>({outputs:[{dims:h,dataType:s}],dispatchGroup:{x:Math.ceil(m/64/4)},programUniforms:[{type:12,data:Math.ceil(F.size(h)/4)},...ce(o,u,h)]})}},Xt=(e,t,r,n,i,a)=>{e.compute(Ih(t,i??"",e.inputs[0],e.inputs[1],r,n,a))},Ww=e=>{Xt(e,"Add",(t,r)=>`${t}+${r}`)},Gw=e=>{Xt(e,"Div",(t,r)=>`${t}/${r}`)},qw=e=>{Xt(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},Vw=e=>{Xt(e,"Mul",(t,r)=>`${t}*${r}`)},Fw=e=>{let t=K("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;Xt(e,"Pow",{scalar:(r,n)=>`pow_custom(${r},${n})`,vector:(r,n)=>`pow_vector_custom(${r},${n})`},`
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
      `)},Hw=e=>{Xt(e,"Sub",(t,r)=>`${t}-${r}`)},jw=e=>{Xt(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},Kw=e=>{Xt(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},Zw=e=>{Xt(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},Yw=e=>{Xt(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),Ch,Ah,Qw,Xw,G_=Y(()=>{"use strict";ge(),$e(),et(),Te(),Ch=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,n=e[r],i=n.dataType,a=n.dims.length;e.forEach((s,o)=>{if(o!==r){if(s.dataType!==i)throw new Error("input tensors should be one type");if(s.dims.length!==a)throw new Error("input tensors should have the same shape");s.dims.forEach((u,c)=>{if(c!==t&&u!==n.dims[c])throw new Error("non concat dimensions must match")})}})},Ah=(e,t,r,n,i=0)=>{let a=e.reduce((T,x)=>T+F.size(x.dims),0),s=new Array(e.length),o=new Array(e.length),u=new Array(e.length),c=0,h=i,m=[],g=[],v=[{type:12,data:a}];for(let T=0;T<e.length;++T)s[T]=c,o[T]=h,c+=F.size(e[T].dims),h+=e[T].dims[t],g.push(e[T].dims.length),u[T]=K(`input${T}`,n,g[T]),m.push("rank"),v.push({type:12,data:s[T]}),v.push({type:12,data:o[T]});for(let T=0;T<e.length;++T)v.push(...ce(e[T].dims));v.push(...ce(r));let $=de("output",n,r.length),E=u.map((T,x)=>{let O=`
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
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:r,dataType:n}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:v}),getShaderSource:A}},Qw=(e,t)=>{let r=e.inputs,n=r[0].dims,i=F.normalizeAxis(t.axis,n.length);Ch(r,i);let a=n.slice();a[i]=r.reduce((c,h)=>c+(h.dims.length>i?h.dims[i]:0),0);let s=r.filter(c=>F.size(c.dims)>0);if(s.length===0){e.output(0,a);return}let o=e.deviceLimits.maxStorageBuffersPerShaderStage-1,u=0;for(let c=0;c<s.length;c+=o){let h=s.slice(c,c+o);e.compute(Ah(h,i,a,r[0].dataType,u),{inputs:h,outputs:[0]}),u+=h.reduce((m,g)=>m+g.dims[i],0)}},Xw=e=>Ge({axis:e.axis})}),$n,xn,Tn,Gp,kn=Y(()=>{"use strict";ge(),$e(),$n=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},xn=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},Tn=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},Gp=e=>{let t=(e==null?void 0:e.activation)||"";if(t==="HardSigmoid"){let[r,n]=(e==null?void 0:e.activation_params)||[.2,.5];return{activation:t,alpha:r,beta:n}}else if(t==="Clip"){let[r,n]=(e==null?void 0:e.activation_params)||[xy,Ty];return{activation:t,clipMax:n,clipMin:r}}else if(t==="LeakyRelu"){let[r]=(e==null?void 0:e.activation_params)||[.01];return{activation:t,alpha:r}}return{activation:t}}}),gt,Jw,qp=Y(()=>{"use strict";gt=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},Jw=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),eb,q_=Y(()=>{"use strict";eb=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),Ua,Vp,Fp=Y(()=>{"use strict";ge(),$e(),Te(),kn(),Ua=(e,t,r,n,i)=>{let a=n-r;return`
      ${Array.from({length:r}).map((s,o)=>`
      if (${pe(t.shape,o,t.rank)} != 1) {
        ${t.indicesSet(e,o,pe(i,o+a,n))}
      } else {
        ${t.indicesSet(e,o,0)}
      }`).join("")}
`},Vp=(e,t,r,n,i=!1,a)=>{let s=e[0].dims,o=e[1].dims,u=s[s.length-2],c=o[o.length-1],h=s[s.length-1],m=Je(c),g=Je(h),v=Je(u),$=F.size(r)/m/v,E=e.length>2,A=n?n.slice(0,-2):r.slice(0,-2),T=[F.size(A),u,c],x=[{type:12,data:$},{type:12,data:u},{type:12,data:c},{type:12,data:h}];xn(t,x),x.push(...ce(A,s,o)),E&&x.push(...ce(e[2].dims)),x.push(...ce(T));let O=B=>{let M=Up("batch_dims",e[0].dataType,A.length),D=K("a",e[0].dataType,s.length,g),S=K("b",e[1].dataType,o.length,m),k=de("output",e[0].dataType,T.length,m),G=ct(k.type.tensor),j=$n(t,k.type.value,G),J=[D,S],Q="";if(E){let se=i?m:1;J.push(K("bias",e[2].dataType,e[2].dims.length,se)),Q=`${i?`value += bias[col / ${se}];`:`value += ${k.type.value}(bias[row + i]);`}`}let V=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];Tn(t,V);let N=()=>{let se=`var a_data: ${D.type.value};`;for(let ue=0;ue<g;ue++)se+=`
              let b_data${ue} = b[(b_offset + (k + ${ue}) * uniforms.N + col) / ${m}];`;for(let ue=0;ue<v;ue++){se+=`a_data = a[(a_offset + (row + ${ue}) * uniforms.K + k) / ${g}];`;for(let le=0;le<g;le++)se+=`
            values[${ue}] = fma(${S.type.value}(a_data${g===1?"":`[${le}]`}), b_data${le}, values[${ue}]);
`}return se};return`
  ${B.registerUniforms(V).registerInternalVariables(M).declareVariables(...J,k)}
  ${B.mainStart()}
    ${B.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${m})) * ${m};
    var index1 = global_idx / (uniforms.N / ${m});
    let stride1 = uniforms.M / ${v};
    let row = (index1 % stride1) * ${v};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${M.offsetToIndices("batch")};`}

    var a_indices: ${D.type.indices};
    ${Ua("a_indices",D,D.rank-2,M.rank,"batch_indices")}
    ${D.indicesSet("a_indices",D.rank-2,0)}
    ${D.indicesSet("a_indices",D.rank-1,0)}
    let a_offset = ${D.indicesToOffset("a_indices")};

    var b_indices: ${S.type.indices};
    ${Ua("b_indices",S,S.rank-2,M.rank,"batch_indices")}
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
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${m};${g};${v};${i}`,inputDependencies:E?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil($/64)},programUniforms:x}),getShaderSource:O}}}),Oh,zh,Kd,rd,Bh,Zd,Rh,zo,Hp=Y(()=>{"use strict";ge(),$e(),Te(),kn(),Fp(),qp(),Oh=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,zh=(e,t)=>e?`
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
        }`,Kd=(e,t,r="f32",n,i=!1,a=32,s=!1,o=32)=>{let u=t[1]*e[1],c=t[0]*e[0],h=i?u:a,m=i?a:u,g=h/t[0],v=a/t[1];if(!((i&&g===4&&e[1]===4||!i&&(g===3||g===4))&&h%t[0]===0&&a%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${i} is true, innerElementSize ${g} and workPerThread[1] ${e[1]} must be 4.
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
          ${Oh(i,n)}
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

          ${zh(i,g)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},rd=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,Bh=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",Zd=(e,t,r="f32",n,i=!1,a=32,s=!1,o=32,u=!1)=>{let c=e[1]*t[1],h=e[0]*t[0],m=i?c:a,g=i?a:c;if(!(g%t[1]===0&&m%t[0]===0&&a%t[1]===0))throw new Error(`tileAHight ${g} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${m} must be divisible by workgroupSize[0]${t[0]}, tileInner ${a} must be divisible by workgroupSize[1]${t[1]}`);let v=g/t[1],$=m/t[0],E=a/t[1],A=u?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${c};
    let globalColStart = i32(workgroupId.x) * ${h};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${g}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${m}; inputCol = inputCol + ${t[0]}) {
          ${rd(i,n)}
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
      ${rd(i,n)}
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
      ${Bh(i)}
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
`},Rh=(e,t,r,n,i=!1)=>{let[a,s,o,u]=n,c=ct(n[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${gt(e,c)} {
      var value = ${gt(e,c)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${s.type.indices};
        ${Ua("aIndices",s,s.rank-2,a.rank,"batchIndices")}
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
        ${Ua("bIndices",o,o.rank-2,a.rank,"batchIndices")}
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
    `},zo=(e,t,r,n,i=!1,a)=>{let s=e[0].dims,o=e[1].dims,u=s.slice(0,-2),c=o.slice(0,-2),h=n?n.slice(0,-2):r.slice(0,-2),m=F.size(h),g=s[s.length-2],v=s[s.length-1],$=o[o.length-1],E=v%4===0&&$%4===0,A=g<=8?[4,1,1]:[4,4,1],T=[8,8,1],x=[Math.ceil($/T[0]/A[0]),Math.ceil(g/T[1]/A[1]),Math.ceil(m/T[2]/A[2])],O=E?4:1,B=[...u,g,v/O],M=B.length,D=[...c,v,$/O],S=D.length,k=[m,g,$/O],G=[{type:6,data:g},{type:6,data:$},{type:6,data:v}];xn(t,G),G.push(...ce(h,B,D));let j=["rank","rank"],J=e.length>2;J&&(G.push(...ce(e[2].dims)),j.push("rank")),G.push(...ce(k));let Q=V=>{let N=h.length,se=Up("batchDims",e[0].dataType,N,1),ue=ct(e[0].dataType),le=K("a",e[0].dataType,M,O),ne=K("b",e[1].dataType,S,O),ie=de("result",e[0].dataType,k.length,O),Le=[le,ne];if(J){let Ae=i?O:1;Le.push(K("bias",e[2].dataType,e[2].dims.length,Ae))}let W=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];Tn(t,W);let re=ct(ie.type.tensor),oe=$n(t,ie.type.value,re),Z=Rh(O,J,oe,[se,le,ne,ie],i);return`
  ${V.registerUniforms(W).registerInternalVariables(se).declareVariables(...Le,ie)}
  ${Z}
  ${E?Kd(A,T,ue,se):Zd(A,T,ue,se)}
                   `};return{name:"MatMul",shaderCache:{hint:`${A};${t.activation};${E};${i}`,inputDependencies:j},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:x[0],y:x[1],z:x[2]},programUniforms:G}),getShaderSource:Q}}}),Mh,tb,V_=Y(()=>{"use strict";ge(),Sr(),Te(),kn(),qp(),q_(),Hp(),Mh=(e,t,r,n,i=!1,a,s=4,o=4,u=4,c="f32")=>{let h=G=>{switch(G){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${c}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${G} is not supported.`)}},m=G=>{switch(G){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${G} is not supported.`)}},g=e?`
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
    return ${gt(o,c)}(0.0);`,M=gt(u,c),D=gt(e?s:o,c),S=gt(e?o:s,c),k=$n(a,M,c);return`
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
      ${Jw(i)}
      ${k}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},tb=(e,t,r,n,i,a,s,o,u)=>{let c=t.format==="NHWC",h=c?e[0].dims[3]:e[0].dims[1],m=r[0],g=c?r[2]:r[3],v=c?r[1]:r[2],$=c?r[3]:r[1],E=c&&(h%4===0||h%3===0)&&$%4===0,A=c?$:g*v,T=c?g*v:$,x=[8,8,1],O=n<=8?[4,1,1]:[4,4,1],B=[Math.ceil(A/x[0]/O[0]),Math.ceil(T/x[1]/O[1]),Math.ceil(m/x[2]/O[2])];Ue("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${B}`);let M=E?c&&h%4!==0?3:4:1,D=x[1]*O[1],S=x[0]*O[0],k=Math.max(x[0]*M,x[1]),G=n%D===0,j=i%S===0,J=a%k===0,Q=E?[M,4,4]:[1,1,1],V=[{type:6,data:n},{type:6,data:i},{type:6,data:a},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];xn(t,V),V.push(...ce(e[0].dims,e[1].dims));let N=["rank","rank"];s&&(V.push(...ce(e[2].dims)),N.push("rank")),V.push(...ce(r));let se=ue=>{let le=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];Tn(t,le);let ne=E?4:1,ie=ct(e[0].dataType),Le=`
      fn setOutputAtIndex(flatIndex : i32, value : ${E?`vec4<${ie}>`:ie}) {
        result[flatIndex] = ${E?`vec4<${ie}>`:ie}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${E?`vec4<${ie}>`:ie}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${E?"/ 4":""}, value);
      }`,W=K("x",e[0].dataType,e[0].dims.length,M===3?1:M),re=K("w",e[1].dataType,e[1].dims.length,ne),oe=[W,re],Z=de("result",e[0].dataType,r.length,ne);if(s){let Ae=K("bias",e[2].dataType,e[2].dims.length,ne);oe.push(Ae),Le+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${E?`vec4<${ie}>`:ie} {
          return bias[coords.${c?"w":"y"}${E?"/ 4":""}];
        }`}return`
        ${eb("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${ue.registerUniforms(le).declareVariables(...oe,Z)}
        ${Le}
        ${Mh(c,G,j,J,s,t,Q[0],Q[1],Q[2],ie)}
        ${E?Kd(O,x,ie,void 0,!c,k):Zd(O,x,ie,void 0,!c,k,!1,void 0,o)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${M};${E};${G};${j};${J};${D};${S};${k}`,inputDependencies:N},getRunData:()=>({outputs:[{dims:u?u(r):r,dataType:e[0].dataType}],dispatchGroup:{x:B[0],y:B[1],z:B[2]},programUniforms:V}),getShaderSource:se}}}),Nh,nd,Sa,Dh,id,Uh,rb,nb,F_=Y(()=>{"use strict";ge(),Sr(),$e(),Te(),kn(),qp(),Nh=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},nd=e=>typeof e=="number"?[e,e,e]:e,Sa=(e,t)=>t<=1?e:e+(e-1)*(t-1),Dh=(e,t,r,n=1)=>{let i=Sa(t,n);return Math.floor((e[0]*(r-1)-r+i)/2)},id=(e,t,r,n,i)=>{i==null&&(i=Dh(e,t[0],n[0]));let a=[0,0,0,r];for(let s=0;s<3;s++)e[s]+2*i>=t[s]&&(a[s]=Math.trunc((e[s]-t[s]+2*i)/n[s]+1));return a},Uh=(e,t,r,n,i,a,s,o,u,c)=>{let h,m,g,v;if(e==="VALID"&&(e=0),typeof e=="number"){h={top:e,bottom:e,left:e,right:e,front:e,back:e};let $=id([t,r,n,1],[o,u,c],1,[i,a,s],e);m=$[0],g=$[1],v=$[2]}else if(Array.isArray(e)){if(!e.every((E,A,T)=>E===T[0]))throw Error(`Unsupported padding parameter: ${e}`);h={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let $=id([t,r,n,1],[o,u,c],1,[i,a,s],e[0]);m=$[0],g=$[1],v=$[2]}else if(e==="SAME_UPPER"){m=Math.ceil(t/i),g=Math.ceil(r/a),v=Math.ceil(n/s);let $=(m-1)*i+o-t,E=(g-1)*a+u-r,A=(v-1)*s+c-n,T=Math.floor($/2),x=$-T,O=Math.floor(E/2),B=E-O,M=Math.floor(A/2),D=A-M;h={top:O,bottom:B,left:M,right:D,front:T,back:x}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:h,outDepth:m,outHeight:g,outWidth:v}},rb=(e,t,r,n,i,a=!1,s="channelsLast")=>{let o,u,c,h,m;if(s==="channelsLast")[o,u,c,h,m]=e;else if(s==="channelsFirst")[o,m,u,c,h]=e;else throw new Error(`Unknown dataFormat ${s}`);let[g,,v,$,E]=t,[A,T,x]=nd(r),[O,B,M]=nd(n),D=Sa(v,O),S=Sa($,B),k=Sa(E,M),{padInfo:G,outDepth:j,outHeight:J,outWidth:Q}=Uh(i,u,c,h,A,T,x,D,S,k),V=a?g*m:g,N=[0,0,0,0,0];return s==="channelsFirst"?N=[o,V,j,J,Q]:s==="channelsLast"&&(N=[o,j,J,Q,V]),{batchSize:o,dataFormat:s,inDepth:u,inHeight:c,inWidth:h,inChannels:m,outDepth:j,outHeight:J,outWidth:Q,outChannels:V,padInfo:G,strideDepth:A,strideHeight:T,strideWidth:x,filterDepth:v,filterHeight:$,filterWidth:E,effectiveFilterDepth:D,effectiveFilterHeight:S,effectiveFilterWidth:k,dilationDepth:O,dilationHeight:B,dilationWidth:M,inShape:e,outShape:N,filterShape:t}},nb=(e,t,r,n,i,a)=>{let s=a==="channelsLast",o=s?e[0].dims[3]:e[0].dims[1],u=!1,c=[64,1,1],h={x:r.map((x,O)=>O)},m=[Math.ceil(Nh(h.x.map(x=>r[x]))/c[0]),1,1];Ue("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${m}`);let g=u?s&&o%4!==0?3:4:1,v=F.size(r),$=[{type:12,data:v},{type:12,data:n},{type:12,data:i},{type:12,data:t.strides},{type:12,data:t.dilations}];xn(t,$),$.push(...ce(e[0].dims,e[1].dims));let E=["rank","rank"],A=e.length===3;A&&($.push(...ce(e[2].dims)),E.push("rank")),$.push(...ce(r));let T=x=>{let O=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:n.length},{name:"pads",type:"u32",length:i.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];Tn(t,O);let B=u?4:1,M=ct(e[0].dataType),D=K("x",e[0].dataType,e[0].dims.length,g===3?1:g),S=K("W",e[1].dataType,e[1].dims.length,B),k=[D,S],G=de("result",e[0].dataType,r.length,B),j="";if(A){let V=K("bias",e[2].dataType,e[2].dims.length,B);k.push(V),j+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${u?`vec4<${M}>`:M} {
          return bias[${s?pe("coords",4,5):pe("coords",1,5)}${u?"/ 4":""}];
        }`}let J=gt(g,M),Q=$n(t,J,M);return`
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
              ${Q}
              result[global_idx] = ${M}(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${s};${g};${A}`,inputDependencies:E},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:m[0],y:m[1],z:m[2]},programUniforms:$}),getShaderSource:T}}}),ib,ab,H_=Y(()=>{"use strict";ge(),$e(),Te(),kn(),ib=(e,t,r,n)=>{let i=e.length>2,a=i?"value += b[output_channel];":"",s=e[0].dims,o=e[1].dims,u=t.format==="NHWC",c=u?r[3]:r[1],h=c/t.group,m=u&&h>=4?Je(c):1,g=F.size(r)/m,v=[{type:12,data:g},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:h}];xn(t,v),v.push(...ce(s,[o[0],o[1],o[2],o[3]/m]));let $=i?["rank","rank","rank"]:["rank","rank"];v.push(...ce([r[0],r[1],r[2],r[3]/m]));let E=A=>{let T=de("output",e[0].dataType,r.length,m),x=ct(T.type.tensor),O=$n(t,T.type.value,x),B=K("x",e[0].dataType,s.length),M=K("w",e[1].dataType,o.length,m),D=[B,M];i&&D.push(K("b",e[2].dataType,e[2].dims,m));let S=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];Tn(t,S);let k=u?`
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
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${m}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:v}),getShaderSource:E}},ab=(e,t,r,n)=>{let i=e.length>2,a=Je(r[3]),s=Je(r[2]),o=F.size(r)/a/s,u=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/a],c=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/a],h=[r[0],r[1],r[2],r[3]/a],m=[{type:12,data:o},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];xn(t,m),m.push(...ce(u,c,h));let g=(s-1)*t.strides[1]+c[1],v=$=>{let E=de("output",e[0].dataType,h.length,a),A=ct(E.type.tensor),T=$n(t,E.type.value,A),x=K("x",e[0].dataType,u.length,a),O=K("w",e[1].dataType,c.length,a),B=[x,O];i&&B.push(K("b",e[2].dataType,e[2].dims,a));let M=i?"value += b[output_channel];":"",D=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return Tn(t,D),`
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
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${a};${s};${g};${c[0]};${c[1]}`,inputDependencies:i?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:m}),getShaderSource:v}}}),Lh,po,Ph,co,Yd,ad,Wh,Gh,Qd,j_=Y(()=>{"use strict";$e(),V_(),F_(),Hp(),H_(),kn(),Fp(),Nr(),Lh=(e,t,r,n,i,a)=>{let s=e[0],o=e.slice(a?1:2,a?3:4),u=o.length,c=t[0],h=t.slice(2).map((g,v)=>g+(g-1)*(r[v]-1)),m=o.map((g,v)=>g+n[v]+n[v+u]).map((g,v)=>Math.floor((g-h[v]+i[v])/i[v]));return m.splice(0,0,s),m.splice(a?3:1,0,c),m},po=[2,3,1,0],Ph=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],n=e[1].dims[1]*t.group;if(r!==n)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let i=e[0].dims.length-2;if(t.dilations.length!==i)throw new Error(`dilations should be ${i}D`);if(t.strides.length!==i)throw new Error(`strides should be ${i}D`);if(t.pads.length!==i*2)throw new Error(`pads should be ${i*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},co=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let a=2;a<t[1].dims.length;++a)r[a-2]===0&&(r[a-2]=t[1].dims[a]);let n=e.pads.slice();Ao.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,n,e.format==="NHWC",e.autoPad);let i=Object.assign({},e);return Object.assign(i,{kernelShape:r,pads:n}),i},Yd=e=>{let t=Gp(e),r=e.format,n=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],i=e.dilations,a=e.group,s=e.kernel_shape,o=e.pads,u=e.strides,c=e.w_is_const();return{autoPad:n,format:r,dilations:i,group:a,kernelShape:s,pads:o,strides:u,wIsConst:c,...t,cacheKey:`${e.format};${t.activation};`}},ad=(e,t,r,n)=>{let i=r.format==="NHWC",a=Lh(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,i);if(r.group!==1){let D=[t[0]];if(i){let S=e.kernelCustomData.wT??e.compute(Ut(t[1],po),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=S),D.push(S)}else D.push(t[1]);t.length===3&&D.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&i&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(ab(D,r,a,n),{inputs:D}):e.compute(ib(D,r,a,n),{inputs:D});return}let s=t.length===3,o=t[0].dims[i?1:2],u=t[0].dims[i?2:3],c=t[0].dims[i?3:1],h=t[1].dims[2],m=t[1].dims[3],g=a[i?1:2],v=a[i?2:3],$=a[i?3:1],E=i&&h===o&&m===u&&r.pads[0]===0&&r.pads[1]===0;if(E||h===1&&m===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let D=a[0],S,k,G,j=[];if(i){let V=e.kernelCustomData.wT??e.compute(Ut(t[1],po),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=V),E){let N=o*u*c;S=t[0].reshape([1,D,N]),k=V.reshape([1,N,$]),G=[1,D,$]}else S=t[0].reshape([D,o*u,c]),k=V.reshape([1,c,$]),G=[D,g*v,$];j.push(S),j.push(k)}else S=t[0].reshape([D,c,o*u]),k=t[1].reshape([1,$,c]),G=[D,$,g*v],j.push(k),j.push(S);s&&j.push(t[2]);let J=G[2],Q=j[0].dims[j[0].dims.length-1];J<8&&Q<8?e.compute(Vp(j,r,a,G,i,n),{inputs:j}):e.compute(zo(j,r,a,G,i,n),{inputs:j});return}let A=!0,T=e.kernelCustomData.wT??e.compute(Ut(t[1],po),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=T);let x=[t[0],T];s&&x.push(t[2]);let O=i?g*v:$,B=i?$:g*v,M=h*m*c;e.compute(tb(x,r,a,O,B,M,s,A,n),{inputs:x})},Wh=(e,t)=>{let r=t.format==="NHWC",n=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&n.push(e.inputs[2]);let i=[0,t.pads[0],0,t.pads[1]],a=[1].concat(t.strides),s=[1].concat(t.dilations),o=[1].concat(t.kernelShape),u=co({...t,pads:i,strides:a,dilations:s,kernelShape:o},n);ad(e,n,u,c=>r?[c[0],c[2],c[3]]:[c[0],c[1],c[3]])},Gh=(e,t,r)=>{let n=r.format==="NHWC"?"channelsLast":"channelsFirst",i=co(r,t),a=r.autoPad==="NOTSET"?r.pads:r.autoPad,s=rb(t[0].dims,t[1].dims,r.strides,r.dilations,a,!1,n);e.compute(nb(t,i,s.outShape,[s.filterDepth,s.filterHeight,s.filterWidth],[s.padInfo.front,s.padInfo.top,s.padInfo.left],n))},Qd=(e,t)=>{if(Ph(e.inputs,t),e.inputs[0].dims.length===3)Wh(e,t);else if(e.inputs[0].dims.length===5)Gh(e,e.inputs,t);else{let r=co(t,e.inputs);ad(e,e.inputs,r)}}}),sb,K_=Y(()=>{"use strict";ge(),Sr(),$e(),Te(),sb=(e,t,r)=>{let n=e.length>2,i=t.outputShape,a=t.format==="NHWC",s=t.group,o=e[1].dims,u=o[2]/s,c=o[3],h=a?Je(u):1,m=a&&c===1&&u>=4,g=m?Math.floor(u/4)*4:Math.floor(u/h)*h,v=u-g,$=a?Je(c):1,E=a?c===1?h:$:1,A=F.size(i)/$,T=[Math.ceil(A/64),1,1];Ue("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${T}`);let x=["rank","rank"],O=[t.strides[0],t.strides[1]],B=[t.kernelShape[a?1:2],t.kernelShape[a?2:3]],M=[t.dilations[0],t.dilations[1]],D=[B[0]+(t.dilations[0]<=1?0:(t.kernelShape[a?1:2]-1)*(t.dilations[0]-1)),B[1]+(t.dilations[1]<=1?0:(t.kernelShape[a?2:3]-1)*(t.dilations[1]-1))],S=[D[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),D[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],k=[{type:12,data:A},{type:12,data:O},{type:12,data:B},{type:12,data:M},{type:12,data:D},{type:6,data:S},{type:12,data:g},{type:12,data:u},{type:12,data:c},...ce(e[0].dims,e[1].dims)];n&&(k.push(...ce(e[2].dims)),x.push("rank")),k.push(...ce(i));let G=j=>{let J=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:O.length},{name:"filter_dims",type:"u32",length:B.length},{name:"dilations",type:"u32",length:B.length},{name:"effective_filter_dims",type:"u32",length:D.length},{name:"pads",type:"i32",length:S.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],Q=ct(e[0].dataType),V=a?1:2,N=a?2:3,se=a?3:1,ue=K("W",e[1].dataType,e[1].dims.length,E),le=K("Dy",e[0].dataType,e[0].dims.length,h),ne=[le,ue];n&&ne.push(K("bias",e[2].dataType,[i[se]].length,$));let ie=de("result",e[0].dataType,i.length,$),Le=()=>{let oe="";if(m)h===4?oe+=`
        let xValue = ${le.getByOffset("x_offset")};
        let wValue = ${ue.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:h===2?oe+=`
          dotProd = dotProd + dot(vec4<${Q}>(${le.getByOffset("x_offset")}, ${le.getByOffset("x_offset + 1u")}), vec4<${Q}>(${ue.getByOffset("w_offset")}, ${ue.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:h===1&&(oe+=`
          dotProd = dotProd + dot(vec4<${Q}>(${le.getByOffset("x_offset")}, ${le.getByOffset("x_offset + 1u")}, ${le.getByOffset("x_offset + 2u")}, ${le.getByOffset("x_offset + 3u")}), vec4<${Q}>(${ue.getByOffset("w_offset")}, ${ue.getByOffset("w_offset + 1u")}, ${ue.getByOffset("w_offset + 2u")}, ${ue.getByOffset("w_offset + 3u")}));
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
            let outputIndices = ${ie.offsetToIndices(`global_idx * ${$}`)};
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
            ${ie.setByOffset("global_idx","value")};
          `;return`
    ${j.registerUniforms(J).declareVariables(...ne,ie)}
      ${j.mainStart()}
      ${j.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${re}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${h}${E}${$}${m}${v}`,inputDependencies:x},getRunData:()=>({dispatchGroup:{x:T[0],y:T[1],z:T[2]},outputs:[{dims:r?r(i):i,dataType:e[0].dataType}],programUniforms:k}),getShaderSource:G}}}),qh,Vh,Fh,sd,ob,Hh,od,jh,ub,Z_=Y(()=>{"use strict";K_(),kn(),Nr(),qh=(e,t,r,n,i,a)=>(e-1)*t+r+(n-1)*i+1-a,Vh=(e,t,r,n,i)=>{let a=Math.floor(e/2);t==="SAME_UPPER"?(r[n]=a,r[i]=e-a):t==="SAME_LOWER"&&(r[n]=e-a,r[i]=a)},Fh=(e,t,r,n,i,a,s,o,u,c)=>{let h=e.length-2,m=c.length===0;u.length<h&&u.push(...Array(h-u.length).fill(0));let g=e[0],v=t[o?3:1]*i;for(let $=0,E=e.length-h-(o?1:0);$<h;++$,++E){let A=e[E],T=m?A*s[$]:c[$],x=qh(A,s[$],a[$],t[E],r[$],T);Vh(x,n,a,$,$+h),m&&c.push(s[$]*(A-1)+u[$]+(t[E]-1)*r[$]+1-a[$]-a[$+h])}c.splice(0,0,g),c.splice(o?3:1,0,v)},sd=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((m,g)=>m*g,1)===0){r.length=0;for(let m=2;m<t[1].dims.length;++m)r.push(t[1].dims[m])}let n=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(n?3:1,0,t[1].dims[1]);let i=e.pads.slice(),a=e.outputShape.slice(),s=e.outputPadding.slice(),o=t[0].dims,u=e.dilations.slice();if(u.reduce((m,g)=>m+g,0)===0){let m=t[0].dims.length-2;u=new Array(m).fill(1)}let c=e.strides.slice();if(c.reduce((m,g)=>m+g,0)===0){let m=t[0].dims.length-2;c=new Array(m).fill(1)}Fh(o,r,u,e.autoPad,e.group,i,c,n,s,a);let h=Object.assign({},e);return Object.assign(h,{kernelShape:r,pads:i,outputPadding:s,outputShape:a,dilations:u,strides:c}),h},ob=e=>{let t=Gp(e),r=e.format,n=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],i=e.dilations,a=e.group??1,s=e.kernelShape,o=e.pads,u=e.strides,c=e.wIsConst(),h=e.outputPadding,m=e.outputShape;return{autoPad:n,format:r,dilations:i,group:a,kernelShape:s,outputPadding:h,outputShape:m,pads:o,strides:u,wIsConst:c,...t,cacheKey:`${e.format};${t.activation};`}},Hh=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],n=e[1].dims[0];if(r!==n)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let i=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==i))throw new Error("invalid bias");let a=e[0].dims.length-2;if(t.dilations.reduce((s,o)=>s+o,0)>0&&t.dilations.length!==a)throw new Error(`dilations should be ${a}D`);if(t.strides.reduce((s,o)=>s+o,0)>0&&t.strides.length!==a)throw new Error(`strides should be ${a}D`);if(t.pads.reduce((s,o)=>s+o,0)>0&&t.pads.length!==a*2)throw new Error(`pads should be ${a*2}D`);if(t.outputPadding.length!==a&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${a}D`);if(t.kernelShape.reduce((s,o)=>s+o,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},od=(e,t,r,n)=>{let i=e.kernelCustomData.wT??e.compute(Ut(t[1],[2,3,0,1]),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=i);let a=[t[0],i];t.length===3&&a.push(t[2]),e.compute(sb(a,r,n),{inputs:a})},jh=(e,t)=>{let r=t.format==="NHWC",n=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&n.push(e.inputs[2]);let i=t.kernelShape;(i.length===0||i[0]===0)&&(i=[e.inputs[1].dims[2]]);let a=t.dilations;(a.length===0||a[0]===0)&&(a=[1]);let s=t.strides;(s.length===0||s[0]===0)&&(s=[1]);let o=t.pads;o.length===0&&(o=[0,0]),o=[0,o[0],0,o[1]],s=[1].concat(s),a=[1].concat(a),i=[1].concat(i);let u=t.outputPadding;u=[0].concat(u);let c=sd({...t,pads:o,strides:s,dilations:a,kernelShape:i,outputPadding:u},n);od(e,n,c,h=>r?[h[0],h[2],h[3]]:[h[0],h[1],h[3]])},ub=(e,t)=>{if(Hh(e.inputs,t),e.inputs[0].dims.length===3)jh(e,t);else{let r=sd(t,e.inputs);od(e,e.inputs,r)}}}),Kh,lb,db,Y_=Y(()=>{"use strict";ge(),$e(),et(),Te(),Kh=(e,t,r,n)=>{let i=F.size(t),a=t.length,s=K("input",e,a),o=de("output",e,a),u=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),c=F.normalizeAxis(u,a),h=m=>{let g=` i32(${s.indicesGet("inputIndices","uniforms.axis")}) `,v=pe("uniforms.input_shape","uniforms.axis",a),$=n.reverse?g+(n.exclusive?" + 1":""):"0",E=n.reverse?v:g+(n.exclusive?"":" + 1");return`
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
                }`};return{name:"CumSum",shaderCache:{hint:n.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:[{type:12,data:i},{type:12,data:c},...ce(t,t)]}),getShaderSource:h}},lb=(e,t)=>{let r=e.inputs[0].dims,n=e.inputs[0].dataType,i=e.inputs[1];e.compute(Kh(n,r,i,t),{inputs:[0]})},db=e=>{let t=e.exclusive===1,r=e.reverse===1;return Ge({exclusive:t,reverse:r})}}),Zh,Yh,Qh,pb,cb,Q_=Y(()=>{"use strict";ge(),$e(),et(),Te(),Zh=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},Yh=(e,t,r,n)=>{let i=[];i.push(`fn perm(i: ${n.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let a=0;a<t;++a)i.push(r.indicesSet("a",e[a],`i[${a}]`));return i.push("return a;}"),i.join(`
`)},Qh=(e,t)=>{let r,n,i,a,s,o,u=t.format==="NHWC",c=t.blocksize,h=t.mode==="DCR";u?([r,n,i,a]=e.dims,s=h?[r,n,i,c,c,a/c**2]:[r,n,i,a/c**2,c,c],o=h?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,n,i,a]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],s=h?[r,c,c,a/c**2,n,i]:[r,a/c**2,c,c,n,i],o=h?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let m=e.reshape(s),g=m.dims.length,v=e.dataType,$=K("a",v,g),E=de("output",v,g),A=T=>`
  ${T.registerUniform("output_size","u32").declareVariables($,E)}

  ${Yh(o,g,$,E)}

  ${T.mainStart()}
    ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${E.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${E.setByOffset("global_idx",$.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:T=>{let x=u?[r,n*c,i*c,a/c**2]:[r,a/c**2,n*c,i*c],O=F.size(x),B=m.dims,M=F.sortBasedOnPerm(B,o);return{outputs:[{dims:x,dataType:T[0].dataType}],dispatchGroup:{x:Math.ceil(O/64)},programUniforms:[{type:12,data:O},...ce(B,M)]}},getShaderSource:A}},pb=(e,t)=>{Zh(e.inputs),e.compute(Qh(e.inputs[0],t))},cb=e=>Ge({blocksize:e.blocksize,mode:e.mode,format:e.format})}),_r,Ea,fo,ud,Ir,Xh,Jh,em,ld,dd,pd,tm,rm,cd,nm,fb,hb,X_=Y(()=>{"use strict";ge(),$e(),et(),Te(),_r=256,Ea=512,fo=2*Math.PI,ud=e=>{let t=[],r=e;for(let n of[4,2,3,5])for(;r%n===0;)t.push(n),r/=n;return r===1?t:void 0},Ir=e=>{let t=e.toPrecision(9);return/[.eE]/.test(t)?t:`${t}.0`},Xh=(e,t,r,n,i)=>{let a=r/e,s=Ea-n,o=c=>`smem[${s}u + base + ${c*t}u]`,u=`  for (var t = local_idx; t < ${a}u; t += ${_r}u) {
`;u+=`    let twiddleIndex = t % ${t}u;
    let angleUnit = f32(twiddleIndex);
`,u+=`    var leg: array<vec2<f32>, 5>;
`;for(let c=0;c<e;c++){let h=`${n}u + t + ${c*a}u`;if(c===0)u+=`    leg[0] = smem[${h}];
`;else{let m=i*fo*c/(e*t);u+=`    { let a = ${Ir(m)} * angleUnit; leg[${c}] = cmul(smem[${h}], vec2<f32>(cos(a), sin(a))); }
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
`}else for(let c=0;c<e;c++){let h=["leg[0]"];for(let m=1;m<e;m++){let g=i*fo*(m*c)/e,v=Ir(Math.cos(g)),$=Ir(Math.sin(g));h.push(`vec2<f32>(leg[${m}].x*${v} - leg[${m}].y*${$}, leg[${m}].x*${$} + leg[${m}].y*${v})`)}u+=`    ${o(c)} = ${h.join(" + ")};
`}return`${u}  }
  workgroupBarrier();
`},Jh=(e,t,r)=>{let n="",i=1,a=0;for(let s of e)n+=Xh(s,i,t,a,r),i*=s,a=Ea-a;return{code:n,resultOffset:a}},em=(e,t,r,n,i)=>{let a=e.dims,s=a.length,o=a[s-1],u=a[t],c=r&&n?(u-1)*2:u;i!==void 0&&(c=i);let h=r&&n?1:2,m=n&&!r?Math.floor(c/2)+1:c,g=a.slice();g[t]=m,g[s-1]=h;let v=1;for(let E=t+1;E<s-1;E++)v*=a[E];let $=F.size(a)/o/u;return{dataType:e.dataType,outputDims:g,length:c,signalLength:u,inner:v,batch:$,inputComponents:o,outputComponents:h,outputLength:m,inverse:r,onesided:n}},ld=(e,t)=>[t,e.length,e.inputComponents,e.outputComponents,e.inverse,e.onesided].join(";"),dd=e=>[{type:12,data:e.batch},{type:12,data:e.signalLength},{type:12,data:e.inner},{type:12,data:e.outputLength}],pd=(e,t,r)=>e.registerUniform("batch","u32").registerUniform("signalLength","u32").registerUniform("inner","u32").registerUniform("outputLength","u32").declareVariables(t,r),tm=e=>{let{dataType:t,length:r,inputComponents:n,outputComponents:i,inverse:a,onesided:s}=e,o=pt(t),u=a?1:-1,c=a?1/r:1,h=ud(r),m=g=>{let v=K("x",t,[1]),$=de("y",t,[1]),E=M=>{let D=`inBase + (${M}) * uniforms.inner * ${n}u`,S=`f32(${v.getByOffset(D)})`,k=n===2?`f32(${v.getByOffset(`${D} + 1u`)})`:"0.0";return`vec2<f32>(${S}, ${k})`},A;if(a&&s){let M=Math.floor(r/2)+1,D=r%2===0?`select(provided, provided - 1u, provided == ${M}u)`:"provided";A=`
    let provided = min(uniforms.signalLength, ${M}u);
    for (var i = local_idx; i < ${r}u; i += ${_r}u) {
      if (i < provided) { smem[i] = ${E("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();
    for (var k = local_idx + 1u; k < ${D}; k += ${_r}u) {
      let h = smem[k];
      smem[${r}u - k] = vec2<f32>(h.x, -h.y);
    }
    workgroupBarrier();`}else A=`
    let loadCount = min(uniforms.signalLength, ${r}u);
    for (var i = local_idx; i < ${r}u; i += ${_r}u) {
      if (i < loadCount) { smem[i] = ${E("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();`;let{code:T,resultOffset:x}=Jh(h,r,u),O=c===1?`smem[${x}u + i]`:`smem[${x}u + i] * ${Ir(c)}`,B=i===2?$.setByOffset("off + 1u",`${o}(v.y)`):"";return`
  ${pd(g,v,$)}
  var<workgroup> smem: array<vec2<f32>, ${2*Ea}>;
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${g.mainStart(_r)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${n}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${i}u;
    ${A}
${T}    for (var i = local_idx; i < uniforms.outputLength; i += ${_r}u) {
      let v = ${O};
      let off = outBase + i * uniforms.inner * ${i}u;
      ${$.setByOffset("off",`${o}(v.x)`)}
      ${B}
    }
  }`};return{name:"DFT",shaderCache:{hint:ld(e,"fft"),inputDependencies:["type"]},getShaderSource:m,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:dd(e),dispatchGroup:{x:e.batch}})}},rm=e=>{let{dataType:t,length:r,inputComponents:n,outputComponents:i,inverse:a,onesided:s}=e,o=pt(t),u=a?1:-1,c=a?1/r:1,h=m=>{let g=K("x",t,[1]),v=de("y",t,[1]),$=O=>{let B=`inBase + (${O}) * uniforms.inner * ${n}u`,M=`f32(${g.getByOffset(B)})`,D=n===2?`f32(${g.getByOffset(`${B} + 1u`)})`:"0.0";return`vec2<f32>(${M}, ${D})`},E=a&&s?`fn spectrum(inBase: u32, k: u32) -> vec2<f32> {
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
      let angle = ${Ir(u*fo)} * f32(knMod) / ${Ir(r)};
      acc += cmul(spectrum(inBase, n), vec2<f32>(cos(angle), sin(angle)));
      knMod += k;
      if (knMod >= ${r}u) { knMod -= ${r}u; }`,T=i===2?v.setByOffset("off + 1u",`${o}(v.y)`):"",x=c===1?"acc":`acc * ${Ir(c)}`;return`
  ${pd(m,g,v)}
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${E}
  ${m.mainStart(_r)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${n}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${i}u;
    for (var k = local_idx; k < uniforms.outputLength; k += ${_r}u) {
      var acc = vec2<f32>(0.0, 0.0);
      var knMod = 0u;
      for (var n = 0u; n < ${r}u; n++) {${A}
      }
      let v = ${x};
      let off = outBase + k * uniforms.inner * ${i}u;
      ${v.setByOffset("off",`${o}(v.x)`)}
      ${T}
    }
  }`};return{name:"DFT",shaderCache:{hint:ld(e,"direct"),inputDependencies:["type"]},getShaderSource:h,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:dd(e),dispatchGroup:{x:e.batch}})}},cd=e=>{if(!e||e.dataType===0)return;if(F.size(e.dims)!==1)throw new Error("DFT optional scalar inputs must have exactly 1 element.");if(e.dataType===6)return e.getInt32Array()[0];let t=Number(e.getBigInt64Array()[0]);if(!Number.isSafeInteger(t))throw new Error("DFT optional scalar inputs are out of JavaScript safe integer range.");return t},nm=e=>{if(!e||e.length<1)throw new Error("DFT requires at least 1 input.");let t=e[0].dims;if(t.length<2)throw new Error("DFT input must have at least 2 dimensions.");let r=t[t.length-1];if(r!==1&&r!==2)throw new Error("DFT input's innermost dimension must be 1 (real) or 2 (complex).")},fb=(e,t)=>{nm(e.inputs);let r=e.inputs[0],n=r.dims.length,i=t.inverse!==0,a=t.onesided!==0,s=cd(e.inputs[1]);if(s!==void 0&&s<=0)throw new Error("dft_length must be greater than zero.");let o=F.normalizeAxis(cd(e.inputs[2])??t.axis,n);if(o===n-1)throw new Error("DFT axis must refer to a signal dimension, not the innermost (real/imaginary) dimension.");if(i&&a&&r.dims[n-1]!==2)throw new Error("Inverse one-sided DFT (IRFFT) requires complex-valued input (innermost dimension 2).");let u=em(r,o,i,a,s);if(u.length<=0)throw new Error(`Invalid DFT length: ${u.length}`);let c=u.length<=Ea&&ud(u.length)!==void 0?tm(u):rm(u);e.compute(c,{inputs:[0]})},hb=e=>Ge({axis:e.axis??1,inverse:e.inverse??0,onesided:e.onesided??0})}),ho,ka,fd,im,am,sm,om,hd,um,mb,gb,J_=Y(()=>{"use strict";ge(),$e(),et(),Te(),ho="[a-zA-Z]|\\.\\.\\.",ka="("+ho+")+",fd="^"+ka+"$",im="("+ka+",)*"+ka,am="^"+im+"$",sm=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},om=class{constructor(e,t){var i;this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,n]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(am)))throw new Error("Invalid LHS term");if(r.split(",").forEach((a,s)=>{let o=e[s].dims.slice();if(!a.match(RegExp(fd)))throw new Error("Invalid LHS term");let u=this.processTerm(a,!0,o,s);this.lhs.push(u)}),n==="")n+=[...this.symbolToInfo.entries()].filter(([a,s])=>s.count===1||a==="...").map(([a])=>a).join("");else if(!n.match(RegExp(ka)))throw new Error("Invalid RHS");(i=n.match(RegExp(ho,"g")))==null||i.forEach(a=>{if(a==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let s=this.symbolToInfo.get(a);if(s===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(s.dimValue)}}),this.rhs=this.processTerm(n,!1,this.outputDims)}addSymbol(e,t,r){let n=this.symbolToInfo.get(e);if(n!==void 0){if(n.dimValue!==t&&n.count!==1)throw new Error("Dimension mismatch");n.count++,n.inputIndices.push(r)}else n={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,n)}processTerm(e,t,r,n=-1){let i=r.length,a=!1,s=[],o=0;if(!e.match(RegExp(fd))&&!t&&e!=="")throw new Error("Invalid LHS term");let u=e.match(RegExp(ho,"g")),c=new sm(n);return u==null||u.forEach((h,m)=>{if(h==="..."){if(a)throw new Error("Only one ellipsis is allowed per input term");a=!0;let g=i-u.length+1;if(g<0)throw new Error("Ellipsis out of bounds");if(s=r.slice(o,o+g),this.hasEllipsis){if(this.ellipsisDims.length!==s.length||this.ellipsisDims.toString()!==s.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=s;else throw new Error("Ellipsis must be specified in the LHS");for(let v=0;v<s.length;v++){let $=String.fromCharCode(48+v);c.addSymbol($,m+v),this.addSymbol($,r[o++],n)}}else c.addSymbol(h,m+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(h,r[o++],n)}),c}},hd=e=>e+"_max",um=(e,t,r,n)=>{let i=e.map(c=>c.length).map((c,h)=>K(`input${h}`,t,c)),a=F.size(n),s=de("output",t,n.length),o=[...r.symbolToInfo.keys()].filter(c=>!r.rhs.symbolToIndices.has(c)),u=c=>{let h=[],m="var prod = 1.0;",g="var sum = 0.0;",v="sum += prod;",$=[],E=[],A=[],T=[],x=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((B,M)=>{var D;if(r.rhs.symbolToIndices.has(M)){let S=(D=r.rhs.symbolToIndices.get(M))==null?void 0:D[0];S!==void 0&&r.lhs.forEach((k,G)=>{if(B.inputIndices.includes(G)){let j=k.symbolToIndices.get(M);if(j===void 0)throw new Error("Invalid symbol error");j.forEach(J=>{h.push(`${i[G].indicesSet(`input${G}Indices`,J,s.indicesGet("outputIndices",S))}`)})}})}else r.lhs.forEach((S,k)=>{if(B.inputIndices.includes(k)){let G=S.symbolToIndices.get(M);if(G===void 0)throw new Error("Invalid symbol error");G.forEach(j=>{$.push(`${i[k].indicesSet(`input${k}Indices`,j,`${M}`)}`)}),T.push(`prod *= ${i[k].getByIndices(`input${k}Indices`)};`)}}),E.push(`for(var ${M}: u32 = 0; ${M} < uniforms.${hd(M)}; ${M}++) {`),A.push("}")});let O=x?[...h,`let sum = ${i.map((B,M)=>B.getByIndices(`input${M}Indices`)).join(" * ")};`]:[...h,g,...E,...$,m,...T,v,...A];return`
            ${c.registerUniforms(o.map(B=>({name:`${hd(B)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...i,s)}

            ${c.mainStart()}
            ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${s.offsetToIndices("global_idx")};
            ${i.map((B,M)=>`var input${M}Indices: ${i[M].type.indices};`).join(`
`)}
            ${O.join(`
`)};
            ${s.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let c=o.filter(m=>r.symbolToInfo.has(m)).map(m=>{var g;return{type:12,data:((g=r.symbolToInfo.get(m))==null?void 0:g.dimValue)||0}});c.push({type:12,data:a});let h=e.map((m,g)=>[...ce(m)]).reduce((m,g)=>m.concat(g),c);return h.push(...ce(n)),{outputs:[{dims:n,dataType:t}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:h}},getShaderSource:u}},mb=(e,t)=>{let r=new om(e.inputs,t.equation),n=r.outputDims,i=e.inputs.map((a,s)=>a.dims);e.compute(um(i,e.inputs[0].dataType,r,n))},gb=e=>{let t=e.equation.replace(/\s+/g,"");return Ge({equation:t})}}),lm,md,dm,pm,yb,e$=Y(()=>{"use strict";ge(),$e(),Te(),lm=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),n=r.length<t.length?0:r.length-t.length,i=t.length<r.length?0:t.length-r.length;for(;n<r.length&&i<t.length;++n,++i)if(r[n]!==t[i]&&r[n]!==1&&t[i]!==1)throw new Error("Expand requires shape to be broadcastable to input")},md=(e,t)=>{let r=e.length-t.length,n=[];for(let i=0;i<r;++i)n.push(e[i]);for(let i=0;i<t.length;++i)n.push(t[i]===1?e[i+r]:t[i]);return n},dm=(e,t)=>e.length>t.length?md(e,t):md(t,e),pm=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),n=dm(t,r),i=e[0].dataType,a=i===9||F.size(t)===1,s=i===9||t.length>0&&t[t.length-1]%4===0?4:1,o=a||n.length>0&&n[n.length-1]%4===0?4:1,u=Math.ceil(F.size(n)/o),c=m=>{let g=K("input",i,t.length,s),v=de("output",i,n.length,o),$;if(i===9){let E=(A,T,x="")=>`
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
    ${$}`},h=[{type:12,data:u},...ce(t,n)];return{name:"Expand",shaderCache:{hint:`${n.length};${s}${o}`,inputDependencies:["rank"]},getShaderSource:c,getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:h})}},yb=e=>{lm(e.inputs),e.compute(pm(e.inputs),{inputs:[0]})}}),cm,wb,t$=Y(()=>{"use strict";ge(),$e(),Te(),Wp(),cm=e=>{let t=e[0].dataType,r=F.size(e[0].dims),n=F.size(e[1].dims),i=n%4===0,a=s=>{let o=K("x",t,[1],4),u=K("bias",t,[1],4),c=de("y",t,[1],4),h=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],m=v=>`
      let bias${v}_offset: u32 = (global_idx * 4 + ${v}) % uniforms.bias_size;
      let bias${v} = ${u.getByOffset(`bias${v}_offset / 4`)}[bias${v}_offset % 4];`,g=i?`
      let bias = ${u.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${m(0)}${m(1)}${m(2)}${m(3)}
      let bias = ${o.type.value}(bias0, bias1, bias2, bias3);`;return`${s.registerUniforms(h).declareVariables(o,u,c)}

    ${Hd(pt(t))}

    ${s.mainStart(ei)}
      ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${o.getByOffset("global_idx")};
      ${g}
      let x_in = x + bias;
      ${c.setByOffset("global_idx",jd("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${i}`,inputDependencies:["type","type"]},getShaderSource:a,getRunData:s=>({outputs:[{dims:s[0].dims,dataType:s[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:n}],dispatchGroup:{x:Math.ceil(r/ei/4)}})}},wb=e=>{e.inputs.length<2||F.size(e.inputs[1].dims)===0?Nw(e):e.compute(cm(e.inputs))}}),fm,hm,bb,vb,r$=Y(()=>{"use strict";ge(),$e(),et(),Te(),fm=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},hm=(e,t)=>{let r=e[0].dims,n=e[1].dims,i=r.length,a=F.normalizeAxis(t.axis,i),s=r.slice(0);s.splice(a,1,...n);let o=r[a],u=e[0].dataType===9?4:1,c=Math.ceil(F.size(s)/u),h=[{type:12,data:c},{type:6,data:o},{type:12,data:a},...ce(e[0].dims,e[1].dims,s)],m=g=>{let v=K("data",e[0].dataType,e[0].dims.length,u),$=K("inputIndices",e[1].dataType,e[1].dims.length),E=de("output",e[0].dataType,s.length,u),A=x=>{let O=n.length,B=`var indicesIndices${x}  = ${$.type.indices}(0);`;for(let M=0;M<O;M++)B+=`${O>1?`indicesIndices${x}[${M}]`:`indicesIndices${x}`} = ${s.length>1?`outputIndices${x}[uniforms.axis + ${M}]`:`outputIndices${x}`};`;B+=`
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
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:s,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:h}),getShaderSource:m}},bb=e=>Ge({axis:e.axis}),vb=(e,t)=>{let r=e.inputs;fm(r),e.compute(hm(e.inputs,t))}}),mm,_b,$b,n$=Y(()=>{"use strict";ge(),$e(),Te(),mm=(e,t,r,n,i,a,s,o,u)=>{let c=[{type:12,data:a},{type:12,data:n},{type:12,data:i},{type:12,data:r},{type:12,data:s},{type:12,data:o},{type:12,data:u}],h=[a];c.push(...ce(t.dims,h));let m=g=>{let v=K("indices_data",t.dataType,t.dims.length),$=de("input_slice_offsets_data",12,1,1),E=[v,$],A=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:i.length},{name:"sizes_from_slice_dims_data",type:"u32",length:r.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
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
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${i.length}_${r.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:h,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:c}),getShaderSource:m},{inputs:[t],outputs:[-1]})[0]},_b=(e,t)=>{let r=e.inputs,n=r[0].dims,i=r[0].dataType,a=r[1].dims,s=a[a.length-1],o=F.sizeToDimension(a,a.length-1),u=F.sizeFromDimension(n,t.batchDims+s),c=F.sizeToDimension(n,t.batchDims),h=F.sizeFromDimension(n,t.batchDims),m=o/c,g=new Array(s),v=u;for(let B=0;B<s;++B)g[s-1-B]=v,v*=n[t.batchDims+s-1-B];let $=mm(e,r[1],g,t.batchDims,n,o,m,h,s),E=t.batchDims+s;if(E>n.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let A=a.slice(0,-1).concat(n.slice(E)),T=F.size(A),x=[{type:12,data:T},{type:12,data:u},...ce(r[0].dims,$.dims,A)],O=B=>{let M=K("data",r[0].dataType,r[0].dims.length),D=K("slice_offsets",12,$.dims.length),S=de("output",r[0].dataType,A.length);return`
          ${B.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(M,D,S)}
            ${B.mainStart()}
            ${B.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:A,dataType:i}],dispatchGroup:{x:Math.ceil(T/64)},programUniforms:x}),getShaderSource:O},{inputs:[r[0],$]})},$b=e=>({batchDims:e.batch_dims,cacheKey:""})}),gm,ym,xb,Tb,i$=Y(()=>{"use strict";ge(),$e(),et(),Te(),gm=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=F.normalizeAxis(t.quantizeAxis,e[0].dims.length),n=t.blockSize,i=e[0],a=e[2],s=e.length===4?e[3]:void 0;if(a.dims.length!==i.dims.length||!i.dims.map((o,u)=>u===r?Math.ceil(o/n)===a.dims[u]:o===a.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(s){if(s.dataType!==i.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(s.dims.length!==a.dims.length||!s.dims.map((o,u)=>o===a.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},ym=(e,t)=>{let r=e[0].dims,n=e[1].dims,i=r.length,a=F.normalizeAxis(t.gatherAxis,i),s=F.normalizeAxis(t.quantizeAxis,i),o=r.slice(0);o.splice(a,1,...n);let u=F.size(o),c=e[2].dataType,h=e[0].dataType===22,m=[{type:12,data:u},{type:12,data:s},{type:12,data:a},{type:12,data:t.blockSize},...ce(...e.map((v,$)=>v.dims),o)],g=v=>{let $=K("data",e[0].dataType,e[0].dims.length),E=K("inputIndices",e[1].dataType,e[1].dims.length),A=K("scales",e[2].dataType,e[2].dims.length),T=e.length>3?K("zeroPoint",e[3].dataType,e[3].dims.length):void 0,x=de("output",c,o.length),O=[$,E,A];T&&O.push(T);let B=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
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
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((v,$)=>$!==1).map(v=>v.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(v,$)=>"rank")},getRunData:()=>({outputs:[{dims:o,dataType:c}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:m}),getShaderSource:g}},xb=(e,t)=>{let r=e.inputs;gm(r,t),e.compute(ym(e.inputs,t))},Tb=e=>Ge({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),wm,bm,Sb,Eb,a$=Y(()=>{"use strict";ge(),$e(),et(),Te(),wm=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},bm=(e,t)=>{let r=e[0].dims,n=e[0].dataType,i=r.length,a=e[1].dims,s=e[1].dataType,o=F.normalizeAxis(t.axis,i),u=r[o],c=a.slice(0),h=F.size(c),m=K("input",n,i),g=K("indicesInput",s,a.length),v=de("output",n,c.length),$=[{type:12,data:h},{type:6,data:u},{type:12,data:o}];return $.push(...ce(r,a,c)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:c,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:$}),getShaderSource:E=>`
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
  }`}},Sb=e=>Ge({axis:e.axis}),Eb=(e,t)=>{let r=e.inputs;wm(r),e.compute(bm(e.inputs,t))}}),vm,_m,kb,Ib,s$=Y(()=>{"use strict";ge(),$e(),Te(),vm=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},_m=(e,t)=>{let r=e[0].dims.slice(),n=e[1].dims.slice(),[i,a,s]=$y.getShapeOfGemmResult(r,t.transA,n,t.transB,e.length===3?e[2].dims:void 0),o=[i,a];if(!o)throw new Error("Can't use gemm on the given tensors");let u=16,c=Math.ceil(a/u),h=Math.ceil(i/u),m=!0,g=F.size(o),v=[{type:12,data:m?c:g},{type:12,data:i},{type:12,data:a},{type:12,data:s},{type:1,data:t.alpha},{type:1,data:t.beta}],$=["type","type"];e.length===3&&(v.push(...ce(e[2].dims)),$.push("rank")),v.push(...ce(o));let E=T=>{let x="";t.transA&&t.transB?x="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?x="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?x="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(x="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let O=t.alpha===1?"":"value *= uniforms.alpha;",B=K("a",e[0].dataType,e[0].dims),M=K("b",e[1].dataType,e[1].dims),D=B.type.value,S=null,k=[B,M];e.length===3&&(S=K("c",e[2].dataType,e[2].dims.length),k.push(S));let G=de("output",e[0].dataType,o.length);k.push(G);let j=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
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
  }`};return m?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:c*h},programUniforms:v}),getShaderSource:A}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:v}),getShaderSource:E}},kb=e=>{let t=e.transA,r=e.transB,n=e.alpha,i=e.beta;return{transA:t,transB:r,alpha:n,beta:i,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},Ib=(e,t)=>{vm(e.inputs),e.compute(_m(e.inputs,t))}}),sr,$r,sn,on,$m,xm,Tm,Sm,Em,km,Im,Cm,Cb,Ab,o$=Y(()=>{"use strict";ge(),$e(),et(),Te(),[sr,$r,sn,on]=[0,1,2,3],$m=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},xm=`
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
`,Tm=e=>`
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
`,Sm=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,Em=e=>`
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
`,km=(e,t,r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${sr}] = batch;
     indices[${$r}] = channel;`+(()=>{switch(r.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${sn}] = u32(r);
            indices[${on}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${sn}] = u32(clamp(r, 0, H - 1));
          indices[${on}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${sn}] = gs_reflect(r, border[1], border[3]);
          indices[${on}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${r.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,Im=(e,t,r)=>(()=>{switch(r.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${sr}], indices[${$r}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${sr}], indices[${$r}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${sr}], indices[${$r}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${sr}], indices[${$r}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${sr}], indices[${$r}], border);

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
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${sr}], indices[${$r}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${r.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,Cm=(e,t)=>{let r=K("x",e[0].dataType,e[0].dims.length),n=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],i=K("grid",e[1].dataType,n.length,2),a=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(a=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[sr,$r,sn,on]=[0,3,1,2]);let s=de("output",e[0].dataType,a.length),o=r.type.value,u=F.size(a),c=[{type:12,data:u},...ce(e[0].dims,n,a)],h=m=>`
  ${m.registerUniform("output_size","u32").declareVariables(r,i,s)}
  ${xm}
  ${Tm(o)}
  ${Sm(t)}
  ${Em(t)}
  ${km(r,o,t)}

  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${sn}]);
      let W_in = i32(uniforms.x_shape[${on}]);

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
      var grid_indices = vec3<u32>(indices[${sr}], indices[${sn}], indices[${on}]);
      let nxy = ${i.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${Im(s,o,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:m=>{let g=F.size(a);return{outputs:[{dims:a,dataType:m[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:c}},getShaderSource:h}},Cb=(e,t)=>{$m(e.inputs),e.compute(Cm(e.inputs,t))},Ab=e=>Ge({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),vt,Am,Ob,gd,Om,Na,zb,Bb=Y(()=>{"use strict";ge(),$e(),et(),Dp(),Pp(),Te(),Nr(),vt=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,Am=(e,t)=>{let r=e[0],n=vt(e,1),i=vt(e,2),a=vt(e,3),s=vt(e,4),o=vt(e,5),u=vt(e,6),c=vt(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let h=r.dims[0],m=r.dims[1],g=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],v=m,$=0,E=0,A=Math.floor(g/t.numHeads);if(u&&c&&F.size(u.dims)&&F.size(c.dims)){if(u.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(u.dims[0]!==h||u.dims[1]!==t.numHeads||u.dims[3]!==A)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(c.dims[0]!==h||c.dims[1]!==t.numHeads||c.dims[3]!==A)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(u.dims[2]!==c.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(c.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');$=u.dims[2],E=u.dims[2]}else if(u&&F.size(u.dims)||c&&F.size(c.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let T;if(n&&F.size(n.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(n.dims.length<3||n.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(n.dims.length===3){if(n.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');T=2,v=n.dims[1]}else if(n.dims.length===5){if(n.dims[2]!==t.numHeads||n.dims[3]!==2||n.dims[4]!==A)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(i)throw new Error('Expect "value" be none when "key" has packed kv format.');T=5,v=n.dims[1]}else{if(n.dims[1]!==t.numHeads||n.dims[3]!==A)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');T=0,v=n.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');T=3}if(a&&F.size(a.dims)>0){if(a.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(n&&n.dims.length===5&&n.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let x=$+v,O=0;if(s&&F.size(s.dims)>0){O=8;let S=s.dims;throw S.length===1?S[0]===h?O=1:S[0]===3*h+2&&(O=3):S.length===2&&S[0]===h&&S[1]===x&&(O=5),O===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let B=!1,M=g;if(i&&F.size(i.dims)>0){if(i.dims.length!==3&&i.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(i.dims.length===3){if(v!==i.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');M=i.dims[2]}else{if(v!==i.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');M=i.dims[1]*i.dims[3],B=!0}}let D=!1;if(s&&F.size(s.dims)>0)throw new Error("Key padding mask is not supported");if(o&&F.size(o.dims)>0){if(o.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(o.dims[0]!==h||o.dims[1]!==t.numHeads||o.dims[2]!==m||o.dims[3]!==x)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:h,sequenceLength:m,pastSequenceLength:$,kvSequenceLength:v,totalSequenceLength:x,maxSequenceLength:E,inputHiddenSize:0,hiddenSize:g,vHiddenSize:M,headSize:A,vHeadSize:Math.floor(M/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:O,scale:t.scale,broadcastResPosBias:D,passPastInKv:B,qkvFormat:T}},Ob=e=>Ge({...e}),gd=Ge({perm:[0,2,1,3]}),Om=(e,t,r,n,i,a,s)=>{let o=[n,i,a],u=F.size(o),c=[{type:12,data:u},{type:12,data:s},{type:12,data:a}],h=m=>{let g=de("qkv_with_bias",t.dataType,o),v=K("qkv",t.dataType,o),$=K("bias",r.dataType,o),E=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${m.registerUniforms(E).declareVariables(v,$,g)}
  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:o,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:c}),getShaderSource:h},{inputs:[t,r],outputs:[-1]})[0]},Na=(e,t,r,n,i,a,s,o)=>{let u=a;if(s&&F.size(s.dims)>0){if(n===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return u=Om(e,a,s,t,n,r*i,o),u=u.reshape([t,n,r,i]),r===1||n===1?u:e.compute(Ut(u,gd.perm),{inputs:[u],outputs:[-1]})[0]}else return a.dims.length===3&&(u=a.reshape([t,n,r,i])),r===1||n===1?u:e.compute(Ut(u,gd.perm),{inputs:[u],outputs:[-1]})[0]},zb=(e,t)=>{let r=Am(e.inputs,t),n=e.inputs[0],i=vt(e.inputs,1),a=vt(e.inputs,2),s=vt(e.inputs,3),o=vt(e.inputs,4),u=vt(e.inputs,5),c=vt(e.inputs,6),h=vt(e.inputs,7);if(n.dims.length===5)throw new Error("Packed QKV is not implemented");if((i==null?void 0:i.dims.length)===5)throw new Error("Packed KV is not implemented");let m=i&&a&&i.dims.length===4&&a.dims.length===4,g=Na(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,n,s,0);if(m)return Wa(e,g,i,a,o,void 0,c,h,u,r);if(!i||!a)throw new Error("key and value must be provided");let v=Na(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,i,s,r.hiddenSize),$=Na(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,a,s,2*r.hiddenSize);Wa(e,g,v,$,o,void 0,c,h,u,r)}}),zm,Bm,Rm,Mm,Xd,Rb,Mb,Nb=Y(()=>{"use strict";ge(),$e(),et(),Te(),zm=e=>{if(!e||e.length<1)throw new Error("too few inputs")},Bm=(e,t)=>{let r=[],n=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(i=>r.push(Number(i))),n=r.length),Ge({numOutputs:n,axis:t.axis,splitSizes:r})},Rm=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${pe("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,Mm=e=>{let t=e.length,r=[];for(let n=0;n<t;++n){let i=e[n].setByIndices("indices","input[global_idx]");t===1?r.push(i):n===0?r.push(`if (output_number == ${n}u) { ${i} }`):n===t-1?r.push(`else { ${i} }`):r.push(`else if (output_number == ${n}) { ${i} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},Xd=(e,t)=>{let r=e[0].dims,n=F.size(r),i=e[0].dataType,a=F.normalizeAxis(t.axis,r.length),s=new Array(t.numOutputs),o=K("input",i,r.length),u=new Array(t.numOutputs),c=[],h=[],m=0,g=[{type:12,data:n}];for(let $=0;$<t.numOutputs;$++){m+=t.splitSizes[$],u[$]=m;let E=r.slice();E[a]=t.splitSizes[$],h.push(E),s[$]=de(`output${$}`,i,E.length),c.push({dims:h[$],dataType:e[0].dataType})}g.push({type:12,data:u},...ce(r,...h));let v=$=>`
  ${$.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",u.length).declareVariables(o,...s)}
  ${Rm(u.length)}
  ${Mm(s)}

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
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:v,getRunData:()=>({outputs:c,dispatchGroup:{x:Math.ceil(n/64)},programUniforms:g})}},Rb=(e,t)=>{zm(e.inputs);let r=e.inputs.length===1?t:Bm(e.inputs,t);e.compute(Xd(e.inputs,r),{inputs:[0]})},Mb=e=>{let t=e.axis,r=e.splitSizes,n=e.numOutputs<0?r.length:e.numOutputs;if(n!==r.length)throw new Error("numOutputs and splitSizes length must be equal");return Ge({axis:t,numOutputs:n,splitSizes:r})}}),Nm,Bo,Db,Ub=Y(()=>{"use strict";ge(),$e(),et(),Te(),Nm=(e,t)=>{let[r,n,i,a]=e,{numHeads:s,rotaryEmbeddingDim:o}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!F.areEqual(n.dims,[])&&!F.areEqual(n.dims,[1])&&n.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${n.dims.length}`);if(i.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${i.dims.length}`);if(a.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${a.dims.length}`);if(!F.areEqual(i.dims,a.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(o>0&&s===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let u=r.dims[0],c=r.dims[r.dims.length-2],h=i.dims[0],m=F.sizeFromDimension(r.dims,1)/c,g=o===0?i.dims[1]*2:m/s;if(o>g)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(n.dims.length===2){if(u!==n.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${n.dims[0]}`);if(c!==n.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${n.dims[1]}`)}if(c>h)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported");if(g/2!==i.dims[1]&&o/2!==i.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${i.dims[1]}`)},Bo=(e,t)=>{let{interleaved:r,numHeads:n,rotaryEmbeddingDim:i,scale:a}=t,s=e[0].dims[0],o=F.sizeFromDimension(e[0].dims,1),u=e[0].dims[e[0].dims.length-2],c=o/u,h=e[2].dims[1],m=i===0?h*2:c/n,g=new Array(s,u,c/m,m-h),v=F.computeStrides(g),$=[{type:1,data:a},{type:12,data:g},{type:12,data:v},...e[0].dims.length===3?new Array({type:12,data:[o,c,m,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[o,m,u*m,1]}):[],...ce(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],E=A=>{let T=K("input",e[0].dataType,e[0].dims.length),x=K("position_ids",e[1].dataType,e[1].dims.length),O=K("cos_cache",e[2].dataType,e[2].dims.length),B=K("sin_cache",e[3].dataType,e[3].dims.length),M=de("output",e[0].dataType,e[0].dims.length);return A.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:g.length},{name:"global_strides",type:"u32",length:v.length},{name:"input_output_strides",type:"u32",length:v.length}]),`
        ${A.declareVariables(T,x,O,B,M)}

        ${A.mainStart(ei)}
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
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:Ge({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:E,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(F.size(g)/ei)},programUniforms:$})}},Db=(e,t)=>{Nm(e.inputs,t),e.compute(Bo(e.inputs,t))}}),Dm,Um,yd,Lm,Lb,u$=Y(()=>{"use strict";et(),ge(),Pp(),Bb(),Nb(),Nr(),Ub(),Te(),Dm=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let r=e[0],n=e[1],i=e[2],a=e[3],s=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let o=!1,u=r.dims[0],c=r.dims[1],h=r.dims.length===3?o?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],m=c,g=0,v=!n||n.dims.length===0,$=Math.floor(v?h/(t.numHeads+2*t.kvNumHeads):h/t.numHeads);v&&(h=$*t.numHeads);let E=a&&a.dims.length!==0,A=s&&s.dims.length!==0;if(E&&a.dims.length===4&&a.dims[0]===u&&a.dims[1]!==t.kvNumHeads&&a.dims[2]===t.kvNumHeads&&a.dims[3]===$)throw new Error("BSNH pastKey/pastValue is not supported");if(E&&A){if(a.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(s.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');g=a.dims[2]}else if(E||A)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let T=1;if(n&&n.dims.length>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(n.dims.length<3||n.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==n.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(n.dims.length===3){if(r.dims[2]%n.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');m=n.dims[1]}else if(n.dims.length===5){if(n.dims[2]!==t.numHeads||n.dims[3]!==2||n.dims[4]!==$)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(i)throw new Error('Expect "value" be none when "key" has packed kv format.');m=n.dims[1]}else{if(n.dims[1]!==t.numHeads||n.dims[3]!==$)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');m=n.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');T=3}let x=0,O=!1,B=t.kvNumHeads?$*t.kvNumHeads:h;if(i&&i.dims.length>0){if(i.dims.length!==3&&i.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(i.dims.length===3){if(m!==i.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');B=i.dims[2]}else{if(m!==i.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');B=i.dims[1]*i.dims[3],O=!0}}let M=e.length>4?e[5]:void 0;if(M){if(M.dims.length===0)throw new Error("seqlens_k must be at least 1D, got scalar.");let D=M.dims.reduce((S,k)=>S*k,1);if(D!==u)throw new Error(`seqlens_k must have batch_size (${u}) elements, got ${D}.`);for(let S=0;S<M.dims.length;S++)if(M.dims[S]!==1&&M.dims[S]!==u)throw new Error(`seqlens_k has unexpected shape. Each dimension must be 1 or batch_size (${u}), got dims[${S}] = ${M.dims[S]}.`)}return{batchSize:u,sequenceLength:c,pastSequenceLength:g,kvSequenceLength:m,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:h,vHiddenSize:B,headSize:$,vHeadSize:Math.floor(B/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:x,scale:t.scale,broadcastResPosBias:!1,passPastInKv:O,qkvFormat:T}},Um=Ge({perm:[0,2,1,3]}),yd=(e,t,r)=>{let n=t,i=r.kvNumHeads;return t.dims.length===3&&r.kvSequenceLength!==0&&(n=t.reshape([r.batchSize,r.kvSequenceLength,i,r.headSize]),n=e.compute(Ut(n,Um.perm),{inputs:[n],outputs:[-1]})[0]),n},Lm=(e,t,r,n)=>{let i=7,a=["type","type"],s=[e*t],o=e*t,u=[{type:12,data:o},{type:12,data:t},{type:12,data:e}],c=h=>{let m=K("seq_lens",r.dataType,r.dims),g=K("total_seq_lens",n.dataType,n.dims),v=de("pos_ids",i,s),$=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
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
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:a},getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:u}),getShaderSource:c}},Lb=(e,t)=>{var B;if(e.inputs.length>14&&e.inputs[14]||e.inputs.length>15&&e.inputs[15])throw new Error("GroupQueryAttention (JSEP): q_norm_weight / k_norm_weight inputs are not supported. The per-head Q/K RMS normalization prologue is implemented only on the CUDA and native WebGPU EPs.");let r=Dm(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(((B=e.inputs[1])==null?void 0:B.dims.length)===5)throw new Error("Packed KV is not implemented");let n=e.inputs[0],i=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,a=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,s=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,o=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,u=e.inputs.length>4?e.inputs[5]:void 0,c=e.inputs.length>5?e.inputs[6]:void 0,h=r.kvNumHeads?r.kvNumHeads:r.numHeads,m=Ge({axis:2,numOutputs:3,splitSizes:[r.numHeads*r.headSize,h*r.headSize,h*r.headSize]}),[g,v,$]=!i&&!a?e.compute(Xd([n],m),{inputs:[n],outputs:[-1,-1,-1]}):[n,i,a],E,A;if(t.doRotary){let M=e.compute(Lm(r.batchSize,r.sequenceLength,u,c),{inputs:[u,c],outputs:[-1]})[0],D=e.inputs[7],S=e.inputs[8],k=Ge({interleaved:t.rotaryInterleaved!==0,numHeads:r.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),G=[g,M,D,S],j=[-1];E=e.compute(Bo(G,k),{inputs:G,outputs:j})[0],G.splice(0,1,v);let J=Ge({interleaved:t.rotaryInterleaved!==0,numHeads:r.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});A=e.compute(Bo(G,J),{inputs:G,outputs:j})[0]}let T=Na(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,t.doRotary?E:g,void 0,0),x=yd(e,t.doRotary?A:v,r),O=yd(e,$,r);Wa(e,T,x,O,void 0,void 0,s,o,void 0,r,u,c)}}),wd,Pm,Wm,Pb,l$=Y(()=>{"use strict";ge(),$e(),Nr(),Te(),wd=(e,t,r,n,i,a,s,o)=>{let u=Je(a),c=u===1?"f32":`vec${u}f`,h=u===1?"vec2f":`mat2x${u}f`,m=i*s,g=64;m===1&&(g=256);let v=[i,s,a/u],$=[i,s,2],E=["rank","type","type"],A=[];A.push(...ce(v,$));let T=x=>{let O=K("x",t.dataType,3,u),B=K("scale",r.dataType,r.dims),M=K("bias",n.dataType,n.dims),D=de("output",1,3,2),S=[O,B,M,D];return`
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
      let sum_final = ${Br("workgroup_shared[0][0]",u)} / f32(hight * ${u});
      let squared_sum_final = ${Br("workgroup_shared[0][1]",u)} / f32(hight * ${u});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${o}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${u};${o};${g}`,inputDependencies:E},getRunData:()=>({outputs:[{dims:$,dataType:1}],dispatchGroup:{x:m},programUniforms:A}),getShaderSource:T},{inputs:[t,r,n],outputs:[-1]})[0]},Pm=(e,t,r)=>{let n=t[0].dims,i=n,a=2,s=n[0],o=n[1],u=F.sizeFromDimension(n,a),c=Je(u),h=F.size(i)/c,m=wd(e,t[0],t[1],t[2],s,u,o,r.epsilon),g=[s,o,u/c],v=[s,o],$=["type","none"],E=A=>{let T=K("x",t[0].dataType,g.length,c),x=K("scale_shift",1,v.length,2),O=de("output",t[0].dataType,g.length,c),B=[T,x,O];return`
  ${A.registerUniform("output_size","u32").declareVariables(...B)}
  ${A.mainStart()}
  ${A.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${O.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${x.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${T.getByOffset("global_idx")} * ${O.type.value}(scale_shift.x) + ${O.type.value}(scale_shift.y);
      ${O.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${c}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:[{type:12,data:h},...ce(g,v,g)]}),getShaderSource:E},{inputs:[t[0],m]})},Wm=(e,t,r)=>{let n=t[0].dims,i=n,a=n[0],s=n[n.length-1],o=F.sizeFromDimension(n,1)/s,u=Je(s),c=F.size(i)/u,h=[{type:12,data:o},{type:12,data:Math.floor(s/u)}],m=["type","type"],g=!1,v=[0,n.length-1];for(let T=0;T<n.length-2;T++)g=g||n[T+1]!==1,v.push(T+1);g=g&&n[n.length-1]!==1;let $=g?e.compute(Ut(e.inputs[0],v),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:n.length},(T,x)=>n[v[x]])),E=wd(e,$,t[1],t[2],a,o,s,r.epsilon),A=T=>{let x=ct(t[0].dataType),O=u===1?"vec2f":`mat${u}x2f`,B=S=>{let k=S===0?"x":"y",G=u===1?"f32":`vec${u}f`;switch(u){case 1:return`${x}(${G}(scale.${k}))`;case 2:return`vec2<${x}>(${G}(scale[0].${k}, scale[1].${k}))`;case 4:return`vec4<${x}>(${G}(scale[0].${k}, scale[1].${k}, scale[2].${k}, scale[3].${k}))`;default:throw new Error(`Not supported compoents ${u}`)}},M=K("input",t[0].dataType,t[0].dims,u),D=de("output",t[0].dataType,i,u);return`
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
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${u}`,inputDependencies:m},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:h}),getShaderSource:A},{inputs:[t[0],E]})},Pb=(e,t)=>{t.format==="NHWC"?Wm(e,e.inputs,t):Pm(e,e.inputs,t)}}),Gm,qm,Wb,d$=Y(()=>{"use strict";ge(),$e(),Te(),Gm=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},qm=(e,t,r)=>{let n=t.simplified,i=e[0].dims,a=e[1],s=!n&&e[2],o=i,u=F.normalizeAxis(t.axis,i.length),c=F.sizeToDimension(i,u),h=F.sizeFromDimension(i,u),m=F.size(a.dims),g=s?F.size(s.dims):0;if(m!==h||s&&g!==h)throw new Error(`Size of X.shape()[axis:] == ${h}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${m} and bias size of ${g}`);let v=[];for(let M=0;M<i.length;++M)M<u?v.push(i[M]):v.push(1);let $=Je(h),E=["type","type"],A=[{type:12,data:c},{type:1,data:h},{type:12,data:Math.floor(h/$)},{type:1,data:t.epsilon}];s&&E.push("type");let T=r>1,x=r>2,O=M=>{let D=ct(e[0].dataType),S=[K("x",e[0].dataType,e[0].dims,$),K("scale",a.dataType,a.dims,$)];s&&S.push(K("bias",s.dataType,s.dims,$)),S.push(de("output",e[0].dataType,o,$)),T&&S.push(de("mean_data_output",1,v)),x&&S.push(de("inv_std_output",1,v));let k=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${M.registerUniforms(k).declareVariables(...S)}
  ${M.mainStart()}
    ${M.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${qd("f32",$)};
    var mean_square_vector = ${qd("f32",$)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${Yn(D,$,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${Br("mean_vector",$)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${Br("mean_square_vector",$)} / uniforms.norm_size ${n?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${Yn(D,$,"x[j + offset]")};
      let f32scale = ${Yn(D,$,"scale[j]")};
      output[j + offset] = ${S[0].type.value}((f32input ${n?"":"- mean"}) * inv_std_dev * f32scale
        ${s?`+ ${Yn(D,$,"bias[j]")}`:""}
      );
    }

    ${T?"mean_data_output[global_idx] = mean":""};
    ${x?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},B=[{dims:o,dataType:e[0].dataType}];return T&&B.push({dims:v,dataType:1}),x&&B.push({dims:v,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${$};${r};${n}`,inputDependencies:E},getRunData:()=>({outputs:B,dispatchGroup:{x:Math.ceil(c/64)},programUniforms:A}),getShaderSource:O}},Wb=(e,t)=>{Gm(e.inputs),e.compute(qm(e.inputs,t,e.outputCount))}}),Vm,Gb,p$=Y(()=>{"use strict";$e(),Fp(),Hp(),Vm=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},Gb=e=>{Vm(e.inputs);let t=Jn.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],n=e.inputs[0].dims[e.inputs[0].dims.length-1];if(r<8&&n<8)e.compute(Vp(e.inputs,{activation:""},t));else{let i=t[t.length-2],a=F.size(e.inputs[0].dims.slice(0,-2)),s=F.size(e.inputs[1].dims.slice(0,-2));if(a!==1&&i===1&&s===1){let o=e.inputs[0].reshape([1,a,n]),u=e.inputs[1].reshape([1,n,r]),c=[1,a,r],h=[o,u];e.compute(zo(h,{activation:""},t,c),{inputs:h})}else e.compute(zo(e.inputs,{activation:""},t))}}}),Fm,Hm,jm,qb,Vb,c$=Y(()=>{"use strict";ge(),$e(),et(),Te(),Fm=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],n=r.dims.length;if(r.dims[n-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let i=Math.floor((t.k+t.blockSize-1)/t.blockSize),a=t.blockSize/8*t.bits,s=e[1];if(!F.areEqual(s.dims,[t.n,i,a]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let o=e[2].dims;if(F.size(o)!==t.n*i)throw new Error("scales input size error.");if(e.length===4){let u=e[3].dims,c=t.n*(t.bits===8?i:Math.floor((i*t.bits+7)/8));if(F.size(u)!==c)throw new Error("zeroPoints input size error.")}},Hm=(e,t)=>{let r=e[0].dims,n=r.length,i=r[n-2],a=t.k,s=t.n,o=r.slice(0,n-2),u=F.size(o),c=e[1].dims[2]/4,h=e[0].dataType,m=Je(t.k),g=Je(c),v=Je(s),$=o.concat([i,s]),E=i>1&&s/v%2===0?2:1,A=F.size($)/v/E,T=64,x=[],O=[u,i,a/m],B=F.convertShape(e[1].dims).slice();B.splice(-1,1,c/g),x.push(...ce(O)),x.push(...ce(B)),x.push(...ce(e[2].dims)),e.length===4&&x.push(...ce(F.convertShape(e[3].dims)));let M=[u,i,s/v];x.push(...ce(M));let D=S=>{let k=O.length,G=K("a",e[0].dataType,k,m),j=K("b",12,B.length,g),J=K("scales",e[2].dataType,e[2].dims.length),Q=[G,j,J],V=e.length===4?K("zero_points",12,e[3].dims.length):void 0;V&&Q.push(V);let N=M.length,se=de("output",e[0].dataType,N,v),ue=ct(e[0].dataType),le=(()=>{switch(m){case 1:return`array<${ue}, 8>`;case 2:return`mat4x2<${ue}>`;case 4:return`mat2x4<${ue}>`;default:throw new Error(`${m}-component is not supported.`)}})(),ne=Math.floor(32/t.bits),ie=Math.floor(ne/8),Le=()=>{let oe="";for(let Z=0;Z<ie;Z++){let Ae=Z*t.bits*4,ve=Ae+t.bits;oe+=`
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
            b_dequantized_values = ${m===1?`${le}(${Array.from({length:8},(nt,Ye)=>`(b_quantized_values[${Ye}] - ${V?`zero_point${_e}`:"zero_point"}) * scale${_e}`).join(", ")});`:`(b_quantized_values - ${le}(${Array(8).fill(`${V?`zero_point${_e}`:"zero_point"}`).join(",")})) * scale${_e};`};
            workgroup_shared[local_id.x * ${E} + ${Math.floor(_e/v)}]${v>1?`[${_e%v}]`:""} += ${Array.from({length:8/m},(nt,Ye)=>`${m===1?`a_data${Z>0?Z:""}[${Ye}] * b_dequantized_values[${Ye}]`:`dot(a_data${Z>0?Z:""}[${Ye}], b_dequantized_values[${Ye}])`}`).join(" + ")};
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
            var output_value: ${se.type.value} = ${se.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${T}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${E};
            }
            ${se.setByIndices(`${se.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${m};${g};${v};${E};${T}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:$,dataType:h}],dispatchGroup:{x:A},programUniforms:x}),getShaderSource:D}},jm=(e,t)=>{let r=e[0].dims,n=r.length,i=r[n-2],a=t.k,s=t.n,o=r.slice(0,n-2),u=F.size(o),c=e[1].dims[2]/4,h=e[0].dataType,m=Je(t.k),g=Je(c),v=o.concat([i,s]),$=128,E=s%8===0?8:s%4===0?4:1,A=$/E,T=Math.floor(32/t.bits),x=A*g*T,O=x/m,B=x/t.blockSize,M=F.size(v)/E,D=[],S=[u,i,a/m],k=F.convertShape(e[1].dims).slice();k.splice(-1,1,c/g),D.push(...ce(S)),D.push(...ce(k)),D.push(...ce(e[2].dims)),e.length===4&&D.push(...ce(F.convertShape(e[3].dims)));let G=[u,i,s];D.push(...ce(G));let j=J=>{let Q=S.length,V=K("a",e[0].dataType,Q,m),N=K("b",12,k.length,g),se=K("scales",e[2].dataType,e[2].dims.length),ue=[V,N,se],le=e.length===4?K("zero_points",12,e[3].dims.length):void 0;le&&ue.push(le);let ne=G.length,ie=de("output",e[0].dataType,ne),Le=ct(e[0].dataType),W=()=>{switch(m){case 1:return`
          let a_data0 = vec4<${Le}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${Le}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${Le}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${Le}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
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
            for (var a_offset = local_idx; a_offset < ${O}; a_offset += ${$})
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
            let zero_point = ${Le}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${Le}(${Math.pow(2,t.bits-1).toFixed(1)});`}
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
                let b_quantized_values = mat2x4<${Le}>(${Array.from({length:4},(_e,nt)=>`${Le}(b_value_lower[${nt}]), ${Le}(b_value_upper[${nt}])`).join(", ")});
                let b_dequantized_values = (b_quantized_values - mat2x4<${Le}>(${Array(8).fill("zero_point").join(",")})) * scale;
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
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${m};${g};${A};${E}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:v,dataType:h}],dispatchGroup:{x:M},programUniforms:D}),getShaderSource:j}},qb=(e,t)=>{Fm(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(jm(e.inputs,t)):e.compute(Hm(e.inputs,t))},Vb=e=>Ge(e)}),Km,Zm,Ym,Qm,Xm,Jm,eg,tg,Fb,f$=Y(()=>{"use strict";ge(),$e(),Te(),Km=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},Zm=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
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
      `},Ym=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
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
          `},Qm=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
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
          `},Xm=(e,t,r)=>{let n="";for(let i=t-1;i>=0;--i)n+=`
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
          `},Jm=(e,t,r)=>{switch(r.mode){case 0:return Zm(e,t,r.pads.length);case 1:return Ym(e,t,r.pads.length);case 2:return Qm(e,t,r.pads.length);case 3:return Xm(e,t,r.pads.length);default:throw new Error("Invalid mode")}},eg=(e,t)=>{let r=F.padShape(e[0].dims.slice(),t.pads),n=e[0].dims,i=F.size(r),a=[{type:12,data:i},{type:6,data:t.pads}],s=e.length>=3&&e[2].data;t.mode===0&&a.push({type:s?e[2].dataType:1,data:t.value}),a.push(...ce(e[0].dims,r));let o=["rank"],u=c=>{let h=de("output",e[0].dataType,r.length),m=K("x",e[0].dataType,n.length),g=m.type.value,v=Jm(h,n.length,t),$=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&$.push({name:"constant_value",type:s?g:"f32"}),`
            ${c.registerUniforms($).declareVariables(m,h)}
            ${c.mainStart()}
            ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${h.offsetToIndices("global_idx")};

            var value = ${g}(0);
            ${v}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${s}`,inputDependencies:o},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(F.size(r)/64)},programUniforms:a}),getShaderSource:u}},tg=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),n=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,i=e[0].dims.length,a=new Int32Array(2*i).fill(0);if(e.length>=4){let o=e[3].getBigInt64Array();for(let u=0;u<o.length;u++)a[Number(o[u])]=Number(r[u]),a[Number(o[u])+i]=Number(r[u+o.length])}else r.forEach((o,u)=>a[Number(u)]=Number(o));let s=[];return a.forEach(o=>s.push(o)),{mode:t.mode,value:n,pads:s}}else return t},Fb=(e,t)=>{Km(e.inputs);let r=tg(e.inputs,t);e.compute(eg(e.inputs,r),{inputs:[0]})}}),Ia,bd,vd,_d,$d,rg,ng,xd,Td,Hb,jb,Sd,Kb,Zb,Ed,Yb,Qb,Xb,Jb,h$=Y(()=>{"use strict";Lt(),ge(),$e(),Te(),Ia=e=>{if(Ze.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},bd=(e,t,r)=>{let n=t.format==="NHWC",i=e.dims.slice();n&&i.splice(1,0,i.pop());let a=Object.hasOwnProperty.call(t,"dilations"),s=t.kernelShape.slice(),o=t.strides.slice(),u=a?t.dilations.slice():[],c=t.pads.slice();Ao.adjustPoolAttributes(r,i,s,o,u,c);let h=Ao.computePoolOutputShape(r,i,o,u,s,c,t.autoPad,t.ceilMode),m=Object.assign({},t);a?Object.assign(m,{kernelShape:s,strides:o,pads:c,dilations:u,cacheKey:t.cacheKey}):Object.assign(m,{kernelShape:s,strides:o,pads:c,cacheKey:t.cacheKey});let g=h.slice();return g.push(g.splice(1,1)[0]),[m,n?g:h]},vd=(e,t)=>{let r=t.format==="NHWC",n=F.size(e),i=F.size(t.kernelShape),a=[{type:12,data:n},{type:12,data:i}],s=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let o=t.kernelShape[t.kernelShape.length-1],u=t.strides[t.strides.length-1],c=t.pads[t.pads.length/2-1],h=t.pads[t.pads.length-1],m=!!(c+h);a.push({type:12,data:o},{type:12,data:u},{type:12,data:c},{type:12,data:h}),s.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let g=!1;if(t.kernelShape.length===2){let v=t.kernelShape[t.kernelShape.length-2],$=t.strides[t.strides.length-2],E=t.pads[t.pads.length/2-2],A=t.pads[t.pads.length-2];g=!!(E+A),a.push({type:12,data:v},{type:12,data:$},{type:12,data:E},{type:12,data:A}),s.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[a,s,!0,m,g]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let o=F.computeStrides(t.kernelShape);a.push({type:12,data:o},{type:12,data:t.pads},{type:12,data:t.strides}),s.push({name:"kernelStrides",type:"u32",length:o.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let u=t.pads.reduce((c,h)=>c+h);return[a,s,!!u,!1,!1]}},_d=(e,t,r,n,i,a,s,o,u,c,h,m)=>{let g=i.format==="NHWC",v=t.type.value,$=de("output",t.type.tensor,n);if(i.kernelShape.length<=2){let E="",A="",T="",x=r-(g?2:1);if(h?E=`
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
            }`}},$d=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,rg=e=>`${$d(e)};${e.countIncludePad}`,ng=e=>`${$d(e)};${e.storageOrder};${e.dilations}`,xd=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),Td=(e,t,r,n)=>{let[i,a]=bd(t,n,r),s=K("x",t.dataType,t.dims.length),o=s.type.value,u="value += x_val;",c="";i.countIncludePad?c+=`value /= ${o}(uniforms.kernelSize);`:c+=`value /= ${o}(i32(uniforms.kernelSize) - pad);`;let[h,m,g,v,$]=vd(a,i);h.push(...ce(t.dims,a));let E=["rank"];return{name:e,shaderCache:{hint:`${n.cacheKey};${g};${v};${$}`,inputDependencies:E},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(F.size(a)/64)},programUniforms:h}),getShaderSource:A=>_d(A,s,t.dims.length,a.length,i,u,c,0,m,g,v,$)}},Hb=e=>{let t=e.count_include_pad!==0,r=xd(e);if(r.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding/divisor) is not yet implemented in the WebGPU AveragePool kernel");let n={countIncludePad:t,...r,cacheKey:""};return{...n,cacheKey:rg(n)}},jb=(e,t)=>{Ia(e.inputs),e.compute(Td("AveragePool",e.inputs[0],!1,t))},Sd={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},Kb=e=>{let t=e.format;return{format:t,...Sd,cacheKey:t}},Zb=(e,t)=>{Ia(e.inputs),e.compute(Td("GlobalAveragePool",e.inputs[0],!0,t))},Ed=(e,t,r,n)=>{let[i,a]=bd(t,n,r),s=`
      value = max(x_val, value);
    `,o="",u=K("x",t.dataType,t.dims.length),c=["rank"],[h,m,g,v,$]=vd(a,i);return h.push(...ce(t.dims,a)),{name:e,shaderCache:{hint:`${n.cacheKey};${g};${v};${$}`,inputDependencies:c},getRunData:()=>({outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(F.size(a)/64)},programUniforms:h}),getShaderSource:E=>_d(E,u,t.dims.length,a.length,i,s,o,t.dataType===10?-65504:-1e5,m,g,v,$)}},Yb=(e,t)=>{Ia(e.inputs),e.compute(Ed("MaxPool",e.inputs[0],!1,t))},Qb=e=>{let t=e.storage_order,r=e.dilations,n=xd(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(n.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding) is not yet implemented in the WebGPU MaxPool kernel");let i={storageOrder:t,dilations:r,...n,cacheKey:""};return{...i,cacheKey:ng(i)}},Xb=e=>{let t=e.format;return{format:t,...Sd,cacheKey:t}},Jb=(e,t)=>{Ia(e.inputs),e.compute(Ed("GlobalMaxPool",e.inputs[0],!0,t))}}),ig,ag,e1,t1,m$=Y(()=>{"use strict";ge(),$e(),et(),Te(),ig=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,n)=>r===e[2].dims[n]).reduce((r,n)=>r&&n,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((i,a)=>a===t.axis||i===e[0].dims[a]).reduce((i,a)=>i&&a,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],n=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/n)||t.blockSize>Math.ceil(r/(n-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},ag=(e,t)=>{let r=F.normalizeAxis(t.axis,e[0].dims.length),n=e[0].dataType,i=n===3,a=e[0].dims,s=e[1].dataType,o=F.size(a),u=n===3||n===2,c=u?[Math.ceil(F.size(e[0].dims)/4)]:e[0].dims,h=e[1].dims,m=e.length>2?e[2]:void 0,g=m?u?[Math.ceil(F.size(m.dims)/4)]:m.dims:void 0,v=h.length===0||h.length===1&&h[0]===1,$=v===!1&&h.length===1,E=Je(o),A=v&&(!u||E===4),T=A?E:1,x=A&&!u?E:1,O=K("input",u?12:n,c.length,x),B=K("scale",s,h.length),M=m?K("zero_point",u?12:n,g.length):void 0,D=de("output",s,a.length,T),S=[O,B];M&&S.push(M);let k=[c,h];m&&k.push(g);let G=[{type:12,data:o/T},{type:12,data:r},{type:12,data:t.blockSize},...ce(...k,a)],j=J=>{let Q=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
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
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:M?["rank","rank","rank"]:["rank","rank"]},getShaderSource:j,getRunData:()=>({outputs:[{dims:a,dataType:s}],dispatchGroup:{x:Math.ceil(o/T/64),y:1,z:1},programUniforms:G})}},e1=(e,t)=>{ig(e.inputs,t),e.compute(ag(e.inputs,t))},t1=e=>Ge({axis:e.axis,blockSize:e.blockSize})}),sg,og,r1,g$=Y(()=>{"use strict";Lt(),ge(),Te(),sg=(e,t,r)=>{let n=e===t,i=e<t&&r<0,a=e>t&&r>0;if(n||i||a)throw new Error("Range these inputs' contents are invalid.")},og=(e,t,r,n)=>{let i=Math.abs(Math.ceil((t-e)/r)),a=[i],s=i,o=[{type:12,data:s},{type:n,data:e},{type:n,data:r},...ce(a)],u=c=>{let h=de("output",n,a.length),m=h.type.value,g=[{name:"outputSize",type:"u32"},{name:"start",type:m},{name:"delta",type:m}];return`
        ${c.registerUniforms(g).declareVariables(h)}
        ${c.mainStart()}
        ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${m}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${n}`},getShaderSource:u,getRunData:()=>({outputs:[{dims:a,dataType:n}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:o})}},r1=e=>{let t=0,r=0,n=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],n=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],n=e.inputs[2].getFloat32Array()[0]),Ze.webgpu.validateInputContent&&sg(t,r,n),e.compute(og(t,r,n,e.inputs[0].dataType),{inputs:[]})}}),ug,lg,n1,i1,y$=Y(()=>{"use strict";ge(),$e(),et(),Te(),ug=(e,t,r,n)=>{if(e!=="none"&&n!=="i32"&&n!=="u32"&&n!=="f32")throw new Error(`Input ${n} is not supported with reduction ${e}.`);let i=`{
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
                ${i}max(bitcast<f32>(oldValue), (${r}))${a}`;case"min":return n==="i32"||n==="u32"?`atomicMin(&${t}, bitcast<${n}>(${r}));`:`${i}min(bitcast<${n}>(oldValue), (${r}))${a}`;case"mul":return`${i}(bitcast<${n}>(oldValue) * (${r}))${a}`;default:throw new Error(`Reduction ${e} is not supported.`)}},lg=(e,t)=>{let r=e[0].dims,n=e[1].dims,i=r,a=1,s=Math.ceil(F.sizeToDimension(n,n.length-1)/a),o=n[n.length-1],u=F.sizeFromDimension(r,o),c=[{type:12,data:s},{type:12,data:o},{type:12,data:u},...ce(e[1].dims,e[2].dims,i)],h=m=>{let g=K("indices",e[1].dataType,e[1].dims.length),v=K("updates",e[2].dataType,e[2].dims.length,a),$=t.reduction!=="none"&&t.reduction!==""?Cy("output",e[0].dataType,i.length):de("output",e[0].dataType,i.length,a);return`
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
    ${ug(t.reduction,"output[data_offset + i]","value",$.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:c}),getShaderSource:h}},n1=e=>Ge({reduction:e.reduction}),i1=(e,t)=>{e.compute(lg(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),dg,pg,cg,kd,fg,hg,mg,gg,yg,wg,bg,vg,Id,_g,$g,xg,Tg,Sg,a1,s1,w$=Y(()=>{"use strict";ge(),$e(),et(),Te(),dg=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},pg=(e,t,r)=>{t.every(i=>i>=0&&i<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let n=new Array(r).fill(1);return t.forEach((i,a)=>n[i]=e[a]),n},cg=(e,t,r,n,i,a)=>{let[s,o,u]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],c=e[0].dims.length;if(s>0&&e.length>s&&e[s].dims.length>0)e[s].getFloat32Array().forEach(h=>a.push(h));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(o>0&&e.length>o&&e[o].dims.length===1&&e[o].dims[0]>0){if(e[o].getFloat32Array().forEach(h=>n.push(h)),n.length!==0&&n.length!==c&&r>=18&&n.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");dg(n,t),t.axes.length>0&&pg(n,t.axes,c).forEach((h,m)=>n[m]=h)}if(u>0&&e.length>u&&e[u].dims.length===1&&e[u].dims[0]>0&&(e[u].getBigInt64Array().forEach(h=>i.push(Number(h))),i.length!==0&&i.length!==c&&r>=18&&i.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(n.length!==0&&n.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(i.length!==0&&i.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof n<"u"&&typeof i<"u"&&n.length>0&&i.length>c)throw new Error("Resize requires only of scales or sizes to be specified")},kd=(e,t,r,n)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${n}(big / (${r}));
  let fract = ${n}(big % (${r})) / ${n}(${r});
  return whole + fract;
`,fg=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${kd("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${kd("xResized","lengthOriginal - 1","lengthResized - 1",t)}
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
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",hg=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",mg=(e,t,r)=>{let n=new Array(r).fill(0).concat(new Array(r).fill(1)),i=e.length===0?n:e.slice();return t.length>0?(t.forEach((a,s)=>{n[a]=i[s],n[s+r]=i[t.length+s]}),n):i},gg=(e,t,r,n)=>{let i=[];if(r.length>0)if(n.length>0){if(e.forEach(a=>i.push(a)),Math.max(...n)>e.length)throw new Error("axes is out of bound");n.forEach((a,s)=>i[a]=r[s])}else r.forEach(a=>i.push(a));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");i=e.map((a,s)=>Math.round(a*t[s]))}return i},yg=(e,t,r)=>{let n=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(a=>t[a]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(a=>t[a]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let i=e.slice();return r.axes.length>0?(r.axes.forEach(a=>t[a]=n),r.axes.forEach(a=>i[a]=Math.round(e[a]*t[a]))):(t.fill(n,0,t.length),i.forEach((a,s)=>i[s]=Math.round(a*t[s]))),i},wg=(e,t,r,n,i)=>`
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
    }`,bg=(e,t,r,n,i,a,s)=>`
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
    }`,vg=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${pe("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,Id=(e,t,r,n)=>e.rank>n?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",_g=(e,t,r,n,i)=>{let[a,s,o,u]=r.length===2?[-1,0,1,-1]:[0,2,3,1],c=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${c} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(row, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(col, ${r[o]} - 1))`)};
      ${Id(e,u,a,2)}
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
    }`},$g=(e,t,r,n,i,a,s,o,u,c)=>{let h=r.length===2,m=!0,[g,v]=h?[0,1]:m?[2,3]:[1,2],$=e.type.value,E=A=>{let T=A===g?"row":"col";return`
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
    `},xg=(e,t,r,n,i)=>{let[a,s,o,u,c]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],h=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${h} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(depth, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(height, ${r[o]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(width, ${r[u]} - 1))`)};
      ${Id(e,c,a,3)}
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
    }`},Tg=(e,t,r,n,i,a)=>{let s=e.dims,o=mg(a,t.axes,s.length),u=gg(s,n,i,t.axes),c=n.slice();n.length===0&&(c=s.map((x,O)=>x===0?1:u[O]/x),t.keepAspectRatioPolicy!=="stretch"&&(u=yg(s,c,t)));let h=de("output",e.dataType,u.length),m=K("input",e.dataType,s.length),g=F.size(u),v=s.length===u.length&&s.every((x,O)=>x===u[O]),$=t.coordinateTransformMode==="tf_crop_and_resize",E=t.extrapolationValue,A=m.type.value,T=x=>`
      ${v?"":`
      ${fg(t.coordinateTransformMode,A)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${vg(m,s)};
              ${hg(t.nearestMode,r,A)};
              ${bg(m,h,s,u,c.length,o.length,$)};
              `;case"linear":return`
              ${wg(h,s,u,c.length,o.length)};
              ${(()=>{if(s.length===2||s.length===4)return`${_g(m,h,s,$,E)}`;if(s.length===3||s.length===5)return`${xg(m,h,s,$,E)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(s.length===2||s.length===4)return`${$g(m,h,s,u,c,o,t.cubicCoeffA,$,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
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
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${c.length>0?t.mode==="cubic"?c:c.length:""}|${i.length>0?i:""}|${o.length>0?o:""}|${v}|${t.mode==="nearest"?s.length:s}`,inputDependencies:["rank"]},getShaderSource:T,getRunData:()=>({outputs:[{dims:u,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:[{type:12,data:g},{type:1,data:c},{type:1,data:o},...ce(s,u)]})}},Sg=e=>{let t=e.customDataBuffer;return new Uint32Array(t.buffer,t.byteOffset,1)[0]},a1=(e,t)=>{let r=[],n=[],i=[],a=Sg(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");cg(e.inputs,t,a,r,n,i),e.compute(Tg(e.inputs[0],t,a,r,n,i),{inputs:[0]})},s1=e=>{let t=e.antialias,r=e.axes,n=e.coordinateTransformMode,i=e.cubicCoeffA,a=e.excludeOutside!==0,s=e.extrapolationValue,o=e.keepAspectRatioPolicy,u=e.mode,c=e.nearestMode===""?"simple":e.nearestMode;return Ge({antialias:t,axes:r,coordinateTransformMode:n,cubicCoeffA:i,excludeOutside:a,extrapolationValue:s,keepAspectRatioPolicy:o,mode:u,nearestMode:c})}}),Eg,kg,o1,b$=Y(()=>{"use strict";ge(),$e(),Te(),Eg=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],n=e[2];if(t.dataType!==r.dataType||t.dataType!==n.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let i=t.dims[t.dims.length-1],a=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==i)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==a)throw new Error("Skip must have the same sequence length as input");if(n.dims.length!==1)throw new Error("Gamma must be 1D");if(n.dims[n.dims.length-1]!==i)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let s=e[3];if(s.dims.length!==1)throw new Error("Beta must be 1D");if(s.dims[s.dims.length-1]!==i)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let s=e[4];if(s.dims.length!==1)throw new Error("Bias must be 1D");if(s.dims[s.dims.length-1]!==i)throw new Error("Bias must have the same hidden size as input")}},kg=(e,t,r,n)=>{let i=t.simplified,a=e[0].dims,s=F.size(a),o=a,u=s,c=a.slice(-1)[0],h=n?a.slice(0,-1).concat(1):[],m=!i&&e.length>3,g=e.length>4,v=n&&r>1,$=n&&r>2,E=r>3,A=64,T=Je(c),x=[{type:12,data:u},{type:12,data:T},{type:12,data:c},{type:1,data:t.epsilon}],O=M=>{let D=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],S=[K("x",e[0].dataType,e[0].dims,T),K("skip",e[1].dataType,e[1].dims,T),K("gamma",e[2].dataType,e[2].dims,T)];m&&S.push(K("beta",e[3].dataType,e[3].dims,T)),g&&S.push(K("bias",e[4].dataType,e[4].dims,T)),S.push(de("output",e[0].dataType,o,T)),v&&S.push(de("mean_output",1,h)),$&&S.push(de("inv_std_output",1,h)),E&&S.push(de("input_skip_bias_sum",e[0].dataType,o,T));let k=ct(e[0].dataType),G=ct(1,T);return`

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
          let f32_value = ${Yn(k,T,"value")};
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
        let mean = ${Br("sum",T)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${Br("square_sum",T)} / f32(uniforms.hidden_size) ${i?"":"- mean * mean"} + uniforms.epsilon);
        ${v?"mean_output[global_idx] = mean;":""}
        ${$?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${i?"":`- ${k}(mean)`}) *
            ${k}(inv_std_dev) * gamma[offset1d + i]
            ${m?"+ beta[offset1d + i]":""};
        }
      }`},B=[{dims:o,dataType:e[0].dataType}];return r>1&&B.push({dims:h,dataType:1}),r>2&&B.push({dims:h,dataType:1}),r>3&&B.push({dims:a,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${T};${v};${$};${E}`,inputDependencies:e.map((M,D)=>"type")},getShaderSource:O,getRunData:()=>({outputs:B,dispatchGroup:{x:Math.ceil(u/c)},programUniforms:x})}},o1=(e,t)=>{Eg(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute(kg(e.inputs,t,e.outputCount,!1),{outputs:r})}}),Ig,Ca,Cg,Cd,Ag,Og,u1,l1,v$=Y(()=>{"use strict";ge(),$e(),et(),Te(),Ig=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,n)=>{if(e[n+1].dataType!==6&&e[n+1].dataType!==7)throw new Error(`Input ${n} must be an array of int32 or int64`)})},Ca=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(n=>r.push(Number(n)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(n=>r.push(Number(n)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},Cg=(e,t)=>{if(e.length>1){let r=Ca(e,1),n=Ca(e,2),i=Ca(e,3);return i.length===0&&(i=[...Array(e[0].dims.length).keys()]),Ge({starts:r,ends:n,axes:i})}else return t},Cd=(e,t,r,n,i)=>{let a=e;return e<0&&(a+=r[n[t]]),i[t]<0?Math.max(0,Math.min(a,r[n[t]]-1)):Math.max(0,Math.min(a,r[n[t]]))},Ag=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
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
      }`,Og=(e,t)=>{let r=e[0].dims,n=F.size(r),i=t.axes.length>0?F.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],a=Ca(e,4);a.forEach(T=>T!==0||(()=>{throw new Error("step cannot be 0")})),a.length===0&&(a=Array(i.length).fill(1));let s=t.starts.map((T,x)=>Cd(T,x,r,i,a)),o=t.ends.map((T,x)=>Cd(T,x,r,i,a));if(i.length!==s.length||i.length!==o.length)throw new Error("start, ends and axes should have the same number of elements");if(i.length!==r.length)for(let T=0;T<r.length;++T)i.includes(T)||(s.splice(T,0,0),o.splice(T,0,r[T]),a.splice(T,0,1));let u=a.map(T=>Math.sign(T));a.forEach((T,x,O)=>{if(T<0){let B=(o[x]-s[x])/T,M=s[x],D=M+B*a[x];s[x]=D,o[x]=M,O[x]=-T}});let c=r.slice(0);i.forEach((T,x)=>{c[T]=Math.ceil((o[T]-s[T])/a[T])});let h={dims:c,dataType:e[0].dataType},m=de("output",e[0].dataType,c.length),g=K("input",e[0].dataType,e[0].dims.length),v=F.size(c),$=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:s.length},{name:"signs",type:"i32",length:u.length},{name:"steps",type:"u32",length:a.length}],E=[{type:12,data:v},{type:12,data:s},{type:6,data:u},{type:12,data:a},...ce(e[0].dims,c)],A=T=>`
      ${T.registerUniforms($).declareVariables(g,m)}
        ${Ag(g,m,r)}
        ${T.mainStart()}
          ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${m.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${m.setByOffset("global_idx",g.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${u.length}_${s.length}_${a.length}`,inputDependencies:["rank"]},getShaderSource:A,getRunData:()=>({outputs:[h],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:E})}},u1=(e,t)=>{Ig(e.inputs,t);let r=Cg(e.inputs,t);e.compute(Og(e.inputs,r),{inputs:[0]})},l1=e=>{let t=e.starts,r=e.ends,n=e.axes;return Ge({starts:t,ends:r,axes:n})}}),zg,Bg,d1,p1,_$=Y(()=>{"use strict";ge(),$e(),et(),Nr(),Te(),zg=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},Bg=(e,t)=>{let r=e.inputs[0],n=r.dims,i=F.size(n),a=n.length,s=F.normalizeAxis(t.axis,a),o=s<n.length-1,u,c=[];o?(c=Array.from({length:a},(S,k)=>k),c[s]=a-1,c[a-1]=s,u=e.compute(Ut(r,c),{inputs:[r],outputs:[-1]})[0]):u=r;let h=u.dims,m=h[a-1],g=i/m,v=Je(m),$=m/v,E=64;g===1&&(E=256);let A=(S,k)=>k===4?`max(max(${S}.x, ${S}.y), max(${S}.z, ${S}.w))`:k===2?`max(${S}.x, ${S}.y)`:k===3?`max(max(${S}.x, ${S}.y), ${S}.z)`:S,T=K("x",u.dataType,u.dims,v),x=de("result",u.dataType,u.dims,v),O=T.type.value,B=ct(u.dataType)==="f32"?`var threadMax = ${O}(-3.4028234663852886e+38f);`:`var threadMax = ${O}(-65504.0h);`,M=S=>`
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
          rowSumShared = ${O}(${Br("threadShared[0]",v)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${O}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,D=e.compute({name:"Softmax",shaderCache:{hint:`${v};${E}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:h,dataType:u.dataType}],dispatchGroup:{x:g},programUniforms:[{type:6,data:$}]}),getShaderSource:M},{inputs:[u],outputs:[o?-1:0]})[0];o&&e.compute(Ut(D,c),{inputs:[D]})},d1=(e,t)=>{zg(e.inputs),Bg(e,t)},p1=e=>Ge({axis:e.axis})}),Ad,Rg,Mg,Ng,c1,$$=Y(()=>{"use strict";ge(),$e(),Te(),Ad=e=>Array.from(e.getBigInt64Array(),Number),Rg=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(Ad(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},Mg=(e,t)=>{let r=[];for(let n=0;n<e.length;++n)r.push(e[n]*t[n]);return r},Ng=(e,t)=>{let r=e[0].dims,n=t??Ad(e[1]),i=Mg(r,n),a=F.size(i),s=e[0].dataType,o=K("input",s,r.length),u=de("output",s,i.length),c=h=>`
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
    }`;return{name:"Tile",shaderCache:{hint:`${n}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:[{type:12,data:a},...ce(e[0].dims,i)]}),getShaderSource:c}},c1=e=>{Rg(e.inputs),e.compute(Ng(e.inputs),{inputs:[0]})}}),Dg,Ug,f1,x$=Y(()=>{"use strict";ge(),$e(),Te(),Dg=(e,t,r,n,i)=>{let a=de("output_data",i,r.length,4),s=K("a_data",t[1].dataType,t[1].dims.length,4),o=K("b_data",t[2].dataType,t[2].dims.length,4),u=K("c_data",t[0].dataType,t[0].dims.length,4),c,h=(m,g,v)=>`select(${g}, ${m}, ${v})`;if(!n)c=a.setByOffset("global_idx",h(s.getByOffset("global_idx"),o.getByOffset("global_idx"),u.getByOffset("global_idx")));else{let m=(g,v,$="")=>{let E=`a_data[index_a${v}][component_a${v}]`,A=`b_data[index_b${v}][component_b${v}]`,T=`bool(c_data[index_c${v}] & (0xffu << (component_c${v} * 8)))`;return`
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
      }`},Ug=e=>{let t=e[1].dims,r=e[2].dims,n=e[0].dims,i=e[1].dataType,a=!(F.areEqual(t,r)&&F.areEqual(r,n)),s=t,o=F.size(t);if(a){let c=Jn.calcShape(Jn.calcShape(t,r,!1),n,!1);if(!c)throw new Error("Can't perform where op on the given tensors");s=c,o=F.size(s)}let u=Math.ceil(o/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:c=>Dg(c,e,s,a,i),getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(o/64/4)},programUniforms:[{type:12,data:u},...ce(n,t,r,s)]})}},f1=e=>{e.compute(Ug(e.inputs))}}),h1,T$=Y(()=>{"use strict";D_(),Pp(),U_(),L_(),P_(),W_(),G_(),j_(),Z_(),Y_(),Q_(),X_(),J_(),e$(),t$(),r$(),n$(),i$(),a$(),s$(),o$(),u$(),l$(),d$(),p$(),c$(),Bb(),f$(),h$(),m$(),g$(),y$(),Lp(),w$(),Ub(),b$(),v$(),_$(),Nb(),$$(),Nr(),Wp(),x$(),h1=new Map([["Abs",[iw]],["Acos",[aw]],["Acosh",[sw]],["Add",[Ww]],["ArgMax",[ew,Fd]],["ArgMin",[Jy,Fd]],["Asin",[ow]],["Asinh",[uw]],["Atan",[lw]],["Atanh",[dw]],["Attention",[tw]],["AveragePool",[jb,Hb]],["BatchNormalization",[rw]],["BiasAdd",[nw]],["BiasSplitGelu",[Pw]],["Cast",[cw,pw]],["Ceil",[hw]],["Clip",[fw]],["Concat",[Qw,Xw]],["Conv",[Qd,Yd]],["ConvTranspose",[ub,ob]],["Cos",[mw]],["Cosh",[gw]],["CumSum",[lb,db]],["DepthToSpace",[pb,cb]],["DequantizeLinear",[e1,t1]],["DFT",[fb,hb]],["Div",[Gw]],["Einsum",[mb,gb]],["Elu",[yw,Ma]],["Equal",[qw]],["Erf",[ww]],["Exp",[bw]],["Expand",[yb]],["FastGelu",[wb]],["Floor",[vw]],["FusedConv",[Qd,Yd]],["Gather",[vb,bb]],["GatherElements",[Eb,Sb]],["GatherBlockQuantized",[xb,Tb]],["GatherND",[_b,$b]],["Gelu",[_w]],["Gemm",[Ib,kb]],["GlobalAveragePool",[Zb,Kb]],["GlobalMaxPool",[Jb,Xb]],["Greater",[jw]],["GreaterOrEqual",[Zw]],["GridSample",[Cb,Ab]],["GroupQueryAttention",[Lb]],["HardSigmoid",[Cw,Iw]],["HardSwish",[Aw]],["InstanceNormalization",[Pb]],["LayerNormalization",[Wb]],["LeakyRelu",[$w,Ma]],["Less",[Kw]],["LessOrEqual",[Yw]],["Log",[Uw]],["MatMul",[Gb]],["MatMulNBits",[qb,Vb]],["MaxPool",[Yb,Qb]],["Mul",[Vw]],["MultiHeadAttention",[zb,Ob]],["Neg",[Tw]],["Not",[xw]],["Pad",[Fb]],["Pow",[Fw]],["QuickGelu",[Lw,Ma]],["Range",[r1]],["Reciprocal",[Sw]],["ReduceMin",[Ky]],["ReduceMean",[qy]],["ReduceMax",[jy]],["ReduceSum",[Yy]],["ReduceProd",[Zy]],["ReduceL1",[Vy]],["ReduceL2",[Fy]],["ReduceLogSum",[Xy]],["ReduceLogSumExp",[Hy]],["ReduceSumSquare",[Qy]],["Relu",[Ew]],["Resize",[a1,s1]],["RotaryEmbedding",[Db]],["ScatterND",[i1,n1]],["Sigmoid",[kw]],["Sin",[Ow]],["Sinh",[zw]],["Slice",[u1,l1]],["SkipLayerNormalization",[o1]],["Split",[Rb,Mb]],["Sqrt",[Bw]],["Softmax",[d1,p1]],["Sub",[Hw]],["Tan",[Rw]],["Tanh",[Mw]],["ThresholdedRelu",[Dw,Ma]],["Tile",[c1]],["Transpose",[Oy,zy]],["Where",[f1]]])}),m1,S$=Y(()=>{"use strict";Lt(),Sr(),Te(),m1=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,n,i){qt(e.programInfo.name);let a=this.backend.device,s=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let o=[];for(let c of t)o.push({binding:o.length,resource:{buffer:c.buffer}});for(let c of r)o.push({binding:o.length,resource:{buffer:c.buffer}});i&&o.push({binding:o.length,resource:i});let u=a.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:o,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let c={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:u,dispatchGroup:n};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(c)}s.setPipeline(e.computePipeline),s.setBindGroup(0,u),s.dispatchWorkgroups(...n),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),Dt(e.programInfo.name)}dispose(){}build(e,t){qt(e.name);let r=this.backend.device,n=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(c=>{r.features.has(c.feature)&&n.push(`enable ${c.extension};`)});let i=Ay(t,this.backend.device.limits),a=e.getShaderSource(i),s=`${n.join(`
`)}
${i.additionalImplementations}
${a}`,o=r.createShaderModule({code:s,label:e.name});Ue("verbose",()=>`[WebGPU] ${e.name} shader code: ${s}`);let u=r.createComputePipeline({compute:{module:o,entryPoint:"main"},layout:"auto",label:e.name});return Dt(e.name),{programInfo:e,computePipeline:u,uniformVariablesInfo:i.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,n=typeof e=="number"?1:e.z||1,i=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=i&&r<=i&&n<=i)return[t,r,n];let a=t*r*n,s=Math.ceil(Math.sqrt(a));if(s>i){if(s=Math.ceil(Math.cbrt(a)),s>i)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[s,s,s]}else return[s,s,1]}}}),g1={};ri(g1,{WebGpuBackend:()=>y1});var Lg,Pg,Wg,y1,E$=Y(()=>{"use strict";Lt(),ge(),Sr(),Sy(),M_(),T$(),S$(),Lg=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let n=0;n<e.length;++n){let i=e[n].dataType;switch(t[n]){case"none":{r.push("");break}case"type":{r.push(`${i}`);break}case"rank":{let a=e[n].dims.length;r.push(`${i};${a}`);break}case"dims":{let a=e[n].dims.join(",");r.push(`${i};${a}`);break}default:throw new Error(`unsupported input dependency: ${t[n]}`)}}return r.join("|")},Pg=(e,t,r)=>{var i,a;let n=e.name;return(i=e.shaderCache)!=null&&i.hint&&(n+="["+e.shaderCache.hint+"]"),n+=":"+r+`:${Lg(t,((a=e.shaderCache)==null?void 0:a.inputDependencies)??new Array(t.length).fill("dims"))}`,n},Wg=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},y1=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],n={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r},i=o=>t.features.has(o)&&r.push(o)&&!0;i("chromium-experimental-timestamp-query-inside-passes")||i("timestamp-query"),i("shader-f16"),i("subgroups"),this.device=await t.requestDevice(n);let a=t,s=t.info??(typeof a.requestAdapterInfo=="function"?await a.requestAdapterInfo():void 0);this.adapterInfo=new Wg(s),this.gpuDataManager=Iy(this),this.programManager=new m1(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,Mp(e.logLevel,!!e.debug),this.device.onuncapturederror=o=>{o.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${o.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!0}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){var e;typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose(),this.device&&((e=this.env)!=null&&e.webgpu)&&this.device.lost.then(()=>{delete this.env.webgpu.device})}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;qt(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{var n;let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let i=0;i<t.length/2;i++){let a=r[i],s=a.kernelId,o=this.kernels.get(s),u=o.kernelType,c=o.kernelName,h=a.programName,m=a.inputTensorViews,g=a.outputTensorViews,v=t[i*2],$=t[i*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=v);let E=Number(v-this.queryTimeBase),A=Number($-this.queryTimeBase);if(!Number.isSafeInteger(E)||!Number.isSafeInteger(A))throw new RangeError("incorrect timestamp range");if((n=this.env.webgpu.profiling)!=null&&n.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:m.map(T=>({dims:T.dims,dataType:xr(T.dataType)})),outputsMetadata:g.map(T=>({dims:T.dims,dataType:xr(T.dataType)})),kernelId:s,kernelType:u,kernelName:c,programName:h,startTime:E,endTime:A});else{let T="";m.forEach((O,B)=>{T+=`input[${B}]: [${O.dims}] | ${xr(O.dataType)}, `});let x="";g.forEach((O,B)=>{x+=`output[${B}]: [${O.dims}] | ${xr(O.dataType)}, `}),console.log(`[profiling] kernel "${s}|${u}|${c}|${h}" ${T}${x}start time: ${E} ns, execution time: ${A-E} ns`)}Eo("GPU",`${h}::${v}::${$}`)}e.unmap(),this.pendingQueries.delete(e)}),Dt()}run(e,t,r,n,i,a){qt(e.name);let s=[];for(let x=0;x<t.length;++x){let O=t[x].data;if(O===0)continue;let B=this.gpuDataManager.get(O);if(!B)throw new Error(`no GPU data for input: ${O}`);s.push(B)}let{outputs:o,dispatchGroup:u,programUniforms:c}=e.getRunData(t),h=r.length===0?o.map((x,O)=>O):r;if(h.length!==o.length)throw new Error(`Output size ${h.length} must be equal to ${o.length}.`);let m=[],g=[];for(let x=0;x<o.length;++x){if(!Number.isInteger(h[x])||h[x]<-3||h[x]>=a)throw new Error(`Invalid output index: ${h[x]}`);if(h[x]===-3)continue;let O=h[x]===-1,B=h[x]===-2,M=O||B?i(o[x].dataType,o[x].dims):n(h[x],o[x].dataType,o[x].dims);if(m.push(M),M.data===0)continue;let D=this.gpuDataManager.get(M.data);if(!D)throw new Error(`no GPU data for output: ${M.data}`);if(O&&this.temporaryData.push(D),B){let S=this.kernelPersistentData.get(this.currentKernelId);S||(S=[],this.kernelPersistentData.set(this.currentKernelId,S)),S.push(D)}g.push(D)}if(s.length!==t.length||g.length!==m.length){if(g.length===0)return Dt(e.name),m;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let v;if(c){let x=0,O=[];c.forEach(S=>{let k=typeof S.data=="number"?[S.data]:S.data;if(k.length===0)return;let G=S.type===10?2:4,j,J;S.type===10?(J=k.length>4?16:k.length>2?8:k.length*G,j=k.length>4?16:G*k.length):(J=k.length<=2?k.length*G:16,j=16),x=Math.ceil(x/J)*J,O.push(x);let Q=S.type===10?8:4;x+=k.length>4?Math.ceil(k.length/Q)*j:k.length*G});let B=16;x=Math.ceil(x/B)*B;let M=new ArrayBuffer(x);c.forEach((S,k)=>{let G=O[k],j=typeof S.data=="number"?[S.data]:S.data;if(S.type===6)new Int32Array(M,G,j.length).set(j);else if(S.type===12)new Uint32Array(M,G,j.length).set(j);else if(S.type===10)new Uint16Array(M,G,j.length).set(j);else if(S.type===1)new Float32Array(M,G,j.length).set(j);else throw new Error(`Unsupported uniform type: ${xr(S.type)}`)});let D=this.gpuDataManager.create(x,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(D.buffer,0,M,0,x),this.gpuDataManager.release(D.id),v={offset:0,size:x,buffer:D.buffer}}let $=this.programManager.normalizeDispatchGroupSize(u),E=$[1]===1&&$[2]===1,A=Pg(e,t,E),T=this.programManager.getArtifact(A);if(T||(T=this.programManager.build(e,$),this.programManager.setArtifact(A,T),Ue("info",()=>`[artifact] key: ${A}, programName: ${e.name}`)),c&&T.uniformVariablesInfo){if(c.length!==T.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${T.uniformVariablesInfo.length}, got ${c.length} in program "${T.programInfo.name}".`);for(let x=0;x<c.length;x++){let O=c[x],B=O.type,M=typeof O.data=="number"?1:O.data.length,[D,S]=T.uniformVariablesInfo[x];if(B!==D||M!==S)throw new Error(`Uniform variable ${x} mismatch: expect type ${D} with size ${S}, got type ${B} with size ${M} in program "${T.programInfo.name}".`)}}if(Ue("info",()=>`[ProgramManager] run "${e.name}" (key=${A}) with ${$[0]}x${$[1]}x${$[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let x={kernelId:this.currentKernelId,programName:T.programInfo.name,inputTensorViews:t,outputTensorViews:m};this.pendingKernels.push(x),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(x)}return this.programManager.run(T,s,g,$,v),Dt(e.name),m}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,n){let i=h1.get(e);if(!i)throw new Error(`kernel not implemented: ${e}`);let a={kernelType:e,kernelName:n,kernelEntry:i[0],attributes:[i[1],r]};this.kernels.set(t,a)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let n=this.kernels.get(e);if(!n)throw new Error(`kernel not created: ${e}`);let i=n.kernelType,a=n.kernelName,s=n.kernelEntry,o=n.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${i}] ${a}" is not allowed to be called recursively`);this.currentKernelId=e,o[0]&&(o[1]=o[0](o[1]),o[0]=void 0),Ue("info",()=>`[WebGPU] Start to run kernel "[${i}] ${a}"...`);let u=this.env.debug;this.temporaryData=[];try{return u&&this.device.pushErrorScope("validation"),s(t,o[1]),0}catch(c){return r.push(Promise.resolve(`[WebGPU] Kernel "[${i}] ${a}" failed. ${c}`)),1}finally{u&&r.push(this.device.popErrorScope().then(c=>c?`GPU validation error for kernel "[${i}] ${a}": ${c.message}`:null));for(let c of this.temporaryData)this.gpuDataManager.release(c.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,n){let i=this.sessionExternalDataMapping.get(e);i||(i=new Map,this.sessionExternalDataMapping.set(e,i));let a=i.get(t),s=this.gpuDataManager.registerExternalBuffer(r,n,a);return i.set(t,[s,r]),s}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let n=await Gd(this,e,t);return Np(n.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){var e;this.queryType="none",(((e=this.env.webgpu.profiling)==null?void 0:e.mode)==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){Ue("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){Ue("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){Ue("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let n=0;n<r;n++){let i=this.getComputePassEncoder(),a=e[n];this.writeTimestamp(this.pendingDispatchNumber*2),i.setPipeline(a.computePipeline),i.setBindGroup(0,a.bindGroup),i.dispatchWorkgroups(...a.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[n]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),w1={};ri(w1,{init:()=>b1});var mo,Gg,b1,k$=Y(()=>{"use strict";ge(),Sr(),$e(),R_(),mo=class v1{constructor(t,r,n,i){this.module=t,this.dataType=r,this.data=n,this.dims=i}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=F.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=F.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=F.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=F.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(F.size(t)!==F.size(this.dims))throw new Error("Invalid new shape");return new v1(this.module,this.dataType,this.data,t)}},Gg=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo,this.deviceLimits=t.device.limits;let n=e.PTR_SIZE,i=r/e.PTR_SIZE,a=n===4?"i32":"i64";this.opKernelContext=Number(e.getValue(n*i++,a));let s=Number(e.getValue(n*i++,a));this.outputCount=Number(e.getValue(n*i++,a)),this.customDataOffset=Number(e.getValue(n*i++,"*")),this.customDataSize=Number(e.getValue(n*i++,a));let o=[];for(let u=0;u<s;u++){let c=Number(e.getValue(n*i++,a)),h=Number(e.getValue(n*i++,"*")),m=Number(e.getValue(n*i++,a)),g=[];for(let v=0;v<m;v++)g.push(Number(e.getValue(n*i++,a)));o.push(new mo(e,c,h,g))}this.inputs=o}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){var s;let r=((s=t==null?void 0:t.inputs)==null?void 0:s.map(o=>typeof o=="number"?this.inputs[o]:o))??this.inputs,n=(t==null?void 0:t.outputs)??[],i=(o,u,c)=>new mo(this.module,u,this.output(o,c),c),a=(o,u)=>{let c=gn(o,u);if(!c)throw new Error(`Unsupported data type: ${o}`);let h=c>0?this.backend.gpuDataManager.create(c).id:0;return new mo(this.module,o,h,u)};return this.backend.run(e,r,n,i,a,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let n=this.module.PTR_SIZE,i=n===4?"i32":"i64",a=this.module.stackAlloc((1+t.length)*n);this.module.setValue(a,t.length,i);for(let s=0;s<t.length;s++)this.module.setValue(a+n*(s+1),t[s],i);return this.module._JsepOutput(this.opKernelContext,e,a)}catch(n){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${n}`)}finally{this.module.stackRestore(r)}}},b1=async(e,t,r,n)=>{let i=t.jsepInit;if(!i)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let a=(E$(),Pa(g1)).WebGpuBackend,s=new a;await s.initialize(r,n),i("webgpu",[s,o=>s.alloc(Number(o)),o=>s.free(o),(o,u,c,h=!1)=>{if(h)Ue("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(o)}, dst=${Number(u)}, size=${Number(c)}`),s.memcpy(Number(o),Number(u));else{Ue("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(o)}, gpuDataId=${Number(u)}, size=${Number(c)}`);let m=t.HEAPU8.subarray(Number(o>>>0),Number(o>>>0)+Number(c));s.upload(Number(u),m)}},async(o,u,c)=>{Ue("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${o}, dataOffset=${u}, size=${c}`),await s.download(Number(o),()=>t.HEAPU8.subarray(Number(u)>>>0,Number(u+c)>>>0))},(o,u,c)=>s.createKernel(o,Number(u),c,t.UTF8ToString(t._JsepGetNodeName(Number(u)))),o=>s.releaseKernel(o),(o,u,c,h)=>{Ue("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${c}, kernel=${o}, contextDataOffset=${u}`);let m=new Gg(t,s,Number(u));return s.computeKernel(Number(o),m,h)},()=>s.captureBegin(),()=>s.captureEnd(),()=>s.replay()])}else{let a=new ky(r);i("webnn",[a,()=>a.reserveTensorId(),s=>a.releaseTensorId(s),async(s,o,u,c,h)=>a.ensureTensor(s,o,u,c,h),(s,o)=>{a.uploadTensor(s,o)},async(s,o)=>a.downloadTensor(s,o),(s,o)=>a.registerMLContext(s,o),!!r.trace])}}}),qg,jp,Kp,Cr,Vg,Od,Ro,Zp,Yp,Aa,Fg,un,_1,$1,zd,Qp,Xp,Jp,x1=Y(()=>{"use strict";Lt(),O_(),z_(),ge(),En(),Op(),Rp(),qg=(e,t)=>{He()._OrtInit(e,t)!==0&&We("Can't initialize onnxruntime.")},jp=async e=>{qg(e.wasm.numThreads,Co(e.logLevel))},Kp=async(e,t)=>{var n,i;(i=(n=He()).asyncInit)==null||i.call(n);let r=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(r){if(typeof r.limits!="object"||typeof r.features!="object"||typeof r.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let a=e.webgpu.powerPreference;if(a!==void 0&&a!=="low-power"&&a!=="high-performance")throw new Error(`Invalid powerPreference setting: "${a}"`);let s=e.webgpu.forceFallbackAdapter;if(s!==void 0&&typeof s!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${s}"`);if(r=await navigator.gpu.requestAdapter({powerPreference:a,forceFallbackAdapter:s}),!r)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let a=(k$(),Pa(w1)).init;t==="webgpu"&&await a("webgpu",He(),e,r),t==="webnn"&&await a("webnn",He(),e)}},Cr=new Map,Vg=e=>{let t=He(),r=t.stackSave();try{let n=t.PTR_SIZE,i=t.stackAlloc(2*n);t._OrtGetInputOutputCount(e,i,i+n)!==0&&We("Can't get session input/output count.");let a=n===4?"i32":"i64";return[Number(t.getValue(i,a)),Number(t.getValue(i+n,a))]}finally{t.stackRestore(r)}},Od=(e,t)=>{let r=He(),n=r.stackSave(),i=0;try{let a=r.PTR_SIZE,s=r.stackAlloc(2*a);r._OrtGetInputOutputMetadata(e,t,s,s+a)!==0&&We("Can't get session input/output metadata.");let o=Number(r.getValue(s,"*"));i=Number(r.getValue(s+a,"*"));let u=r.HEAP32[i/4];if(u===0)return[o,0];let c=r.HEAPU32[i/4+1],h=[];for(let m=0;m<c;m++){let g=Number(r.getValue(i+8+m*a,"*"));h.push(g!==0?r.UTF8ToString(g):Number(r.getValue(i+8+(m+c)*a,"*")))}return[o,u,h]}finally{r.stackRestore(n),i!==0&&r._OrtFree(i)}},Ro=e=>{let t=He(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},Zp=async(e,t)=>{var m,g,v,$;let r,n,i=He();Array.isArray(e)?[r,n]=e:e.buffer===i.HEAPU8.buffer?[r,n]=[e.byteOffset,e.byteLength]:[r,n]=Ro(e);let a=0,s=0,o=0,u=[],c=[],h=[];try{if([s,u]=await _y(t),(t==null?void 0:t.externalData)&&i.mountExternalData){let k=[];for(let G of t.externalData){let j=typeof G=="string"?G:G.path,J=typeof G=="string"?G:G.data;k.push(Uo(J).then(Q=>{i.mountExternalData(j,Q)}))}await Promise.all(k)}for(let k of(t==null?void 0:t.executionProviders)??[])if((typeof k=="string"?k:k.name)==="webnn"){if(i.shouldTransferToMLTensor=!1,typeof k!="string"){let G=k,j=G==null?void 0:G.context,J=G==null?void 0:G.gpuDevice,Q=G==null?void 0:G.deviceType,V=G==null?void 0:G.powerPreference;j?i.currentContext=j:J?i.currentContext=await i.webnnCreateMLContext(J):i.currentContext=await i.webnnCreateMLContext({deviceType:Q,powerPreference:V})}else i.currentContext=await i.webnnCreateMLContext();break}a=await i._OrtCreateSession(r,n,s),(m=i.webgpuOnCreateSession)==null||m.call(i,a),a===0&&We("Can't create a session."),(g=i.jsepOnCreateSession)==null||g.call(i),i.currentContext&&(i.webnnRegisterMLContext(a,i.currentContext),i.currentContext=void 0,i.shouldTransferToMLTensor=!0);let[E,A]=Vg(a),T=!!(t!=null&&t.enableGraphCapture),x=[],O=[],B=[],M=[],D=[];for(let k=0;k<E;k++){let[G,j,J]=Od(a,k);G===0&&We("Can't get an input name."),c.push(G);let Q=i.UTF8ToString(G);x.push(Q),B.push(j===0?{name:Q,isTensor:!1}:{name:Q,isTensor:!0,type:xr(j),shape:J})}for(let k=0;k<A;k++){let[G,j,J]=Od(a,k+E);G===0&&We("Can't get an output name."),h.push(G);let Q=i.UTF8ToString(G);O.push(Q),M.push(j===0?{name:Q,isTensor:!1}:{name:Q,isTensor:!0,type:xr(j),shape:J});{if(T&&(t==null?void 0:t.preferredOutputLocation)===void 0){D.push("gpu-buffer");continue}let V=typeof(t==null?void 0:t.preferredOutputLocation)=="string"?t.preferredOutputLocation:((v=t==null?void 0:t.preferredOutputLocation)==null?void 0:v[Q])??"cpu",N=i.webnnIsGraphOutput;if(V==="cpu"&&N&&N(a,Q)){D.push("ml-tensor-cpu-output");continue}if(V!=="cpu"&&V!=="cpu-pinned"&&V!=="gpu-buffer"&&V!=="ml-tensor")throw new Error(`Not supported preferred output location: ${V}.`);if(T&&V!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${V}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);D.push(V)}}let S=null;return D.some(k=>k==="gpu-buffer"||k==="ml-tensor"||k==="ml-tensor-cpu-output")&&(o=i._OrtCreateBinding(a),o===0&&We("Can't create IO binding."),S={handle:o,outputPreferredLocations:D,outputPreferredLocationsEncoded:D.map(k=>k==="ml-tensor-cpu-output"?"ml-tensor":k).map(k=>Wd(k))}),Cr.set(a,[a,c,h,S,T,!1]),[a,x,O,B,M]}catch(E){throw c.forEach(A=>i._OrtFree(A)),h.forEach(A=>i._OrtFree(A)),o!==0&&i._OrtReleaseBinding(o)!==0&&We("Can't release IO binding."),a!==0&&i._OrtReleaseSession(a)!==0&&We("Can't release session."),E}finally{i._free(r),s!==0&&i._OrtReleaseSessionOptions(s)!==0&&We("Can't release session options."),u.forEach(E=>i._free(E)),($=i.unmountExternalData)==null||$.call(i)}},Yp=e=>{var u,c,h;let t=He(),r=Cr.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[n,i,a,s,o]=r;s&&(o&&t._OrtClearBoundOutputs(s.handle)!==0&&We("Can't clear bound outputs."),t._OrtReleaseBinding(s.handle)!==0&&We("Can't release IO binding.")),(u=t.jsepOnReleaseSession)==null||u.call(t,e),(c=t.webnnOnReleaseSession)==null||c.call(t,e),(h=t.webgpuOnReleaseSession)==null||h.call(t,e),i.forEach(m=>t._OrtFree(m)),a.forEach(m=>t._OrtFree(m)),t._OrtReleaseSession(n)!==0&&We("Can't release session."),Cr.delete(e)},Aa=new Map,Fg=1,un=new Map,_1=e=>{let t=He(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a LoRA adapter. failed to allocate a buffer of size ${e.byteLength}.`);try{t.HEAPU8.set(e,r);let n=t._OrtCreateLoraAdapter(r,e.byteLength);n===0&&We("Can't create a LoRA adapter.");let i=Fg++;return Aa.set(i,n),i}finally{t._free(r)}},$1=e=>{let t=He(),r=Aa.get(e);if(r===void 0)throw new Error(`cannot release LoRA adapter. invalid adapter id: ${e}`);if(un.has(e))throw new Error(`cannot release LoRA adapter. the adapter is used by a run in progress. adapter id: ${e}`);t._OrtReleaseLoraAdapter(r)!==0&&We("Can't release LoRA adapter."),Aa.delete(e)},zd=async(e,t,r,n,i,a,s=!1)=>{if(!e){t.push(0);return}let o=He(),u=o.PTR_SIZE,c=e[0],h=e[1],m=e[3],g=m,v,$;if(c==="string"&&(m==="gpu-buffer"||m==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(s&&m!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${a} when enableGraphCapture is true.`);if(m==="gpu-buffer"){let T=e[2].gpuBuffer;$=gn(mn(c),h);{let x=o.jsepRegisterBuffer;if(!x)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');v=x(n,a,T,$)}}else if(m==="ml-tensor"){let T=e[2].mlTensor;$=gn(mn(c),h);let x=o.webnnRegisterMLTensor;if(!x)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');v=x(n,T,mn(c),h)}else{let T=e[2];if(Array.isArray(T)){$=u*T.length,v=o._malloc($),r.push(v);for(let x=0;x<T.length;x++){if(typeof T[x]!="string")throw new TypeError(`tensor data at index ${x} is not a string`);o.setValue(v+x*u,Jt(T[x],r),"*")}}else{let x=o.webnnIsGraphInput,O=o.webnnIsGraphOutput;if(c!=="string"&&x&&O){let B=o.UTF8ToString(i);if(x(n,B)||O(n,B)){let M=mn(c);$=gn(M,h),g="ml-tensor";let D=o.webnnCreateTemporaryTensor,S=o.webnnUploadTensor;if(!D||!S)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let k=await D(n,M,h);S(k,new Uint8Array(T.buffer,T.byteOffset,T.byteLength)),v=k}else $=T.byteLength,v=o._malloc($),r.push(v),o.HEAPU8.set(new Uint8Array(T.buffer,T.byteOffset,$),v)}else $=T.byteLength,v=o._malloc($),r.push(v),o.HEAPU8.set(new Uint8Array(T.buffer,T.byteOffset,$),v)}}let E=o.stackSave(),A=o.stackAlloc(4*h.length);try{h.forEach((x,O)=>o.setValue(A+O*u,x,u===4?"i32":"i64"));let T=o._OrtCreateTensor(mn(c),v,$,A,h.length,Wd(g));T===0&&We(`Can't create tensor for input/output. session=${n}, index=${a}.`),t.push(T)}finally{o.stackRestore(E)}},Qp=async(e,t,r,n,i,a,s=[])=>{var N,se,ue,le;let o=He(),u=o.PTR_SIZE,c=Cr.get(e);if(!c)throw new Error(`cannot run inference. invalid session id: ${e}`);let h=c[0],m=c[1],g=c[2],v=c[3],$=c[4],E=c[5],A=[];if(s.length>0){if(v)throw new Error("LoRA adapters are not supported for a session that uses IO binding, e.g. when an output is preferred to be on GPU, or when the WebNN execution provider produces an output.");for(let ne of s){let ie=Aa.get(ne);if(ie===void 0)throw new Error(`cannot run inference. invalid LoRA adapter id: ${ne}`);A.push(ie)}}let T=t.length,x=n.length,O=0,B=[],M=[],D=[],S=[],k=[],G=o.stackSave(),j=o.stackAlloc(T*u),J=o.stackAlloc(T*u),Q=o.stackAlloc(x*u),V=o.stackAlloc(x*u);try{for(let W of s)un.set(W,(un.get(W)??0)+1);[O,B]=vy(a,A),vn("wasm prepareInputOutputTensor");for(let W=0;W<T;W++)await zd(r[W],M,S,e,m[t[W]],t[W],$);for(let W=0;W<x;W++)await zd(i[W],D,S,e,g[n[W]],T+n[W],$);_n("wasm prepareInputOutputTensor");for(let W=0;W<T;W++)o.setValue(j+W*u,M[W],"*"),o.setValue(J+W*u,m[t[W]],"*");for(let W=0;W<x;W++)o.setValue(Q+W*u,D[W],"*"),o.setValue(V+W*u,g[n[W]],"*");if(v&&!E){let{handle:W,outputPreferredLocations:re,outputPreferredLocationsEncoded:oe}=v;if(m.length!==T)throw new Error(`input count from feeds (${T}) is expected to be always equal to model's input count (${m.length}).`);vn("wasm bindInputsOutputs");for(let Z=0;Z<T;Z++){let Ae=t[Z];await o._OrtBindInput(W,m[Ae],M[Z])!==0&&We(`Can't bind input[${Z}] for session=${e}.`)}for(let Z=0;Z<x;Z++){let Ae=n[Z];(N=i[Z])!=null&&N[3]?(k.push(D[Z]),o._OrtBindOutput(W,g[Ae],D[Z],0)!==0&&We(`Can't bind pre-allocated output[${Z}] for session=${e}.`)):o._OrtBindOutput(W,g[Ae],0,oe[Ae])!==0&&We(`Can't bind output[${Z}] to ${re[Z]} for session=${e}.`)}_n("wasm bindInputsOutputs"),Cr.set(e,[h,m,g,v,$,!0])}(se=o.jsepOnRunStart)==null||se.call(o,h),(ue=o.webnnOnRunStart)==null||ue.call(o,h);let ne;v?ne=await o._OrtRunWithBinding(h,v.handle,x,Q,O):ne=await o._OrtRun(h,J,j,T,V,x,Q,O),ne!==0&&We("failed to call OrtRun().");let ie=[],Le=[];vn("wasm ProcessOutputTensor");for(let W=0;W<x;W++){let re=Number(o.getValue(Q+W*u,"*"));if(re===D[W]||k.includes(D[W])){ie.push(i[W]),re!==D[W]&&o._OrtReleaseTensor(re)!==0&&We("Can't release tensor.");continue}let oe=o.stackSave(),Z=o.stackAlloc(4*u),Ae=!1,ve,_e=0;try{o._OrtGetTensorData(re,Z,Z+u,Z+2*u,Z+3*u)!==0&&We(`Can't access output tensor data on index ${W}.`);let nt=u===4?"i32":"i64",Ye=Number(o.getValue(Z,nt));_e=o.getValue(Z+u,"*");let wt=o.getValue(Z+u*2,"*"),Pt=Number(o.getValue(Z+u*3,nt)),Se=[];for(let ke=0;ke<Pt;ke++)Se.push(Number(o.getValue(wt+ke*u,nt)));o._OrtFree(wt)!==0&&We("Can't free memory for tensor dims.");let ye=Se.reduce((ke,be)=>ke*be,1);ve=xr(Ye);let ze=v==null?void 0:v.outputPreferredLocations[n[W]];if(ve==="string"){if(ze==="gpu-buffer"||ze==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let ke=[];for(let be=0;be<ye;be++){let qe=o.getValue(_e+be*u,"*"),ot=o.getValue(_e+(be+1)*u,"*"),$t=be===ye-1?void 0:ot-qe;ke.push(o.UTF8ToString(qe,$t))}ie.push([ve,Se,ke,"cpu"])}else if(ze==="gpu-buffer"&&ye>0){let ke=o.jsepGetBuffer;if(!ke)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let be=ke(_e),qe=gn(Ye,ye);if(qe===void 0||!zp(ve))throw new Error(`Unsupported data type: ${ve}`);Ae=!0,ie.push([ve,Se,{gpuBuffer:be,download:o.jsepCreateDownloader(be,qe,ve),dispose:()=>{o._OrtReleaseTensor(re)!==0&&We("Can't release tensor.")}},"gpu-buffer"])}else if(ze==="ml-tensor"&&ye>0){let ke=o.webnnEnsureTensor,be=o.webnnIsGraphInputOutputTypeSupported;if(!ke||!be)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(gn(Ye,ye)===void 0||!Bp(ve))throw new Error(`Unsupported data type: ${ve}`);if(!be(e,ve,!1))throw new Error(`preferredLocation "ml-tensor" for ${ve} output is not supported by current WebNN Context.`);let qe=await ke(e,_e,Ye,Se,!1);Ae=!0,ie.push([ve,Se,{mlTensor:qe,download:o.webnnCreateMLTensorDownloader(_e,ve),dispose:()=>{o.webnnReleaseTensorId(_e),o._OrtReleaseTensor(re)}},"ml-tensor"])}else if(ze==="ml-tensor-cpu-output"&&ye>0){let ke=o.webnnCreateMLTensorDownloader(_e,ve)(),be=ie.length;Ae=!0,Le.push((async()=>{let qe=[be,await ke];return o.webnnReleaseTensorId(_e),o._OrtReleaseTensor(re),qe})()),ie.push([ve,Se,[],"cpu"])}else{let ke=Do(ve),be=new ke(ye);new Uint8Array(be.buffer,be.byteOffset,be.byteLength).set(o.HEAPU8.subarray(_e,_e+be.byteLength)),ie.push([ve,Se,be,"cpu"])}}finally{o.stackRestore(oe),ve==="string"&&_e&&o._free(_e),Ae||o._OrtReleaseTensor(re)}}v&&!$&&(o._OrtClearBoundOutputs(v.handle)!==0&&We("Can't clear bound outputs."),Cr.set(e,[h,m,g,v,$,!1]));for(let[W,re]of await Promise.all(Le))ie[W][2]=re;return _n("wasm ProcessOutputTensor"),ie}finally{(le=o.webnnOnRunEnd)==null||le.call(o,h),o.stackRestore(G),M.forEach(ne=>o._OrtReleaseTensor(ne)),D.forEach(ne=>o._OrtReleaseTensor(ne)),S.forEach(ne=>o._free(ne)),O!==0&&o._OrtReleaseRunOptions(O),B.forEach(ne=>o._free(ne));for(let ne of s){let ie=un.get(ne)-1;ie===0?un.delete(ne):un.set(ne,ie)}}},Xp=e=>{let t=He(),r=Cr.get(e);if(!r)throw new Error("invalid session id");let n=r[0],i=t._OrtEndProfiling(n);i===0&&We("Can't get an profile file name."),t._OrtFree(i)},Jp=e=>{let t=[];for(let r of e){let n=r[2];!Array.isArray(n)&&"buffer"in n&&t.push(n.buffer)}return t}}),or,kt,Hn,Oa,za,go,Bd,yo,ln,dn,Hg,T1,S1,E1,k1,I1,C1,A1,O1,z1,ec=Y(()=>{"use strict";Lt(),x1(),En(),Cp(),Rp(),or=()=>!!Ze.wasm.proxy&&typeof document<"u",Hn=!1,Oa=!1,za=!1,yo=new Map,ln=(e,t)=>{let r=yo.get(e);r?r.push(t):yo.set(e,[t])},dn=()=>{if(Hn||!Oa||za||!kt)throw new Error("worker not ready")},Hg=e=>{switch(e.data.type){case"init-wasm":Hn=!1,e.data.err?(za=!0,Bd[1](e.data.err)):(Oa=!0,Bd[0]()),go&&(URL.revokeObjectURL(go),go=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=yo.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},T1=async()=>{if(!Oa){if(Hn)throw new Error("multiple calls to 'initWasm()' detected.");if(za)throw new Error("previous call to 'initWasm()' failed.");if(Hn=!0,or())return new Promise((e,t)=>{kt==null||kt.terminate(),wy().then(([r,n])=>{try{kt=n,kt.onerror=a=>t(a),kt.onmessage=Hg,Bd=[e,t];let i={type:"init-wasm",in:Ze};!i.in.wasm.wasmPaths&&(r||Pd)&&(i.in.wasm.wasmPaths={wasm:new URL("/assets/ort-wasm-simd-threaded.jsep-Dt5UNR3U.wasm",import.meta.url).href}),kt.postMessage(i),go=r}catch(i){t(i)}},t)});try{await Ap(Ze.wasm),await jp(Ze),Oa=!0}catch(e){throw za=!0,e}finally{Hn=!1}}},S1=async e=>{if(or())return dn(),new Promise((t,r)=>{ln("init-ep",[t,r]);let n={type:"init-ep",in:{epName:e,env:Ze}};kt.postMessage(n)});await Kp(Ze,e)},E1=async e=>or()?(dn(),new Promise((t,r)=>{ln("copy-from",[t,r]);let n={type:"copy-from",in:{buffer:e}};kt.postMessage(n,[e.buffer])})):Ro(e),k1=async(e,t)=>{if(or()){if(t!=null&&t.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return dn(),new Promise((r,n)=>{ln("create",[r,n]);let i={type:"create",in:{model:e,options:{...t}}},a=[];e instanceof Uint8Array&&a.push(e.buffer),kt.postMessage(i,a)})}else return Zp(e,t)},I1=async e=>{if(or())return dn(),new Promise((t,r)=>{ln("release",[t,r]);let n={type:"release",in:e};kt.postMessage(n)});Yp(e)},C1=async e=>{if(or())throw new Error("LoRA adapter is not supported for proxy.");let t=typeof e=="string"?await Uo(e):e;return _1(t)},A1=async e=>{if(or())throw new Error("LoRA adapter is not supported for proxy.");$1(e)},O1=async(e,t,r,n,i,a,s)=>{if(or()){if(s.length>0)throw new Error("LoRA adapter is not supported for proxy.");if(r.some(o=>o[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(i.some(o=>o))throw new Error("pre-allocated output tensor is not supported for proxy.");return dn(),new Promise((o,u)=>{ln("run",[o,u]);let c=r,h={type:"run",in:{sessionId:e,inputIndices:t,inputs:c,outputIndices:n,options:a}};kt.postMessage(h,Jp(c))})}else return Qp(e,t,r,n,i,a,s)},z1=async e=>{if(or())return dn(),new Promise((t,r)=>{ln("end-profiling",[t,r]);let n={type:"end-profiling",in:e};kt.postMessage(n)});Xp(e)}}),tc,B1=Y(()=>{"use strict";Lt(),ec(),tc=class{async loadAdapter(e){qt(),this.adapterId=await C1(e),Dt()}async dispose(){return A1(this.adapterId)}}}),Rd,jg,R1,I$=Y(()=>{"use strict";Lt(),B1(),ec(),ge(),Ip(),Rp(),Rd=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},jg=e=>{switch(e[3]){case"cpu":return new ur(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!zp(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:n,dispose:i}=e[2];return ur.fromGpuBuffer(r,{dataType:t,dims:e[1],download:n,dispose:i})}case"ml-tensor":{let t=e[0];if(!Bp(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:n,dispose:i}=e[2];return ur.fromMLTensor(r,{dataType:t,dims:e[1],download:n,dispose:i})}default:throw new Error(`invalid data location: ${e[3]}`)}},R1=class{async fetchModelAndCopyToWasmMemory(e){return E1(await Uo(e))}async loadModel(e,t){qt();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await k1(r,t),Dt()}async dispose(){return I1(this.sessionId)}async run(e,t,r,n=[]){qt();let i=n.map(v=>{if(!(v instanceof tc))throw new Error("LoRA adapter was not created by the WebAssembly backend.");return v.adapterId}),a=[],s=[];Object.entries(e).forEach(v=>{let $=v[0],E=v[1],A=this.inputNames.indexOf($);if(A===-1)throw new Error(`invalid input '${$}'`);a.push(E),s.push(A)});let o=[],u=[];Object.entries(t).forEach(v=>{let $=v[0],E=v[1],A=this.outputNames.indexOf($);if(A===-1)throw new Error(`invalid output '${$}'`);o.push(E),u.push(A)});let c=a.map((v,$)=>Rd(v,()=>`input "${this.inputNames[s[$]]}"`)),h=o.map((v,$)=>v?Rd(v,()=>`output "${this.outputNames[u[$]]}"`):null),m=await O1(this.sessionId,s,c,u,h,r,i),g={};for(let v=0;v<m.length;v++)g[this.outputNames[u[v]]]=o[v]??jg(m[v]);return Dt(),g}startProfiling(){}endProfiling(){z1(this.sessionId)}}}),M1,C$=Y(()=>{"use strict";M1=e=>{if(e!=null&&e.epContextDataRead)throw new Error('session option "epContextDataRead" is not supported by ONNX Runtime Web')}}),N1={};ri(N1,{OnnxruntimeWebAssemblyBackend:()=>ep,initializeFlags:()=>Jd,wasmBackend:()=>D1});var Jd,ep,D1,A$=Y(()=>{"use strict";Lt(),B1(),ec(),I$(),C$(),Jd=()=>{(typeof Ze.wasm.initTimeout!="number"||Ze.wasm.initTimeout<0)&&(Ze.wasm.initTimeout=0);let e=Ze.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),Ze.wasm.simd=!1),typeof Ze.wasm.proxy!="boolean"&&(Ze.wasm.proxy=!1),typeof Ze.wasm.trace!="boolean"&&(Ze.wasm.trace=!1),typeof Ze.wasm.numThreads!="number"||!Number.isInteger(Ze.wasm.numThreads)||Ze.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)Ze.wasm.numThreads=1;else{let t=typeof navigator>"u"?c_("node:os").cpus().length:navigator.hardwareConcurrency;Ze.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},ep=class{async init(e){Jd(),await T1(),await S1(e)}async createInferenceSessionHandler(e,t){M1(t);let r=new R1;return await r.loadModel(e,t),r}async createLoraAdapterHandler(e){let t=new tc;return await t.loadAdapter(e),t}},D1=new ep});Lt();Lt();Lt();var O$="1.31.1";{let e=(A$(),Pa(N1)).wasmBackend;Zn("webgpu",e,5),Zn("webnn",e,5),Zn("cpu",e,10),Zn("wasm",e,10)}Object.defineProperty(Ze.versions,"web",{value:O$,enumerable:!0});/**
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
 */Ze.wasm.wasmPaths="https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/";Ze.wasm.numThreads=1;const Xe=e=>document.getElementById(e),Lo=Xe("fileInput"),Rr=Xe("dropzone"),U1=Xe("editor");let Qn=null,L1="image",rc=3840,Mo="image/png",_o=null,Tr=null,pn=null,Xn="";const z$="https://huggingface.co/vlad-grig/realesr-general-x4v3-onnx/resolve/main/onnx/model_fp16.onnx",Kg="https://huggingface.co/vlad-grig/realesr-general-x4v3-onnx/resolve/main/onnx/model.onnx";Xe("browseBtn").onclick=()=>Lo.click();Rr.onclick=e=>{e.target.id!=="browseBtn"&&Lo.click()};["dragenter","dragover"].forEach(e=>Rr.addEventListener(e,t=>{t.preventDefault(),Rr.classList.add("drag")}));["dragleave","drop"].forEach(e=>Rr.addEventListener(e,t=>{t.preventDefault(),Rr.classList.remove("drag")}));Rr.addEventListener("drop",e=>{var r;const t=(r=e.dataTransfer.files)==null?void 0:r[0];t&&P1(t)});Lo.addEventListener("change",e=>{var t;(t=e.target.files)!=null&&t[0]&&P1(e.target.files[0])});function P1(e){if(!["image/png","image/jpeg","image/webp"].includes(e.type))return yn("Please choose a PNG, JPG or WebP image.");if(e.size>25*1024*1024)return yn("For this first version, please use an image smaller than 25 MB.");const t=URL.createObjectURL(e),r=new Image;r.onload=()=>{Qn=r,L1=e.name.replace(/\.[^.]+$/,"")||"image",Xe("preview").src=t,Xe("fileMeta").textContent=`${r.naturalWidth} × ${r.naturalHeight} px · ${(e.size/1024/1024).toFixed(2)} MB`,Rr.classList.add("hidden"),U1.classList.remove("hidden"),Xe("upscaleBtn").disabled=!1,Xe("result").classList.add("hidden"),yn("Ready to enhance.")},r.onerror=()=>yn("This image could not be opened."),r.src=t}Xe("removeBtn").onclick=()=>{Qn=null,Lo.value="",U1.classList.add("hidden"),Rr.classList.remove("hidden"),Xe("result").classList.add("hidden"),Xe("upscaleBtn").disabled=!0,Tr&&URL.revokeObjectURL(Tr),Tr=null,_o=null};document.querySelectorAll(".resolution").forEach(e=>e.onclick=()=>{document.querySelectorAll(".resolution").forEach(t=>t.classList.remove("active")),e.classList.add("active"),rc=Number(e.dataset.size)});document.querySelectorAll(".format").forEach(e=>e.onclick=()=>{document.querySelectorAll(".format").forEach(t=>t.classList.remove("active")),e.classList.add("active"),Mo=e.dataset.format});function yn(e){Xe("status").textContent=e}function Da(e,t){Xe("progress").classList.remove("hidden"),Xe("progressBar").style.width=`${e}%`,Xe("progressPct").textContent=`${Math.round(e)}%`,Xe("progressText").textContent=t}async function B$(){if(pn)return pn;yn("Loading AI model. The first download may take a moment…");try{return navigator.gpu?(pn=await sp.create(z$,{executionProviders:["webgpu"]}),Xn="WebGPU"):(pn=await ko.create(Kg,{executionProviders:["wasm"]}),Xn="WASM CPU"),pn}catch(e){if(console.error(e),Xn!=="WASM CPU")return pn=await ko.create(Kg,{executionProviders:["wasm"]}),Xn="WASM CPU",pn;throw e}}function R$(e){const t=e.getContext("2d",{willReadFrequently:!0}),{data:r}=t.getImageData(0,0,e.width,e.height),n=e.width*e.height,i=new Float32Array(n*3);for(let a=0;a<n;a++)i[a]=r[a*4]/255,i[n+a]=r[a*4+1]/255,i[n*2+a]=r[a*4+2]/255;return new er("float32",i,[1,3,e.height,e.width])}function M$(e){const[,,t,r]=e.dims,n=e.data,i=t*r,a=document.createElement("canvas");a.width=r,a.height=t;const s=a.getContext("2d"),o=s.createImageData(r,t);for(let u=0;u<i;u++)o.data[u*4]=Math.max(0,Math.min(255,n[u]*255)),o.data[u*4+1]=Math.max(0,Math.min(255,n[i+u]*255)),o.data[u*4+2]=Math.max(0,Math.min(255,n[i*2+u]*255)),o.data[u*4+3]=255;return s.putImageData(o,0,0),a}async function N$(e,t){const r=R$(t),n={};n[e.inputNames[0]]=r;const i=await e.run(n);return M$(i[e.outputNames[0]])}async function D$(e,t){const a=document.createElement("canvas");a.width=t.width*4,a.height=t.height*4;const s=a.getContext("2d"),o=Math.ceil(t.width/256),u=Math.ceil(t.height/256),c=o*u;let h=0;for(let m=0;m<t.height;m+=256)for(let g=0;g<t.width;g+=256){const v=Math.max(0,g-16),$=Math.max(0,m-16),E=Math.min(t.width,g+256+16),A=Math.min(t.height,m+256+16),T=document.createElement("canvas");T.width=E-v,T.height=A-$,T.getContext("2d").drawImage(t,v,$,E-v,A-$,0,0,T.width,T.height);const x=await N$(e,T),O=(g-v)*4,B=(m-$)*4;(E-(g+Math.min(256,t.width-g)))*4,(A-(m+Math.min(256,t.height-m)))*4;const M=Math.min(256,t.width-g)*4,D=Math.min(256,t.height-m)*4;s.drawImage(x,O,B,M,D,g*4,m*4,M,D),h++,Da(10+h/c*75,`Enhancing tile ${h} of ${c} · ${Xn}`),await new Promise(S=>setTimeout(S,0))}return a}function U$(e,t){const r=Math.max(e.width,e.height),n=t/r,i=Math.max(1,Math.round(e.width*n)),a=Math.max(1,Math.round(e.height*n)),s=document.createElement("canvas");s.width=i,s.height=a;const o=s.getContext("2d");return o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high",o.drawImage(e,0,0,i,a),s}function L$(e,t){return new Promise((r,n)=>e.toBlob(i=>i?r(i):n(new Error("Could not export image.")),t,t==="image/jpeg"?.94:void 0))}Xe("upscaleBtn").onclick=async()=>{if(Qn){Xe("upscaleBtn").disabled=!0,Xe("result").classList.add("hidden");try{Da(2,"Loading AI model…");const e=await B$(),t=document.createElement("canvas");t.width=Qn.naturalWidth,t.height=Qn.naturalHeight,t.getContext("2d").drawImage(Qn,0,0);const r=await D$(e,t);Da(90,"Preparing selected resolution…");const n=U$(r,rc);_o=await L$(n,Mo),Tr&&URL.revokeObjectURL(Tr),Tr=URL.createObjectURL(_o),Xe("resultPreview").src=Tr,Xe("resultMeta").textContent=`${n.width} × ${n.height} px · ${(_o.size/1024/1024).toFixed(2)} MB · ${Xn}`,Xe("result").classList.remove("hidden"),Da(100,"Finished"),yn("Your image has been enhanced successfully.")}catch(e){console.error(e),yn(`Upscaling failed: ${e.message||"Your device may not have enough memory."}`),Da(0,"Could not complete")}finally{Xe("upscaleBtn").disabled=!1}}};Xe("downloadBtn").onclick=()=>{if(!Tr)return;const e=Mo==="image/jpeg"?"jpg":Mo==="image/webp"?"webp":"png",t=document.createElement("a");t.href=Tr,t.download=`${L1}-ultrapixel-${rc}.${e}`,t.click()};
