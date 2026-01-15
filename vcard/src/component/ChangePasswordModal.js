import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";

function ChangePassword({ isOpen, onClose, onSubmit, email }) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Validation function
  const validate = (password) => {
    if (!password) {
      return "Password is required";
    } else if (!/^(?=.*[A-Z])(?=.*\d).{8,}$/.test(password)) {
      return "Password must have at least 8 characters, one uppercase letter, and one number";
    }
    return ""; // No errors
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errorMessage = validate(password); // Now returns a string
    if (errorMessage) {
      setError(errorMessage); // ✅ Correct — Now setError receives a string
      return;
    }

    // const urlParams = new URLSearchParams(window.location.search);
    // const token = urlParams.get("token");
    // const email = urlParams.get("email");

    console.log("EMAIL IN CHANGE PASSWORD", email);

    try {
      const response = await axios.post(
        "http://localhost:3002/newPassword/change-password",
        {
          email: email,
          newPassword: password,
          confirmPassword: confirmPassword,
          currentPassword: currentPassword,
        }
      );
      setMessage(response.data.message);
      setError("");

      setTimeout(() => {
        onClose();
      }, 5000);
    } catch (error) {
      const errorMsg =
        error.response?.data?.error || "Error resetting password.";
      setError(errorMsg);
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
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="flex items-center justify-center rounded-lg bg-gray-100 mx-6">
        <div className="w-full max-w-md p-8 bg-white shadow-md rounded-lg">
          <h2 className="text-2xl font-bold mb-1 text-center">
            <span
              className="inline-block float-start cursor-pointer"
              onClick={onClose}
            >
              <KeyboardBackspaceIcon />
            </span>
            Change Password
          </h2>
          <p className="mb-6 text-center">
            To Change pasword enter the new password.
          </p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-gray-700"
              >
                Current Password
              </label>
              <input
                type="password"
                id="currentPassword"
                name="currentPassword"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
                className="input"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-gray-700"
              >
                New Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="input"
              />
            </div>
            <label className="block text-sm font-semibold text-gray-500">
              Your password must have at least 8 characters, include one
              uppercase letter, and one number.
            </label>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-gray-700"
              >
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="input"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 px-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              Reset Password
            </button>
          </form>
          {message && <p className="mt-4 text-green-600">{message}</p>}
          {error && <p className="mt-4 text-red-600">{error}</p>}
        </div>
      </div>
    </div>
  );
}

export default ChangePassword;
