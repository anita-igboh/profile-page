const form = document.getElementById("registrationForm");
const successAlert = document.getElementById("successAlert");

// Validation rules
const validators = {
  fullName: (value) => {
    if (!value.trim()) {
      return { valid: false, message: "Full name is required" };
    }
    if (value.split(" ").length < 2) {
      return {
        valid: false,
        message: "Full name must be at least 2 words",
      };
    }

    return { valid: true, message: "" };
  },
  email: (value) => {
    if (!value.trim()) {
      return { valid: false, message: "Email address is required" };
    }
    const emailSplit = value.split("@");
    if (
      emailSplit.length !== 2 ||
      !emailSplit[0] ||
      !emailSplit[1] ||
      !emailSplit[1].includes(".")
    ) {
      return { valid: false, message: "Please enter a valid email address" };
    }

    return { valid: true, message: "" };
  },
  password: (value) => {
    if (!value) {
      return { valid: false, message: "Password is required" };
    }
    if (value.length < 8) {
      return {
        valid: false,
        message: "Password must be at least 8 characters",
      };
    }
    if (!/[A-Z]/.test(value)) {
      return {
        valid: false,
        message: "Password must contain at least one uppercase letter",
      };
    }

    if (!/[0-9]/.test(value)) {
      return {
        valid: false,
        message: "Password must contain at least one number",
      };
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
      return {
        valid: false,
        message: "Password must contain at least one special character",
      };
    }
    return { valid: true, message: "" };
  },
  confirmPassword: (value) => {
    const password = document.getElementById("password").value;
    if (!value) {
      return { valid: false, message: "Please confirm your password" };
    }
    if (value !== password) {
      return { valid: false, message: "Passwords do not match" };
    }
    return { valid: true, message: "" };
  },
  age: (value) => {
    if (!value) {
      return { valid: false, message: "Age is required" };
    }
    const ageNum = parseInt(value, 10);
    if (isNaN(ageNum)) {
      return { valid: false, message: "Please enter a valid age" };
    }
    if (ageNum < 18) {
      return {
        valid: false,
        message: "You must be at least 18 years and above",
      };
    }

    return { valid: true, message: "" };
  },
};

// Validate single field
function validateField(fieldName) {
  const input = document.getElementById(fieldName);
  const errorElement = document.getElementById(fieldName + "Error");
  const validator = validators[fieldName];

  if (!validator) return true;

  const result = validator(input.value);

  if (result.valid) {
    input.classList.remove("error");
    input.classList.add("success");
    errorElement.classList.remove("show");
  } else {
    input.classList.remove("success");
    input.classList.add("error");
    errorElement.textContent = result.message;
    errorElement.classList.add("show");
  }

  return result.valid;
}

// Real-time validation on input
Object.keys(validators).forEach((fieldName) => {
  const input = document.getElementById(fieldName);
  input.addEventListener("blur", () => validateField(fieldName));
  input.addEventListener("input", () => {
    if (input.classList.contains("error")) {
      validateField(fieldName);
    }
  });
});

// Form submission
form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Validate all fields
  const fieldsToValidate = [
    "fullName",
    "email",
    "password",
    "confirmPassword",
    "age",
  ];
  const allValid = fieldsToValidate.every((field) => validateField(field));

  if (allValid) {
    // Hide any previous alerts
    successAlert.classList.remove("show");

    // Show success message
    successAlert.classList.add("show");

    const formData = {
      fullName: document.getElementById("fullName").value,
      email: document.getElementById("email").value,
      age: document.getElementById("age").value,
    };
    console.log("Form submitted successfully:", formData);

    // Reset form after a delay
    setTimeout(() => {
      form.reset();
      document.querySelectorAll("input").forEach((input) => {
        input.classList.remove("success", "error");
      });
      document.querySelectorAll(".error-message").forEach((msg) => {
        msg.classList.remove("show");
      });
      successAlert.classList.remove("show");
    }, 2000);
  }
});
