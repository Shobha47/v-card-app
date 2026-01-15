import React, { useState } from "react";
import { useEffect, useRef } from 'react';
import { useNavigate } from "react-router-dom";
import Axios from 'axios';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';

const RenderRazorpay = ({ amount, currency, orderId, keyId }) => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [razorpayResp, setRazorPayResp] = useState(false);

  const handlePayment = async () => {
    
    // const option = {
    //   key: keyId,
    //   amount: amount,
    //   currency: currency,
    //   order_id: orderId,
    //   handler: function (response) {
    //     alert(`Payment successful: ${response.razorpay_payment_id}`);
    //   },
    //   theme: {
    //     color: "#3399cc",
    //   },
    // };

    //const order = await response.json();

    // Load Razorpay SDK dynamically
    // const isRazorpayLoaded = await loadRazorpayScript("https://checkout.razorpay.com/v1/checkout.js");

    // if (!isRazorpayLoaded) {
    //   alert("Failed to load Razorpay SDK. Please check your internet connection.");
    //   return;
    // }

      // Open Razorpay Checkout
      const options = {
        key: keyId, // Razorpay Key ID from the backend
        amount: amount, // Amount in currency subunits (e.g., paise for INR)
        currency: currency, 
        name: 'V-Card', // Company or product name
        description: 'Test Transaction', // A description for this transaction
        order_id: orderId, // Order ID created on the backend
        handler: async function (paymentResponse) {

          // const token = sessionStorage.getItem('token'); // Assuming the token is stored in sessionStorage
          //   if (!token) {
          //       setError('No token found. Please log in, Error in payment status.');
          //       return navigate('/forgot-pass');
          //   }

          // After payment success, call backend to update payment status
        const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = paymentResponse;

        console.log("Payment Response", paymentResponse);

        if(paymentResponse.length !== 0) {
          setRazorPayResp(true);
        }

        try {
          const res = await Axios.post(`http://localhost:3002/payment/${razorpay_payment_id}`, 
            { 
              razorpay_order_id: razorpay_order_id, 
              razorpay_signature: razorpay_signature 
            });

          if (res.status === 200) {
            alert(`Payment successful! Payment ID: ${razorpay_payment_id}`);
            navigate('/payment-success');
            console.log('Payment info:', res.data);
          }

          console.log('Payment verification response:', res.data);
          
          
        } catch (error) {
          console.error('Error updating payment status:', error);
        } 
        },
        prefill: {
          name: 'Your Name',
          email: 'Your Gmail',
          contact: 'contact no.'
        },
        theme: {
          color: '1E88E5' // Customizable color
        },
        method: {
          card: true,
          netbanking: true,
          upi: true, // Ensure UPI is enabled
          wallet: true, 
          paylater: false
        },
        upi: {
          vpa: true,
          flow: 'collect',
          qr: true, // Enable UPI QR code
        }
      };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };



  const handleCanclePayment = () => {
    navigate('/pricing');
  }

  return (
    
<div className="p-5 bg-gray-200 h-screen flex flex-col justify-center items-center">
      <div className="max-w-3xl mx-auto max-h-max bg-white shadow-lg rounded-lg overflow-hidden">
      {razorpayResp === true && 
      <Box sx={{ width: '100%' }}>
        <LinearProgress />
      </Box>}
        <div className="p-6">
          <div className="flex items-center mb-5">
            <span className="flex items-center">
              <span className="far fa-check-square pr-2"></span>
              <b>ELIGIBLE</b> |
            </span>
            <span className="pl-2">Pay</span>
          </div>
          <h4 className="text-green-500 text-2xl">₹{amount}</h4>
          <h4 className="text-lg">Diabetes Pump & Supplies</h4>
          <div className="bg-gray-100 rounded p-2 flex justify-between">
            <div>Aetna-Open Access</div>
            <div>OAP</div>
          </div>
          <hr className="my-4" />
          <div>
            <p>
              This is an estimate for the portion of your order (not covered by insurance) due today. Once insurance finalizes their review, refunds and/or balances will reconcile automatically.
            </p>
            <button onClick={handlePayment} className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-500">
              Proceed to payment
            </button>
          </div>
        </div>
        <div className="bg-gray-100 p-6">
          <div className="flex justify-end">
            <h6>
              <a href="/pricing" onClick={handleCanclePayment} className="text-blue-500 hover:underline">Cancel and return to website</a>
            </h6>
          </div>
          <h4 className="mb-4">Order Recap</h4>
          <hr />
            <div className="flex justify-between py-3">
              <span><b>Insurance Responsibility</b></span>
              <span><b>₹71.76</b></span>
            </div>
          <hr />
          <div className="flex justify-between py-3">
            <span><b>Total</b></span>
            <span><b className="text-green-500">₹{amount}</b></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RenderRazorpay;
