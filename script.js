
const form = document.getElementById('registrationForm');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const usernameError = document.getElementById('usernameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');
const formStatus = document.getElementById('formStatus');

// ACCESS SAVED USERNAME
try {
  const savedUsername = localStorage.getItem('username');
  if (savedUsername) {
    usernameInput.value = savedUsername;
  }
} catch (error) {
  console.log('Unable to access saved username', error);
}

// SHOW OR CLEAR ERROR  
// THIS RETURNS TRUE WHEN THERE IS NO ERROR 

function showError(input, errorSpan, message) {
  errorSpan.textContent = message;   

// CLEAR ERROR WHEN MESSAGE IS EMPTY 
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
  return message === '';
}

// VALIDATING USING .VALIDITY FOR MISSING AND TOO SHORT INPUT

function validateUsername() {
  const validity = usernameInput.validity;
  let message = '';

  if (validity.valueMissing) {
    message = 'Please enter a username.';
  } else if (validity.tooShort) {
    message = 'Username must be at least 3 characters long.';
  }

  return showError(usernameInput, usernameError, message);
}

function validateEmail() {
  const validity = emailInput.validity;
  let message = '';

  if (validity.valueMissing) {
    message = 'Please enter your email address.';
  } else if (validity.typeMismatch || validity.patternMismatch) {
    message = 'Please enter a valid email address, like name@example.com.';
  }

  return showError(emailInput, emailError, message);
}

function validatePassword() {
  const validity = passwordInput.validity;
  let message = '';

  if (validity.valueMissing) {
    message = 'Please enter a password.';
  } else if (validity.tooShort) {
    message = 'Password must be at least 8 characters long.';
  } else if (validity.patternMismatch) {
    message = 'Password needs an uppercase letter, a lowercase letter, and a number.';
  }

  return showError(passwordInput, passwordError, message);
}

function validateConfirmPassword() {
// COMPARING TWO FIELDS WITH setCustomValidity AND VALIDATING WITH VALIDITY API 
  if (confirmPasswordInput.value !== passwordInput.value) {
    confirmPasswordInput.setCustomValidity('Passwords do not match.');
  } else {
    confirmPasswordInput.setCustomValidity('');
  }

  const validity = confirmPasswordInput.validity;
  let message = '';

  if (validity.valueMissing) {
    message = 'Please confirm your password.';
  } else if (validity.customError) {
    message = 'Passwords do not match.';
  }

  return showError(confirmPasswordInput, confirmPasswordError, message);
}

// VALIDATING EVENTS 

usernameInput.addEventListener('input', validateUsername);
emailInput.addEventListener('input', validateEmail);
passwordInput.addEventListener('input', () => {
  validatePassword();

// RE-CHECK MATCHING CONFIRMATION 
  if (confirmPasswordInput.value !== '') {
    validateConfirmPassword();
  }
});

confirmPasswordInput.addEventListener('input', validateConfirmPassword);

// FORM SUBMISSION

form.addEventListener('submit', (event) => {
  event.preventDefault();                                //<<<<<BRYAN EMPHASIZED THIS SEVERAL TIMES 
  formStatus.textContent = '';

// FINAL CHECK ON ALL FIELDS, SHOWING ALL ERROR AT ONCE IF THEY EXIST 
  const checks = [
    { input: usernameInput, valid: validateUsername() },
    { input: emailInput, valid: validateEmail() },
    { input: passwordInput, valid: validatePassword() },
    { input: confirmPasswordInput, valid: validateConfirmPassword() }
  ];

// CHECK FOR FIRST INVALID INPUT AND FOCUS
  const firstInvalid = checks.find((check) => !check.valid);
  if (firstInvalid) {
    firstInvalid.input.focus();
    return;
  }

  // AFTER SUCCESSFUL VALIDATION, SAVE ONLY USERNAME
  try {
    localStorage.setItem('username', usernameInput.value.trim());
  } catch (error) {
    console.log('Could not save the username', error);
  }

  formStatus.textContent = 'Registration successful!';

// RESET REFORM AND CLEAR ERROR STATES 
  form.reset();
  [usernameError, emailError, passwordError, confirmPasswordError].forEach((span) => {
    span.textContent = '';
  });
  [usernameInput, emailInput, passwordInput, confirmPasswordInput].forEach((input) => {
    input.setAttribute('aria-invalid', 'false');
    input.setCustomValidity('');
  });
});
