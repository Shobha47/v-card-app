// src/components/SignUp.js

import React, { useState, useEffect } from "react";
import axios from "axios";
import api from "./api";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import "react-phone-number-input/style.css";
import Input from "react-phone-number-input/input";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

const SignUp = () => {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    phoneno: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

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

  const handlePhoneChange = (value) => {
    setFormData({
      ...formData,
      phoneno: value,
    });
  };

  // Validation function
  const validate = (values) => {
    const errors = {};

    if (!values.name) {
      errors.name = "Name is required";
    }

    if (!values.username) {
      errors.username = "Username is required";
    }

    if (!values.email) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      errors.email = "Invalid Email";
    }

    if (!values.phoneno) {
      errors.phoneno = "Phone number is required";
    } else if (!/^\d{10}$/.test(values.phoneno)) {
      errors.phoneno = "Invalid Phone Number";
    }

    if (!values.password) {
      errors.password = "Password is required";
    } else if (!/^(?=.*[A-Z])(?=.*\d).{8,}$/.test(values.password)) {
      errors.password =
        "Password must have at least 8 characters, one uppercase letter, and one number";
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const response = await api.post("http://localhost:3002/signup", formData);
      setSuccess(response.data.message);
      setFormData({
        name: "",
        username: "",
        email: "",
        phoneno: "",
        password: "",
      });
      setErrors({});
    } catch (err) {
      setError(err.response?.data?.error || "An error occurred");
    }
  };

  return (
    <div className="flex items-center justify-between min-h-screen bg-white blue">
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
        <h1 className="text-2xl font-bold text-gray-700 mb-4">Sign Up</h1>
        {error && (
          <div className="border p-2 rounded-md my-4 text-red-600 border-red-500 shadow-md error-shake">
            {error}
          </div>
        )}
        {success && <p className="text-green-500 mb-4">{success}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-600 font-semibold mb-1">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="input"
            />
            {errors.name && <p className="text-red-500 mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-gray-600 font-semibold mb-1">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="input"
            />
            {errors.username && (
              <p className="text-red-500 mt-1">{errors.username}</p>
            )}
          </div>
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
              Phone No.
            </label>
            <input
              type="text"
              name="phoneno"
              value={formData.phoneno}
              onChange={handleChange}
              className="input"
            />
            {errors.phoneno && (
              <p className="text-red-500 mt-1">{errors.phoneno}</p>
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
          <label className="block text-sm font-semibold text-gray-500">
            Your password must have at least 8 characters, include one uppercase
            letter, and one number.
          </label>
          <div className="flex flex-col justify-center items-center pb-4 pt-2">
            <button
              type="submit"
              className="w-full p-[6px] bg-blue-500 text-white font-semibold rounded-md hover:bg-blue-600"
            >
              Sign Up
            </button>
          </div>
          {/*<div className='flex justify-center items-center text-gray-500'>or</div>
                    <div className='flex justify-center items-center'>
                        <GoogleLogin
                            onSuccess={credentialResponse => {
                                console.log(credentialResponse)
                            }}
                            onError={() => {
                                console.log('Login Failed')
                            }}
                        />
                    </div>*/}
        </form>

        <label className="block text-gray-600 font-semibold pb-0 pt-2 relative">
          <span className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-300 to-transparent"></span>
          Already a User!
        </label>

        <a href="/signin">
          <button
            type="submit"
            className="w-full my-2 p-[6px] bg-blue-800 text-white font-semibold rounded-md hover:bg-blue-900"
          >
            Sign In
          </button>
        </a>
      </div>
    </div>
  );
};

export default SignUp;
