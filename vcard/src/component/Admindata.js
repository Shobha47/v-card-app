import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import AboutMe from "./AboutMe";
import NotePopup from "./DisclaimerNote";
import api from "./api";
import { FileUpload } from "./FileUpload";
import { useQuery } from "@tanstack/react-query";

function AdminData() {
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [model, setModel] = useState(null);
  const [dashboardContent, setDashboardContent] = useState(true);
  const token = sessionStorage.getItem("token"); // Assuming the token is stored in sessionStorage
  const [adminData, setAdminData] = useState("");

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const token = sessionStorage.getItem("token"); // Assuming the token is stored in sessionStorage
        if (!token) {
          setError("No token found. Please log in.");
          return navigate("/signin");
        }

        const response = await api.get("/admin"); // Using the custom Axios instance

        setAdminData(response.data);
      } catch (error) {
        console.error("Error in fetching user data:", error);
        setError("Failed to load user data.");

        if (error.response && error.response.status === 403) {
          sessionStorage.removeItem("token");
          navigate("/signin");
        }
      }
    };

    fetchAdminData();
  }, []);

  // useEffect(() => {
  //   if (model) {
  //     setDashboardContent(false);
  //   }
  // }, [model, navigate]);

  // // if (error) {
  // //     return <div>Error: {error}</div>;
  // // }

  // // if (!userData) {
  // //     return <div>
  // //                 <div class="preloader">

  // //                     <div class="centrize full-width">

  // //                         <div class="vertical-center">

  // //                             <div class="spinner">

  // //                                 <div class="double-bounce1"></div>

  // //                                 <div class="double-bounce2"></div>

  // //                             </div>

  // //                         </div>

  // //                     </div>

  // //                 </div>
  // //             </div>;
  // // }

  // const handleCard = (data) => {
  //   if (data === "teamcards") {
  //     navigate("/teamcard");
  //   } else if (data === "companyinfo") {
  //     navigate("/companyinfo");
  //   } else if (data === "adminSettings") {
  //     navigate("/admin-settings");
  //   } else {
  //   }
  //   console.log("data", data);
  // };

  // console.log("Model", model);

  // const [error, setError] = useState(null);
  // const navigate = useNavigate();
  // const [model, setModel] = useState(null);
  // const [dashboardContent, setDashboardContent] = useState(true);

  // const fetchAdminData = async () => {
  //   const token = sessionStorage.getItem("token");
  //   if (!token) {
  //     setError("No token found. Please log in.");
  //     navigate("/signin");
  //     throw new Error("No token found");
  //   }
  //   const response = await api.get("/admin");
  //   return response.data;
  // };

  // const {
  //   data: adminData,
  //   isLoading,
  //   isError,
  // } = useQuery({
  //   queryKey: ["adminData"],
  //   queryFn: fetchAdminData,
  //   retry: 2, // Optional: Retry twice if the request fails
  //   onError: (error) => {
  //     console.error("Error fetching admin data:", error);
  //     setError("Failed to load user data.");

  //     if (
  //     error.response?.data?.message === "NO_TOKEN" ||
  //     error.response?.data?.message === "INVALID_TOKEN"
  // ) {
  //     sessionStorage.removeItem("token");
  //     navigate("/signin");
  //     setError("Session expired. Please log in again.");
  // } else {
  //     setError("Failed to load admin data. Please try again.");
  // }
  //   },
  // });

  // if (isLoading) {
  //   return (
  //     <div className="preloader">
  //       <div className="centrize full-width">
  //         <div className="vertical-center">
  //           <div className="spinner">
  //             <div className="double-bounce1"></div>
  //             <div className="double-bounce2"></div>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  // if (isError) {
  //   return <div>Error: {error}</div>;
  // }

  const handleCard = (data) => {
    if (data === "teamcards") {
      navigate("/teamcard");
    } else if (data === "companyinfo") {
      navigate("/companyinfo");
    } else if (data === "adminSettings") {
      navigate("/admin-settings");
    }
  };

  return (
    <div className="skyblue">
      <div class="min-h-screen bg-gray-100">
        <div class="p-4">
          <div class="mt-6">
            <NotePopup />

            <div class="mb-12 grid gap-y-10 gap-x-6 md:grid-cols-2 xl:grid-cols-2">
              <div
                id="teamcards"
                onClick={() => handleCard("teamcards")}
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
                    Team Cards
                  </p>
                  <h4 class="block antialiased tracking-normal font-sans text-md md:text-2xl font-bold leading-snug text-blue-gray-900">
                    <span class="bg-clip-text text-lg text-transparent bg-blue-950">
                      Team Details
                    </span>
                  </h4>
                </div>

                <div class="p-4 text-left">
                  <p class="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
                    Name
                  </p>
                  <h4 class="block antialiased tracking-normal font-sans text-lg font-bold leading-snug text-blue-gray-900">
                    {adminData?.admin?.name || "Loaidng.."}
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
                id="companyinfo"
                onClick={() => handleCard("companyinfo")}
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
                    Company
                  </p>
                  <h4 class="block antialiased tracking-normal font-sans text-md md:text-2xl font-bold leading-snug text-blue-gray-900">
                    <span class="bg-clip-text text-lg text-transparent bg-blue-950">
                      Company Deatils
                    </span>
                  </h4>
                </div>

                <div class="p-4 text-left">
                  <p class="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
                    Info
                  </p>
                  <h4 class="block antialiased tracking-normal font-sans text-lg font-bold leading-snug text-blue-gray-900">
                    User Name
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
                id="adminSettings"
                onClick={() => handleCard("adminSettings")}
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
                      Admin Settings
                    </span>
                  </h4>
                </div>

                <div class="p-4 text-left">
                  <p class="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
                    Info
                  </p>
                  <h4 class="block antialiased tracking-normal font-sans text-lg font-bold leading-snug text-blue-gray-900">
                    Admin Settings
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

export default AdminData;
