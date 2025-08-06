const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const contactInput = document.getElementById("contact");
const submitBtn = document.getElementById("submitBtn");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const contactError = document.getElementById("contactError");

function validateName() {
  if (nameInput.value.trim() === "") {
    nameError.textContent = "Name is required.";
    return false;
  }
  nameError.textContent = "";
  return true;
}

function validateEmail() {
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(emailInput.value)) {
    emailError.textContent = "Invalid email.";
    return false;
  }
  emailError.textContent = "";
  return true;
}

function validateContact() {
  const contactPattern = /^[0-9]{10}$/;
  if (!contactPattern.test(contactInput.value)) {
    contactError.textContent = "Enter a 10-digit number.";
    return false;
  }
  contactError.textContent = "";
  return true;
}

function validateForm() {
  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isContactValid = validateContact();
  submitBtn.disabled = !(isNameValid && isEmailValid && isContactValid);
}

nameInput.addEventListener("input", validateForm);
emailInput.addEventListener("input", validateForm);
contactInput.addEventListener("input", validateForm);

document.getElementById("registrationForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Form submitted successfully!");
});
