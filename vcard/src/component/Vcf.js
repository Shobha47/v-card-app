import React, { useCallback, useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import DownloadIcon from "@mui/icons-material/Download";
import api from "./api";

const VCFManager = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
  });

  const [message, setMessage] = useState("");
  const [isEditMode, setIsEditMode] = useState(false);
  const [error, setError] = useState("");
  const [userData, setUserData] = useState("");
  const [aboutMe, setAboutMe] = useState("");
  const [vcfData, setVcfData] = useState("");
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  //   <button disabled={!aboutMeId || !userData} onClick={toggleEditMode} className="bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105">
  //   Edit
  // </button>

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = sessionStorage.getItem("token");

        if (!token) {
          setError("No Token Found");
          navigate("/signin");
        }

        const response = await api.get("/user"); // Using the custom Axios instance

        setUserData(response.data.user);
      } catch (error) {
        //setError("Error in Fetch User Data");
        console.log("Error in User Data", error);
      }
    };

    fetchUserData();
  }, []);

  const userId = userData.id;
  const username = userData.username;
  const userName = userData.name;
  console.log("User Id", userData.id);
  console.log("User Name", userData.name);
  console.log("username", userData.username);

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

        const response = await api.get(`/aboutme/${userData.id}`); // Using the custom API instance

        setAboutMe(response.data);
      } catch (error) {
        //setError("Error in Fetching AboutMe Data");
        console.log("Error in AboutMe Data", error);
      }
    };

    fetchAboutData();
  }, [userId]);

  const aboutMeId = aboutMe.id;
  console.log("About me Id", aboutMeId);

  const parseVCard = (data) => {
    const lines = data.split("\n");
    const vCard = {};

    lines.forEach((line) => {
      const [key, value] = line.split(":");
      if (key && value) {
        // Normalize keys to avoid issues with TEL variations
        if (key.startsWith("TEL")) {
          vCard["TEL"] = value.trim();
        } else {
          vCard[key.trim()] = value.trim();
        }
      }
    });

    return {
      name: vCard["FN"] || "",
      phone: vCard["TEL"] || "",
      email: vCard["EMAIL"] || "",
      company: vCard["ORG"] || "",
    };
  };

  const fetchVCFData = async () => {
    if (userId) {
      try {
        const token = sessionStorage.getItem("token");

        if (!token) {
          setError("No token found. Please log in.");
          return navigate("/signin");
        }

        const response = await api.get(`/vcf/${userId}`, {
          headers: {
            Authorization: token,
          },
          params: {
            username: userData.username, // Accessing userName from userData
          },
          responseType: "text", // Ensure the response is treated as plain text
        });

        // Parse the VCF data
        const getVcfData = parseVCard(response.data);
        setFormData(getVcfData); // Set parsed VCF data in
        setIsLoading(false);

        console.log("VCF Data", getVcfData); // Log the parsed VCF data
      } catch (error) {
        console.log("Error in Fetching Conatact Info");
        setIsLoading(false); // Ensure loading stops even if an error occurs
      }
    }
  };

  useEffect(() => {
    fetchVCFData();
  }, [userId]);

  console.log("VCF DATA", formData);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check if aboutMe and aboutMe.id exist before using them
    if (!userData || !userData.id) {
      console.error("aboutMe or aboutMe.id is null or undefined.");
      setError("Profile ID is missing. Please check your profile.");
      return;
    }

    // Ensure userData is loaded before trying to access it
    if (!userData.id) {
      console.error("User data not available");
      return;
    }

    // Check required fields
    const missingFields = [];
    if (!formData.name) missingFields.push("Name");
    if (!formData.email) missingFields.push("Email");
    if (!formData.company) missingFields.push("Company");
    if (!formData.phone) missingFields.push("Phone");

    if (missingFields.length > 0) {
      const errorMessage = `The following fields are required: ${missingFields.join(
        ", "
      )}.`;
      console.error(errorMessage);
      setError(errorMessage);
      return;
    }

    try {
      const token = sessionStorage.getItem("token"); // Assuming the token is stored in sessionStorage
      if (!token) {
        setError("No token found. Please log in.");
        return navigate("/signin");
      }

      // Send the request to create a VCF
      const response = await api.post(`/vcf/create/${userId}`, formData, {
        headers: {
          Authorization: token, // Add Bearer token for authentication
        },
        params: {
          username: userData.username, // Accessing userName from userData
        },
      });

      // Set a success message based on the response data
      setMessage(response.data.message || "Vcf Successfully Updated");
      //alert('Vcf Updated successfully!');
      setIsEditMode(false);
      fetchVCFData();
      setIsLoading(false);

      // Scroll to the top of the page
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.log("Error in Create/updating VCF");
      setError("Failed to create/update VCF file.");
    }
  };

  const handleDownload = async () => {
    try {
      const response = await api.get("/vcf/download", {
        responseType: "blob",
      });

      // Create a URL for the blob
      const url = window.URL.createObjectURL(new Blob([response.data]));

      // Create a temporary link element
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "contact.vcf"); // Set the file name for download
      document.body.appendChild(link);

      // Programmatically trigger the download
      link.click();

      // Cleanup
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error in downloading VCF file:", error);
      setMessage("Failed to download VCF file.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const toggleEditMode = () => {
    setIsEditMode(!isEditMode);
  };

  // if (error) {
  //     return <div>Error: {error}</div>;
  // }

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
        <div className="relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md  mt-6">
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
          <div className="p-4 text-right">
            <p className="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
              VCF
            </p>
            <h4 class="block antialiased tracking-normal font-sans text-md md:text-2xl font-bold leading-snug text-blue-gray-900">
              <span class="bg-clip-text text-[16px] text-transparent bg-blue-950">
                Vcf Manager
              </span>
            </h4>
          </div>
          <div className="p-4 text-center">
            <p className="block antialiased font-sans text-md leading-normal font-normal text-blue-gray-600">
              Update your VCF (Virtual Contact File) details to keep your
              contact information easily shareable and up-to-date.
            </p>
          </div>

          <div className="border-t border-blue-gray-50 p-4">
            {isEditMode ? (
              <form onSubmit={handleSubmit}>
                <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                  VCF
                </h5>
                <div className="mb-4 mt-4">
                  <label className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name || ""} // Add fallback to prevent rendering undefined
                    onChange={handleChange}
                    className="input"
                    placeholder="Enter name"
                  />
                </div>
                <div className="mb-4">
                  <label className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                    Phone
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone || ""} // Add fallback to prevent rendering undefined
                    onChange={handleChange}
                    className="input"
                    placeholder="Enter phone number"
                  />
                </div>
                <div className="mb-4">
                  <label className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email || ""} // Add fallback to prevent rendering undefined
                    onChange={handleChange}
                    className="input"
                    placeholder="Enter email"
                  />
                </div>
                <div className="mb-4">
                  <label className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                    Company
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company || ""} // Add fallback to prevent rendering undefined
                    onChange={handleChange}
                    className="input"
                    placeholder="Enter company"
                  />
                </div>

                <div className="flex justify-between mt-6">
                  <button className="bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105">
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
                      VCF
                    </h5>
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
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="mb-4 pb0">
                      <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                        VCF
                      </h5>
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-4">
                        <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                          Name:
                        </p>

                        <p className="text-gray-700 text-pretty md:text-right max-w-sm truncate">
                          {" "}
                          {formData.name || "formData[FN]"}
                        </p>
                      </div>

                      <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 my-6">
                        <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                          Email:
                        </p>

                        <p className="text-gray-700 text-pretty md:text-right max-w-sm truncate">
                          {" "}
                          {formData.email || "formData[EMAIL]"}
                        </p>
                      </div>

                      <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 my-6">
                        <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                          Phone No.:
                        </p>

                        <p className="text-gray-700 text-pretty md:text-right max-w-sm truncate">
                          {" "}
                          {formData.phone ||
                            "formData[TEL;TYPE=work,voice;VALUE=uri;tel]"}
                        </p>
                      </div>

                      <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 my-6">
                        <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                          Company:
                        </p>

                        <p className="text-gray-700 text-pretty md:text-right max-w-sm truncate">
                          {" "}
                          {formData.company || "formData[ORG]"}
                        </p>
                      </div>
                    </div>

                    {/* Display the other fields similarly */}
                    <button
                      disabled={!userData}
                      onClick={toggleEditMode}
                      className={
                        !userId
                          ? "cursor-not-allowed bg-gradient-to-tr from-gray-600 to-[#6d6d6d] text-black rounded-lg font-semibold px-6 py-2 transition transform hover:scale-105 mt-4"
                          : "bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white rounded-lg font-semibold px-6 py-2 transition transform hover:scale-105 mt-4"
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
};

export default VCFManager;
