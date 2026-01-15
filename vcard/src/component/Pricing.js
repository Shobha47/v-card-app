import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import RenderRazorpay from "./RenderRazorpay"; // Correct path
import LoginPopup from "./LoginPopUp";
import PermIdentityIcon from "@mui/icons-material/PermIdentity";

function Pricing() {
  const [displayRazorpay, setDisplayRazorpay] = useState(false);
  const [orderDetails, setOrderDetails] = useState({
    orderId: null,
    currency: null,
    amount: null,
  });
  const [error, setError] = useState("");
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const [razorpayKey, setRazorpayKey] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRazorpayKey = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/get-razorpay-key"
        ); // Use the correct port
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.data();
        setRazorpayKey(response); // Set the key in state
        console.log("DATA", data);
      } catch (error) {
        console.log("Error fetching Razorpay key:", error);
      }
    };

    fetchRazorpayKey();
  }, []);

  const handleLogin = async (email) => {
    if (!email) {
      setError("Please login with Email.");
      return;
    }

    try {
      console.log(`Logged in with Email: ${email}`);
      // After login, trigger the order creation
      await handleCreateOrder(100, "INR", email);
    } catch (error) {
      // Pass the error message back to the LoginPopup
      console.error(error.message);
      setError(error.message); // Set the error message in state
    }
  };

  console.log(error);

  const handleCreateOrder = async (amount, currency, email) => {
    if (!email) {
      setError("Please login with Email.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3002/payment/order", {
        amount: amount, // Convert amount to lowest unit (e.g., cents/paise)
        currency,
        email,
      });

      // Handle the successful order creation
      if (response && response.data.order_id) {
        setOrderDetails({
          amount: response.data.amount,
          orderId: response.data.order_id,
          currency: response.data.currency,
        });
        setDisplayRazorpay(true);
      }
      console.log("Order created successfully:", response.data);
    } catch (error) {
      // Handle Axios errors
      if (error.response) {
        // Server responded with an error status
        if (error.response.status === 404) {
          setError("User not found. Please check your email.");
        } else if (
          error.response.status === 403 &&
          error.response.data.message === "Payment Already Done!"
        ) {
          setError("Payment Already Done! Sign in to your Dashboard.");
          //return navigate('/signin');
        } else if (
          error.response.status === 403 &&
          error.response.data.message === "Subscription still active!"
        ) {
          setError("Subscription still active!");
        } else if (
          error.response.status === 400 &&
          error.response.data.message === "Order already exists for this user."
        ) {
          setError("An order already exists for this user.");
        } else {
          setError("Not able to create order. Please try again!");
          console.log(error);
        }
      } else if (error.request) {
        // Request was made but no response received
        setError("No response from server. Please try again later.");
      } else {
        // Other unexpected errors
        setError("An unexpected error occurred. Please try again.");
      }
      console.error("Error creating order:", error.message);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  console.log("ORDER DETAILS", orderDetails);
  console.log("RazorpayKey", razorpayKey);

  //const razorpayKey = 'rzp_test_13yGHUm7CVVJHf'; // Razorpay Key ID

  return (
    <div>
      <div class="blue bg-white dark:bg-gray-900">
        {!displayRazorpay && (
          <div class="flex flex-col justify-center items-center px-6 lg:py-24 mx-auto my-[77px]">
            {error && (
              <div className="border p-2 rounded-md my-2 text-red-600 border-red-500 shadow-md error-shake">
                {error}
              </div>
            )}
            <div class="xl:items-start xl:-mx-8 xl:flex flex-col">
              <div class="flex flex-col items-center xl:items-start xl:mx-8">
                <p class="mt-4 font-medium text-gray-500 dark:text-gray-300 uppercase">
                  Choose A Subscription
                </p>
                <h1 class="text-2xl font-medium text-gray-800 capitalize lg:text-3xl dark:text-white">
                  Our Pricing Plan
                </h1>

                {/*<div class="mt-4">
                                <span class="inline-block w-40 h-1 bg-blue-500 rounded-full"></span>
                                <span class="inline-block w-3 h-1 mx-1 bg-blue-500 rounded-full"></span>
                                <span class="inline-block w-1 h-1 bg-blue-500 rounded-full"></span>
                            </div>*/}

                <p class="mt-0 md:mx-12 lg:mx-0 font-medium text-gray-500 dark:text-gray-300">
                  Amet minim mollit non deserunt ullamco est sit aliqua dolor do
                  amet sint. Velit officia consequat duis enim velit mollit.
                </p>

                <a
                  href="#"
                  class="flex items-center mt-4 mb-12 -mx-1 text-sm text-gray-700 capitalize dark:text-blue-400 hover:underline hover:text-blue-600 dark:hover:text-blue-500"
                >
                  <span class="mx-1">read more</span>
                  <svg
                    class="w-4 h-4 mx-1 rtl:-scale-x-100"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                      clip-rule="evenodd"
                    ></path>
                  </svg>
                </a>
              </div>

              <div class="flex justify-center items-center xl:mx-8">
                <div class="mt-8 space-y-8 md:-mx-4 md:flex md:items-center md:justify-center md:space-y-0 xl:mt-0">
                  <div class="mx-auto border rounded-lg md:mx-4 dark:border-gray-700 flex lg:flex-row flex-col">
                    <div class="p-6">
                      <h1 class="text-xl font-medium text-gray-700 capitalize lg:text-2xl dark:text-white">
                        Essential
                      </h1>

                      <p class="mt-4 text-gray-500 dark:text-gray-300">
                        Lorem ipsum dolor sit amet consectetur, adipisicing
                        elit. Nostrum quam voluptatibus
                      </p>

                      <h2 class="mt-4 text-2xl font-semibold text-gray-700 sm:text-3xl dark:text-gray-300">
                        $3.00{" "}
                        <span class="text-base font-medium">/lifetime</span>
                      </h2>

                      <p class="mt-1 text-gray-500 dark:text-gray-300">
                        One Time Payment
                      </p>

                      <button
                        onClick={() => setShowLoginPopup(true)}
                        class="w-full px-4 py-2 mt-6 tracking-wide text-white capitalize transition-colors duration-300 transform bg-gradient-to-tr from-blue-600 to-[#00BCD4] shadow-blue-500/40 rounded-md focus:outline-none focus:bg-blue-500 focus:ring focus:ring-blue-300 focus:ring-opacity-80"
                      >
                        Start Now
                      </button>
                    </div>

                    {/* Show Login Popup when `showLoginPopup` is true */}
                    {showLoginPopup && (
                      <LoginPopup
                        onClose={() => setShowLoginPopup(false)}
                        onLogin={handleLogin}
                      />
                    )}

                    <hr class="border-gray-200 dark:border-gray-700" />

                    <div className="flex md:flex-row flex-col justify-center items-center">
                      <div class="p-6">
                        <div class="mt-8 space-y-4">
                          <div class="flex items-center">
                            <div
                              className="p-1 rounded-full"
                              style={{
                                border: "3px solid transparent",
                                backgroundImage:
                                  "linear-gradient(45deg, #1E88E5, #00BCD4) ",
                                backgroundOrigin: "border-box",
                                color: "#FFFFFF",
                              }}
                            >
                              <PermIdentityIcon />
                            </div>

                            <span class="mx-4 text-gray-700 dark:text-gray-300">
                              All Unlimited links
                            </span>
                          </div>

                          <div class="flex items-center py-6">
                            <div
                              className="p-1 rounded-full"
                              style={{
                                border: "3px solid transparent",
                                backgroundImage:
                                  "linear-gradient(45deg, #1E88E5, #00BCD4) ",
                                backgroundOrigin: "border-box",
                                color: "#FFFFFF",
                              }}
                            >
                              <PermIdentityIcon />
                            </div>

                            <span class="mx-4 text-gray-700 dark:text-gray-300">
                              Own analytics platform
                            </span>
                          </div>

                          <div class="flex items-center">
                            <div
                              className="p-1 rounded-full"
                              style={{
                                border: "3px solid transparent",
                                backgroundImage:
                                  "linear-gradient(45deg, #1E88E5, #00BCD4) ",
                                backgroundOrigin: "border-box",
                                color: "#FFFFFF",
                              }}
                            >
                              <PermIdentityIcon />
                            </div>

                            <span class="mx-4 text-gray-700 dark:text-gray-300">
                              Single users
                            </span>
                          </div>
                        </div>
                      </div>

                      <div class="p-6">
                        <div class="mt-8 space-y-4">
                          <div class="flex items-center">
                            <div
                              className="p-1 rounded-full"
                              style={{
                                border: "3px solid transparent",
                                backgroundImage:
                                  "linear-gradient(45deg, #1E88E5, #00BCD4) ",
                                backgroundOrigin: "border-box",
                                color: "#FFFFFF",
                              }}
                            >
                              <PermIdentityIcon />
                            </div>

                            <span class="mx-4 text-gray-700 dark:text-gray-300">
                              All Unlimited links
                            </span>
                          </div>

                          <div class="flex items-center py-6">
                            <div
                              className="p-1 rounded-full"
                              style={{
                                border: "3px solid transparent",
                                backgroundImage:
                                  "linear-gradient(45deg, #1E88E5, #00BCD4) ",
                                backgroundOrigin: "border-box",
                                color: "#FFFFFF",
                              }}
                            >
                              <PermIdentityIcon />
                            </div>

                            <span class="mx-4 text-gray-700 dark:text-gray-300">
                              Own analytics platform
                            </span>
                          </div>

                          <div class="flex items-center">
                            <div
                              className="p-1 rounded-full"
                              style={{
                                border: "3px solid transparent",
                                backgroundImage:
                                  "linear-gradient(45deg, #1E88E5, #00BCD4) ",
                                backgroundOrigin: "border-box",
                                color: "#FFFFFF",
                              }}
                            >
                              <PermIdentityIcon />
                            </div>
                            <span class="mx-4 text-gray-700 dark:text-gray-300">
                              Single users
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        {displayRazorpay && (
          <RenderRazorpay
            amount={orderDetails.amount}
            currency={orderDetails.currency}
            orderId={orderDetails.orderId}
            keyId={razorpayKey}
            keySecret={process.env.REACT_APP_RAZORPAY_KEY_SECRET}
          />
        )}
      </div>
    </div>
  );
}

export default Pricing;
