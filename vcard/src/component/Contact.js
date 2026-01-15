import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "./api";

function Contact() {
  const [location, setLocation] = useState({
    mapLink: "",
    instagram: "",
    indeed: "",
    facebook: "",
    twitter: "",
    website: "",
  });
  const [mapURL, setMapURL] = useState("");
  const [isEditMode, setIsEditMode] = useState(false);
  const [abouteMe, setAboutMe] = useState("");
  const [error, setError] = useState("");
  const [contact, setContact] = useState("");
  const [userData, setUserData] = useState("");
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("");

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
        setError("Error in Fetch User Data");
        console.log("Error in User Data", error);
      }
    };

    fetchUserData();
  }, []);

  const userId = userData.id;
  console.log("User Id", userData.id);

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
        setIsLoading(false); // Stop loading indicator
      }
    };

    fetchAboutData();
  }, [userId]);

  const aboutMeId = abouteMe.id;
  console.log("About me Id", aboutMeId);

  useEffect(() => {
    if (!userId) return;
    if (userId) {
      const fetchContactData = async () => {
        try {
          const token = sessionStorage.getItem("token");

          if (!token) {
            setError("No token found. Please log in.");
            return navigate("/signin");
          }

          const response = await api.get(`/contact/${userId}`); // Using the custom API instance

          setLocation(response.data); // Assuming mapLink is the location string
          setIsLoading(false);
        } catch (error) {
          console.log("Error in Fetching Conatact Info");
        } finally {
          setIsLoading(false); // Ensure loading stops even if an error occurs
        }
      };
      fetchContactData();
    }
  }, [userId]);

  console.log("Location", location);
  console.log("Location ID", location.id);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check if aboutMe and aboutMe.id exist before using them
    if (!userData || !userData.id) {
      console.error("aboutMe or aboutMe.id is null or undefined.");
      setError("Profile ID is missing. Please check your profile.");
      return;
    }

    if (location.id) {
      try {
        const token = sessionStorage.getItem("token"); // Assuming the token is stored in sessionStorage
        if (!token) {
          setError("No token found. Please log in.");
          return navigate("/signin");
        }

        api
          .put(
            "/contact/update",
            { userId: userData.id, ...location },
            {
              headers: {
                Authorization: token,
              },
            }
          )
          .then((response) => {
            //alert('Contact Me updated successfully!');
            setIsEditMode(false);
            setMessage(response.data.message || "Contact successfully Updated");
          });

        // Scroll to the top of the page
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (error) {
        console.log("Error in Update Contact");
        setError("An unexpected error occurred. Please try again.");
      }
    } else {
      try {
        const token = sessionStorage.getItem("token"); // Assuming the token is stored in sessionStorage
        if (!token) {
          setError("No token found. Please log in.");
          return navigate("/signin");
        }

        api
          .post(
            "/contact/create",
            { userId: userData.id, ...location },
            {
              headers: {
                Authorization: token,
              },
            }
          )
          .then((response) => {
            //alert('Contact Me Created successfully!');
            setIsEditMode(false);
            setMessage(response.data.message || "Contact successfully Created");
          });
      } catch (error) {
        console.log("Error in Create Contact");
        setError("An unexpected error occurred. Please try again.");
      }
    }
  };

  if (error) {
    return <div>Error: {error}</div>;
  }

  const handleLocationChange = (e) => {
    const { name, value } = e.target;
    setLocation({ ...location, [name]: value });
  };

  const toggleEditMode = () => {
    setIsEditMode(!isEditMode);
  };

  const openGoogleMaps = () => {
    const locationString =
      typeof location === "string" ? location.mapLink : location.mapLink; // or another field that stores the actual location string
    if (locationString && locationString.trim()) {
      const encodedLocation = encodeURIComponent(locationString);
      const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedLocation}`;
      setMapURL(mapsUrl);
    } else {
      alert("Please enter a location.");
    }

    console.log("Location", location);
  };

  const handleMap = () => {
    window.open(
      mapURL || "https://www.google.com/maps/search/?api=1",
      "_blank"
    );
    //console.log("Location", location);
  };

  console.log("MAP LINK", mapURL);
  console.log("Location", location.mapLink);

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
          <div className="p-4 text-right">
            <p className="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
              Contact
            </p>
            <h4 class="block antialiased tracking-normal font-sans text-md md:text-2xl font-bold leading-snug text-blue-gray-900">
              <span class="bg-clip-text text-[16px] text-transparent bg-blue-950">
                Contact Details
              </span>
            </h4>
          </div>
          <div className="p-4 text-center">
            <p className="block antialiased font-sans text-md leading-normal font-normal text-blue-gray-600">
              Update your contact information and social links to ensure others
              can easily reach you. Please add Direct Links to your social
              accounts
            </p>
          </div>

          <div className="border-t border-blue-gray-50 p-4 pb0">
            {isEditMode ? (
              <form onSubmit={handleSubmit}>
                <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                  Social Links
                </h5>
                <div className="mb-6 mt-6">
                  <label className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                    Location
                  </label>
                  <input
                    type="text"
                    name="mapLink"
                    value={location.mapLink}
                    onChange={handleLocationChange}
                    className="input"
                    placeholder="Enter location"
                  />
                </div>

                <div className="mb-6">
                  <label className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                    Instagram
                  </label>
                  <input
                    type="text"
                    name="instagram"
                    value={location.instagram}
                    onChange={handleLocationChange}
                    className="input"
                    placeholder="Enter location"
                  />
                </div>

                <div className="mb-6">
                  <label className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                    Indeed
                  </label>
                  <input
                    type="text"
                    name="indeed"
                    value={location.indeed}
                    onChange={handleLocationChange}
                    className="input"
                    placeholder="Enter location"
                  />
                </div>

                <div className="mb-6">
                  <label className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                    Facebook
                  </label>
                  <input
                    type="text"
                    name="facebook"
                    value={location.facebook}
                    onChange={handleLocationChange}
                    className="input"
                    placeholder="Enter location"
                  />
                </div>

                <div className="mb-6">
                  <label className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                    Website
                  </label>
                  <input
                    type="text"
                    name="website"
                    value={location.website}
                    onChange={handleLocationChange}
                    className="input"
                    placeholder="Enter location"
                  />
                </div>

                <div className="mb-6">
                  <label className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                    Twitter
                  </label>
                  <input
                    type="text"
                    name="twitter"
                    value={location.twitter}
                    onChange={handleLocationChange}
                    className="input"
                    placeholder="Enter location"
                  />
                </div>

                <div className="flex justify-between mt-6">
                  <button
                    className="bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105"
                    onClick={openGoogleMaps}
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
                      Social Links
                    </h5>
                    <div className="mx-3">
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-4">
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

                      <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 mt-6">
                        <p className="h-4 bg-gray-200 animate-pulse w-1/6 rounded mb-2 inline-block"></p>
                        <p className="h-4 bg-gray-200 rounded animate-pulse w-1/3"></p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="mb-4 pb-0">
                      <h5 class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
                        Social Links
                      </h5>
                      <div>
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 my-6">
                          <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                            location:
                          </p>

                          <p className="text-gray-700 text-pretty md:text-right max-w-sm truncate">
                            {" "}
                            {location.mapLink || "N/A"}
                          </p>
                        </div>

                        <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 my-6">
                          <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                            Instagram:
                          </p>

                          <p className="text-gray-700 text-pretty md:text-right max-w-sm truncate">
                            {" "}
                            {location.instagram || "N/A"}
                          </p>
                        </div>

                        <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 my-6">
                          <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                            Indeed:
                          </p>

                          <p className="text-gray-700 text-pretty md:text-right max-w-sm truncate">
                            {" "}
                            {location.indeed || "N/A"}
                          </p>
                        </div>

                        <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 my-6">
                          <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                            Facebook:
                          </p>

                          <p className="text-gray-700 text-pretty md:text-right max-w-sm truncate">
                            {" "}
                            {location.facebook || "N/A"}
                          </p>
                        </div>

                        <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 my-6">
                          <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                            Website:
                          </p>

                          <p className="text-gray-700 text-pretty md:text-right max-w-sm truncate">
                            {" "}
                            {location.website || "N/A"}
                          </p>
                        </div>

                        <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 my-6">
                          <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                            Twitter:
                          </p>

                          <p className="text-gray-700 text-pretty md:text-right max-w-sm truncate">
                            {" "}
                            {location.twitter || "N/A"}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Display the other fields similarly */}
                    <div className="flex justify-between mt-6">
                      <button
                        disabled={!userData}
                        onClick={toggleEditMode}
                        className={
                          !userData
                            ? "cursor-not-allowed bg-gradient-to-tr from-gray-600 to-[#6d6d6d] text-black rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105 mt-4"
                            : "bg-gradient-to-tr mt-4 from-blue-600 to-[#00BCD4] text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105"
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="bg-gradient-to-tr mt-4 from-blue-600 to-[#00BCD4] text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105"
                        onClick={handleMap}
                      >
                        Find
                      </button>
                    </div>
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

export default Contact;
