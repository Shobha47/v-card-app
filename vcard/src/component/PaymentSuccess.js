import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle } from 'react-icons/fa'; // For success icon

function PaymentSuccess () {
  const navigate = useNavigate();

  // Handler for navigating to the dashboard or homepage
  const handleGoHome = () => {

      navigate('/signin'); // Navigate to homepage

  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
      <div className="flex flex-col items-center text-center space-y-4"> {/* Adjusted centering and spacing */}
        <dotlottie-player 
          src="https://lottie.host/2043da3d-21ea-4f3b-8e66-b0095c23c8df/Crsa9KkWHe.json"
          background="transparent"
          speed="1"
          style={{ width: '350px', height: '200px' }}
          autoplay
        ></dotlottie-player>
        <p className="text-blue-500 text-lg font-semibold">Payment Successful</p> {/* Reduced gap */}
        <button
          onClick={handleGoHome}
          className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition mt-2"
        >
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccess;
