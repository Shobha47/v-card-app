import React, { useState } from "react";
import axios from "axios";

const PhoneVerificationModal = ({ userId, onClose, onVerified }) => {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const handleVerify = async () => {
    try {
      const response = await axios.post("http://localhost:3002/verify-phone", {
        userId,
        phoneCode: code,
      });
      alert(response.data.message); // Notify user of success
      onVerified(); // Callback to update parent component
      onClose(); // Close modal
    } catch (err) {
      setError(err.response?.data?.message || "Verification failed");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white p-6 rounded shadow-lg w-96">
        <h2 className="text-lg font-semibold mb-4">Verify Phone Number</h2>
        <p className="mb-2">Enter the verification code sent to your phone:</p>
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded mb-4"
        />
        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
        <div className="flex justify-between space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded text-gray-700"
          >
            Cancel
          </button>
          <button
            onClick={handleVerify}
            className="px-4 py-2 bg-blue-500 rounded text-white"
          >
            Verify
          </button>
        </div>
      </div>
    </div>
  );
};

export default PhoneVerificationModal;
