import React, { useState } from "react";
import GoogleIcon from "@mui/icons-material/Google";
import { SmartButton, Start } from "@mui/icons-material";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";

const LoginPopup = ({ onClose, onLogin }) => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(null); // Track error message

  const handleLoginSubmit = async () => {
    try {
      // Call the `onLogin` prop function with email
      await onLogin(email);
      onClose(); // Close the popup after login
    } catch (err) {
      setError(err.message); // Set the caught error message
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  console.log("EMAIL", email);

  return (
    <div className="blue fixed inset-0 flex items-center justify-center z-50 bg-gray-900 bg-opacity-55">
      <div className="w-full max-w-md p-8 bg-white shadow-md rounded-lg">
        <h2 className="text-2xl font-bold mb-1 text-center">
          <span
            className="inline-block float-start cursor-pointer"
            onClick={onClose}
          >
            <KeyboardBackspaceIcon />
          </span>
          Payment Login
        </h2>
        <p className="mb-6 text-center">
          To Continue with payment enter the register email.
        </p>
        <div className="space-y-4">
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
            onClick={handleLoginSubmit}
            type="submit"
            className="w-full py-2 px-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            Continue
          </button>
        </div>
        {error && <p className="mt-4 text-red-600">{error}</p>}
      </div>
    </div>
  );
};

export default LoginPopup;
