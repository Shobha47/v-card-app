import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import api from "./api";
import { FileUploadDemo } from "./FileUploadComp";
import { FileUpload } from "../component/FileUpload";

function Profile({ qrCodeId }) {
  const [image, setImage] = useState(null); // Preview new image
  const [profilePicturePreview, setProfilePicturePreview] = useState(null);
  const [isEditLogo, setIsEditLogo] = useState(false);
  const [logoPreview, setLogoPreview] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [existingPfpImage, setExistingPfpImage] = useState({
    pfpFileName: "",
    logoFileName: "",
    id: null, // Initialize `id` so you can check for it later
  }); // Existing QR code image
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [aboutMe, setAboutMe] = useState(null);
  const [message, setMessage] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [files, setFiles] = useState([]);

  // const handleFileUpload = (newFiles) => {
  //     if (newFiles.length > 0) {
  //         const file = newFiles[0];
  //         setProfilePicturePreview(file); // Store the actual file
  //         setProfilePicturePreview(URL.createObjectURL(file)); // Create a preview
  //     }
  // };

  const handleFileUploadLogo = (files) => {
    if (files.length > 0) {
      setImage(files[0]);
      setLogoPreview(URL.createObjectURL(files[0])); // Preview new image
    }
  };

  const handleImageChange1 = (event) => {
    const file = event.target.files[0];
    const name = event.target.name;

    if (file) {
      if (file.size > 200 * 1024) {
        // Check file size (200 KB)
        setError("File size should not exceed 200 KB");
        event.target.value = ""; // Clear the input field
        return;
      }

      // Update the preview if file size is valid
      if (name === "pfpFileName") {
        setProfilePicturePreview(URL.createObjectURL(file));
      } else if (name === "logoFileName") {
        setLogoPreview(URL.createObjectURL(file));
      }

      setError("");
    }
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = sessionStorage.getItem("token");
        if (!token) {
          setError("No token found. Please log in.");
          return navigate("/signin");
        }

        const response = await api.get("/user"); // Using the custom Axios instance

        setUserData(response.data.user);
      } catch (error) {
        console.error("Error in fetching user data:", error);
        setError("Failed to load user data.");
      }
    };

    fetchUserData();
  }, [navigate]);

  useEffect(() => {
    const fetchAboutMeData = async () => {
      try {
        if (!userData || !userData.id) return;

        const token = sessionStorage.getItem("token");
        if (!token) {
          setError("No token found. Please log in.");
          return navigate("/signin");
        }

        const response = await api.get(`/aboutme/${userData.id}`); // Using the custom API instance

        setAboutMe(response.data);
      } catch (error) {
        console.error("Error in fetching Profile Picture data:", error);
        //setError('Failed to load Profile Picture data.');
        setIsLoading(false); // Stop loading indicator
      }
    };

    fetchAboutMeData();
  }, [userData, navigate]);

  // ✅ Move fetchProfileData here (outside useEffect)
  const fetchProfileData = async () => {
    try {
      if (!userData || !userData.id) return;

      const token = sessionStorage.getItem("token");
      if (!token) {
        setError("No token found. Please log in.");
        return navigate("/signin");
      }

      const response = await api.get(`/profile-picture/${userData.id}`, {
        headers: { Authorization: token },
      });

      setExistingPfpImage(response.data);
      setIsLoading(false);
    } catch (error) {
      console.error("Error in fetching Profile Picture data:", error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProfileData(); // ✅ Now accessible here
  }, [userData, navigate]);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    const name = event.target.name;

    if (file) {
      if (file.size > 200 * 1024) {
        // Check file size (200 KB)
        setError("File size should not exceed 200 KB");
        event.target.value = ""; // Clear the input field
        return;
      }

      // Update the preview if file size is valid
      if (name === "pfpFileName") {
        setProfilePicturePreview(URL.createObjectURL(file));
      } else if (name === "logoFileName") {
        setLogoPreview(URL.createObjectURL(file));
      }

      setError("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData();
    const pfpFile = event.target.pfpFileName?.files[0];
    const logoFile = event.target.logoFileName?.files[0];

    console.log("ProfilePicturePreview", profilePicturePreview);

    // Append files to FormData only if they exist
    if (pfpFile) formData.append("pfpFileName", pfpFile);
    if (logoFile) formData.append("logoFileName", logoFile);

    console.log("Pfp append", pfpFile);

    // Ensure `aboutMe` and `aboutMe.id` are valid
    if (!userData || !userData.id) {
      console.error("aboutMe or aboutMe.id is null or undefined.");
      setError("Profile ID is missing. Please check your profile.");
      return;
    }

    const url =
      existingPfpImage && existingPfpImage.id
        ? `http://localhost:3002/profile-picture/update/${userData.id}`
        : `http://localhost:3002/profile-picture/create/${userData.id}`;
    const method = existingPfpImage && existingPfpImage.id ? "put" : "post";

    try {
      const token = sessionStorage.getItem("token");
      if (!token) {
        setError("No token found. Please log in.");
        return navigate("/signin");
      }

      const response = await axios({
        method,
        url,
        data: formData,
        headers: {
          Authorization: token,
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage(
        response.data.message ||
          "Profile Picture successfully " +
            (existingPfpImage ? "updated" : "created") +
            "!"
      );
      setIsEditMode(false);
      setImage(null);
      setError("");
      setExistingPfpImage(null);
      setIsEditLogo(false);

      // ✅ Fetch updated profile picture once after submit
      await fetchProfileData();

      // Scroll to the top of the page
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error(
        "Error in " +
          (existingPfpImage ? "updating" : "creating") +
          " Profile Picture:",
        error.message
      );
      setError(
        "An error occurred while " +
          (existingPfpImage ? "updating" : "creating") +
          " the Profile Picture."
      );
    } finally {
      setLoading(false);
    }
  };

  // if (error) {
  //     return <div>Error: {error}</div>;
  // }

  const toggleEditMode = () => {
    setIsEditMode(!isEditMode);
    setError(null);
  };

  const toggleEditModeTheme = () => {
    setIsEditLogo(!isEditLogo);
    setError(null);
  };

  console.log(existingPfpImage);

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
          <div className="p-4 text-right">
            <p className="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
              Profile Picture
            </p>
            <h4 class="block antialiased tracking-normal font-sans text-md md:text-2xl font-bold leading-snug text-blue-gray-900">
              <span class="bg-clip-text text-[16px] text-transparent bg-blue-950">
                Profile Picture
              </span>
            </h4>
          </div>
          <div className="p-4 text-center">
            <p className="block antialiased font-sans text-md leading-normal font-normal text-blue-gray-600">
              Update your profile picture and logo to personalize your profile
              and brand representation.
            </p>
          </div>
          <div className="border-t p-4">
            {isEditMode ? (
              <form onSubmit={handleSubmit}>
                <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                  Profile Picture
                </h5>
                <div className="">
                  {error && <p className="text-red-500 mt-2">{error}</p>}
                  <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900 mt-4">
                    Upload Profile:
                  </p>
                  <div className="w-full max-w-[20rem] min-h-[18rem] border border-dashed bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 rounded-lg">
                    <FileUpload
                      onChange={handleImageChange}
                      type="file"
                      name="pfpFileName"
                      accept="image/*"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-blue-600 font-semibold italic">
                      Disclaimer: (keep the image dimension of 500*500 for
                      better view)
                    </span>
                  </div>

                  {profilePicturePreview && (
                    <div className="mt-4">
                      <p className="block text-gray-600 font-sans text-sm font-bold leading-snug mt-6">
                        UPDATING PROFILE PICTURE PREVIEW:
                      </p>
                      <div className="mt-4 flex justify-start items-center w-[200px] h-[200px] rounded-md overflow-hidden bg-gray-100">
                        <img
                          src={profilePicturePreview}
                          alt="Preview"
                          className="w-full h-full object-contain rounded-[10px]"
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between mt-6">
                    <button
                      type="submit"
                      disabled={loading}
                      className={`bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105 ${
                        loading ? "bg-gray-400" : ""
                      }`}
                    >
                      {loading ? "Uploading..." : "Save"}
                    </button>
                    <button
                      type="button"
                      onClick={toggleEditMode}
                      className="bg-gradient-to-tr from-red-600 to-red-400 text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <>
                {isLoading ? (
                  <div>
                    <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                      Profile Picture
                    </h5>
                    <div className="mx-3">
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-6">
                        <p className="h-4 bg-gray-200 animate-pulse w-1/6 rounded mb-2 inline-block"></p>
                        <p className="h-56 bg-gray-200 rounded animate-pulse w-1/6"></p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                      Profile Picture
                    </h5>

                    {existingPfpImage && existingPfpImage.pfpFilePath && (
                      <div className="flex justify-start items-center pb-4">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 w-auto md:w-full mt-4">
                          <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                            Profile:
                          </p>
                          <div className="mt-4 flex justify-start items-center max-h-[200px] max-w-[200px] rounded-md overflow-hidden">
                            <img
                              src={`http://localhost:3002${existingPfpImage.pfpFilePath}`}
                              alt="Existing QR Code"
                              className="w-full h-full object-cover rounded-[10px]"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="mt-4 flex flex-col justify-start items-start h-max w-full">
                      {existingPfpImage && !existingPfpImage.pfpFilePath && (
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 w-full mt-4">
                          <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                            Profile:
                          </p>

                          <p className="text-gray-700 text-pretty md:text-right max-w-sm">
                            N/A
                          </p>
                        </div>
                      )}
                    </div>

                    <button
                      disabled={!userData}
                      onClick={toggleEditMode}
                      className={
                        !userData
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

        <div className="relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md mt-6">
          <div className="p-4 text-right">
            <p className="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
              Logo
            </p>
            <h4 class="block antialiased tracking-normal font-sans text-md md:text-2xl font-bold leading-snug text-blue-gray-900">
              <span class="bg-clip-text text-[16px] text-transparent bg-blue-950">
                Logo
              </span>
            </h4>
          </div>
          <div className="p-4 text-center">
            <p className="block antialiased font-sans text-md leading-normal font-normal text-blue-gray-600">
              Update your profile picture and logo to personalize your profile
              and brand representation.
            </p>
          </div>
          <div className="border-t p-4">
            {isEditLogo ? (
              <form onSubmit={handleSubmit}>
                <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                  Logo
                </h5>
                <div className="">
                  {error && <p className="text-red-500 mt-2">{error}</p>}

                  <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900 mt-4">
                    Upload Logo:
                  </p>
                  <div className="w-full max-w-[20rem] min-h-[18rem] border border-dashed bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 rounded-lg">
                    <FileUpload
                      onChange={handleImageChange}
                      type="file"
                      name="logoFileName"
                      accept="image/*"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-blue-600 font-semibold italic">
                      Disclaimer: (keep the image dimension of 1200*630 for
                      better view)
                    </span>
                  </div>

                  {logoPreview && (
                    <div className="mt-4">
                      <p className="block text-gray-600 font-sans text-sm font-bold leading-snug mt-6">
                        UPDATING LOGO PREVIEW:
                      </p>
                      <div className="mt-4 flex justify-start items-center max-w-[300px] h-[160px] rounded-md overflow-hidden bg-gray-100">
                        <img
                          src={logoPreview}
                          alt="Preview"
                          className="w-full h-full object-contain rounded-[10px]"
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between mt-6">
                    <button
                      type="submit"
                      disabled={loading}
                      className={`bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105 ${
                        loading ? "bg-gray-400" : ""
                      }`}
                    >
                      {loading ? "Uploading..." : "Save"}
                    </button>
                    <button
                      type="button"
                      onClick={toggleEditModeTheme}
                      className="bg-gradient-to-tr from-red-600 to-red-400 text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <>
                {isLoading ? (
                  <div>
                    <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                      Logo
                    </h5>
                    <div className="mx-3">
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-6">
                        <p className="h-4 bg-gray-200 animate-pulse w-1/6 rounded mb-2 inline-block"></p>
                        <p className="h-56 bg-gray-200 rounded animate-pulse w-1/6"></p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                      Logo
                    </h5>

                    {existingPfpImage && existingPfpImage.logoFilePath && (
                      <div className="flex justify-start items-center pb-4">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 w-auto md:w-full mt-4">
                          <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                            Logo:
                          </p>
                          <div className="mt-4 flex justify-start items-center max-h-[200px] max-w-[200px] rounded-md overflow-hidden">
                            <img
                              src={`http://localhost:3002${existingPfpImage.logoFilePath}`}
                              alt="Existing QR Code"
                              className="w-full h-full object-cover rounded-[10px]"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="mt-4 flex flex-col justify-start items-start h-max w-full">
                      {existingPfpImage && !existingPfpImage.logoFilePath && (
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 w-auto md:w-full mt-4">
                          <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                            Logo:
                          </p>
                          <div className="mt-4 flex justify-start items-center max-h-[200px] max-w-[200px] rounded-md overflow-hidden">
                            <p className="text-gray-700 text-pretty md:text-right max-w-sm">
                              N/A
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    <button
                      disabled={!userData}
                      onClick={toggleEditModeTheme}
                      className={
                        !userData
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

export default Profile;
