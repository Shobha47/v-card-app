import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import api from "./api";
import { FileUpload } from "./FileUpload";

function TeamInfo() {
  const [isEditMode, setIsEditMode] = useState(false);
  const [formData, setFormData] = useState({
    mapLink: "",
    companyName: "",
    companyAddress: "",
    companyWebsite: "",
    industry: "",
    color: "",
    companylogoFilePath: "",
  });
  const [AdminData, setAdminData] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [color, setColor] = useState(formData.color || ""); // Default color #aa6f39
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [imagePreview, setImagePreview] = useState(null); // For preview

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

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const token = sessionStorage.getItem("token");
        if (!token) {
          setError("No token found. Please log in.");
          return navigate("/signin");
        }

        const response = await api.get("/admin"); // Using the custom Axios instance

        setAdminData(response.data.admin);
      } catch (error) {
        console.error("Error in fetching admin data:", error);
        //setError('Failed to load user data.');
      }
    };

    fetchAdminData();
  }, [navigate]);

  const adminId = AdminData.id;
  console.log("AdminId", AdminData.id);

  useEffect(() => {
    if (AdminData && AdminData.id) {
      const fetchCompanyData = async () => {
        try {
          const token = sessionStorage.getItem("token");
          if (!token) {
            setError("No token found. Please log in.");
            return navigate("/signin");
          }

          const response = await api.get(`/companyinfo/${AdminData.id}`);
          setFormData(response.data); // Populate formData with response
          setIsLoading(false);
        } catch (error) {
          console.error("Error in fetching company data:", error);
        } finally {
          setIsLoading(false);
        }
      };

      fetchCompanyData();
    }
  }, [AdminData.id, isEditMode]);

  console.log("FormData Id", formData.id);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const toggleEditMode = () => {
    setIsEditMode(!isEditMode);
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      if (file.size > 200 * 1024) {
        // Check file size (200 KB)
        setError("File size should not exceed 200 KB");

        // Clear the file input directly using `event.target`
        event.target.value = "";
        return;
      }

      console.log("File size (bytes):", file.size);

      // Reset error and generate preview
      setError(null);
      const reader = new FileReader();
      reader.onload = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const resetForm = (event) => {
    setIsEditMode(false);
    setImagePreview(null);
    event.target.reset();
  };

  // if (!formData.companyName && !formData.companyAddress && !formData.companyWebsite && !formData.industry ) {
  //     setError("Please fill in all required fields from Company Info section.");
  //     // Scroll to the top of the page
  //         window.scrollTo({
  //             top: 0,
  //             behavior: "smooth" // Smooth scrolling effect
  //         });
  //     return;
  // }

  // const handleSubmit = async (event) => {
  //     event.preventDefault();

  //     // Create FormData object
  //     const formData = new FormData();

  //     // Append data correctly
  //     if (event.target.companyName.value) formData.append('companyName', event.target.companyName.value);
  //     if (event.target.companyAddress.value) formData.append('companyAddress', event.target.companyAddress.value);
  //     if (event.target.companyWebsite.value) formData.append('companyWebsite', event.target.companyWebsite.value);
  //     if (event.target.industry.value) formData.append('industry', event.target.industry.value);
  //     //if (event.target.companyLogo.files[0]) formData.append('companyLogo', event.target.companyLogo.files[0]);
  //     if (event.target.companyLogo.files[0]) {
  //         formData.append('companyLogo', event.target.companyLogo.files[0]); // Append file correctly
  //     }

  //     // Debugging
  //     console.log("FormData on append:", ...formData.entries());
  //     console.log("FormData", ...formData);

  //     try {
  //         setIsLoading(true); // Start loading indicator
  //         let response;

  //         if (formData.id) {
  //             // Update AboutMe data if an ID exists
  //             response = await api.put('/companyinfo/update', {
  //                 adminId: AdminData.id,
  //                 ...formData
  //             });
  //             setMessage(response.data.message || 'Company Info updated successfully!');
  //         } else {
  //             // Create new AboutMe data if no ID
  //             response = await api.post('/companyinfo/create', {
  //                 adminId: AdminData.id,
  //                 ...formData
  //             });
  //             setMessage(response.data.message || 'Company Info created successfully!');
  //             resetForm(event);
  //         }

  //         setIsEditMode(false);

  //         // Scroll to the top of the page
  //         window.scrollTo({ top: 0, behavior: 'smooth' });

  //     } catch (error) {
  //         console.error('Failed to submit Company Info', error);
  //         setError('Failed to submit Company Info. Please try again later.');
  //     } finally {
  //         setIsLoading(false); // Stop loading indicator
  //     }

  //     console.log("FORMDATA ID", formData.id);
  // };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formDataInfo = new FormData();

    // Append text fields
    formDataInfo.append("adminId", AdminData.id);
    formDataInfo.append("companyName", event.target.companyName.value.trim());
    formDataInfo.append("mapLink", event.target.mapLink.value.trim());
    formDataInfo.append(
      "companyAddress",
      event.target.companyAddress.value.trim()
    );
    formDataInfo.append(
      "companyWebsite",
      event.target.companyWebsite.value.trim()
    );
    formDataInfo.append("industry", event.target.industry.value.trim());
    formDataInfo.append("color", color.trim());

    // Append file (if selected)
    if (event.target.companyLogo.files[0]) {
      formDataInfo.append("companyLogo", event.target.companyLogo.files[0]);
    }

    try {
      setIsLoading(true);

      let response;
      console.log("FormData before submit:", formData);
      if (formData.id) {
        response = await api.put("/companyinfo/update", formDataInfo, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        response = await api.post("/companyinfo/create", formDataInfo, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      setMessage(
        response.data.message || "Company Info processed successfully!"
      );
      resetForm(event);
      setIsEditMode(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error("Failed to submit Company Info:", error);
      setError("Failed to submit Company Info. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  console.log("Admin Data", formData);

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
          <div className="p-6 text-right">
            <p className="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
              Company
            </p>
            <h4 class="block antialiased tracking-normal font-sans text-md md:text-2xl font-bold leading-snug text-blue-gray-900">
              <span class="bg-clip-text text-[16px] text-transparent bg-blue-950">
                Company Info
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
                  Company Details
                </h5>
                <div className="space-y-4 mt-4">
                  <div className="flex flex-col">
                    <label className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                      Company Name
                    </label>
                    <input
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      className="input mt-4"
                      placeholder="Your introduction here"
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
                      className="input mt-4"
                      placeholder="Company name"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                      Company Website
                    </label>
                    <input
                      type="text"
                      name="companyWebsite"
                      value={formData.companyWebsite}
                      onChange={handleInputChange}
                      className="input mt-4"
                      placeholder="Company address"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                      Location URL
                    </label>
                    <input
                      type="text"
                      name="mapLink"
                      value={formData.mapLink}
                      onChange={handleInputChange}
                      className="input mt-4"
                      placeholder="Location URL"
                    />
                  </div>

                  <label
                    htmlFor="industry"
                    className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900"
                  >
                    Industry
                  </label>
                  <select
                    id="industry"
                    name="industry"
                    value={formData.industry} // Use formData
                    onChange={handleInputChange} // Update formData
                    className="block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  >
                    <option value="">Select Industry</option>
                    <option value="technology">Technology</option>
                    <option value="finance">Finance</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="education">Education</option>
                    <option value="manufacturing">Manufacturing</option>
                  </select>

                  <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                    Company Logo
                  </h5>
                  <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                    Company Logo:
                  </p>
                  <div className="w-full max-w-[20rem] min-h-[18rem] border border-dashed bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 rounded-lg">
                    <FileUpload
                      onChange={handleImageChange}
                      type="file"
                      name="companyLogo"
                      accept="image/*"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-blue-600 font-semibold italic">
                      Disclaimer: (keep the image dimension of 1200*630 for
                      better view)
                    </span>
                  </div>

                  {imagePreview && (
                    <div className="mt-4">
                      <p className="block text-gray-600 font-sans text-sm font-bold leading-snug mt-6">
                        UPDATING COMPANY PREVIEW:
                      </p>
                      <div className="mt-4 flex justify-start items-center max-w-[300px] h-[160px] rounded-md overflow-hidden bg-gray-100">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="w-full h-full object-contain rounded-[10px]"
                        />
                      </div>
                    </div>
                  )}

                  <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                    vCard Theme
                  </h5>
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0">
                    <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                      Theme Color:
                    </p>
                    <p className="text-gray-700 text-pretty md:text-right max-w-[28rem]">
                      {renderButtons(colors)}
                    </p>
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
                {isLoading ? (
                  <div className="">
                    <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                      Company Details
                    </h5>
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-6">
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

                    <div className="mt-4">
                      <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                        vCard Theme
                      </h5>
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-6">
                        <p className="h-4 bg-gray-200 animate-pulse w-1/6 rounded mb-2 inline-block"></p>
                        <p className="h-12 bg-gray-200 animate-pulse w-12 rounded-full"></p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                      Company Details
                    </h5>
                    <div className="mt-4 space-y-4">
                      {[
                        {
                          label: "Company Name",
                          value: formData.companyName || "N/A",
                        },
                        {
                          label: "Company Address",
                          value: formData.companyAddress || "N/A",
                        },
                        {
                          label: "Company Website",
                          value: formData.companyWebsite || "N/A",
                        },
                        {
                          label: "Industry",
                          value: formData.industry || "N/A",
                        },
                        {
                          label: "Location URL",
                          value: formData.mapLink || "N/A",
                        },
                      ].map((item, index) => (
                        <div
                          key={index}
                          className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0"
                        >
                          <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                            {item.label}:
                          </p>
                          <p className="text-gray-700 text-pretty md:text-right max-w-sm truncate capitalize">
                            {item.value}
                          </p>
                        </div>
                      ))}

                      <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                        Company Logo
                      </h5>

                      <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 w-auto md:w-full mt-3">
                        <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                          Company Logo:
                        </p>
                        <div className="mt-4 flex justify-start items-center max-h-[200px] max-w-[200px] rounded-md overflow-hidden">
                          {formData && formData.companylogoFilePath ? (
                            <img
                              src={`http://localhost:3002${formData.companylogoFilePath}`}
                              alt="Existing QR Code"
                              className="w-auto max-h-full object-contain rounded-[10px]"
                            />
                          ) : (
                            "N/A"
                          )}
                        </div>
                      </div>

                      <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                        vCard Theme
                      </h5>
                      <div className="flex flex-col md:flex-row md:justify-between items-start md:items-start space-y-1 md:space-y-0">
                        <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                          Theme Color:
                        </p>
                        <p className="text-gray-700 text-pretty md:text-right max-w-sm">
                          {(formData &&
                            formData.color &&
                            renderSetColor(formData.color)) ||
                            "N/A"}
                        </p>
                      </div>
                    </div>

                    {!formData && !formData.companylogoFilePath && (
                      <div className="mt-4 flex flex-col justify-start items-start h-max w-full">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 w-auto md:w-full mt-3">
                          <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                            QR Code:
                          </p>
                          <div className="mt-4 flex justify-start items-center max-h-[200px] max-w-[200px] rounded-md overflow-hidden">
                            <p className="text-gray-700 text-pretty md:text-right max-w-sm">
                              N/A
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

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
      </div>
    </div>
  );
}

export default TeamInfo;
