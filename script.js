/**
 * PinchPalette - Hand Gesture Color Controller
 * Control background colors using hand gestures detected by TensorFlow.js
 */

let detector;
let video;
let canvas;
let ctx;
let statusElement;
let animationId;
let handCursor;
let cursorX = window.innerWidth / 2;
let cursorY = window.innerHeight / 2;

async function init() {
  video = document.getElementById("video");
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  statusElement = document.getElementById("status");

  handCursor = document.createElement("div");
  handCursor.className = "hand-cursor";
  handCursor.style.display = "none";
  handCursor.style.left = cursorX + "px";
  handCursor.style.top = cursorY + "px";
  document.body.appendChild(handCursor);

  try {
    await setupCamera();
    statusElement.textContent = "Loading model...";
    await loadHandPoseModel();
    statusElement.textContent = "✓ Ready! Make a pinch gesture";
    detectHands();
  } catch (error) {
    console.error("Error during initialization:", error);
    statusElement.textContent = "❌ Error: " + error.message;
  }
}

async function setupCamera() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { width: 640, height: 480, facingMode: "user" },
      audio: false,
    });

    video.srcObject = stream;

    return new Promise((resolve) => {
      video.onloadedmetadata = () => {
        video.play();
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        resolve();
      };
    });
  } catch (error) {
    throw new Error("Camera access denied or not available");
  }
}

async function loadHandPoseModel() {
  const model = handPoseDetection.SupportedModels.MediaPipeHands;
  const detectorConfig = {
    runtime: "mediapipe",
    solutionPath: "https://cdn.jsdelivr.net/npm/@mediapipe/hands",
    modelType: "full",
    maxHands: 2,
  };
  detector = await handPoseDetection.createDetector(model, detectorConfig);
}

async function detectHands() {
  if (!detector || !video.videoWidth) {
    animationId = requestAnimationFrame(detectHands);
    return;
  }

  try {
    const hands = await detector.estimateHands(video);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (hands && hands.length > 0) {
      const hand = hands[0];
      drawHandSkeleton(hand);
      updateCursorPosition(hand);
      checkPinchGesture(hand);
    } else {
      handCursor.style.display = "none";
    }
  } catch (error) {
    console.error("Detection error:", error);
  }

  animationId = requestAnimationFrame(detectHands);
}

function drawHandSkeleton(hand) {
  const keypoints = hand.keypoints;
  const connections = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [0, 5],
    [5, 6],
    [6, 7],
    [7, 8],
    [0, 9],
    [9, 10],
    [10, 11],
    [11, 12],
    [0, 13],
    [13, 14],
    [14, 15],
    [15, 16],
    [0, 17],
    [17, 18],
    [18, 19],
    [19, 20],
    [5, 9],
    [9, 13],
    [13, 17],
  ];

  ctx.strokeStyle = "#00FF00";
  ctx.lineWidth = 3;
  connections.forEach(([start, end]) => {
    ctx.beginPath();
    ctx.moveTo(keypoints[start].x, keypoints[start].y);
    ctx.lineTo(keypoints[end].x, keypoints[end].y);
    ctx.stroke();
  });

  keypoints.forEach((keypoint, index) => {
    ctx.fillStyle = index === 4 || index === 8 ? "#FF0000" : "#FFFFFF";
    ctx.beginPath();
    ctx.arc(keypoint.x, keypoint.y, 5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 2;
    ctx.stroke();
  });
}

function updateCursorPosition(hand) {
  const indexTip = hand.keypoints[8];
  const normalizedX = indexTip.x / canvas.width;
  const normalizedY = indexTip.y / canvas.height;
  const targetX = (1 - normalizedX) * window.innerWidth;
  const targetY = normalizedY * window.innerHeight;

  const smoothing = 0.3;
  cursorX += (targetX - cursorX) * smoothing;
  cursorY += (targetY - cursorY) * smoothing;

  handCursor.style.display = "block";
  handCursor.style.left = cursorX + "px";
  handCursor.style.top = cursorY + "px";

  checkButtonHover();
}

function checkButtonHover() {
  const buttons = document.querySelectorAll(".color-btn");
  buttons.forEach((button) => {
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const radius = rect.width / 2;
    const distance = Math.sqrt(
      Math.pow(cursorX - centerX, 2) + Math.pow(cursorY - centerY, 2)
    );

    if (distance < radius) {
      button.classList.add("active");
    } else {
      button.classList.remove("active");
    }
  });
}

function checkPinchGesture(hand) {
  const thumbTip = hand.keypoints[4];
  const indexTip = hand.keypoints[8];
  const distance = Math.sqrt(
    Math.pow(thumbTip.x - indexTip.x, 2) + Math.pow(thumbTip.y - indexTip.y, 2)
  );
  const pinchThreshold = 40;

  if (distance < pinchThreshold) {
    handCursor.classList.add("pinching");
    handCursor.style.background = "rgba(255, 50, 50, 0.8)";
    handCursor.style.boxShadow = "0 0 30px rgba(255, 50, 50, 1)";
    handCursor.style.transform = "translate(-50%, -50%) scale(1.3)";
    checkButtonInteraction();
  } else {
    handCursor.classList.remove("pinching");
    handCursor.style.background = "rgba(100, 200, 255, 0.6)";
    handCursor.style.boxShadow = "0 0 20px rgba(100, 200, 255, 0.8)";
    handCursor.style.transform = "translate(-50%, -50%) scale(1)";
  }
}

let lastClickedButton = null;
let clickCooldown = false;

function checkButtonInteraction() {
  if (clickCooldown) return;

  const buttons = document.querySelectorAll(".color-btn");
  buttons.forEach((button) => {
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distance = Math.sqrt(
      Math.pow(cursorX - centerX, 2) + Math.pow(cursorY - centerY, 2)
    );

    if (distance < rect.width / 2 && lastClickedButton !== button) {
      changeBackground(button.getAttribute("data-color"));
      lastClickedButton = button;
      clickCooldown = true;
      setTimeout(() => (clickCooldown = false), 500);
    }
  });
}

function changeBackground(color) {
  document.body.style.background = color;
}

document.querySelectorAll(".color-btn").forEach((button) => {
  button.addEventListener("click", () => {
    changeBackground(button.getAttribute("data-color"));
  });
});

window.addEventListener("load", init);

window.addEventListener("beforeunload", () => {
  if (animationId) cancelAnimationFrame(animationId);
  if (video && video.srcObject) {
    video.srcObject.getTracks().forEach((track) => track.stop());
  }
});
