// DOM Elements
    const signupForm = document.getElementById('signupForm');
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const passwordToggle = document.getElementById('passwordToggle');
    const confirmPasswordToggle = document.getElementById('confirmPasswordToggle');
    const termsCheckbox = document.getElementById('termsCheckbox');
    const submitBtn = document.getElementById('submitBtn');
    const strengthMeter = document.getElementById('strengthMeter');
    const strengthText = document.getElementById('strengthText');
    const successMessage = document.getElementById('successMessage');
    
    // Accessibility Controls
    const highContrastBtn = document.getElementById('highContrastBtn');
    const dyslexiaBtn = document.getElementById('dyslexiaBtn');
    const readAloudBtn = document.getElementById('readAloudBtn');
    
    // Progress Steps
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const step3 = document.getElementById('step3');
    const step4 = document.getElementById('step4');
    
    // Error Messages
    const usernameError = document.getElementById('usernameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const confirmPasswordError = document.getElementById('confirmPasswordError');
    
    // Validation States
    let isUsernameValid = false;
    let isEmailValid = false;
    let isPasswordValid = false;
    let isConfirmPasswordValid = false;
    let isTermsAccepted = false;
    
    // Three.js Avatar
    let scene, camera, renderer, avatar;
    
    // Initialize the application
    document.addEventListener('DOMContentLoaded', function() {
      initAvatar();
      initEventListeners();
      updateSubmitButton();
      createFloatingShapes();
    });
    
    // Create floating background shapes
    function createFloatingShapes() {
      const shapesContainer = document.querySelector('.floating-shapes');
      const shapesCount = 8;
      
      for (let i = 0; i < shapesCount; i++) {
        const shape = document.createElement('div');
        shape.classList.add('shape');
        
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
      const canvas = document.getElementById('avatar-canvas');
      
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
        shininess: 30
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
        0, 0,            // ax, aY
        0.4, 0.2,        // xRadius, yRadius
        0, Math.PI,      // aStartAngle, aEndAngle
        false,           // aClockwise
        0                // aRotation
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
      usernameInput.addEventListener('input', validateUsername);
      emailInput.addEventListener('input', validateEmail);
      passwordInput.addEventListener('input', validatePassword);
      confirmPasswordInput.addEventListener('input', validateConfirmPassword);
      
      // Password visibility toggles
      passwordToggle.addEventListener('click', togglePasswordVisibility);
      confirmPasswordToggle.addEventListener('click', toggleConfirmPasswordVisibility);
      
      // Terms checkbox
      termsCheckbox.addEventListener('click', toggleTerms);
      
      // Form submission
      signupForm.addEventListener('submit', handleFormSubmit);
      
      // Accessibility controls
      highContrastBtn.addEventListener('click', toggleHighContrast);
      dyslexiaBtn.addEventListener('click', toggleDyslexiaFont);
      readAloudBtn.addEventListener('click', readFormAloud);
    }
    
    // Validation Functions
    function validateUsername() {
      const username = usernameInput.value.trim();
      isUsernameValid = username.length >= 3;
      
      if (username && !isUsernameValid) {
        showError(usernameError);
        usernameInput.classList.add('error');
        usernameInput.classList.remove('success');
      } else if (isUsernameValid) {
        hideError(usernameError);
        usernameInput.classList.remove('error');
        usernameInput.classList.add('success');
      } else {
        hideError(usernameError);
        usernameInput.classList.remove('error', 'success');
      }
      
      updateProgress();
      updateSubmitButton();
    }
    
    function validateEmail() {
      const email = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      isEmailValid = emailRegex.test(email);
      
      if (email && !isEmailValid) {
        showError(emailError);
        emailInput.classList.add('error');
        emailInput.classList.remove('success');
      } else if (isEmailValid) {
        hideError(emailError);
        emailInput.classList.remove('error');
        emailInput.classList.add('success');
      } else {
        hideError(emailError);
        emailInput.classList.remove('error', 'success');
      }
      
      updateProgress();
      updateSubmitButton();
    }
    
    function validatePassword() {
      const password = passwordInput.value;
      
      // Check password strength
      let strength = 0;
      let feedback = '';
      
      if (password.length >= 8) strength++;
      if (/[A-Z]/.test(password)) strength++;
      if (/[a-z]/.test(password)) strength++;
      if (/[0-9]/.test(password)) strength++;
      if (/[^A-Za-z0-9]/.test(password)) strength++;
      
      // Update strength meter
      strengthMeter.className = 'strength-meter';
      if (password.length > 0) {
        if (strength <= 2) {
          strengthMeter.classList.add('weak');
          feedback = 'Weak password';
        } else if (strength <= 4) {
          strengthMeter.classList.add('medium');
          feedback = 'Medium strength password';
        } else {
          strengthMeter.classList.add('strong');
          feedback = 'Strong password';
        }
      }
      
      strengthText.textContent = password.length > 0 ? feedback : 'Password strength';
      
      // Validate password
      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
      isPasswordValid = passwordRegex.test(password);
      
      if (password && !isPasswordValid) {
        showError(passwordError);
        passwordInput.classList.add('error');
        passwordInput.classList.remove('success');
      } else if (isPasswordValid) {
        hideError(passwordError);
        passwordInput.classList.remove('error');
        passwordInput.classList.add('success');
      } else {
        hideError(passwordError);
        passwordInput.classList.remove('error', 'success');
      }
      
      // Also validate confirm password if it has value
      if (confirmPasswordInput.value) {
        validateConfirmPassword();
      }
      
      updateProgress();
      updateSubmitButton();
    }
    
    function validateConfirmPassword() {
      const password = passwordInput.value;
      const confirmPassword = confirmPasswordInput.value;
      isConfirmPasswordValid = password === confirmPassword && password !== '';
      
      if (confirmPassword && !isConfirmPasswordValid) {
        showError(confirmPasswordError);
        confirmPasswordInput.classList.add('error');
        confirmPasswordInput.classList.remove('success');
      } else if (isConfirmPasswordValid) {
        hideError(confirmPasswordError);
        confirmPasswordInput.classList.remove('error');
        confirmPasswordInput.classList.add('success');
      } else {
        hideError(confirmPasswordError);
        confirmPasswordInput.classList.remove('error', 'success');
      }
      
      updateProgress();
      updateSubmitButton();
    }
    
    function toggleTerms() {
      isTermsAccepted = !isTermsAccepted;
      termsCheckbox.classList.toggle('checked', isTermsAccepted);
      updateProgress();
      updateSubmitButton();
    }
    
    // Password Visibility Toggles
    function togglePasswordVisibility() {
      const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      passwordInput.setAttribute('type', type);
      passwordToggle.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
    }
    
    function toggleConfirmPasswordVisibility() {
      const type = confirmPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      confirmPasswordInput.setAttribute('type', type);
      confirmPasswordToggle.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
    }
    
    // Progress Indicator
    function updateProgress() {
      const totalSteps = 4;
      let completedSteps = 0;
      
      if (isUsernameValid) completedSteps++;
      if (isEmailValid) completedSteps++;
      if (isPasswordValid) completedSteps++;
      if (isConfirmPasswordValid && isTermsAccepted) completedSteps++;
      
      step1.classList.toggle('active', completedSteps >= 1);
      step2.classList.toggle('active', completedSteps >= 2);
      step3.classList.toggle('active', completedSteps >= 3);
      step4.classList.toggle('active', completedSteps >= 4);
    }
    
    // Submit Button State
    function updateSubmitButton() {
      const isFormValid = isUsernameValid && isEmailValid && isPasswordValid && 
                         isConfirmPasswordValid && isTermsAccepted;
      
      submitBtn.disabled = !isFormValid;
    }
    
    // Form Submission
    function handleFormSubmit(e) {
  e.preventDefault();

  if (!submitBtn.disabled) {
    submitBtn.classList.add('loading');

    const formData = {
      username: usernameInput.value,
      email: emailInput.value,
      password: passwordInput.value
    };

    fetch('/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
    .then(res => res.json())
    .then(data => {
      submitBtn.classList.remove('loading');
      if (data.status === 'success') {
        successMessage.classList.add('show');
        setTimeout(() => window.location.href = '/dashboard', 2500);
      } else {
        alert(data.message || 'Signup failed. Try again.');
      }
    })
    .catch(err => {
      submitBtn.classList.remove('loading');
      alert('Server error. Please try again later.');
      console.error(err);
    });
  }
}

    
    function resetFormState() {
      isUsernameValid = false;
      isEmailValid = false;
      isPasswordValid = false;
      isConfirmPasswordValid = false;
      isTermsAccepted = false;
      
      // Reset UI states
      usernameInput.classList.remove('error', 'success');
      emailInput.classList.remove('error', 'success');
      passwordInput.classList.remove('error', 'success');
      confirmPasswordInput.classList.remove('error', 'success');
      termsCheckbox.classList.remove('checked');
      
      hideError(usernameError);
      hideError(emailError);
      hideError(passwordError);
      hideError(confirmPasswordError);
      
      strengthMeter.className = 'strength-meter';
      strengthText.textContent = 'Password strength';
      
      updateProgress();
      updateSubmitButton();
    }
    
    // Accessibility Functions
    function toggleHighContrast() {
      document.body.classList.toggle('high-contrast');
      highContrastBtn.classList.toggle('active');
      
      // Update avatar colors for high contrast
      if (document.body.classList.contains('high-contrast')) {
        avatar.material.color.set(0x0000ff);
      } else {
        avatar.material.color.set(0x4f46e5);
      }
    }
    
    function toggleDyslexiaFont() {
      document.body.classList.toggle('dyslexia-friendly');
      dyslexiaBtn.classList.toggle('active');
    }
    
    function readFormAloud() {
      readAloudBtn.classList.toggle('active');
      
      // Get all text content from the form
      const formText = [
        'Create Your Account',
        'Join the future of accessible learning today',
        'Username',
        'Email Address',
        'Password',
        'Confirm Password',
        'I agree to the Terms of Service and Privacy Policy',
        'Already have an account? Sign in here'
      ].join('. ');
      
      // Use the Web Speech API to read the text
      if ('speechSynthesis' in window) {
        const speech = new SpeechSynthesisUtterance();
        speech.text = formText;
        speech.rate = 0.9;
        speech.pitch = 1;
        speech.volume = 1;
        
        window.speechSynthesis.speak(speech);
        
        // Turn off button when speech ends
        speech.onend = function() {
          readAloudBtn.classList.remove('active');
        };
      } else {
        alert('Text-to-speech is not supported in your browser.');
        readAloudBtn.classList.remove('active');
      }
    }
    
    // Utility Functions
    function showError(errorElement) {
      errorElement.classList.add('show');
    }
    
    function hideError(errorElement) {
      errorElement.classList.remove('show');
    }