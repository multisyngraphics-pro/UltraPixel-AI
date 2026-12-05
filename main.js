
import "./style.css";

// =====================================
// ORIGINAL DETAIL PRESERVATION ENGINE
// No generative AI, no face reconstruction
// =====================================

const $ = (id) => document.getElementById(id);

const fileInput = $("fileInput");
const dropzone = $("dropzone");
const editor = $("editor");

let sourceImage = null;
let sourceName = "image";
let selectedSize = 3840;
let selectedFormat = "image/png";

let resultBlob = null;
let resultUrl = null;

// =====================================
// FILE UPLOAD
// =====================================

$("browseBtn").onclick = () => fileInput.click();

dropzone.onclick = (e) => {
  if (e.target.id !== "browseBtn") fileInput.click();
};

["dragenter", "dragover"].forEach(evt => {
  dropzone.addEventListener(evt, e => {
    e.preventDefault();
    dropzone.classList.add("drag");
  });
});

["dragleave", "drop"].forEach(evt => {
  dropzone.addEventListener(evt, e => {
    e.preventDefault();
    dropzone.classList.remove("drag");
  });
});

dropzone.addEventListener("drop", e => {
  const file = e.dataTransfer.files?.[0];
  if (file) loadFile(file);
});

fileInput.addEventListener("change", e => {
  if (e.target.files?.[0]) loadFile(e.target.files[0]);
});

// =====================================
// LOAD ORIGINAL IMAGE
// =====================================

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
    if (sourceImage?._objectUrl) {
      URL.revokeObjectURL(sourceImage._objectUrl);
    }

    sourceImage = img;
    sourceImage._objectUrl = url;

    sourceName = file.name.replace(/\.[^.]+$/, "") || "image";

    $("preview").src = url;

    $("fileMeta").textContent =
      `${img.naturalWidth} × ${img.naturalHeight} px · ${(file.size / 1024 / 1024).toFixed(2)} MB`;

    dropzone.classList.add("hidden");
    editor.classList.remove("hidden");

    $("upscaleBtn").disabled = false;
    $("result").classList.add("hidden");

    clearResult();

    setStatus("Original image loaded. Ready for detail-preserving resize.");
  };

  img.onerror = () => {
    URL.revokeObjectURL(url);
    setStatus("This image could not be opened.");
  };

  img.src = url;
}

// =====================================
// REMOVE IMAGE
// =====================================

$("removeBtn").onclick = () => {
  if (sourceImage?._objectUrl) {
    URL.revokeObjectURL(sourceImage._objectUrl);
  }

  sourceImage = null;
  fileInput.value = "";

  editor.classList.add("hidden");
  dropzone.classList.remove("hidden");

  $("result").classList.add("hidden");
  $("upscaleBtn").disabled = true;

  clearResult();

  setStatus("Upload a new image.");
};

function clearResult() {
  if (resultUrl) URL.revokeObjectURL(resultUrl);

  resultUrl = null;
  resultBlob = null;
}

// =====================================
// RESOLUTION SELECTOR
// =====================================

document.querySelectorAll(".resolution").forEach(button => {
  button.onclick = () => {
    document.querySelectorAll(".resolution").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    selectedSize = Number(button.dataset.size);
  };
});

// =====================================
// FORMAT SELECTOR
// =====================================

document.querySelectorAll(".format").forEach(button => {
  button.onclick = () => {
    document.querySelectorAll(".format").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    selectedFormat = button.dataset.format;
  };
});

// =====================================
// STATUS AND PROGRESS
// =====================================

function setStatus(message) {
  $("status").textContent = message;
}

function progress(value, message) {
  $("progress").classList.remove("hidden");

  $("progressBar").style.width = `${value}%`;
  $("progressPct").textContent = `${Math.round(value)}%`;
  $("progressText").textContent = message;
}

// =====================================
// DETAIL-PRESERVING RESIZE
// =====================================

function resizeImage(originalImage, targetSize) {

  const originalWidth = originalImage.naturalWidth;
  const originalHeight = originalImage.naturalHeight;

  if (!originalWidth || !originalHeight) {
    throw new Error("Invalid image dimensions.");
  }

  const longestEdge = Math.max(originalWidth, originalHeight);

  const ratio = targetSize / longestEdge;

  const width = Math.max(1, Math.round(originalWidth * ratio));
  const height = Math.max(1, Math.round(originalHeight * ratio));

  // Safety limits to prevent browser memory crashes.

  if (width > 12000 || height > 12000) {
    throw new Error("Image dimensions exceed the safe browser limit.");
  }

  if (width * height > 50000000) {
    throw new Error("Output is too large for available browser memory.");
  }

  const canvas = document.createElement("canvas");

  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d", {
    alpha: true,
    willReadFrequently: false
  });

  if (!ctx) {
    throw new Error("Could not initialize image processing.");
  }

  // Preserve original transparency.

  ctx.clearRect(0, 0, width, height);

  // High-quality browser interpolation.
  // No AI-generated facial or text details.

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  ctx.drawImage(
    originalImage,
    0,
    0,
    originalWidth,
    originalHeight,
    0,
    0,
    width,
    height
  );

  return canvas;
}

// =====================================
// EXPORT IMAGE
// =====================================

function canvasBlob(canvas, type) {

  return new Promise((resolve, reject) => {

    const quality =
      type === "image/jpeg" ? 0.98 :
      type === "image/webp" ? 0.98 :
      undefined;

    canvas.toBlob(
      blob => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("Image export failed."));
        }
      },
      type,
      quality
    );

  });
}

// =====================================
// MAIN PROCESSING BUTTON
// =====================================

$("upscaleBtn").onclick = async () => {

  if (!sourceImage) return;

  $("upscaleBtn").disabled = true;
  $("result").classList.add("hidden");

  try {

    progress(10, "Preparing original image...");

    await new Promise(resolve => setTimeout(resolve, 30));

    progress(35, "Calculating original proportions...");

    const outputCanvas = resizeImage(
      sourceImage,
      selectedSize
    );

    progress(75, "Resizing with high-quality interpolation...");

    await new Promise(resolve => setTimeout(resolve, 30));

    progress(90, "Exporting original image details...");

    resultBlob = await canvasBlob(
      outputCanvas,
      selectedFormat
    );

    clearResult();

resultBlob = await canvasBlob(outputCanvas, selectedFormat);

resultUrl = URL.createObjectURL(resultBlob);

    $("resultPreview").src = resultUrl;

    $("resultMeta").textContent =
      `${outputCanvas.width} × ${outputCanvas.height} px · ${(resultBlob.size / 1024 / 1024).toFixed(2)} MB · Detail Preservation`;

    $("result").classList.remove("hidden");

    progress(100, "Completed successfully");

    setStatus(
      "Image resized successfully. No generative AI reconstruction was applied."
    );

  } catch (error) {

    console.error(error);

    setStatus(
      `Processing failed: ${error.message}`
    );

    progress(0, "Processing failed");

  } finally {

    $("upscaleBtn").disabled = false;

  }

};

// =====================================
// DOWNLOAD RESULT
// =====================================

$("downloadBtn").onclick = () => {

  if (!resultUrl || !resultBlob) return;

  const extension =
    selectedFormat === "image/jpeg" ? "jpg" :
    selectedFormat === "image/webp" ? "webp" :
    "png";

  const link = document.createElement("a");

  link.href = resultUrl;

  link.download =
    `${sourceName}-detail-preserved-${selectedSize}.${extension}`;

  document.body.appendChild(link);

  link.click();

  link.remove();

};
