/* ------------------ Validation (Derived State) ------------------ */
export function validate(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Name is required";
  }

  if (!values.email.includes("@")) {
    errors.email = "Email is invalid";
  }

  if (values.password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }

  if (values.password !== values.confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }

  if (!values.acceptedTerms) {
    errors.acceptedTerms = "You must accept the terms";
  }

  return errors;
}
