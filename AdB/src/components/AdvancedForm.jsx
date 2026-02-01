import { useReducer, useState } from "react";

/* ------------------ Initial State ------------------ */
const initialState = {
  values: {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptedTerms: false,
  },
  errors: {},
  touched: {}, // Tracks which fields have been interacted with
};

/* ------------------ Reducer ------------------ */
function formReducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        values: {
          ...state.values,
          [action.field]: action.value,
        },
      };

    case "SET_ERRORS":
      return {
        ...state,
        errors: action.errors,
      };

    case "TOUCH_FIELD":
      return {
        ...state,
        touched: {
          ...state.touched,
          [action.field]: true,
        },
      };

    case "RESET_FORM":
      return initialState;

    default:
      return state;
  }
}

/* ------------------ Validation (Derived State) ------------------ */
function validate(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Name is required";
  }

  if (!values.email.includes("@gmail")) {
    errors.email = "Email must be a valid Gmail";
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

/* ------------------ Component ------------------ */
export default function AdvancedForm() {
  const [state, dispatch] = useReducer(formReducer, initialState);
  const [submitted, setSubmitted] = useState(false);

  /* ------------------ Handle Field Change ------------------ */
  const handleChange = (field, value) => {
    const updatedValues = {
      ...state.values,
      [field]: value,
    };

    dispatch({ type: "UPDATE_FIELD", field, value });
    dispatch({ type: "TOUCH_FIELD", field });

    // Run validation and show errors only for touched fields + current field
    const allErrors = validate(updatedValues);
    const filteredErrors = Object.fromEntries(
      Object.entries(allErrors).filter(
        ([key]) => state.touched[key] || key === field,
      ),
    );

    dispatch({ type: "SET_ERRORS", errors: filteredErrors });
  };

  /* ------------------ Handle Submit ------------------ */
  const handleSubmit = (e) => {
    e.preventDefault();

    const errors = validate(state.values);
    dispatch({ type: "SET_ERRORS", errors });

    if (Object.keys(errors).length === 0) {
      setSubmitted(true);
      dispatch({ type: "RESET_FORM" });
    }
  };

  /* ------------------ Derived State ------------------ */
  const isFormValid = Object.keys(validate(state.values)).length === 0;

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-slate-800 p-6 rounded-2xl space-y-4 shadow-xl"
      >
        <h2 className="text-2xl font-bold text-white text-center">Register</h2>

        {/* Name */}
        <div>
          <input
            type="text"
            placeholder="Full Name"
            value={state.values.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-slate-700 text-white outline-none"
          />
          {state.errors.name && (
            <p className="text-red-400 text-sm mt-1">{state.errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <input
            type="email"
            placeholder="Email"
            value={state.values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-slate-700 text-white outline-none"
          />
          {state.errors.email && (
            <p className="text-red-400 text-sm mt-1">{state.errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <input
            type="password"
            placeholder="Password"
            value={state.values.password}
            onChange={(e) => handleChange("password", e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-slate-700 text-white outline-none"
          />
          {state.errors.password && (
            <p className="text-red-400 text-sm mt-1">{state.errors.password}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <input
            type="password"
            placeholder="Confirm Password"
            value={state.values.confirmPassword}
            onChange={(e) => handleChange("confirmPassword", e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-slate-700 text-white outline-none"
          />
          {state.errors.confirmPassword && (
            <p className="text-red-400 text-sm mt-1">
              {state.errors.confirmPassword}
            </p>
          )}
        </div>

        {/* Terms */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={state.values.acceptedTerms}
            onChange={(e) => handleChange("acceptedTerms", e.target.checked)}
          />
          <span className="text-slate-300 text-sm">
            Accept terms & conditions
          </span>
        </div>
        {state.errors.acceptedTerms && (
          <p className="text-red-400 text-sm">{state.errors.acceptedTerms}</p>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={!isFormValid}
          className={`w-full py-2 rounded-lg font-semibold transition
            ${
              isFormValid
                ? "bg-sky-500 hover:bg-sky-600 text-white"
                : "bg-slate-600 text-slate-400 cursor-not-allowed"
            }`}
        >
          Register
        </button>

        {/* Success */}
        {submitted && (
          <p className="text-green-400 text-center text-sm">
            Form submitted successfully 🎉
          </p>
        )}
      </form>
    </div>
  );
}
