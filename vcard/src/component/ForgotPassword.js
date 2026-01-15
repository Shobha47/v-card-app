import React, { useState } from "react";
import axios from "axios";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEmail("");
    try {
      // Replace with your API endpoint
      const response = await axios.post(
        "http://localhost:3002/newPassword/forgot-password",
        { email }
      );
      setMessage(
        "If an account with that email exists, a password reset link has been sent."
      );
      setError("");

      setTimeout(() => {
        setMessage("");
      }, 8000);

      console.log("Forgot Password Token", response.data.token);
    } catch (err) {
      setError("Failed to send password reset link. Please try again.");
      setMessage("");
    }
  };

  const handleBack = () => {
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate("/signin");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 bg-white shadow-md rounded-lg">
        <h2 className="text-2xl font-bold mb-1 text-center">
          <span
            className="inline-block float-start cursor-pointer"
            onClick={handleBack}
          >
            <KeyboardBackspaceIcon />
          </span>
          Forgot Password
        </h2>
        <p className="mb-6 text-center">
          To reset pasword enter the register email.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-gray-700"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="input"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 px-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            Send Reset Link
          </button>
        </form>
        {message && <p className="mt-4 text-green-600">{message}</p>}
        {error && <p className="mt-4 text-red-600">{error}</p>}
      </div>
    </div>
  );
};

export default ForgotPassword;
