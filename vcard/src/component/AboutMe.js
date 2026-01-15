import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import api from "./api";
import { motion } from "framer-motion";

import { Editor } from "primereact/editor";

function AboutMe() {
  const [isEditMode, setIsEditMode] = useState(false);
  const [text, setText] = useState("");
  const [isEditModeTheme, setIsEditModeTheme] = useState(false);
  const [open, setOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [formData, setFormData] = useState({
    introduction: "",
    companyName: "",
    companyAddress: "",
    designation: "",
    vaccinated: false,
  });
  const [userData, setUserData] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [color, setColor] = useState(formData.color || ""); // Defult color #aa6f39
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("");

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

  const colors = {
    brightred: {
      name: "brightred",
      background: "#e8676b",
      cssColor: "#e8676b",
    },
    red: {
      name: "red",
      background: "#C7253E",
      cssColor: "#C7253E",
    },
    maroon: {
      name: "maroon",
      background: "#800000",
      cssColor: "#800000",
    },
    skyblue: {
      name: "skyblue",
      background: "#29a3f0",
      cssColor: "#29a3f0",
    },
    blue: {
      name: "Blue",
      background: "#3959d8",
      cssColor: "#3498db",
    },
    seablue: {
      name: "seablue",
      background: "#0856c1",
      cssColor: "#0856c1",
    },
    teal: {
      name: "teal",
      background: "#2486ae",
      cssColor: "#2486ae",
    },
    naveblue: {
      name: "naveblue",
      background: "#063e7c",
      cssColor: "#063e7c",
    },
    brightgreen: {
      name: "brightgreen",
      background: "#c3ed58",
      cssColor: "#c3ed58",
    },
    green: {
      name: "green",
      background: "#78cc6d",
      cssColor: "#78cc6d",
    },
    darkgreen: {
      name: "darkgreen",
      background: "#2e838c",
      cssColor: "#2e838c",
    },
    brightyellow: {
      name: "brightyellow",
      background: "#f2f564",
      cssColor: "#f2f564",
    },
    yellow: {
      name: "yellow",
      background: "#cbb800",
      cssColor: "#cbb800",
    },
    yellowoccur: {
      name: "yellowoccur",
      background: "#ddaf50",
      cssColor: "#ddaf50",
    },
    orange: {
      name: "Orange",
      background: "#ff9800",
      cssColor: "#ff9800",
    },
    copper: {
      name: "copper",
      background: "#ba9765",
      cssColor: "#ba9765",
    },
    brown: {
      name: "brown",
      background: "#aa6f39",
      cssColor: "#aa6f39",
    },
    hotpink: {
      name: "hotpink",
      background: "#f23097",
      cssColor: "#f23097",
    },
    brightpink: {
      name: "brightpink",
      background: "#ff5e94",
      cssColor: "#ff5e94",
    },
    brightpurple: {
      name: "brightpurple",
      background: "#c446da",
      cssColor: "#c446da",
    },
    purple1: {
      name: "Purple1",
      background: "#cb84bf",
      cssColor: "#9b59b6",
    },
    darkblue: {
      name: "darkblue",
      background: "#11003b",
      cssColor: "#11003b",
    },
    moon: {
      name: "moon",
      background: "#303030",
      cssColor: "#303030",
    },
    night: {
      name: "night",
      background: "#1a1a1a",
      cssColor: "#1a1a1a",
    },
  };

  const renderButtons = () => {
    return Object.values(colors).map((colorObj, index) => (
      <div
        key={index}
        className={`color-selector ${colorObj.name.toLowerCase()} ${
          color === colorObj.name.toLowerCase() ? "selected" : ""
        }`}
        onClick={() => handleColorChange(colorObj.name.toLowerCase())}
        style={{
          backgroundColor: colorObj.background,
          width: 40,
          height: 40,
          borderRadius: "50%",
          margin: "20px 5px",
          display: "inline-block",
          cursor: "pointer",
          transition: "transform 0.2s",
        }}
        title={colorObj.name} // Show color name on hover
      />
    ));
  };

  const renderSetColor = () => {
    return (
      <div
        style={{
          backgroundColor: colors[color]?.background || "#ffffff", // Default to white if color is not found
          width: 40,
          height: 40,
          borderRadius: "50%",
          display: "inline-block",
          cursor: "pointer",
          transition: "transform 0.2s",
        }}
        title={color} // Show color name on hover
      />
    );
  };

  const handleColorChange = (selectedColor) => {
    setColor(selectedColor);
  };

  useEffect(() => {
    if (formData.color) {
      setColor(formData.color.toLowerCase());
    }
  }, [formData.color]); // Update state when formData.color changes

  console.log("Selected color", color);

  const renderTheButtons = () => {
    return Object.values(colors).map((colorObj, index) => (
      <motion.div
        key={index}
        onClick={() => handleColorChange(colorObj.name.toLowerCase())}
        whileHover={{ scale: 1.2, rotate: 10 }}
        animate={{
          x: isHovered ? index * 50 : 0,
          zIndex: color === colorObj.name.toLowerCase() ? 10 : index,
          scale: color === colorObj.name.toLowerCase() ? 1.1 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="shadow-lg cursor-pointer border-2"
        style={{
          backgroundColor: colorObj.background,
          width: 50,
          height: 50,
          borderRadius: "50%",
          borderColor:
            color === colorObj.name.toLowerCase() ? "#000" : "transparent",
          position: "absolute",
          marginLeft: 10,
        }}
        title={colorObj.name}
      />
    ));
  };

  const renderTheSetColor = () => (
    <motion.div
      style={{
        backgroundColor: colors[color]?.background || "#ffffff",
        width: 50,
        height: 50,
        borderRadius: "50%",
        display: "inline-block",
        border: "2px solid #000",
      }}
      animate={{ scale: [1, 1.1, 1] }}
      transition={{ repeat: Infinity, duration: 2 }}
      title={color}
    />
  );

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

        if (error.response && error.response.status === 403) {
          sessionStorage.removeItem("token");
          navigate("/signin");
        }
      }
    };

    fetchUserData();
  }, []);

  const userId = userData.id; // Replace with the actual dynamic user ID
  console.log("User Id", userData.id);

  useEffect(() => {
    if (userData && userData.id) {
      const fetchAboutMeData = async () => {
        try {
          const response = await api.get(`/aboutme/${userId}`); // Using the custom API instance
          if (response.data) {
            setFormData(response.data);
          }
        } catch (error) {
          console.error("Failed to fetch About Me data", error);
          //setError('Failed to fetch About Me data.');
        } finally {
          setIsLoading(false); // Ensure loading stops even if an error occurs
        }
      };

      fetchAboutMeData();
    }
  }, [userId]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const toggleEditMode = () => {
    setIsEditMode(!isEditMode);
  };

  const toggleEditModeTheme = () => {
    setIsEditModeTheme(!isEditModeTheme);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.introduction &&
      !formData.companyName &&
      !formData.companyAddress &&
      !formData.designation
    ) {
      setError("Please fill in all required fields from About Me section.");
      // Scroll to the top of the page
      window.scrollTo({
        top: 0,
        behavior: "smooth", // Smooth scrolling effect
      });
      return;
    }

    try {
      setIsLoading(true); // Start loading indicator
      let response;

      // Ensure vaccinated is a boolean (true or false)
      const updatedFormData = {
        ...formData,
        vaccinated: formData.vaccinated ?? false, // Default to false if not set
        color,
      };

      if (formData.id) {
        // Update AboutMe data if an ID exists
        response = await api.put("/aboutme/update", {
          userId: userData.id,
          ...updatedFormData,
          color,
        });
        setMessage(response.data.message || "About Me updated successfully!");
      } else {
        // Create new AboutMe data if no ID
        response = await api.post("/aboutme/create", {
          userId: userData.id,
          ...updatedFormData,
          color,
        });
        setFormData((prevData) => ({ ...prevData, id: response.data.id })); // ⭐ Update ID here
        setMessage(response.data.message || "About Me created successfully!");
      }

      setIsEditMode(false);
      setIsEditModeTheme(false);

      // Scroll to the top of the page
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error("Failed to submit About Me", error);
      setError("Failed to submit About Me. Please try again later.");
    } finally {
      setIsLoading(false); // Stop loading indicator
    }

    console.log("FORMDATA ID", formData.id);
  };

  // const totalfields = 5;

  // const calculateField = () => {

  //     const filledField = Object.values(formData).filter(value =>
  //         typeof value === 'string' && value.trim() !== '').length;

  //         console.log("FilledField",filledField)
  //     return (filledField/totalfields) * 100
  // }

  // const percentageField = calculateField();
  // console.log(percentageField);

  console.log("FORMDATA ID", formData.id);
  console.log("FORMDATA", formData);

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
          <div className="p-6 text-right">
            <p className="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
              About
            </p>
            <h4 class="block antialiased tracking-normal font-sans text-md md:text-2xl font-bold leading-snug text-blue-gray-900">
              <span class="bg-clip-text text-[16px] text-transparent bg-blue-950">
                About Me
              </span>
            </h4>
          </div>
          <div className="p-6 text-center">
            <p className="block antialiased font-sans text-md leading-normal font-normal text-blue-gray-600">
              Update your personal details, including your name, occupation, and
              bio, to keep your profile current and accurate.
            </p>
          </div>
          <div className="border-t border-blue-gray-50 p-6 space-y-4">
            {isEditMode ? (
              <form onSubmit={handleSubmit}>
                <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                  About Me
                </h5>

                <div className="space-y-4 mt-4">
                  <div className="flex flex-col">
                    <label className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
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

                  {/* <div className="card">
                  <Editor
                    value={formData.introduction}
                    onChange={handleInputChangeText}
                    style={{ height: "320px" }}
                  />
                </div>     */}

                  <div className="flex flex-col">
                    <label className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      className="input"
                      placeholder="Company name"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                      Company Address
                    </label>
                    <input
                      type="text"
                      name="companyAddress"
                      value={formData.companyAddress}
                      onChange={handleInputChange}
                      className="input"
                      placeholder="Company address"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                      Designation
                    </label>
                    <input
                      type="text"
                      name="designation"
                      value={formData.designation}
                      onChange={handleInputChange}
                      className="input"
                      placeholder="Your designation"
                    />
                  </div>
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
              <div>
                <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                  About Me
                </h5>

                {isLoading ? (
                  <div className="mx-3 mt-4">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0">
                      <p className="h-4 bg-gray-200 animate-pulse w-1/6 rounded mb-2 inline-block"></p>
                      <p className="h-20 bg-gray-200 rounded animate-pulse w-1/3"></p>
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
                ) : (
                  <div>
                    <div className="mt-4 space-y-4">
                      {[
                        {
                          label: "Introduction",
                          value: formData.introduction || "N/A",
                        },
                        {
                          label: "Company Name",
                          value: formData.companyName || "N/A",
                        },
                        {
                          label: "Company Address",
                          value: formData.companyAddress || "N/A",
                        },
                        {
                          label: "Designation",
                          value: formData.designation || "N/A",
                        },
                        {
                          label: "Vaccinated",
                          value: formData.vaccinated ? "Yes" : "No",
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

                    <div className="mt-6">
                      <button
                        onClick={toggleEditMode}
                        className="bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md my-3">
          <div className="border-blue-gray-50 p-6 space-y-4">
            {isEditModeTheme ? (
              <form onSubmit={handleSubmit}>
                <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                  vCard Theme
                </h5>
                <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-4">
                  <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                    Theme Color:
                  </p>
                  <p className="text-gray-700 text-pretty md:text-right max-w-[28rem]">
                    {renderButtons(colors)}
                  </p>
                </div>

                <div className="mt-6 flex justify-between">
                  <button
                    type="submit"
                    className="bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105"
                  >
                    Save
                  </button>

                  <button
                    type="button"
                    onClick={toggleEditModeTheme}
                    className="bg-gradient-to-tr from-red-600 to-red-400 text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                {isLoading ? (
                  <div className="mx-3 mt-4">
                    <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                      vCard Theme
                    </h5>
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-6">
                      <p className="h-4 bg-gray-200 animate-pulse w-1/6 rounded mb-2 inline-block"></p>
                      <p className="h-12 bg-gray-200 animate-pulse w-12 rounded-full"></p>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                      vCard Theme
                    </h5>
                    <div className="flex flex-col md:flex-row md:justify-between items-start md:items-start space-y-1 md:space-y-0 mt-4">
                      <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                        Theme Color:
                      </p>
                      <p className="text-gray-700 text-pretty md:text-right max-w-sm">
                        {renderSetColor(formData.color)}
                      </p>
                    </div>

                    {/* Display the other fields similarly */}
                    <button
                      onClick={toggleEditModeTheme}
                      className="bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white rounded-lg font-semibold px-6 py-3 mt-4 transition transform hover:scale-105"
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

export default AboutMe;
