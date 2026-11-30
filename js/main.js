const formInput = document.querySelector('.form');
const displayStrong = document.getElementById('captured-email');
const emailInput = document.getElementById('sign-in-email');
const errorContainer = document.getElementById('email-error');
const inputs = document.querySelectorAll('input');
const forms =document.querySelector(".field-group");
// change to success-screen
const successView = document.getElementById('success-view');
const successHeading = document.getElementById('success-heading');
const successButton = document.querySelector('.success-btn')
const main = document.querySelector('.main-container');


// Immediately fires upon page loading, ensures 'has-error' class has been removed. 
// inputs.forEach((input) => {
  // input.addEventListener('input', () => {
  // forms.classList.remove('has-error');
  // emailInput.focus();
  // });
// });


// clear the error text and hide the error container inside the input listener (and remove the emailInput.focus() call so users can type normally).

inputs.forEach((input) => {
  input.addEventListener('input', () => {
    // 1. Remove the visual error styling from the form/input
    forms.classList.remove('has-error');

    // 2. Clear and hide the error message container
    errorContainer.textContent = '';
    errorContainer.hidden = true; // Or errorContainer.classList.add('hidden'), depending on your CSS
  });
});

// -----------------
// Validation function - uses validity.valid check 
// centralized validation
function validateEmail() {
  
  // set customValidity message
  emailInput.setCustomValidity('');

  const validity = emailInput.validity;

  if (validity.valid) {
    emailInput.removeAttribute('aria-invalid');
    errorContainer.textContent = '';
    errorContainer.hidden = true;

    // add inert here

    main.hidden = true;
    // success-screen
    successView.showModal()
    forms.classList.remove('has-error');
    successHeading.focus();

    return true;
  }

  // check if error message is present
  // ensure if error message from html does not appear this message will appear
  // This can happen if multiple user errors and screen does not re-load
   if (!errorContainer.textContent) {
      emailInput.setCustomValidity("Valid email required")
      errorContainer.textContent = emailInput.validationMessage;
    }

  emailInput.setAttribute('aria-invalid', 'true');
  forms.classList.add('has-error');
  errorContainer.hidden = false;
  return false;
}

// ----------------------------------
// Fires when submit button clicked
// calls validEmail function

// remove / ensure any has-error message/settings
// capture email input and add to success page message
document.getElementById('signup-form').addEventListener('submit', function (e) {
 
e.preventDefault(); // Stop form submission
const isEmailValid = validateEmail();
  if (!isEmailValid) {
    emailInput.focus();
  } else{
      const usernameValue = e.target.elements.email.value;
       // Inject it into the span inside the sentence
      displayStrong.textContent = usernameValue;

  }
});

// ---------------------------------
// While user is in email input prevents constant error message
emailInput.blur();


// ---------------------------------------
// Fires when "dismiss" is clicked on success page
// Hide success message & restore background
// removes inerts so screen reader can read main page
successButton.addEventListener('click', function() {
  formInput.reset();
  // success-screen
  successView.close()
  // inert here
  main.hidden = false;
  emailInput.focus();
})

