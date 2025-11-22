document
  .getElementById("registerForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const gender = document.querySelector('input[name="gender"]:checked');
    let isValid = true;

    // Reset error messages
    document
      .querySelectorAll(".error-message")
      .forEach((el) => (el.style.display = "none"));

    // Name validation
    if (name.value.trim() === "") {
      showError(name, "Name is required");
      isValid = false;
    }

    // Email validation (tanpa regex)
    if (email.value.trim() === "") {
      showError(email, "Email is required");
      isValid = false;
    } else if (
      !email.value.includes("@") ||
      !email.value.includes(".") ||
      email.value.indexOf("@") > email.value.lastIndexOf(".") ||
      email.value.startsWith("@") ||
      email.value.endsWith("@") ||
      email.value.endsWith(".")
    ) {
      showError(email, "Invalid email format");
      isValid = false;
    }

    // Password validation
    if (password.value.trim() === "") {
      showError(password, "Password is required");
      isValid = false;
    } else if (password.value.length < 6) {
      showError(password, "Password must be at least 6 characters");
      isValid = false;
    }

    // Confirm password validation
    if (confirmPassword.value.trim() === "") {
      showError(confirmPassword, "Confirm password is required");
      isValid = false;
    } else if (confirmPassword.value !== password.value) {
      showError(confirmPassword, "Passwords do not match");
      isValid = false;
    }

    // Gender validation
    if (!gender) {
      const genderGroup = document.querySelector(".gender-options");
      showError(genderGroup, "Gender is required");
      isValid = false;
    }

    // If all validations pass
    if (isValid) {
      alert("Registration successful!");
      window.location.href = "product.html";
    }
  });

function showError(input, message) {
  const errorMessage = input.parentElement.querySelector(".error-message");
  errorMessage.textContent = message;
  errorMessage.style.display = "block";
}
