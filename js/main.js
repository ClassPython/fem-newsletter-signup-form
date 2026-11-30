const form = document.querySelector('.form');
const submitButton = document.getElementById('submit-btn'); // Grab the submit button
const displayStrong = document.getElementById('captured-email');
const emailInput = document.getElementById('sign-in-email');
const errorContainer = document.getElementById('email-error');
const inputs = document.querySelectorAll('input');
const fieldGroup = document.querySelector('.field-group');

const successView = document.getElementById('success-view');
const successHeading = document.getElementById('success-heading');
const successButton = document.querySelector('.success-btn');
const main = document.querySelector('.main-container');

// Clear error states on input
inputs.forEach((input) => {
  input.addEventListener('input', () => {
    fieldGroup.classList.remove('has-error');
    errorContainer.textContent = '';
    errorContainer.hidden = true;
  });
});

function validateEmail() {
  emailInput.setCustomValidity('');
  const validity = emailInput.validity;

  if (validity.valid) {
    emailInput.removeAttribute('aria-invalid');
    errorContainer.textContent = '';
    errorContainer.hidden = true;
    return true;
  } else {
    emailInput.setAttribute('aria-invalid', 'true');
    fieldGroup.classList.add('has-error');
    errorContainer.textContent = 'Valid email required';
    errorContainer.hidden = false;
    return false;
  }
}

// 1. Handle Form Submission (Show Overlay & Move Focus)
form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (validateEmail()) {
    displayStrong.textContent = emailInput.value;

    // Disable background interaction
    main.inert = true; 
    main.hidden= true;

    // Show success overlay
    successView.hidden = false;
    // successView.classList.add('active');
    successView.showModal();

    // Move focus to the heading (or use successButton.focus())
    successHeading.focus();
  }
});

// 2. Handle Dismissing Overlay (Hide Overlay & Return Focus)
successButton.addEventListener('click', () => {
  // Hide success overlay
  // successView.classList.remove('active');
  successView.close()
  successView.hidden = true;

  // Re-enable background interaction
  main.inert = false;
  main.hidden=false;

  // Reset form (optional)
  form.reset();

  // Return focus back to the submit button
  submitButton.focus();
});
