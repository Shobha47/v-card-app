import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import api from "./api";
import { Editor } from "primereact/editor";

function Service() {
  const [isEditMode, setIsEditMode] = useState(false);
  const [formData, setFormData] = useState({
    introduction: "",
    serviceName1: "",
    serviceName2: "",
    serviceName3: "",
    serviceName4: "",
    serviceName5: "",
    serviceName6: "",
    serviceName7: "",
    serviceName8: "",
    serviceName9: "",
    serviceName10: "",
  });
  const [aboutMe, setAboutMe] = useState("");
  const [error, setError] = useState("");
  const [userData, setUserData] = useState("");
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [wordCount, setWordCount] = useState(0);
  const maxWords = 40;

  // const handleInputChangeText = (e) => {
  //   const htmlText = e.htmlValue;
  //   const plainText = htmlText.replace(/<[^>]+>/g, ""); // ✅ Remove HTML tags
  //   const words = plainText.trim().split(/\s+/);
  //   const wordCount = plainText ? words.length : 0;

  //   if (wordCount <= maxWords) {
  //     setFormData((prevFormData) => ({
  //       ...prevFormData,
  //       introduction: plainText, // ✅ Save plain text instead of HTML
  //     }));
  //     setWordCount(wordCount);
  //   }
  // };

  const handleInputChangeText = (e) => {
    if (!e) return; // ✅ Early return if e is null or undefined

    const htmlText = e.htmlValue || ""; // ✅ Fallback to an empty string if htmlValue is null or undefined
    const plainText = htmlText.replace(/<[^>]+>/g, ""); // ✅ Remove HTML tags
    const words = plainText.trim().split(/\s+/);
    const wordCount = plainText ? words.length : 0;

    if (wordCount <= maxWords) {
      setFormData((prev) => ({
        ...prev,
        introduction: plainText, // ✅ Save plain text instead of HTML
      }));
      setWordCount(wordCount);
    }
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = sessionStorage.getItem("token"); // Assuming the token is stored in sessionStorage
        if (!token) {
          setError("No token found. Please log in.");
          return navigate("/signin");
        }

        const response = await api.get("/user"); // Using the custom Axios instance

        setUserData(response.data.user);
      } catch (error) {
        console.error("Error in fetching user data for About me:", error);
        //setError('Failed to load user data for about me.');
      }
    };

    fetchUserData();
  }, []);

  const userId = userData.id; // Replace with the actual dynamic user ID
  console.log("User Id", userData.id);

  useEffect(() => {
    if (!userId) return;
    const fetchAboutData = async () => {
      try {
        const token = sessionStorage.getItem("token"); // Assuming the token is stored in sessionStorage
        if (!token) {
          setError("No token found. Please log in.");
          return navigate("/signin");
        }

        const response = await api.get(`/aboutme/${userData.id}`); // Using the custom API instance

        setAboutMe(response.data);
      } catch (error) {
        console.error("Error in fetching about me data for Service:", error);
        //setError('Failed to load about me data for Service.');
      } finally {
        setIsLoading(false); // Ensure loading stops even if an error occurs
      }
    };

    fetchAboutData();
  }, [userId]);

  const aboutMeId = aboutMe.id;

  // Get Service Info For the User
  useEffect(() => {
    if (!userId) return;
    if (userId) {
      // Ensure aboutMeId is defined before making the request
      const fetchServiceData = async () => {
        try {
          const token = sessionStorage.getItem("token");
          if (!token) {
            setError("No token found. Please log in.");
            return navigate("/signin");
          }

          // const response = await axios.get(`http://localhost:3002/service/${aboutMeId}`, {
          //     headers: {
          //         Authorization: token
          //     }
          // });

          const response = await api.get(`/service/${userId}`); // Using the custom API instance

          // Check if the response has no data and set loading state accordingly
          if (response.data && Object.keys(response.data).length === 0) {
            setIsLoading(false);
          } else {
            setFormData(response.data);
            setIsLoading(false);
          }
        } catch (error) {
          console.error("Error in fetching service data:", error);
          //setError('Failed to load service data.');
        } finally {
          setIsLoading(false); // Ensure loading stops even if an error occurs
        }
      };

      fetchServiceData();
    }
  }, [userId]); // Make sure useEffect runs only after aboutMeId is available

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const toggleEditMode = () => {
    setIsEditMode(!isEditMode);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.id) {
      try {
        const token = sessionStorage.getItem("token"); // Assuming the token is stored in sessionStorage
        if (!token) {
          setError("No token found. Please log in.");
          return navigate("/signin");
        }

        const response = await api.put(
          "/service/update",
          { userId: userData.id, ...formData },
          {
            headers: {
              Authorization: token,
            },
          }
        );

        setIsEditMode(false);
        setMessage(response.data.message || "Service updated successfully!");

        // Scroll to the top of the page
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (error) {
        console.log("Error in Update Service");
      }
    } else {
      try {
        const token = sessionStorage.getItem("token"); // Assuming the token is stored in sessionStorage
        if (!token) {
          setError("No token found. Please log in.");
          return navigate("/signin");
        }

        const response = await api.post(
          "/service/create",
          { userId: userData.id, ...formData },
          {
            headers: {
              Authorization: token,
            },
          }
        );

        //alert('Service Me Created successfully!');
        setIsEditMode(false);
        setMessage(response.data.message || "Service created successfully!");
      } catch (error) {
        console.log("Error in Create Service");
      }
    }
  };

  // if (error) {
  //     return <div>Error: {error}</div>;
  // }

  console.log("ABOUTME ", aboutMe);
  console.log("ABOUTME ID", aboutMe.id);
  console.log("FORMDATA ", formData);
  console.log("FORMDATA ID", formData.id);

  return (
    <div>
      {message && (
        <div className="mx-4 my-2 mb-6 error-shake">
          <div className="bg-white rounded-lg p-4 shadow-lg max-w w-full flex justify-between items-center">
            <div>
              <h2 className="text-green-600 text-lg font-semibold mb-0">
                Status
              </h2>
              <p className="text-gray-800 mb-0">{message}</p>
            </div>
            <button
              onClick={() => setMessage(null)}
              className="text-gray-500 hover:text-gray-800 font-semibold ml-4"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="mx-4 my-2 mb-6 error-shake">
          <div className="bg-white rounded-lg p-4 shadow-lg max-w w-full flex justify-between items-center">
            <div>
              <h2 className="text-red-600 text-lg font-semibold mb-0">
                Status
              </h2>
              <p className="text-gray-800 mb-0">{error}</p>
            </div>
            <button
              onClick={() => setError(null)}
              className="text-gray-500 hover:text-gray-800 font-semibold ml-4"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <div className="p-4">
        <div className="relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md mt-6">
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
          <div className="p-4 text-right">
            <p className="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
              Service
            </p>
            <h4 class="block antialiased tracking-normal font-sans text-md md:text-2xl font-bold leading-snug text-blue-gray-900">
              <span class="bg-clip-text text-[16px] text-transparent bg-blue-950">
                About The Company
              </span>
            </h4>
          </div>
          <div className="p-4 text-center">
            <p className="block antialiased font-sans text-md leading-normal font-normal text-blue-gray-600">
              Update your service details, including the introduction and
              offerings, to keep your service information current and accurate.
            </p>
          </div>
          <div className="border-t border-blue-gray-50 p-4">
            {isEditMode ? (
              <form onSubmit={handleSubmit}>
                <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                  About The Company
                </h5>

                <div className="flex flex-col mb-3 mt-4">
                  <label className="tracking-normal font-sans  text-[16px] font-bold leading-snug text-blue-gray-900">
                    Introduction
                  </label>
                  <div className="card">
                    <Editor
                      name="introduction"
                      value={formData.introduction}
                      onTextChange={handleInputChangeText}
                      style={{ height: "320px" }}
                    />
                  </div>
                  <div className="text-sm mt-2 text-gray-500">
                    {wordCount}/{maxWords} words
                  </div>
                </div>

                <div className="mb-4 flex md:flex-row flex-col md:space-x-4">
                  <div className="w-full md:w-1/2">
                    <div className="mb-4">
                      <label className="tracking-normal font-sans  text-[16px] font-bold leading-snug text-blue-gray-900">
                        Service we offer:{" "}
                      </label>
                      <input
                        type="text"
                        name="serviceName1"
                        value={formData.serviceName1}
                        onChange={handleInputChange}
                        className="input"
                        placeholder="Service name"
                      />
                    </div>

                    <div className="mb-4">
                      <label className="tracking-normal font-sans  text-[16px] font-bold leading-snug text-blue-gray-900">
                        Service we offer:
                      </label>

                      <input
                        type="text"
                        name="serviceName2"
                        value={formData.serviceName2}
                        onChange={handleInputChange}
                        className="input"
                        placeholder="Service name"
                      />
                    </div>

                    <div className="mb-4">
                      <label className="tracking-normal font-sans  text-[16px] font-bold leading-snug text-blue-gray-900">
                        Service we offer:
                      </label>

                      <input
                        type="text"
                        name="serviceName3"
                        value={formData.serviceName3}
                        onChange={handleInputChange}
                        className="input"
                        placeholder="Service name"
                      />
                    </div>

                    <div className="mb-4">
                      <label className="tracking-normal font-sans  text-[16px] font-bold leading-snug text-blue-gray-900">
                        Service we offer:
                      </label>

                      <input
                        type="text"
                        name="serviceName4"
                        value={formData.serviceName4}
                        onChange={handleInputChange}
                        className="input"
                        placeholder="Service name"
                      />
                    </div>

                    <div className="mb-4">
                      <label className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                        Service we offer:
                      </label>

                      <input
                        type="text"
                        name="serviceName5"
                        value={formData.serviceName5}
                        onChange={handleInputChange}
                        className="input"
                        placeholder="Service name"
                      />
                    </div>
                  </div>

                  <div className="w-full md:w-1/2">
                    <div className="mb-4">
                      <label className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                        Service we offer:
                      </label>
                      <input
                        type="text"
                        name="serviceName6"
                        value={formData.serviceName6}
                        onChange={handleInputChange}
                        className="input"
                        placeholder="Service name"
                      />
                    </div>

                    <div className="mb-4">
                      <label className="tracking-normal font-sans  text-[16px] font-bold leading-snug text-blue-gray-900">
                        Service we offer:
                      </label>
                      <input
                        type="text"
                        name="serviceName7"
                        value={formData.serviceName7}
                        onChange={handleInputChange}
                        className="input"
                        placeholder="Service name"
                      />
                    </div>

                    <div className="mb-4">
                      <label className="tracking-normal font-sans  text-[16px] font-bold leading-snug text-blue-gray-900">
                        Service we offer:
                      </label>
                      <input
                        type="text"
                        name="serviceName8"
                        value={formData.serviceName8}
                        onChange={handleInputChange}
                        className="input"
                        placeholder="Service name"
                      />
                    </div>

                    <div className="mb-4">
                      <label className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                        Service we offer:
                      </label>
                      <input
                        type="text"
                        name="serviceName9"
                        value={formData.serviceName9}
                        onChange={handleInputChange}
                        className="input"
                        placeholder="Service name"
                      />
                    </div>

                    <div className="mb-4">
                      <label className="tracking-normal font-sans  text-[16px] font-bold leading-snug text-blue-gray-900">
                        Service we offer:
                      </label>
                      <input
                        type="text"
                        name="serviceName10"
                        value={formData.serviceName10}
                        onChange={handleInputChange}
                        className="input"
                        placeholder="Service name"
                      />
                    </div>
                  </div>
                </div>

                {/* Add the other fields similarly */}

                <div className="flex justify-between mt-6">
                  <button
                    type="submit"
                    className="bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105"
                  >
                    Save
                  </button>

                  <button
                    type="button"
                    onClick={toggleEditMode}
                    className="bg-gradient-to-tr from-red-600 to-red-400 text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                {isLoading ? (
                  <div>
                    <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                      About The Company
                    </h5>
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mx-3 mt-4">
                      <p className="h-4 bg-gray-200 animate-pulse w-1/6 rounded mb-2 inline-block"></p>
                      <p className="h-20 bg-gray-200 rounded animate-pulse w-1/3"></p>
                    </div>

                    <div className="flex flex-row">
                      <div className="w-1/2">
                        <div className="mt-4 space-y-4">
                          <div className="mx-3">
                            <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-6">
                              <p className="h-4 bg-gray-200 animate-pulse w-1/6 rounded mb-2 inline-block"></p>
                              <p className="h-4 bg-gray-200 rounded animate-pulse w-1/3"></p>
                            </div>

                            <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-6">
                              <p className="h-4 bg-gray-200 animate-pulse w-1/6 rounded mb-2 inline-block"></p>
                              <p className="h-4 bg-gray-200 rounded animate-pulse w-1/3"></p>
                            </div>

                            <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-6">
                              <p className="h-4 bg-gray-200 animate-pulse w-1/6 rounded mb-2 inline-block"></p>
                              <p className="h-4 bg-gray-200 rounded animate-pulse w-1/3"></p>
                            </div>

                            <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-6">
                              <p className="h-4 bg-gray-200 animate-pulse w-1/6 rounded mb-2 inline-block"></p>
                              <p className="h-4 bg-gray-200 rounded animate-pulse w-1/3"></p>
                            </div>

                            <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-6">
                              <p className="h-4 bg-gray-200 animate-pulse w-1/6 rounded mb-2 inline-block"></p>
                              <p className="h-4 bg-gray-200 rounded animate-pulse w-1/3"></p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="w-1/2 ">
                        <div className="mt-4 space-y-4">
                          <div className="mx-3">
                            <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-6">
                              <p className="h-4 bg-gray-200 animate-pulse w-1/6 rounded mb-2 inline-block"></p>
                              <p className="h-4 bg-gray-200 rounded animate-pulse w-1/3"></p>
                            </div>

                            <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-6">
                              <p className="h-4 bg-gray-200 animate-pulse w-1/6 rounded mb-2 inline-block"></p>
                              <p className="h-4 bg-gray-200 rounded animate-pulse w-1/3"></p>
                            </div>

                            <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-6">
                              <p className="h-4 bg-gray-200 animate-pulse w-1/6 rounded mb-2 inline-block"></p>
                              <p className="h-4 bg-gray-200 rounded animate-pulse w-1/3"></p>
                            </div>

                            <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-6">
                              <p className="h-4 bg-gray-200 animate-pulse w-1/6 rounded mb-2 inline-block"></p>
                              <p className="h-4 bg-gray-200 rounded animate-pulse w-1/3"></p>
                            </div>

                            <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-6">
                              <p className="h-4 bg-gray-200 animate-pulse w-1/6 rounded mb-2 inline-block"></p>
                              <p className="h-4 bg-gray-200 rounded animate-pulse w-1/3"></p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="mb-4 ">
                      <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                        About The Company
                      </h5>

                      <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-4">
                        <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                          Company Introduction:
                        </p>
                        <p className="text-gray-700 text-pretty md:text-right max-w-sm">
                          {" "}
                          {formData.introduction || "N/A"}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-row">
                      <div className="w-1/2 mx-2">
                        <div className="mt-4 space-y-4">
                          {[
                            {
                              label: "Service #1",
                              value: formData.serviceName1 || "N/A",
                            },
                            {
                              label: "Service #2",
                              value: formData.serviceName2 || "N/A",
                            },
                            {
                              label: "Service #3",
                              value: formData.serviceName3 || "N/A",
                            },
                            {
                              label: "Service #4",
                              value: formData.serviceName4 || "N/A",
                            },
                            {
                              label: "Service #5",
                              value: formData.serviceName5 || "N/A",
                            },
                          ].map((item, index) => (
                            <div
                              key={index}
                              className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0"
                            >
                              <p className="tracking-normal font-sans  text-[16px] font-bold leading-snug text-blue-gray-900">
                                {item.label}:
                              </p>
                              <p className="text-gray-700 text-pretty md:text-right max-w-sm">
                                {item.value}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="w-1/2 mx-2">
                        <div className="mt-4 space-y-4">
                          {[
                            {
                              label: "Service #6",
                              value: formData.serviceName6 || "N/A",
                            },
                            {
                              label: "Service #7",
                              value: formData.serviceName7 || "N/A",
                            },
                            {
                              label: "Service #8",
                              value: formData.serviceName8 || "N/A",
                            },
                            {
                              label: "Service #9",
                              value: formData.serviceName9 || "N/A",
                            },
                            {
                              label: "Service #10",
                              value: formData.serviceName10 || "N/A",
                            },
                          ].map((item, index) => (
                            <div
                              key={index}
                              className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0"
                            >
                              <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                                {item.label}:
                              </p>
                              <p className="text-gray-700 text-pretty md:text-right max-w-sm">
                                {item.value}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Display the other fields similarly */}
                    <button
                      disabled={!userId}
                      onClick={toggleEditMode}
                      className={
                        !userId
                          ? "cursor-not-allowed bg-gradient-to-tr from-gray-600 to-[#6d6d6d] text-black rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105 mt-4"
                          : "bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105 mt-4"
                      }
                    >
                      Edit
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Service;
