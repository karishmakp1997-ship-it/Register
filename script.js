const form = document.getElementById("registerForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  validateForm();
});

function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();

  let valid = true;

  // Name
  if (name === "") {
    document.getElementById("nameError").innerText = "Name is required";
    valid = false;
  } else {
    document.getElementById("nameError").innerText = "";
  }

  // Email

  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!emailPattern.test(email)) {
    document.getElementById("emailError").innerText = "Enter valid email";
    valid = false;
  } else {
    document.getElementById("emailError").innerText = "";
  }


  // Password
  if (password.length < 6) {
    document.getElementById("passError").innerText = "Minimum 6 characters";
    valid = false;
  } else {
    document.getElementById("passError").innerText = "";
  }

  // Confirm Password
  if (password !== confirmPassword) {
    document.getElementById("confirmError").innerText = "Passwords do not match";
    valid = false;
  } else {
    document.getElementById("confirmError").innerText = "";
  }

  if (valid) {
    alert("Registration Successful 🎉");
    form.reset();
  }
}
