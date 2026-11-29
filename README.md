# UltraPixel AI — starter project

A browser-based AI image upscaler starter using Real-ESRGAN General x4 and ONNX Runtime Web.

## Requirements
- Node.js 20 or newer
- Current Chrome or Edge recommended (WebGPU support)
- Internet connection for the first model download

## Run locally
1. Install Node.js from https://nodejs.org/
2. Extract this ZIP.
3. Open the project folder in VS Code.
4. Open Terminal in VS Code and run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL shown in the terminal (usually http://localhost:5173).

## Deploy
Push this folder to a GitHub repository and import it into a static hosting provider such as Vercel or Cloudflare Pages. Build command: `npm run build`; output directory: `dist`.

## Important current MVP limitations
- AI model runs on the visitor's own device; speed and maximum output depend on device GPU/RAM.
- Real-ESRGAN produces a 4x AI result. The selected 2K/4K/6K/8K long-edge size is then fitted with high-quality browser resampling. 6K/8K therefore do not mean a native 8x AI model.
- The initial implementation is RGB-only and does not preserve transparent PNG alpha. We will add alpha-aware processing, stronger illustration/logo models, file-size safeguards, model version pinning, and more robust tiling in later milestones.
- The first model download requires internet. After browser caching, repeat use may be faster.
- Never promise that AI can restore every lost original detail exactly. AI can infer plausible details.

## Model attribution
Real-ESRGAN General x4 ONNX model: https://huggingface.co/vlad-grig/realesr-general-x4v3-onnx
Real-ESRGAN authors and model license information are provided on the model card.
ONNX Runtime Web: https://onnxruntime.ai/docs/tutorials/web/
