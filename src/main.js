
import './style.css';

const MODELS = {
  upscale: 'https://huggingface.co/vlad-grig/realesr-general-x4v3-onnx/resolve/main/onnx/model.onnx',
  portrait: 'https://huggingface.co/fazicreations134/pixlume-ai-models/resolve/main/gfpgan.onnx',
  background: 'https://huggingface.co/fazicreations134/pixlume-ai-models/resolve/main/modnet.onnx'
};

const $ = (id) => document.getElementById(id);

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
let activeSession = null;
let ortModule = null;

const toolDetails = {
  upscale: ['AI Upscale', 'Transform low-resolution images into sharper, larger results.', 'Upscale Image'],
  portrait: ['Portrait Enhance', 'Enhance facial details using the portrait restoration model.', 'Enhance Portrait'],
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

$('browseButton').addEventListener('click', () => fileInput.click());
$('changeImage').addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', (event) => {
  if (event.target.files?.[0]) loadImage(event.target.files[0]);
});

uploadZone.addEventListener('click', (event) => {
  if (event.target.id !== 'browseButton') fileInput.click();
});

uploadZone.addEventListener('dragover', (event) => {
  event.preventDefault();
  uploadZone.classList.add('dragover');
});
uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('dragover'));
uploadZone.addEventListener('drop', (event) => {
  event.preventDefault();
  uploadZone.classList.remove('dragover');
  const file = event.dataTransfer.files?.[0];
  if (file) loadImage(file);
});

function loadImage(file) {
  if (!file.type.startsWith('image/')) {
    setMessage('Please select a valid image file.', true);
    return;
  }

  if (file.size > 30 * 1024 * 1024) {
    setMessage('This image is larger than 30 MB. Please choose a smaller image.', true);
    return;
  }

  currentFile = file;
  const reader = new FileReader();

  reader.onload = () => {
    const image = new Image();
    image.onload = () => {
      currentImage = image;
      previewImage.src = reader.result;
      $('fileName').textContent = file.name;
      $('imageMeta').textContent =
        `${image.naturalWidth} × ${image.naturalHeight}px · ${(file.size / 1024 / 1024).toFixed(2)} MB`;

      uploadZone.classList.add('hidden');
      imageArea.classList.remove('hidden');
      processButton.disabled = false;
      clearResult();
      setMessage('Image loaded. Choose a tool to continue.');
      cropSelection = null;
      cropBox.classList.add('hidden');
    };
    image.onerror = () => setMessage('Could not read this image.', true);
    image.src = reader.result;
  };

  reader.readAsDataURL(file);
}

document.querySelectorAll('[data-scale]').forEach(button => {
  button.addEventListener('click', () => {
    selectedScale = Number(button.dataset.scale);
    document.querySelectorAll('[data-scale]').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
  });
});

document.querySelectorAll('[data-format]').forEach(button => {
  button.addEventListener('click', () => {
    selectedFormat = button.dataset.format;
    document.querySelectorAll('[data-format]').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
  });
});

function getImageCanvas(image, maxDimension = 2048) {
  const ratio = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(image.naturalWidth * ratio));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * ratio));
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas;
}

function canvasToBlob(canvas, type = 'image/png', quality = 0.94) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Could not create output image.')), type, quality);
  });
}

function showResult(blob, label) {
  clearResult();
  resultBlob = blob;
  resultUrl = URL.createObjectURL(blob);
  resultImage.src = resultUrl;
  $('resultInfo').textContent = `${label} · ${(blob.size / 1024 / 1024).toFixed(2)} MB`;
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
  link.click();
});

async function getOrt() {
  if (ortModule) return ortModule;
  try {
    ortModule = await import('onnxruntime-web');
    ortModule.env.wasm.wasmPaths =
      'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/';
    return ortModule;
  } catch (error) {
    throw new Error('AI engine could not load. Check your internet connection and try again.');
  }
}

async function loadModel(tool) {
  const ort = await getOrt();
  setProgress(5, 'Loading AI model...');
  const session = await ort.InferenceSession.create(MODELS[tool], {
    executionProviders: ['wasm'],
    graphOptimizationLevel: 'all'
  });
  return { ort, session };
}

function imageToTensor(canvas, ort, size = 512) {
  const resized = document.createElement('canvas');
  resized.width = size;
  resized.height = size;
  const ctx = resized.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(canvas, 0, 0, size, size);
  const pixels = ctx.getImageData(0, 0, size, size).data;

  const data = new Float32Array(3 * size * size);
  for (let i = 0; i < size * size; i++) {
    data[i] = pixels[i * 4] / 255;
    data[size * size + i] = pixels[i * 4 + 1] / 255;
    data[2 * size * size + i] = pixels[i * 4 + 2] / 255;
  }

  return new ort.Tensor('float32', data, [1, 3, size, size]);
}

function tensorToCanvas(tensor, outputWidth, outputHeight, mode = 'rgb') {
  const dims = tensor.dims;
  const data = tensor.data;
  let width = dims[dims.length - 1];
  let height = dims[dims.length - 2];

  if (dims.length === 4 && dims[1] === 3) {
    width = dims[3];
    height = dims[2];
  }

  const canvas = document.createElement('canvas');
  canvas.width = outputWidth || width;
  canvas.height = outputHeight || height;
  const ctx = canvas.getContext('2d');
  const imageData = ctx.createImageData(width, height);

  const channels = dims.length === 4 ? dims[1] : 1;
  const plane = width * height;

  for (let i = 0; i < plane; i++) {
    let r, g, b;
    if (channels >= 3) {
      r = data[i];
      g = data[plane + i];
      b = data[2 * plane + i];
    } else {
      r = g = b = data[i];
    }

    const normalize = value => Math.max(0, Math.min(255, Math.round(
      (value < 0 ? (value + 1) * 127.5 : value * 255)
    )));

    imageData.data[i * 4] = normalize(r);
    imageData.data[i * 4 + 1] = normalize(g);
    imageData.data[i * 4 + 2] = normalize(b);
    imageData.data[i * 4 + 3] = 255;
  }

  const raw = document.createElement('canvas');
  raw.width = width;
  raw.height = height;
  raw.getContext('2d').putImageData(imageData, 0, 0);
  ctx.drawImage(raw, 0, 0, canvas.width, canvas.height);
  return canvas;
}

async function runGenericModel(tool) {
  const { ort, session } = await loadModel(tool);
  activeSession = session;

  const source = getImageCanvas(currentImage, 512);
  const inputName = session.inputNames[0];
  const inputMetadata = session.inputMetadata?.[inputName];
  const dims = inputMetadata?.dimensions || [1, 3, 512, 512];
  const inputSize = Number(dims[dims.length - 1]) || 512;

  setProgress(25, 'Preparing image...');
  const tensor = imageToTensor(source, ort, inputSize);

  setProgress(45, 'Running AI model...');
  const outputMap = await session.run({ [inputName]: tensor });
  const outputName = session.outputNames[0];
  const outputTensor = outputMap[outputName];

  if (!outputTensor) throw new Error('The model did not return an image output.');

  setProgress(80, 'Preparing result...');
  let output;

  if (tool === 'background') {
    output = createTransparentResult(source, outputTensor);
  } else {
    output = tensorToCanvas(outputTensor);
  }

  setProgress(95, 'Finalizing image...');
  const blob = await canvasToBlob(output, 'image/png');
  setProgress(100, 'Complete');
  showResult(blob, tool === 'background' ? 'Background removed' : 'AI portrait result');
  activeSession = null;
}

function createTransparentResult(source, matteTensor) {
  const dims = matteTensor.dims;
  const matteWidth = dims[dims.length - 1];
  const matteHeight = dims[dims.length - 2];
  const matteData = matteTensor.data;

  const matteCanvas = document.createElement('canvas');
  matteCanvas.width = matteWidth;
  matteCanvas.height = matteHeight;
  const matteCtx = matteCanvas.getContext('2d');
  const matteImage = matteCtx.createImageData(matteWidth, matteHeight);

  for (let i = 0; i < matteWidth * matteHeight; i++) {
    const raw = matteData[i];
    const alpha = Math.max(0, Math.min(255, Math.round(raw * 255)));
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
  ctx.drawImage(matteCanvas, 0, 0, output.width, output.height);
  ctx.globalCompositeOperation = 'source-over';
  return output;
}

function getCropCoordinates() {
  if (!cropSelection) return null;

  const imageRect = previewImage.getBoundingClientRect();
  const wrapRect = previewWrap.getBoundingClientRect();

  const displayedWidth = imageRect.width;
  const displayedHeight = imageRect.height;
  const scaleX = currentImage.naturalWidth / displayedWidth;
  const scaleY = currentImage.naturalHeight / displayedHeight;

  const left = Math.max(0, cropSelection.left - (imageRect.left - wrapRect.left));
  const top = Math.max(0, cropSelection.top - (imageRect.top - wrapRect.top));
  const right = Math.min(displayedWidth, left + cropSelection.width);
  const bottom = Math.min(displayedHeight, top + cropSelection.height);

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
    throw new Error('Please drag on the image to select a crop area first.');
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
  const wrapRect = previewWrap.getBoundingClientRect();
  const imageRect = previewImage.getBoundingClientRect();
  return {
    x: Math.max(0, Math.min(imageRect.width, event.clientX - imageRect.left)),
    y: Math.max(0, Math.min(imageRect.height, event.clientY - imageRect.top)),
    offsetX: imageRect.left - wrapRect.left,
    offsetY: imageRect.top - wrapRect.top
  };
}

previewWrap.addEventListener('pointerdown', (event) => {
  if (currentTool !== 'crop' || !currentImage) return;
  if (event.target !== previewImage && event.target !== cropBox) return;

  const point = pointerPosition(event);
  cropStart = point;
  cropSelection = { left: point.x, top: point.y, width: 0, height: 0 };
  isDragging = true;
  previewWrap.setPointerCapture(event.pointerId);
  cropBox.classList.remove('hidden');
  cropBox.style.left = `${point.offsetX + point.x}px`;
  cropBox.style.top = `${point.offsetY + point.y}px`;
  cropBox.style.width = '0px';
  cropBox.style.height = '0px';
});

previewWrap.addEventListener('pointermove', (event) => {
  if (!isDragging || !cropStart) return;

  const point = pointerPosition(event);
  const left = Math.min(cropStart.x, point.x);
  const top = Math.min(cropStart.y, point.y);
  const width = Math.abs(point.x - cropStart.x);
  const height = Math.abs(point.y - cropStart.y);

  cropSelection = { left, top, width, height };
  cropBox.style.left = `${point.offsetX + left}px`;
  cropBox.style.top = `${point.offsetY + top}px`;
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
  setMessage('Crop selection reset. Drag again to select an area.');
});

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
      setProgress(75, 'Preparing output...');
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
    setMessage(error.message || 'Something went wrong while processing the image.', true);
  } finally {
    processButton.disabled = false;
  }
});

async function upscaleImage() {
  const source = getImageCanvas(currentImage, 1200);
  const targetLongEdge = selectedScale === 6 ? 6144 :
    selectedScale === 8 ? 8192 :
    Math.max(source.width, source.height) * selectedScale;

  const ratio = targetLongEdge / Math.max(source.width, source.height);
  const targetWidth = Math.round(source.width * ratio);
  const targetHeight = Math.round(source.height * ratio);

  if (targetWidth * targetHeight > 45_000_000) {
    throw new Error('This output is too large for this browser/device. Try 2× or 4×.');
  }

  const { ort, session } = await loadModel('upscale');
  activeSession = session;

  const inputName = session.inputNames[0];
  const inputMeta = session.inputMetadata?.[inputName];
  const modelSize = Number(inputMeta?.dimensions?.at(-1)) || 512;

  const modelInput = document.createElement('canvas');
  modelInput.width = modelSize;
  modelInput.height = modelSize;
  modelInput.getContext('2d').drawImage(source, 0, 0, modelSize, modelSize);

  setProgress(35, 'Preparing image for AI...');
  const inputTensor = imageToTensor(modelInput, ort, modelSize);

  setProgress(55, 'Upscaling with AI...');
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

  setProgress(90, 'Creating final image...');
  const blob = await canvasToBlob(finalCanvas, selectedFormat);
  setProgress(100, 'Complete');
  showResult(blob, `Output ${targetWidth} × ${targetHeight}px`);
  activeSession = null;
}

selectTool('upscale');
