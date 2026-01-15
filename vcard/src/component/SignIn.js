// src/components/SignUp.js

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import api from "./api";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

const SignIn = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [user, setUser] = useState(null);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Check if the user is authenticated when the component mounts
  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (token) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validate = (values) => {
    const errors = {};

    if (!values.email) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      errors.email = "Invalid email format";
    }

    if (!values.password) {
      errors.password = "Password is required";
    } else if (values.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    return errors;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true); // Start loading

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      // Convert validationErrors object to a string or a suitable format
      setError(Object.values(validationErrors).join(", "));
      setLoading(false); // Stop loading if validation fails
      return;
    }

    try {
      const response = await api.post("/signin", formData);
      setSuccess(response.data.message);
      sessionStorage.setItem("token", response.data.token);
      //localStorage.setItem('token', response.data.token);
      setUser(response.data);
      setFormData({
        email: "",
        password: "",
      });
      console.log("Admin Information", response.data);

      if (response.data.userDataInfo.role === "user") {
        setErrors({});
        navigate("/dashboard");
      }

      if (response.data.userDataInfo.role === "admin") {
        setErrors({});
        navigate("/admin-dashboard");
      }

      console.log("Admin data", response.data);
    } catch (error) {
      if (error.response && error.response.data) {
        // Accessing the error message from the response
        if (error.response.data.message === "Make Payments First!") {
          navigate("/pricing");
        } else {
          setError(error.response.data.message);
        }
      } else {
        // General fallback in case response or data is undefined
        setError("An unexpected error occurred. Please try again.");
      }
      console.log("Error In ValidateUser", error);
    } finally {
      setLoading(false); // Always stop loading after the process
    }
  };

  const handleNav = () => {
    navigate("/forgot-pass");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      // Convert validationErrors object to a string or a suitable format
      setError(Object.values(validationErrors).join(", "));
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:3002/signin/checkUser",
        formData
      );
      setSuccess(response.data.message);
      setUser(response.data);
      setFormData({
        email: "",
        password: "",
      });
      setErrors({});
    } catch (err) {
      console.error("Error response:", err.response);
      setError(err.response?.data?.message || "An error occurred");
    }
  };

  console.log("User Info", user);
  console.log("Token", sessionStorage.getItem("token"));

  return (
    <div className="flex flex-row-reverse items-center justify-between min-h-screen bg-white blue">
      <div className="relative md:block hidden w-full h-screen">
        <div className="flex flex-col justify-center h-full items-center bg-gradient-to-b from-yellow-200 via-yellow-400 to-yellow-600">
          <h2 className="text-3xl tracking-wider font-extrabold text-gray-50">
            V Card
          </h2>
          <p className="text-lg font-medium text-gray-100 tracking-wider">
            The best Business Card
          </p>
        </div>
      </div>
      <div className="w-full max-w-lg px-16 h-max bg-white">
        <h1 className="text-2xl font-bold text-gray-700 mb-4">Login</h1>
        {error && (
          <div className="border p-2 rounded-md my-4 text-red-600 border-red-500 shadow-md error-shake">
            {error}
          </div>
        )}
        {success && <p className="text-green-500 mb-4">{success}</p>}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-gray-600 font-semibold mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="input"
            />
            {errors.email && (
              <p className="text-red-500 mt-1">{errors.email}</p>
            )}
          </div>
          <div>
            <label className="block text-gray-600 font-semibold mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="input pr-12" // Add padding-right for spacing
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute top-1/2 right-4 transform -translate-y-1/2 text-gray-600 button-custom"
              >
                {showPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-500 mt-1">{errors.password}</p>
            )}
          </div>

          <div className="">
            <button
              type="submit"
              className={`loadingButton w-full py-2 mt-2 p-[6px] bg-blue-500 text-white font-semibold rounded-md hover:bg-blue-600 ${
                loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
              disabled={loading} // Disable button when loading
            >
              {" "}
              {loading ? (
                <svg
                  aria-hidden="true"
                  role="status"
                  class="inline w-4 h-4 mr-3 text-white animate-spin"
                  viewBox="0 0 100 101"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                    fill="#E5E7EB"
                  ></path>
                  <path
                    d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                    fill="currentColor"
                  ></path>
                </svg>
              ) : (
                ""
              )}
              {loading ? "Signing In..." : "Sign In"} {/* Dynamic text */}
            </button>
          </div>
        </form>
        <div className="input-aside">
          <button
            onClick={handleNav}
            className="block text-blue-600 font-semibold mb-1 py-3 hover:text-blue-800 px-0"
          >
            Forgot password ?
          </button>
        </div>

        <label className="block text-gray-600 font-semibold pb-0 pt-2 relative">
          <span className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-300 to-transparent"></span>
          New User!
        </label>

        <a href="/">
          <button
            type="submit"
            className="w-full my-2 p-[6px] bg-blue-800 text-white font-semibold rounded-md hover:bg-blue-900"
          >
            Sign Up
          </button>
        </a>
      </div>
    </div>
  );
};

export default SignIn;
