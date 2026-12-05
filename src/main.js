
import './style.css';

const MODELS = {
  upscale: 'https://huggingface.co/vlad-grig/realesr-general-x4v3-onnx/resolve/main/onnx/model.onnx',
  portrait: 'https://huggingface.co/fazicreations134/pixlume-ai-models/resolve/main/gfpgan.onnx',
  background: 'https://huggingface.co/fazicreations134/pixlume-ai-models/resolve/main/modnet.onnx'
};

const $ = id => document.getElementById(id);

const fileInput = $('fileInput');
const uploadZone = $('uploadZone');
const imageArea = $('imageArea');
const previewImage = $('previewImage');
const previewWrap = $('previewWrap');
const cropBox = $('cropBox');
const processButton = $('processButton');
const processLabel = $('processLabel');
const message = $('message');
const progressWrap = $('progressWrap');
const progressBar = $('progressBar');
const progressValue = $('progressValue');
const resultArea = $('resultArea');
const resultImage = $('resultImage');
const downloadButton = $('downloadButton');

let currentTool = 'upscale';
let currentFile = null;
let currentImage = null;
let resultBlob = null;
let resultUrl = null;
let selectedScale = 4;
let selectedFormat = 'image/png';
let cropStart = null;
let cropSelection = null;
let isDragging = false;
let ortModule = null;

const toolDetails = {
  upscale: ['AI Upscale', 'Transform images into larger results while preserving their original appearance.', 'Upscale Image'],
  portrait: ['Portrait Enhance', 'Enhance portraits while preserving the original photograph as much as possible.', 'Enhance Portrait'],
  background: ['Background Remover', 'Remove the background and create a transparent PNG.', 'Remove Background'],
  crop: ['Smart Crop', 'Select any area of your image using your cursor.', 'Crop Image']
};

function setMessage(text, error = false) {
  message.textContent = text;
  message.style.color = error ? '#ff9999' : '#d7b87f';
}

function setProgress(value, label = 'Processing image...') {
  progressWrap.classList.remove('hidden');
  progressValue.textContent = `${Math.round(value)}%`;
  progressBar.style.width = `${value}%`;
  $('progressLabel').textContent = label;
}

function resetProgress() {
  progressWrap.classList.add('hidden');
  progressBar.style.width = '0%';
  progressValue.textContent = '0%';
}

function clearResult() {
  resultArea.classList.add('hidden');
  downloadButton.classList.add('hidden');

  if (resultUrl) URL.revokeObjectURL(resultUrl);

  resultUrl = null;
  resultBlob = null;
  resultImage.removeAttribute('src');
}

function selectTool(tool) {
  currentTool = tool;

  document.querySelectorAll('.tool').forEach(button => {
    button.classList.toggle('active', button.dataset.tool === tool);
  });

  const [title, description, action] = toolDetails[tool];

  $('toolTitle').textContent = title;
  $('toolDescription').textContent = description;
  processLabel.textContent = action;

  $('upscaleSettings').classList.toggle('hidden', tool !== 'upscale');
  $('cropSettings').classList.toggle('hidden', tool !== 'crop');
  $('formatSettings').classList.toggle('hidden', tool === 'background');

  cropBox.classList.add('hidden');

  if (tool === 'background') {
    selectedFormat = 'image/png';
    document.querySelectorAll('[data-format]').forEach(button => {
      button.classList.toggle('active', button.dataset.format === selectedFormat);
    });
  }

  processButton.disabled = !currentImage;
  clearResult();
  resetProgress();

  if (currentImage) {
    setMessage(tool === 'crop'
      ? 'Drag over the image to select your crop area.'
      : 'Image ready. Select your settings and start processing.');
  }
}

document.querySelectorAll('.tool').forEach(button => {
  button.addEventListener('click', () => selectTool(button.dataset.tool));
});

$('browseButton').addEventListener('click', event => {
  event.stopPropagation();
  fileInput.click();
});

$('changeImage').addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', event => {
  if (event.target.files?.[0]) loadImage(event.target.files[0]);
});

uploadZone.addEventListener('click', event => {
  if (event.target.id !== 'browseButton') fileInput.click();
});

uploadZone.addEventListener('dragover', event => {
  event.preventDefault();
  uploadZone.classList.add('dragover');
});

uploadZone.addEventListener('dragleave', () => {
  uploadZone.classList.remove('dragover');
});

uploadZone.addEventListener('drop', event => {
  event.preventDefault();
  uploadZone.classList.remove('dragover');

  const file = event.dataTransfer.files?.[0];
  if (file) loadImage(file);
});

function loadImage(file) {
  const allowed = ['image/jpeg', 'image/png', 'image/webp'];

  if (!allowed.includes(file.type)) {
    setMessage('Please select a PNG, JPG or WEBP image.', true);
    return;
  }

  if (file.size > 30 * 1024 * 1024) {
    setMessage('Image exceeds the 30 MB limit.', true);
    return;
  }

  const url = URL.createObjectURL(file);
  const image = new Image();

  image.onload = () => {
    currentFile = file;
    currentImage = image;

    previewImage.src = url;
    $('fileName').textContent = file.name;

    $('imageMeta').textContent =
      `${image.naturalWidth} × ${image.naturalHeight}px · ${(file.size / 1024 / 1024).toFixed(2)} MB`;

    uploadZone.classList.add('hidden');
    imageArea.classList.remove('hidden');

    processButton.disabled = false;

    clearResult();
    resetProgress();

    cropSelection = null;
    cropBox.classList.add('hidden');

    setMessage('Original image loaded successfully.');
  };

  image.onerror = () => {
    URL.revokeObjectURL(url);
    setMessage('Could not read this image.', true);
  };

  image.src = url;
}

document.querySelectorAll('[data-scale]').forEach(button => {
  button.addEventListener('click', () => {
    selectedScale = Number(button.dataset.scale);

    document.querySelectorAll('[data-scale]').forEach(item => {
      item.classList.remove('active');
    });

    button.classList.add('active');
  });
});

document.querySelectorAll('[data-format]').forEach(button => {
  button.addEventListener('click', () => {
    selectedFormat = button.dataset.format;

    document.querySelectorAll('[data-format]').forEach(item => {
      item.classList.remove('active');
    });

    button.classList.add('active');
  });
});

function getImageCanvas(image) {
  const canvas = document.createElement('canvas');

  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;

  const ctx = canvas.getContext('2d', { alpha: true });

  if (!ctx) throw new Error('Canvas initialization failed.');

  ctx.drawImage(image, 0, 0);

  return canvas;
}

function canvasToBlob(canvas, type = 'image/png', quality = 0.98) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => {
      if (blob) resolve(blob);
      else reject(new Error('Could not create output image.'));
    }, type, type === 'image/png' ? undefined : quality);
  });
}

function showResult(blob, label) {
  clearResult();

  resultBlob = blob;
  resultUrl = URL.createObjectURL(blob);

  resultImage.src = resultUrl;

  $('resultInfo').textContent =
    `${label} · ${(blob.size / 1024 / 1024).toFixed(2)} MB`;

  resultArea.classList.remove('hidden');
  downloadButton.classList.remove('hidden');

  setMessage('Your image is ready.');
}

downloadButton.addEventListener('click', () => {
  if (!resultBlob || !resultUrl) return;

  const extension = resultBlob.type === 'image/jpeg' ? 'jpg' :
    resultBlob.type === 'image/webp' ? 'webp' : 'png';

  const link = document.createElement('a');

  link.href = resultUrl;
  link.download = `pixlume-ai-${currentTool}.${extension}`;

  document.body.appendChild(link);
  link.click();
  link.remove();
});

async function getOrt() {
  if (ortModule) return ortModule;

  try {
    ortModule = await import('onnxruntime-web');

    ortModule.env.wasm.wasmPaths =
      'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/';

    return ortModule;
  } catch {
    throw new Error('AI engine could not load. Check your internet connection.');
  }
}

async function loadModel(tool) {
  const ort = await getOrt();

  if (!MODELS[tool]) {
    throw new Error('Model not configured.');
  }

  setProgress(5, 'Loading AI model...');

  const session = await ort.InferenceSession.create(MODELS[tool], {
    executionProviders: ['wasm'],
    graphOptimizationLevel: 'all'
  });

  return { ort, session };
}

function imageToTensor(canvas, ort, size) {
  const resized = document.createElement('canvas');

  resized.width = size;
  resized.height = size;

  const ctx = resized.getContext('2d', { willReadFrequently: true });

  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, size, size);

  const scale = Math.min(
    size / canvas.width,
    size / canvas.height
  );

  const width = Math.round(canvas.width * scale);
  const height = Math.round(canvas.height * scale);

  const x = Math.floor((size - width) / 2);
  const y = Math.floor((size - height) / 2);

  ctx.drawImage(canvas, x, y, width, height);

  const pixels = ctx.getImageData(0, 0, size, size).data;
  const plane = size * size;
  const data = new Float32Array(3 * plane);

  for (let i = 0; i < plane; i++) {
    data[i] = pixels[i * 4] / 255;
    data[plane + i] = pixels[i * 4 + 1] / 255;
    data[2 * plane + i] = pixels[i * 4 + 2] / 255;
  }

  return new ort.Tensor('float32', data, [1, 3, size, size]);
}

function tensorToCanvas(tensor) {
  const dims = tensor.dims;
  const data = tensor.data;

  const height = dims[dims.length - 2];
  const width = dims[dims.length - 1];

  const channels = dims.length === 4 ? dims[1] : 1;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  const imageData = ctx.createImageData(width, height);

  const plane = width * height;

  for (let i = 0; i < plane; i++) {
    const convert = value => Math.max(0, Math.min(255,
      Math.round(value * 255)
    ));

    const r = channels >= 3 ? data[i] : data[i];
    const g = channels >= 3 ? data[plane + i] : data[i];
    const b = channels >= 3 ? data[2 * plane + i] : data[i];

    imageData.data[i * 4] = convert(r);
    imageData.data[i * 4 + 1] = convert(g);
    imageData.data[i * 4 + 2] = convert(b);
    imageData.data[i * 4 + 3] = 255;
  }

  ctx.putImageData(imageData, 0, 0);

  return canvas;
}

async function runGenericModel(tool) {
  const { ort, session } = await loadModel(tool);

  const source = getImageCanvas(currentImage);
  const inputName = session.inputNames[0];

  const dims = session.inputMetadata?.[inputName]?.dimensions || [1, 3, 512, 512];

  const inputSize = Number(dims[dims.length - 1]) || 512;

  setProgress(25, 'Preparing image...');

  const tensor = imageToTensor(source, ort, inputSize);

  setProgress(45, 'Running AI model...');

  const outputMap = await session.run({ [inputName]: tensor });

  const outputTensor = outputMap[session.outputNames[0]];

  if (!outputTensor) throw new Error('Model returned no output.');

  let output;

  if (tool === 'background') {
    output = createTransparentResult(source, outputTensor);
  } else {
    const modelCanvas = tensorToCanvas(outputTensor);

    output = document.createElement('canvas');
    output.width = source.width;
    output.height = source.height;

    const ctx = output.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    ctx.drawImage(modelCanvas, 0, 0, output.width, output.height);
  }

  setProgress(90, 'Exporting image...');

  const blob = await canvasToBlob(output, 'image/png');

  setProgress(100, 'Complete');

  showResult(blob, tool === 'background'
    ? 'Background removed'
    : 'Portrait model output');
}

function createTransparentResult(source, matteTensor) {
  const width = matteTensor.dims.at(-1);
  const height = matteTensor.dims.at(-2);

  const matteData = matteTensor.data;

  const matteCanvas = document.createElement('canvas');
  matteCanvas.width = width;
  matteCanvas.height = height;

  const matteCtx = matteCanvas.getContext('2d');
  const matteImage = matteCtx.createImageData(width, height);

  for (let i = 0; i < width * height; i++) {
    const value = matteData[i];

    const alpha = Math.max(0, Math.min(255,
      Math.round(value * 255)
    ));

    matteImage.data[i * 4] = 255;
    matteImage.data[i * 4 + 1] = 255;
    matteImage.data[i * 4 + 2] = 255;
    matteImage.data[i * 4 + 3] = alpha;
  }

  matteCtx.putImageData(matteImage, 0, 0);

  const output = document.createElement('canvas');

  output.width = source.width;
  output.height = source.height;

  const ctx = output.getContext('2d');

  ctx.drawImage(source, 0, 0);

  ctx.globalCompositeOperation = 'destination-in';

  ctx.drawImage(
    matteCanvas,
    0, 0, output.width, output.height
  );

  ctx.globalCompositeOperation = 'source-over';

  return output;
}

function getCropCoordinates() {
  if (!cropSelection) return null;

  const rect = previewImage.getBoundingClientRect();

  const scaleX = currentImage.naturalWidth / rect.width;
  const scaleY = currentImage.naturalHeight / rect.height;

  const left = Math.max(0, cropSelection.left);
  const top = Math.max(0, cropSelection.top);

  const right = Math.min(rect.width, left + cropSelection.width);
  const bottom = Math.min(rect.height, top + cropSelection.height);

  return {
    x: Math.round(left * scaleX),
    y: Math.round(top * scaleY),
    width: Math.round((right - left) * scaleX),
    height: Math.round((bottom - top) * scaleY)
  };
}

function cropImage() {
  const rect = getCropCoordinates();

  if (!rect || rect.width < 2 || rect.height < 2) {
    throw new Error('Please select a crop area first.');
  }

  const canvas = document.createElement('canvas');

  canvas.width = rect.width;
  canvas.height = rect.height;

  canvas.getContext('2d').drawImage(
    currentImage,
    rect.x, rect.y, rect.width, rect.height,
    0, 0, rect.width, rect.height
  );

  return canvas;
}

function pointerPosition(event) {
  const rect = previewImage.getBoundingClientRect();

  return {
    x: Math.max(0, Math.min(rect.width, event.clientX - rect.left)),
    y: Math.max(0, Math.min(rect.height, event.clientY - rect.top)),
    left: rect.left,
    top: rect.top
  };
}

previewWrap.addEventListener('pointerdown', event => {
  if (currentTool !== 'crop' || !currentImage) return;

  if (event.target !== previewImage && event.target !== cropBox) return;

  const point = pointerPosition(event);

  cropStart = point;
  cropSelection = {
    left: point.x,
    top: point.y,
    width: 0,
    height: 0
  };

  isDragging = true;

  previewWrap.setPointerCapture(event.pointerId);

  cropBox.classList.remove('hidden');
});

previewWrap.addEventListener('pointermove', event => {
  if (!isDragging || !cropStart) return;

  const point = pointerPosition(event);

  const left = Math.min(cropStart.x, point.x);
  const top = Math.min(cropStart.y, point.y);

  const width = Math.abs(point.x - cropStart.x);
  const height = Math.abs(point.y - cropStart.y);

  cropSelection = { left, top, width, height };

  const wrapRect = previewWrap.getBoundingClientRect();

  cropBox.style.left = `${point.left - wrapRect.left + left}px`;
  cropBox.style.top = `${point.top - wrapRect.top + top}px`;
  cropBox.style.width = `${width}px`;
  cropBox.style.height = `${height}px`;
});

function stopCrop() {
  isDragging = false;
  cropStart = null;
}

previewWrap.addEventListener('pointerup', stopCrop);
previewWrap.addEventListener('pointercancel', stopCrop);

$('resetCrop').addEventListener('click', () => {
  cropSelection = null;
  cropBox.classList.add('hidden');
  setMessage('Crop selection reset.');
});

async function upscaleImage() {
  const source = getImageCanvas(currentImage);

  const longestEdge = Math.max(source.width, source.height);

  const targetLongEdge = selectedScale === 6 ? 6144 :
    selectedScale === 8 ? 8192 :
    longestEdge * selectedScale;

  const ratio = targetLongEdge / longestEdge;

  const targetWidth = Math.round(source.width * ratio);
  const targetHeight = Math.round(source.height * ratio);

  if (targetWidth * targetHeight > 45000000) {
    throw new Error('Output exceeds browser memory limits. Try a smaller scale.');
  }

  const { ort, session } = await loadModel('upscale');

  const inputName = session.inputNames[0];
  const dims = session.inputMetadata?.[inputName]?.dimensions || [1, 3, 512, 512];

  const modelSize = Number(dims.at(-1)) || 512;

  setProgress(25, 'Preparing original image...');

  const inputTensor = imageToTensor(source, ort, modelSize);

  setProgress(45, 'Running AI upscaler...');

  const outputs = await session.run({ [inputName]: inputTensor });

  const outputTensor = outputs[session.outputNames[0]];

  if (!outputTensor) throw new Error('Upscale model returned no output.');

  const modelCanvas = tensorToCanvas(outputTensor);

  const finalCanvas = document.createElement('canvas');

  finalCanvas.width = targetWidth;
  finalCanvas.height = targetHeight;

  const ctx = finalCanvas.getContext('2d');

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  ctx.drawImage(modelCanvas, 0, 0, targetWidth, targetHeight);

  setProgress(90, 'Exporting final image...');

  const blob = await canvasToBlob(finalCanvas, selectedFormat);

  setProgress(100, 'Complete');

  showResult(blob, `Output ${targetWidth} × ${targetHeight}px`);
}

processButton.addEventListener('click', async () => {
  if (!currentImage) return;

  processButton.disabled = true;

  clearResult();
  resetProgress();
  setMessage('');

  try {
    if (currentTool === 'crop') {
      setProgress(35, 'Cropping image...');

      const cropped = cropImage();

      const blob = await canvasToBlob(cropped, selectedFormat);

      setProgress(100, 'Complete');

      showResult(blob, `Cropped ${cropped.width} × ${cropped.height}px`);

    } else if (currentTool === 'upscale') {
      await upscaleImage();

    } else {
      await runGenericModel(currentTool);
    }

  } catch (error) {
    console.error(error);
    resetProgress();
    setMessage(error.message || 'Image processing failed.', true);

  } finally {
    processButton.disabled = !currentImage;
  }
});

selectTool('upscale');
