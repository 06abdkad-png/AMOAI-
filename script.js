const URL = "./my_model/";

let model, webcam, labelContainer, maxPredictions;
let isRunning = false;

document.getElementById("startBtn").addEventListener("click", startAI);

async function startAI() {
  if (isRunning) return;
  isRunning = true;

  const modelURL = URL + "model.json";
  const metadataURL = URL + "metadata.json";

  model = await tmImage.load(modelURL, metadataURL);
  maxPredictions = model.getTotalClasses();

  webcam = new tmImage.Webcam(224, 224, true);
  await webcam.setup();
  await webcam.play();

  window.requestAnimationFrame(loop);

  const webcamContainer = document.getElementById("webcam-container");
  webcamContainer.innerHTML = "";
  webcamContainer.appendChild(webcam.canvas);

  labelContainer = document.getElementById("label-container");
  labelContainer.innerHTML = "";

  for (let i = 0; i < maxPredictions; i++) {
    const div = document.createElement("div");
    div.style.marginTop = "5px";
    labelContainer.appendChild(div);
  }
}

async function loop() {
  webcam.update();
  await predict();
  window.requestAnimationFrame(loop);
}

async function predict() {
  const predictions = await model.predict(webcam.canvas);

  for (let i = 0; i < maxPredictions; i++) {
    const text =
      predictions[i].className +
      ": " +
      (predictions[i].probability * 100).toFixed(1) +
      "%";

    labelContainer.childNodes[i].innerHTML = text;
  }
}
