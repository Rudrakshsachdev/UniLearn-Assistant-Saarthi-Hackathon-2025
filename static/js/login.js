// DOM Elements
const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const passwordToggle = document.getElementById("passwordToggle");
const rememberCheckbox = document.getElementById("rememberCheckbox");
const submitBtn = document.getElementById("submitBtn");
const successMessage = document.getElementById("successMessage");

// Accessibility Controls
const highContrastBtn = document.getElementById("highContrastBtn");
const dyslexiaBtn = document.getElementById("dyslexiaBtn");
const readAloudBtn = document.getElementById("readAloudBtn");

// Error Messages
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

// Validation States
let isEmailValid = false;
let isPasswordValid = false;

// Three.js Avatar
let scene, camera, renderer, avatar;

// Initialize the application
document.addEventListener("DOMContentLoaded", function () {
  initAvatar();
  initEventListeners();
  createFloatingShapes();

  // Check if there's a saved email
  const savedEmail = localStorage.getItem("unilearn-remember-email");
  if (savedEmail) {
    emailInput.value = savedEmail;
    rememberCheckbox.classList.add("checked");
    validateEmail();
  }
});

// Create floating background shapes
function createFloatingShapes() {
  const shapesContainer = document.querySelector(".floating-shapes");
  const shapesCount = 8;

  for (let i = 0; i < shapesCount; i++) {
    const shape = document.createElement("div");
    shape.classList.add("shape");

    // Random size between 40 and 120px
    const size = Math.floor(Math.random() * 80) + 40;
    shape.style.width = `${size}px`;
    shape.style.height = `${size}px`;

    // Random position
    shape.style.top = `${Math.random() * 100}%`;
    shape.style.left = `${Math.random() * 100}%`;

    // Random animation delay
    shape.style.animationDelay = `${Math.random() * 15}s`;

    shapesContainer.appendChild(shape);
  }
}

// Initialize 3D Avatar
function initAvatar() {
  const canvas = document.getElementById("avatar-canvas");

  // Create scene
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xffffff);

  // Create camera
  camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
  camera.position.z = 5;

  // Create renderer
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(140, 140);
  renderer.setPixelRatio(window.devicePixelRatio);

  // Add lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
  directionalLight.position.set(5, 5, 5);
  scene.add(directionalLight);

  // Create a simple avatar (head shape)
  const headGeometry = new THREE.SphereGeometry(1, 32, 32);
  const headMaterial = new THREE.MeshPhongMaterial({
    color: 0x4f46e5,
    shininess: 30,
  });
  avatar = new THREE.Mesh(headGeometry, headMaterial);
  scene.add(avatar);

  // Add eyes
  const eyeGeometry = new THREE.SphereGeometry(0.15, 16, 16);
  const eyeMaterial = new THREE.MeshPhongMaterial({ color: 0xffffff });

  const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
  leftEye.position.set(0.3, 0.2, 0.8);
  avatar.add(leftEye);

  const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
  rightEye.position.set(-0.3, 0.2, 0.8);
  avatar.add(rightEye);

  // Add pupils
  const pupilGeometry = new THREE.SphereGeometry(0.07, 16, 16);
  const pupilMaterial = new THREE.MeshPhongMaterial({ color: 0x000000 });

  const leftPupil = new THREE.Mesh(pupilGeometry, pupilMaterial);
  leftPupil.position.set(0.3, 0.2, 0.95);
  avatar.add(leftPupil);

  const rightPupil = new THREE.Mesh(pupilGeometry, pupilMaterial);
  rightPupil.position.set(-0.3, 0.2, 0.95);
  avatar.add(rightPupil);

  // Add a simple smile
  const smileCurve = new THREE.EllipseCurve(
    0,
    0, // ax, aY
    0.4,
    0.2, // xRadius, yRadius
    0,
    Math.PI, // aStartAngle, aEndAngle
    false, // aClockwise
    0 // aRotation
  );

  const smilePoints = smileCurve.getPoints(10);
  const smileGeometry = new THREE.BufferGeometry().setFromPoints(smilePoints);
  const smileMaterial = new THREE.LineBasicMaterial({ color: 0x000000 });
  const smile = new THREE.Line(smileGeometry, smileMaterial);
  smile.position.set(0, -0.3, 0.8);
  smile.rotation.x = Math.PI / 2;
  avatar.add(smile);

  // Animation loop
  function animate() {
    requestAnimationFrame(animate);

    // Gentle bobbing animation
    avatar.rotation.y += 0.01;
    avatar.position.y = Math.sin(Date.now() * 0.002) * 0.1;

    renderer.render(scene, camera);
  }

  animate();
}

// Initialize Event Listeners
function initEventListeners() {
  // Form input validation
  emailInput.addEventListener("input", validateEmail);
  passwordInput.addEventListener("input", validatePassword);

  // Password visibility toggle
  passwordToggle.addEventListener("click", togglePasswordVisibility);

  // Remember me checkbox
  rememberCheckbox.addEventListener("click", toggleRemember);

  // Form submission
  loginForm.addEventListener("submit", handleFormSubmit);

  // Accessibility controls
  highContrastBtn.addEventListener("click", toggleHighContrast);
  dyslexiaBtn.addEventListener("click", toggleDyslexiaFont);
  readAloudBtn.addEventListener("click", readFormAloud);
}

// Validation Functions
function validateEmail() {
  const email = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  isEmailValid = emailRegex.test(email);

  if (email && !isEmailValid) {
    showError(emailError);
    emailInput.classList.add("error");
    emailInput.classList.remove("success");
  } else if (isEmailValid) {
    hideError(emailError);
    emailInput.classList.remove("error");
    emailInput.classList.add("success");
  } else {
    hideError(emailError);
    emailInput.classList.remove("error", "success");
  }
}

function validatePassword() {
  const password = passwordInput.value;
  isPasswordValid = password.length > 0;

  if (password && !isPasswordValid) {
    showError(passwordError);
    passwordInput.classList.add("error");
    passwordInput.classList.remove("success");
  } else if (isPasswordValid) {
    hideError(passwordError);
    passwordInput.classList.remove("error");
    passwordInput.classList.add("success");
  } else {
    hideError(passwordError);
    passwordInput.classList.remove("error", "success");
  }
}

function toggleRemember() {
  rememberCheckbox.classList.toggle("checked");
}

// Password Visibility Toggle
function togglePasswordVisibility() {
  const type =
    passwordInput.getAttribute("type") === "password" ? "text" : "password";
  passwordInput.setAttribute("type", type);
  passwordToggle.innerHTML =
    type === "password"
      ? '<i class="fas fa-eye"></i>'
      : '<i class="fas fa-eye-slash"></i>';
}

// Form Submission
async function handleFormSubmit(e) {
  e.preventDefault();

  // Validate form fields
  validateEmail();
  validatePassword();

  if (isEmailValid && isPasswordValid) {
    // Show loading spinner
    submitBtn.classList.add("loading");

    // Handle "Remember me" email storage
    const emailValue = emailInput.value.trim();
    const passwordValue = passwordInput.value.trim();

    if (rememberCheckbox.classList.contains("checked")) {
      localStorage.setItem("unilearn-remember-email", emailValue);
    } else {
      localStorage.removeItem("unilearn-remember-email");
    }

    try {
      // Send login data to Flask backend via JSON POST
      const response = await fetch("/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: emailValue,
          password: passwordValue,
        }),
      });

      const data = await response.json();
      submitBtn.classList.remove("loading");

      if (data.status === "success") {
        // ✅ Show success banner
        successMessage.classList.add("show");

        // Redirect to dashboard after short delay
        setTimeout(() => {
          successMessage.classList.remove("show");
          window.location.href = "/dashboard";
        }, 2000);
      } else {
        // ❌ Invalid credentials
        alert(data.message || "Invalid email or password. Please try again.");

        // Reset password field
        passwordInput.value = "";
        passwordInput.classList.remove("success");

        // Shake form for feedback
        loginForm.style.animation = "shake 0.5s";
        setTimeout(() => {
          loginForm.style.animation = "";
        }, 500);
      }
    } catch (error) {
      // ⚠️ Handle network/server error
      console.error("Login error:", error);
      submitBtn.classList.remove("loading");
      alert("Server error. Please try again later.");
    }
  } else {
    // ❌ Validation failed — show inline errors
    if (!isEmailValid) showError(emailError);
    if (!isPasswordValid) showError(passwordError);

    // Shake animation for invalid attempt
    loginForm.style.animation = "shake 0.5s";
    setTimeout(() => {
      loginForm.style.animation = "";
    }, 500);
  }
}

// Accessibility Functions
function toggleHighContrast() {
  document.body.classList.toggle("high-contrast");
  highContrastBtn.classList.toggle("active");

  // Update avatar colors for high contrast
  if (document.body.classList.contains("high-contrast")) {
    avatar.material.color.set(0x0000ff);
  } else {
    avatar.material.color.set(0x4f46e5);
  }
}

function toggleDyslexiaFont() {
  document.body.classList.toggle("dyslexia-friendly");
  dyslexiaBtn.classList.toggle("active");
}

function readFormAloud() {
  readAloudBtn.classList.toggle("active");

  // Get all text content from the form
  const formText = [
    "Welcome Back",
    "Sign in to continue your learning journey",
    "Email Address",
    "Password",
    "Remember me",
    "Forgot your password?",
    "Sign In",
    "Don't have an account? Create one here",
  ].join(". ");

  // Use the Web Speech API to read the text
  if ("speechSynthesis" in window) {
    const speech = new SpeechSynthesisUtterance();
    speech.text = formText;
    speech.rate = 0.9;
    speech.pitch = 1;
    speech.volume = 1;

    window.speechSynthesis.speak(speech);

    // Turn off button when speech ends
    speech.onend = function () {
      readAloudBtn.classList.remove("active");
    };
  } else {
    alert("Text-to-speech is not supported in your browser.");
    readAloudBtn.classList.remove("active");
  }
}

// Utility Functions
function showError(errorElement) {
  errorElement.classList.add("show");
}

function hideError(errorElement) {
  errorElement.classList.remove("show");
}

// Add shake animation for form errors
const style = document.createElement("style");
style.textContent = `
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
      }
    `;
document.head.appendChild(style);
