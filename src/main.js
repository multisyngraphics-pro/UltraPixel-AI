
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

let sourceImage = null;
let sourceName = "image";
let sourceUrl = null;

let selectedSize = 3840;
let selectedFormat = "image/png";

let resultBlob = null;
let resultUrl = null;

let session = null;
let engineName = "";

const MODEL_WEBGPU =
  "https://huggingface.co/vlad-grig/realesr-general-x4v3-onnx/resolve/main/onnx/model_fp16.onnx";

const MODEL_WASM =
  "https://huggingface.co/vlad-grig/realesr-general-x4v3-onnx/resolve/main/onnx/model.onnx";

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
    return setStatus("Please choose a PNG, JPG or WebP image.");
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

    sourceName =
      file.name.replace(/\.[^.]+$/, "") || "image";

    $("preview").src = url;

    $("fileMeta").textContent =
      `${img.naturalWidth} × ${img.naturalHeight} px · ${(file.size / 1024 / 1024).toFixed(2)} MB`;

    dropzone.classList.add("hidden");
    editor.classList.remove("hidden");

    $("upscaleBtn").disabled = false;
    $("result").classList.add("hidden");

    if (resultUrl) URL.revokeObjectURL(resultUrl);
    resultUrl = null;
    resultBlob = null;

    setStatus("Ready to enhance.");
  };

  img.onerror = () => {
    URL.revokeObjectURL(url);
    setStatus("This image could not be opened.");
  };

  img.src = url;
}

// ------------------------------------
// REMOVE IMAGE
// ------------------------------------

$("removeBtn").onclick = () => {
  sourceImage = null;
  fileInput.value = "";

  editor.classList.add("hidden");
  dropzone.classList.remove("hidden");

  $("result").classList.add("hidden");
  $("upscaleBtn").disabled = true;

  if (sourceUrl) URL.revokeObjectURL(sourceUrl);
  if (resultUrl) URL.revokeObjectURL(resultUrl);

  sourceUrl = null;
  resultUrl = null;
  resultBlob = null;
};

// ------------------------------------
// RESOLUTION SELECTION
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
// FORMAT SELECTION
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
// LOAD AI MODEL
// ------------------------------------

async function getSession() {
  if (session) return session;

  setStatus("Loading AI model. First download may take a moment…");

  try {
    if (navigator.gpu) {
      session = await ort.InferenceSession.create(
        MODEL_WEBGPU,
        {
          executionProviders: ["webgpu"]
        }
      );

      engineName = "WebGPU";
    } else {
      session = await ortWasm.InferenceSession.create(
        MODEL_WASM,
        {
          executionProviders: ["wasm"]
        }
      );

      engineName = "WASM CPU";
    }

    return session;

  } catch (error) {
    console.error("Primary AI engine failed:", error);

    session = null;

    if (engineName !== "WASM CPU") {
      session = await ortWasm.InferenceSession.create(
        MODEL_WASM,
        {
          executionProviders: ["wasm"]
        }
      );

      engineName = "WASM CPU";

      return session;
    }

    throw error;
  }
}

// ------------------------------------
// CANVAS TO AI TENSOR
// ------------------------------------

function canvasToTensor(canvas) {
  const ctx = canvas.getContext("2d", {
    willReadFrequently: true
  });

  const imageData = ctx.getImageData(
    0,
    0,
    canvas.width,
    canvas.height
  );

  const data = imageData.data;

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

// ------------------------------------
// AI TENSOR TO CANVAS
// ------------------------------------

function tensorToCanvas(tensor) {
  const [, , height, width] = tensor.dims;

  const data = tensor.data;
  const plane = height * width;

  const canvas = document.createElement("canvas");

  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  const imageData = ctx.createImageData(width, height);

  for (let i = 0; i < plane; i++) {
    imageData.data[i * 4] =
      Math.max(0, Math.min(255, Math.round(data[i] * 255)));

    imageData.data[i * 4 + 1] =
      Math.max(0, Math.min(255, Math.round(data[plane + i] * 255)));

    imageData.data[i * 4 + 2] =
      Math.max(0, Math.min(255, Math.round(data[plane * 2 + i] * 255)));

    imageData.data[i * 4 + 3] = 255;
  }

  ctx.putImageData(imageData, 0, 0);

  return canvas;
}

// ------------------------------------
// PROCESS ONE TILE
// ------------------------------------

async function runTile(sess, tile) {
  const input = canvasToTensor(tile);

  let outputs = null;

  try {
    const feeds = {};

    feeds[sess.inputNames[0]] = input;

    outputs = await sess.run(feeds);

    return tensorToCanvas(
      outputs[sess.outputNames[0]]
    );

  } finally {
    input.dispose?.();

    if (outputs) {
      Object.values(outputs).forEach((tensor) => {
        tensor.dispose?.();
      });
    }
  }
}

// ------------------------------------
// MEMORY-EFFICIENT TILED UPSCALING
// ------------------------------------

async function upscaleTiled(sess, image, targetSize) {
  const tileSize = 256;
  const overlap = 16;
  const scale = 4;

  const originalOutputWidth = image.width * scale;
  const originalOutputHeight = image.height * scale;

  const originalLongEdge = Math.max(
    originalOutputWidth,
    originalOutputHeight
  );

  const resizeRatio = targetSize / originalLongEdge;

  const output = document.createElement("canvas");

  output.width = Math.max(
    1,
    Math.round(originalOutputWidth * resizeRatio)
  );

  output.height = Math.max(
    1,
    Math.round(originalOutputHeight * resizeRatio)
  );

  const outCtx = output.getContext("2d");

  const cols = Math.ceil(image.width / tileSize);
  const rows = Math.ceil(image.height / tileSize);

  const total = cols * rows;

  let completed = 0;

  for (let y = 0; y < image.height; y += tileSize) {
    for (let x = 0; x < image.width; x += tileSize) {

      const sx = Math.max(0, x - overlap);
      const sy = Math.max(0, y - overlap);

      const ex = Math.min(
        image.width,
        x + tileSize + overlap
      );

      const ey = Math.min(
        image.height,
        y + tileSize + overlap
      );

      const tile = document.createElement("canvas");

      tile.width = ex - sx;
      tile.height = ey - sy;

      tile.getContext("2d").drawImage(
        image,
        sx,
        sy,
        tile.width,
        tile.height,
        0,
        0,
        tile.width,
        tile.height
      );

      let enhanced = null;

      try {
        enhanced = await runTile(sess, tile);

        const cropX = (x - sx) * scale;
        const cropY = (y - sy) * scale;

        const cropWidth =
          Math.min(tileSize, image.width - x) * scale;

        const cropHeight =
          Math.min(tileSize, image.height - y) * scale;

        const destX = Math.round(x * scale * resizeRatio);
        const destY = Math.round(y * scale * resizeRatio);

        const destWidth = Math.round(cropWidth * resizeRatio);
        const destHeight = Math.round(cropHeight * resizeRatio);

        outCtx.drawImage(
          enhanced,
          cropX,
          cropY,
          cropWidth,
          cropHeight,
          destX,
          destY,
          destWidth,
          destHeight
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

      const percent = 5 + (completed / total) * 80;

      progress(
        percent,
        `Enhancing image… ${completed}/${total} tiles`
      );

      await new Promise((resolve) => setTimeout(resolve, 0));
    }
  }

  return output;
}

// ------------------------------------
// EXPORT IMAGE
// ------------------------------------

function canvasBlob(canvas, type) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("Could not export image."));
        }
      },
      type,
      type === "image/jpeg" ? 0.94 : undefined
    );
  });
}

// ------------------------------------
// MAIN UPSCALE BUTTON
// ------------------------------------

$("upscaleBtn").onclick = async () => {
  if (!sourceImage) return;

  $("upscaleBtn").disabled = true;
  $("result").classList.add("hidden");

  let input = null;
  let outputCanvas = null;

  try {
    progress(2, "Loading AI model…");

    const sess = await getSession();

    const originalLongEdge = Math.max(
      sourceImage.naturalWidth,
      sourceImage.naturalHeight
    );

    // AI model produces 4x output.
    // Resize input when needed to match selected output size.

    const targetInputEdge = selectedSize / 4;

    const resizeRatio = Math.min(
      1,
      targetInputEdge / originalLongEdge
    );

    input = document.createElement("canvas");

    input.width = Math.max(
      1,
      Math.round(sourceImage.naturalWidth * resizeRatio)
    );

    input.height = Math.max(
      1,
      Math.round(sourceImage.naturalHeight * resizeRatio)
    );

    const inputCtx = input.getContext("2d");

    inputCtx.imageSmoothingEnabled = true;
    inputCtx.imageSmoothingQuality = "high";

    inputCtx.drawImage(
      sourceImage,
      0,
      0,
      input.width,
      input.height
    );

    progress(5, "Preparing image tiles…");

    outputCanvas = await upscaleTiled(
      sess,
      input,
      selectedSize
    );

    progress(90, "Preparing final image…");

    resultBlob = await canvasBlob(
      outputCanvas,
      selectedFormat
    );

    if (resultUrl) {
      URL.revokeObjectURL(resultUrl);
    }

    resultUrl = URL.createObjectURL(resultBlob);

    $("resultPreview").src = resultUrl;

    $("resultMeta").textContent =
      `${outputCanvas.width} × ${outputCanvas.height} px · ${(resultBlob.size / 1024 / 1024).toFixed(2)} MB · ${engineName}`;

    $("result").classList.remove("hidden");

    progress(100, "Finished");

    setStatus("Your image has been enhanced successfully.");

  } catch (error) {
    console.error("Upscaling error:", error);

    setStatus(
      `Upscaling failed: ${error.message || "Your device may not have enough memory."}`
    );

    progress(0, "Could not complete");

  } finally {
    if (input) {
      input.width = 1;
      input.height = 1;
    }

    if (outputCanvas) {
      outputCanvas.width = 1;
      outputCanvas.height = 1;
    }

    $("upscaleBtn").disabled = false;
  }
};

// ------------------------------------
// DOWNLOAD BUTTON
// ------------------------------------

$("downloadBtn").onclick = () => {
  if (!resultUrl) return;

  const extension =
    selectedFormat === "image/jpeg"
      ? "jpg"
      : selectedFormat === "image/webp"
        ? "webp"
        : "png";

  const link = document.createElement("a");

  link.href = resultUrl;

  link.download =
    `${sourceName}-ultrapixel-${selectedSize}.${extension}`;

  link.click();
};
