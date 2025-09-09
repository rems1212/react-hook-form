import { useForm } from "react-hook-form";
import { useState } from "react";
import FormInput from "./components/FormInput";
import "./App.css";

export default function App() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const onSubmit = (data) => {
    setSubmittedData(data);
    setIsPopupOpen(true);
    reset();
  };

  return (
    <div className="page-bg">
      <form onSubmit={handleSubmit(onSubmit)} className="form-card">
        <h2 className="form-title">✨ Signup Form</h2>

        <FormInput
          label="Name"
          name="name"
          type="text"
          placeholder="Enter your name"
          register={register}
          rules={{ required: "Name is required" }}
          error={errors.name}
        />

        <FormInput
          label="Email"
          name="email"
          type="email"
          placeholder="Enter your email"
          register={register}
          rules={{
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+$/i,
              message: "Invalid email format",
            },
          }}
          error={errors.email}
        />

        <FormInput
          label="Password"
          name="password"
          type="password"
          placeholder="Enter your password"
          register={register}
          rules={{
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          }}
          error={errors.password}
        />

        <button type="submit" className="submit-btn">
          🚀 Submit
        </button>
      </form>

      {/* Popup Modal */}
      {isPopupOpen && (
        <div className="popup-overlay">
          <div className="popup-card">
            <h3>🎉 Form Submitted!</h3>
            <p>
              Thanks <span>{submittedData?.name}</span>, your details are safely
              received.
            </p>
            <button onClick={() => setIsPopupOpen(false)} className="close-btn">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
