import React, { useState, useEffect } from "react";
import api from "./api";
import AddIcon from "@mui/icons-material/Add";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

function BusinessCardModel({ isOpen, onClose, onSubmit, adminId }) {
  const [formData, setFormData] = useState({
    username: "",
    name: "",
    email: "",
    phoneno: "",
    introduction: "",
    designation: "",
    department: "",
    vaccinated: false,
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setFormData({
        username: "",
        name: "",
        email: "",
        phoneno: "",
        introduction: "",
        designation: "",
        department: "",
        vaccinated: false,
      });
      setError("");
      setSuccess("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.username ||
      !formData.name ||
      !formData.email ||
      !formData.phoneno ||
      !formData.designation ||
      !formData.department ||
      !formData.introduction
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      // Ensure vaccinated is a boolean (true or false)
      const updatedFormData = {
        ...formData,
        vaccinated: formData.vaccinated ?? false, // Default to false if not set
      };

      const response = await api.post("/businesscard/create", {
        adminId: adminId,
        ...updatedFormData,
      });
      setError("");
      setSuccess(
        response.data.message || "Business Card created successfully!"
      );
      setFormData({
        username: "",
        name: "",
        email: "",
        phoneno: "",
        introduction: "",
        designation: "",
        department: "",
      });

      // Close modal after success
      setTimeout(() => {
        onClose(); // ✅ Close modal after success
      }, 1000);
    } catch (error) {
      setError(
        error.response?.data?.error || "Failed to submit Business Card."
      );
    }
  };

  const handleCancleError = () => {
    setError("");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-2xl p-8 w-full mx-6 md:mx-44 xl:mx-96 max-h-[90vh] my-10 overflow-auto flex flex-col relative transform transition-all duration-300 ease-in-out">
        <div>
          <div class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
            <label className="flex items-center text-gray-700 font-semibold gap-2 pb-0">
              Create Business Card
              <AddIcon />
            </label>
          </div>
        </div>

        {/* Error Message Container - Keeps space even when empty */}
        {error && (
          <div className="h-12 mt-4">
            <div className="flex justify-between error-shake border p-3 rounded-md text-red-600 border-red-500 shadow-md bg-red-50">
              {error}{" "}
              <CloseRoundedIcon
                onClick={handleCancleError}
                className="cursor-pointer"
              />
            </div>
          </div>
        )}

        {success && (
          <div className="h-12 mt-4">
            <div className="flex justify-between error-shake border p-3 rounded-md text-green-600 border-green-500 shadow-md bg-green-50">
              {success}{" "}
              <CloseRoundedIcon
                onClick={handleCancleError}
                className="cursor-pointer"
              />
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex-grow mt-4">
          <div className="space-y-8 ml-2">
            {/* Username and Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-[14px]">
              <div className="flex flex-col">
                <label className="tracking-normal font-sans text-[16px] pb-0 font-bold leading-snug text-blue-gray-900">
                  Username
                </label>
                <input
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  className="input bg-gray-100 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                  placeholder="Your username"
                />
              </div>
              <div className="flex flex-col">
                <label className="tracking-normal font-sans text-[16px] pb-0 font-bold leading-snug text-blue-gray-900">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="input bg-gray-100 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                  placeholder="Your name"
                />
              </div>
            </div>

            {/* Email and Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex flex-col">
                <label className="tracking-normal font-sans text-[16px] pb-0 font-bold leading-snug text-blue-gray-900">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="input bg-gray-100 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                  placeholder="Your email"
                />
              </div>
              <div className="flex flex-col">
                <label className="tracking-normal font-sans text-[16px] pb-0 font-bold leading-snug text-blue-gray-900">
                  Phone No.
                </label>
                <input
                  type="number"
                  name="phoneno"
                  value={formData.phoneno}
                  onChange={handleInputChange}
                  className="input bg-gray-100 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                  placeholder="Your phone number"
                />
              </div>
            </div>

            {/* Introduction and Designation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex flex-col">
                <label className="tracking-normal font-sans text-[16px] pb-0 font-bold leading-snug text-blue-gray-900">
                  Introduction
                </label>
                <input
                  type="text"
                  name="introduction"
                  value={formData.introduction}
                  onChange={handleInputChange}
                  className="input bg-gray-100 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                  placeholder="Short introduction"
                />
              </div>
              <div className="flex flex-col">
                <label className="tracking-normal font-sans text-[16px] pb-0 font-bold leading-snug text-blue-gray-900">
                  Designation
                </label>
                <input
                  type="text"
                  name="designation"
                  value={formData.designation}
                  onChange={handleInputChange}
                  className="input bg-gray-100 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                  placeholder="Your designation"
                />
              </div>
            </div>

            {/* Department */}
            <div className="flex flex-col">
              <label className="tracking-normal font-sans text-[16px] pb-0 font-bold leading-snug text-blue-gray-900">
                Department
              </label>
              <input
                type="text"
                name="department"
                value={formData.department}
                onChange={handleInputChange}
                className="input bg-gray-100 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                placeholder="Your department"
              />
            </div>

            <div className="flex flex-col mt-4">
              <label className="tracking-normal font-sans text-[16px] pb-0 font-bold leading-snug text-blue-gray-900">
                Vaccinated ?
              </label>
              <div class="radio-container mt-2">
                <div>
                  <input
                    type="radio"
                    name="vaccinated"
                    value="true"
                    id="yes"
                    checked={formData.vaccinated === true}
                    onChange={() =>
                      setFormData((prevData) => ({
                        ...prevData,
                        vaccinated: true,
                      }))
                    }
                  />
                  <label for="yes">
                    <div class="custom-radio"></div>
                    <span>Yes</span>
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    name="vaccinated"
                    value="false"
                    id="no"
                    checked={formData.vaccinated === false}
                    onChange={() =>
                      setFormData((prevData) => ({
                        ...prevData,
                        vaccinated: false,
                      }))
                    }
                  />
                  <label for="no">
                    <div class="custom-radio"></div>
                    <span>No</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </form>

        {/* Button Container - Stays at the Bottom */}
        <div className="block bottom-0 bg-white pt-6 border-gray-200 mt-8 relative">
          <span className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-300 to-transparent"></span>
          <div className="flex justify-end gap-4">
            <button
              className="bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105"
              type="submit"
              onClick={handleSubmit}
            >
              Save
            </button>
            <button
              className="bg-gradient-to-tr from-red-600 to-red-400 text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BusinessCardModel;
