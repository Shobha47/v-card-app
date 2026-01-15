import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import api from "./api";
import { FileUpload } from "../component/FileUpload";

function QRCode({ qrCodeId }) {
  const [image, setImage] = useState(null); // Preview new image
  const [imagePreview, setImagePreview] = useState(null); // For preview
  const [message, setMessage] = useState("");
  const [upiId, setUpiId] = useState(null); // Preview new image
  const [isEditMode, setIsEditMode] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [existingImage, setExistingImage] = useState({
    filePath: "",
    upiId: "",
  }); // Existing QR code image
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [aboutMe, setAboutMe] = useState(null);
  const [note, setNote] = useState(() => {
    // Check localStorage when the component is first loaded
    return localStorage.getItem("aboutMeId") === "true";
  }); // Initially false if the info is not filled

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
        //setError('Failed to load user data.');
      }
    };

    fetchUserData();
  }, [navigate]);

  const fetchQRCodeData = async () => {
    try {
      if (!userData) return;

      const token = sessionStorage.getItem("token");
      if (!token) {
        setError("No token found. Please log in.");
        return navigate("/signin");
      }

      const response = await api.get(`/qr-code/${userData.id}`, {
        headers: { Authorization: token },
      });

      setExistingImage(response.data); // Default to empty object if no data
      setIsLoading(false);
    } catch (error) {
      console.error("Error in fetching QR Code data:", error);
      //setError('Failed to load QR Code data.');
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (userData && userData.id) {
      fetchQRCodeData();
    }
  }, [userData]);

  const toggleEditMode = () => {
    setIsEditMode(!isEditMode);
    setError(null);
    fetchQRCodeData(); // Now accessible here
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
    setExistingImage(null);
    event.target.reset();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Create FormData and conditionally append fields
    const formData = new FormData();
    if (upiId) formData.append("upiId", upiId);
    if (event.target.qrcode.files[0])
      formData.append("qrcode", event.target.qrcode.files[0]);

    if (!userData || !userData.id) {
      console.error("aboutMe or aboutMe.id is null or undefined.");
      setError(
        "Please fill the About Me Info First to update Profile. Please check your About Section for this."
      );
      return;
    }

    const url =
      existingImage && existingImage.id
        ? `http://localhost:3002/qr-code/update/${userData.id}`
        : `http://localhost:3002/qr-code/create/${userData.id}`;
    const method = existingImage && existingImage.id ? "put" : "post";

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
          "QR Code successfully " +
            (existingImage ? "updated" : "created") +
            "!"
      );
      resetForm(event);
      fetchQRCodeData();

      // Scroll to the top of the page
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error("Error:", error.message);
      setError("An error occurred while updating/creating the QR Code");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setUpiId(e.target.value);
  };

  console.log("Get QRCODE DATA ", existingImage, userData);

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
          <div className="p-4 text-right">
            <p className="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
              Pay
            </p>
            <h4 class="block antialiased tracking-normal font-sans text-md md:text-2xl font-bold leading-snug text-blue-gray-900">
              <span class="bg-clip-text text-[16px] text-transparent bg-blue-950">
                QR Code Details
              </span>
            </h4>
          </div>
          <div className="p-4 text-center">
            <p className="block antialiased font-sans text-md leading-normal font-normal text-blue-gray-600">
              Update your UPI ID and QR code details to enable seamless payments
              and transactions.
            </p>
          </div>

          <div className="border-t p-4">
            {isEditMode ? (
              <form onSubmit={handleSubmit}>
                <div className="">
                  <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                    QR Code
                  </h5>

                  {error && <p style={{ color: "red" }}>{error}</p>}

                  <div className="mb-6 mt-4">
                    <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                      UPI Id
                    </p>
                    <input
                      type="text"
                      name="upiId"
                      value={upiId}
                      onChange={handleChange}
                      className="input"
                      placeholder="Enter UPI Id"
                    />
                  </div>
                  <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                    QR Code:
                  </p>
                  {/* <input
                                    type="file"
                                    name="qrcode"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="mt-1 w-full px-3 py-2 border rounded-md"
                                /> */}
                  <div className="w-full max-w-[20rem] min-h-[18rem] border border-dashed bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 rounded-lg">
                    <FileUpload
                      onChange={handleImageChange}
                      type="file"
                      name="qrcode"
                      accept="image/*"
                    />
                  </div>
                  <label className="TEXT-MD font-semibold text-blue-600">
                    <i>
                      Disclaimer:(keep the image dimension of 500*500 for better
                      view)
                    </i>
                  </label>

                  {imagePreview && (
                    <div className="mt-4">
                      <p className="block text-gray-600 font-sans text-sm font-bold leading-snug mt-6">
                        UPDATING PROFILE PICTURE PREVIEW:
                      </p>
                      <div className="mt-4 flex justify-start items-center w-[200px] h-[200px] rounded-md overflow-hidden bg-gray-100">
                        <img
                          src={imagePreview}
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
                      QR Code
                    </h5>

                    <div className="mx-3">
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-4">
                        <p className="h-4 bg-gray-200 animate-pulse w-1/6 rounded mb-2 inline-block"></p>
                        <p className="h-4 bg-gray-200 rounded animate-pulse w-1/6"></p>
                      </div>

                      <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-6">
                        <p className="h-4 bg-gray-200 animate-pulse w-1/6 rounded mb-2 inline-block"></p>
                        <p className="h-56 bg-gray-200 rounded animate-pulse w-1/6"></p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="pb0">
                    <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                      QR Code
                    </h5>
                    <div className="flex justify-start items-center pb-4 pb0">
                      {existingImage &&
                        (existingImage.filePath || existingImage.upiId) && (
                          <div className="mt-4 flex flex-col justify-start items-start h-max w-full">
                            <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 w-full mt-4">
                              <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                                UPI Id:
                              </p>

                              <p className="text-gray-700 text-pretty md:text-right max-w-sm">
                                {existingImage && existingImage.upiId
                                  ? existingImage.upiId
                                  : "N/A"}
                              </p>
                            </div>

                            <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 w-auto md:w-full mt-3">
                              <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                                QR Code:
                              </p>
                              <div className="mt-4 flex justify-start items-center max-h-[200px] max-w-[200px] rounded-md overflow-hidden">
                                {existingImage && existingImage.filePath ? (
                                  <img
                                    src={`http://localhost:3002${existingImage.filePath}`}
                                    alt="Existing QR Code"
                                    className="w-auto max-h-full object-contain rounded-[10px]"
                                  />
                                ) : (
                                  "N/A"
                                )}
                              </div>
                            </div>
                          </div>
                        )}

                      {existingImage &&
                        !existingImage.filePath &&
                        !existingImage.upiId && (
                          <div className="mt-4 flex flex-col justify-start items-start h-max w-full">
                            <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 w-full">
                              <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                                UPI Id:
                              </p>

                              <p className="text-gray-700 text-pretty md:text-right max-w-sm">
                                N/A
                              </p>
                            </div>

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
                    </div>

                    <button
                      disabled={!userData.id}
                      onClick={toggleEditMode}
                      className={
                        !userData.id
                          ? "cursor-not-allowed bg-gradient-to-tr from-gray-600 to-[#6d6d6d] text-black rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105 mt-4"
                          : "bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105 mt-4"
                      }
                    >
                      Upload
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

export default QRCode;
