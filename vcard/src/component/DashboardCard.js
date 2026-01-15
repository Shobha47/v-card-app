import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import AboutMe from "./AboutMe";
import api from "./api";
import { FileUpload } from "./FileUpload";

function Admin() {
  const [userData, setUserData] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [model, setModel] = useState(null);
  const [dashboardContent, setDashboardContent] = useState(true);
  const [contactperc, setContactPerc] = useState(null);
  const [noteCount, setNoteCount] = useState(0);
  const [abouteMe, setAboutMe] = useState(null);
  const token = sessionStorage.getItem("token"); // Assuming the token is stored in sessionStorage

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = sessionStorage.getItem("token"); // Assuming the token is stored in sessionStorage
        if (!token) {
          setError("No token found. Please log in.");
          return navigate("/signin");
        }

        const response = await api.get("/user"); // Using the custom Axios instance

        setUserData(response.data);
        setContactPerc(parseInt(response.data.contactPercent));
      } catch (error) {
        console.error("Error in fetching user data:", error);
        setError("Failed to load user data.");

        if (error.response && error.response.status === 401) {
          sessionStorage.removeItem("token");
          navigate("/signin");
        }
      }
    };

    fetchUserData();
  }, []);

  console.log("DATA", userData);
  // Null check before accessing userData.id
  const userId = userData ? userData.user.id : null;

  console.log("User Data", userData);
  console.log("User Id", userId);

  // Fetch AboutMe data after userId is set
  useEffect(() => {
    if (!userId) return; // Wait until userId is available

    const fetchAboutData = async () => {
      try {
        const token = sessionStorage.getItem("token");
        if (!token) {
          setError("No Token Found");
          navigate("/signin");
          return;
        }

        const response = await api.get(`/aboutme/${userId}`); // Using the custom API instance

        setAboutMe(response.data);
      } catch (error) {
        //setError("Error in Fetching AboutMe Data");
        console.log("Error in AboutMe Data", error);
      }
    };

    fetchAboutData();
  }, [userId]);

  const aboutMeId = abouteMe ? abouteMe.id : null;
  console.log("About me Id", aboutMeId);

  useEffect(() => {
    if (model) {
      setDashboardContent(false);
    }
  }, [model, navigate]);

  // if (error) {
  //     return <div>Error: {error}</div>;
  // }

  // if (!userData) {
  //     return <div>
  //                 <div class="preloader">

  //                     <div class="centrize full-width">

  //                         <div class="vertical-center">

  //                             <div class="spinner">

  //                                 <div class="double-bounce1"></div>

  //                                 <div class="double-bounce2"></div>

  //                             </div>

  //                         </div>

  //                     </div>

  //                 </div>
  //             </div>;
  // }

  const handleCard = (data) => {
    if (data === "aboutme") {
      navigate("/about");
    } else if (data === "service") {
      navigate("/service");
    } else if (data === "payment") {
      navigate("/payment");
    } else if (data === "contact") {
      navigate("/contact");
    } else if (data === "vcf") {
      navigate("/vcf");
    } else if (data === "settings") {
      navigate("/settings");
    } else if (data === "pfp") {
      navigate("/profile");
    } else {
    }
    console.log("data", data);
  };

  console.log("Model", model);

  return (
    <div className="blue">
      <div class="min-h-screen bg-gray-100">
        <div class="p-4">
          <div class="mt-6">
            <div class="mb-12 grid gap-y-10 gap-x-6 md:grid-cols-2 xl:grid-cols-2">
              <div
                id="aboutme"
                onClick={() => handleCard("aboutme")}
                class="card relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 transform cursor-pointer"
              >
                <div class="bg-clip-border mx-4 md:rounded-xl rounded-lg overflow-hidden bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-blue-500/40 absolute -mt-4 grid h-12 w-12 md:h-16 md:w-16 place-items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    class="md:w-6 md:h-6 w-4 h-4 text-white"
                  >
                    <path d="M6.25 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM3.25 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM19.75 7.5a.75.75 0 00-1.5 0v2.25H16a.75.75 0 000 1.5h2.25v2.25a.75.75 0 001.5 0v-2.25H22a.75.75 0 000-1.5h-2.25V7.5z"></path>
                  </svg>
                </div>

                <div class="p-4 text-right">
                  <p class="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
                    About
                  </p>
                  <h4 class="block antialiased tracking-normal font-sans text-md md:text-2xl font-bold leading-snug text-blue-gray-900">
                    <span class="bg-clip-text text-lg text-transparent bg-blue-950">
                      About Me
                    </span>
                  </h4>
                </div>

                <div class="p-4 text-left">
                  <p class="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
                    Name
                  </p>
                  <h4 class="block antialiased tracking-normal font-sans text-lg font-bold leading-snug text-blue-gray-900">
                    {userData?.user?.name || "Loading.."}
                  </h4>
                </div>

                <div class="border-t border-gray-200 p-4">
                  <label
                    class="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600 w-max"
                    onMouseDown={(e) => e.stopPropagation()}
                  >
                    <strong class="text-green-500">+5%</strong> &nbsp;Completed
                  </label>
                </div>
              </div>

              <div
                id="service"
                onClick={() => handleCard("service")}
                class="card relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 transform cursor-pointer"
              >
                <div class="bg-clip-border mx-4 md:rounded-xl rounded-lg overflow-hidden bg-gradient-to-tr from-pink-600 to-pink-400 text-white shadow-pink-500/40 absolute -mt-4 grid h-12 w-12 md:h-16 md:w-16 place-items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    class="md:w-6 md:h-6 w-4 h-4 text-white"
                  >
                    <path d="M6.25 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM3.25 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM19.75 7.5a.75.75 0 00-1.5 0v2.25H16a.75.75 0 000 1.5h2.25v2.25a.75.75 0 001.5 0v-2.25H22a.75.75 0 000-1.5h-2.25V7.5z"></path>
                  </svg>
                </div>

                <div class="p-4 text-right">
                  <p class="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
                    Service
                  </p>
                  <h4 class="block antialiased tracking-normal font-sans text-md md:text-2xl font-bold leading-snug text-blue-gray-900">
                    <span class="bg-clip-text text-lg text-transparent bg-blue-950">
                      About the Company
                    </span>
                  </h4>
                </div>

                <div class="p-4 text-left">
                  <p class="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
                    Info
                  </p>
                  <h4 class="block antialiased tracking-normal font-sans text-lg font-bold leading-snug text-blue-gray-900">
                    Profile
                  </h4>
                </div>

                <div class="border-t border-gray-200 p-4">
                  <label
                    class="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600 w-max"
                    onMouseDown={(e) => e.stopPropagation()}
                  >
                    <strong class="text-green-500">+5%</strong> &nbsp;Completed
                  </label>
                </div>
              </div>

              <div
                id="payment"
                onClick={() => handleCard("payment")}
                class="card relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 transform cursor-pointer"
              >
                <div class="bg-clip-border mx-4 md:rounded-xl rounded-lg overflow-hidden bg-gradient-to-tr from-green-600 to-green-400 text-white shadow-green-500/40 absolute -mt-4 grid h-12 w-12 md:h-16 md:w-16 place-items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    class="md:w-6 md:h-6 w-4 h-4 text-white"
                  >
                    <path d="M6.25 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM3.25 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM19.75 7.5a.75.75 0 00-1.5 0v2.25H16a.75.75 0 000 1.5h2.25v2.25a.75.75 0 001.5 0v-2.25H22a.75.75 0 000-1.5h-2.25V7.5z"></path>
                  </svg>
                </div>

                <div class="p-4 text-right">
                  <p class="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
                    QR Code
                  </p>
                  <h4 class="block antialiased tracking-normal font-sans text-md md:text-2xl font-bold leading-snug text-blue-gray-900">
                    <span class="bg-clip-text text-lg text-transparent bg-blue-950">
                      QR Code Details
                    </span>
                  </h4>
                </div>

                <div class="p-4 text-left">
                  <p class="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
                    Info
                  </p>
                  <h4 class="block antialiased tracking-normal font-sans text-lg font-bold leading-snug text-blue-gray-900">
                    Payment
                  </h4>
                </div>

                <div class="border-t border-gray-200 p-4">
                  <label
                    class="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600 w-max"
                    onMouseDown={(e) => e.stopPropagation()}
                  >
                    <strong class="text-green-500">+5%</strong> &nbsp;Completed
                  </label>
                </div>
              </div>

              <div
                id="contact"
                onClick={() => handleCard("contact")}
                class="card relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 transform cursor-pointer"
              >
                <div class="bg-clip-border mx-4 md:rounded-xl rounded-lg overflow-hidden bg-gradient-to-tr from-yellow-600 to-yellow-300 text-white shadow-yellow-500/40 absolute -mt-4 grid h-12 w-12 md:h-16 md:w-16 place-items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    class="md:w-6 md:h-6 w-4 h-4 text-white"
                  >
                    <path d="M6.25 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM3.25 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM19.75 7.5a.75.75 0 00-1.5 0v2.25H16a.75.75 0 000 1.5h2.25v2.25a.75.75 0 001.5 0v-2.25H22a.75.75 0 000-1.5h-2.25V7.5z"></path>
                  </svg>
                </div>

                <div class="p-4 text-right">
                  <p class="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
                    Contact
                  </p>
                  <h4 class="block antialiased tracking-normal font-sans text-md md:text-2xl font-bold leading-snug text-blue-gray-900">
                    <span class="bg-clip-text text-lg text-transparent bg-blue-950">
                      Contact Details
                    </span>
                  </h4>
                </div>

                <div class="p-4 text-left">
                  <p class="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
                    Phone no.
                  </p>
                  <h4 class="block antialiased tracking-normal font-sans text-lg font-bold leading-snug text-blue-gray-900">
                    +91 {userData?.user?.phoneno}
                  </h4>
                </div>

                <div class="border-t border-gray-200 p-4">
                  <label
                    class="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600 w-max"
                    onMouseDown={(e) => e.stopPropagation()}
                  >
                    <strong class="text-green-500">+5%</strong> &nbsp;Completed
                  </label>
                </div>
              </div>

              <div
                id="pfp"
                onClick={() => handleCard("pfp")}
                class="card relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 transform cursor-pointer"
              >
                <div class="bg-clip-border mx-4 md:rounded-xl rounded-lg overflow-hidden bg-gradient-to-tr from-[#f80808] to-[#ff8686] text-white shadow-red-500/40 absolute -mt-4 grid h-12 w-12 md:h-16 md:w-16 place-items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    class="md:w-6 md:h-6 w-4 h-4 text-white"
                  >
                    <path d="M6.25 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM3.25 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM19.75 7.5a.75.75 0 00-1.5 0v2.25H16a.75.75 0 000 1.5h2.25v2.25a.75.75 0 001.5 0v-2.25H22a.75.75 0 000-1.5h-2.25V7.5z"></path>
                  </svg>
                </div>

                <div class="p-4 text-right">
                  <p class="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
                    Profiles Picture
                  </p>
                  <h4 class="block antialiased tracking-normal font-sans text-md md:text-2xl font-bold leading-snug text-blue-gray-900">
                    <span class="bg-clip-text text-lg text-transparent bg-blue-950">
                      Profile & Logo Picture
                    </span>
                  </h4>
                </div>

                <div class="p-4 text-left">
                  <p class="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
                    Info
                  </p>
                  <h4 class="block antialiased tracking-normal font-sans text-lg font-bold leading-snug text-blue-gray-900">
                    User Picture
                  </h4>
                </div>

                <div class="border-t border-gray-200 p-4">
                  <label
                    class="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600 w-max"
                    onMouseDown={(e) => e.stopPropagation()}
                  >
                    <strong class="text-green-500">+5%</strong> &nbsp;Completed
                  </label>
                </div>
              </div>

              <div
                id="settings"
                onClick={() => handleCard("settings")}
                class="card relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 transform cursor-pointer"
              >
                <div class="bg-clip-border mx-4 md:rounded-xl rounded-lg overflow-hidden bg-gradient-to-tr from-cyan-600 to-cyan-300 text-white shadow-cyan-500/40 absolute -mt-4 grid h-12 w-12 md:h-16 md:w-16 place-items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    class="md:w-6 md:h-6 w-4 h-4 text-white"
                  >
                    <path d="M6.25 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM3.25 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM19.75 7.5a.75.75 0 00-1.5 0v2.25H16a.75.75 0 000 1.5h2.25v2.25a.75.75 0 001.5 0v-2.25H22a.75.75 0 000-1.5h-2.25V7.5z"></path>
                  </svg>
                </div>

                <div class="p-4 text-right">
                  <p class="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
                    Settings
                  </p>
                  <h4 class="block antialiased tracking-normal font-sans text-md md:text-2xl font-bold leading-snug text-blue-gray-900">
                    <span class="bg-clip-text text-lg text-transparent bg-blue-950">
                      User Settings
                    </span>
                  </h4>
                </div>

                <div class="p-4 text-left">
                  <p class="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
                    Info
                  </p>
                  <h4 class="block antialiased tracking-normal font-sans text-lg font-bold leading-snug text-blue-gray-900">
                    Payment Details
                  </h4>
                </div>

                <div class="border-t border-gray-200 p-4">
                  <label
                    class="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600 w-max"
                    onMouseDown={(e) => e.stopPropagation()}
                  >
                    <strong class="text-green-500">+5%</strong> &nbsp;Completed
                  </label>
                </div>
              </div>

              <div
                id="vcf"
                onClick={() => handleCard("vcf")}
                class="card relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 transform cursor-pointer"
              >
                <div class="bg-clip-border mx-4 md:rounded-xl rounded-lg overflow-hidden bg-gradient-to-tr from-[#ad05f5] to-[#ebd0f7] text-white shadow-lg shadow-[#d191ed] absolute -mt-4 grid h-12 w-12 md:h-16 md:w-16 place-items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    class="md:w-6 md:h-6 w-4 h-4 text-white"
                  >
                    <path d="M6.25 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM3.25 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM19.75 7.5a.75.75 0 00-1.5 0v2.25H16a.75.75 0 000 1.5h2.25v2.25a.75.75 0 001.5 0v-2.25H22a.75.75 0 000-1.5h-2.25V7.5z"></path>
                  </svg>
                </div>

                <div class="p-4 text-right">
                  <p class="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
                    VCF
                  </p>
                  <h4 class="block antialiased tracking-normal font-sans text-md md:text-2xl font-bold leading-snug text-blue-gray-900">
                    <span class="bg-clip-text text-lg text-transparent bg-blue-950">
                      VCF Details
                    </span>
                  </h4>
                </div>

                <div class="p-4 text-left">
                  <p class="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
                    Info
                  </p>
                  <h4 class="block antialiased tracking-normal font-sans text-lg font-bold leading-snug text-blue-gray-900">
                    VCF Contact Details
                  </h4>
                </div>

                <div class="border-t border-gray-200 p-4">
                  <label
                    class="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600 w-max"
                    onMouseDown={(e) => e.stopPropagation()}
                  >
                    <strong class="text-green-500">+5%</strong> &nbsp;Completed
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4"></div>
        </div>
      </div>
    </div>
  );
}

export default Admin;
