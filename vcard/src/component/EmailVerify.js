import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function EmailVerification() {
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [showAnimation, setShowAnimation] = useState(false);
  const navigate = useNavigate();

  // useEffect(() => {
  //   const verifyEmail = async () => {
  //     const urlParams = new URLSearchParams(window.location.search);
  //     const token = urlParams.get('token');

  //     if (!token) {
  //       setMessage('No verification token provided.');
  //       setIsLoading(false);
  //       return;
  //     }

  //     try {
  //       const response = await axios.get(`http://localhost:3002/admin-signup/verify-email?token=${token}`);
  //       const response = await axios.get(`http://localhost:3002/signup/verify-email?token=${token}`);
  //       setMessage(response.data.message);
  //       setShowAnimation(true); // Show animation on successful verification
  //     } catch (error) {
  //       setMessage('Verification failed. Please try again.');
  //     } finally {
  //       setIsLoading(false);

  //       // After showing the animation for a moment, navigate to the sign-in page
  //       setTimeout(() => {
  //         navigate('/signin');
  //       }, 5000); // 5 seconds for the animation to finish before redirecting
  //     }
  //   };

  //   verifyEmail();
  // }, [navigate]);

  useEffect(() => {
    const verifyEmail = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const token = urlParams.get('token');
  
      if (!token) {
        setMessage('No verification token provided.');
        setIsLoading(false);
        return;
      }
  
      try {
        let response;
  
        // First try admin verification
        try {
          response = await axios.get(`http://localhost:3002/admin-signup/verify-email?token=${token}`);
        } catch (adminError) {
          console.warn('Admin email verification failed, trying user verification...');
        }
  
        // If admin verification fails, try user verification
        if (!response) {
          response = await axios.get(`http://localhost:3002/signup/verify-email?token=${token}`);
        }
  
        // If response exists, set the message
        if (response) {
          setMessage(response.data.message);
          setShowAnimation(true); // Show animation on successful verification
          console.log("Email Verification Response Data". response.data.message);
        } else {
          setMessage('Verification failed. Please try again.');
        }
      } catch (error) {
        setMessage('Verification failed. Please try again.');
      } finally {
        setIsLoading(false);
  
        // After showing the animation for a moment, navigate to the sign-in page
        setTimeout(() => {
          navigate('/signin');
        }, 5000); // 5 seconds for the animation to finish before redirecting
      }
    };
  
    verifyEmail();
  }, [navigate]);
  

  return (
    <div className='flex flex-col justify-center items-center h-screen'>
      <h2 className="absolute top-[240px]">Email Verification</h2>
      {isLoading ? (
        <p>Loading...</p>
      ) : showAnimation ? (
        // Display the Lottie animation when verification is successful
        <dotlottie-player
          src="https://lottie.host/9106648f-0d3f-4bb7-b69a-014f7c053574/jjYCtx68V3.json"
          background="transparent"
          speed="1"
          style={{ width: '300px', height: '300px' }}
          autoplay
        ></dotlottie-player>
      ) : (
        <p>{message}</p>
      )}
    </div>
  );
}

export default EmailVerification;
