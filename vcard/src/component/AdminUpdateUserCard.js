import { useState, useEffect } from "react";
import { Dialog, Tab } from "@headlessui/react";
import api from "./api";
import { useNavigate } from "react-router-dom";
import { FileUpload } from "./FileUpload";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

export default function EditTeamCard({ isOpen, onClose, cardData }) {
  const [formData, setFormData] = useState({
    username: "",
    name: "",
    email: "",
    phoneno: "",
    introduction: "",
    designation: "",
    department: "",
    vaccinated: false,
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const [businesscardData, setBusinessCardData] = useState({});
  const [originalFormData, setOriginalFormData] = useState(null);
  const [AdminData, setAdminData] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (cardData) {
      setBusinessCardData(cardData);
      setFormData({
        id: cardData.formData?.id || null,
        username: cardData.formData?.username || "",
        email: cardData.formData?.email || "",
        phoneno: cardData.formData?.phoneno || "",
        introduction: cardData.formData?.introduction || "",
        department: cardData.formData?.department || "",
        designation: cardData.formData?.designation || "",
        vaccinated: cardData.formData?.vaccinated || false,
      });
      setOriginalFormData(cardData.service || null);
    }
  }, [cardData]);

  console.log("CardData In EditTeamCard", cardData?.id);

  //Function to Fetch Admin Data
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
  }, []);

  useEffect(() => {
    if (!cardData?.id) return;
    if (cardData?.id) {
      // Ensure aboutMeId is defined before making the request
      const fetchBusinessData = async () => {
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

          const response = await api.get(`/businesscard/user/${cardData.id}`); // Using the custom API instance

          // Check if the response has no data and set loading state accordingly
          if (response.data && Object.keys(response.data).length === 0) {
          } else {
            setFormData(response.data);
            setOriginalFormData(response?.data); // Save initial service data
            console.log("Business Card Response", response.data);
          }
        } catch (error) {
          console.error("Error in fetching business card data:", error);
          //setError('Failed to load service data.');
        } finally {
        }
      };

      fetchBusinessData();
    }
  }, [cardData?.id, message]); // Make sure useEffect runs only after aboutMeId is available

  useEffect(() => {
    if (!isOpen) {
      setError("");
      setSuccess("");
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setError("");
      setMessage("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.username ||
      !formData.name ||
      !formData.email ||
      !formData.phoneno ||
      !formData.designation ||
      !formData.department ||
      !formData.introduction
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      // Ensure vaccinated is a boolean (true or false)
      const updatedFormData = {
        ...formData,
        vaccinated: formData.vaccinated ?? false, // Default to false if not set
      };

      const response = await api.put("/businesscard/update", {
        businessCardId: cardData.id,
        ...updatedFormData,
      });
      setError("");
      setSuccess(response.data.message || "Business Card update successfully!");
      // setFormData({
      //   username: "",
      //   name: "",
      //   email: "",
      //   phoneno: "",
      //   introduction: "",
      //   designation: "",
      //   department: "",
      // });

      // Close modal after success
      setTimeout(() => {
        onClose(); // ✅ Close modal after success
      }, 1000);
    } catch (error) {
      setError(
        error.response?.data?.error || "Failed to submit Business Card."
      );
    }
  };

  const handleCancleError = () => {
    setError("");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white overflow-auto rounded-lg shadow-2xl p-8 w-full mx-6 md:mx-24 xl:mx-96 max-h-[90vh] my-10 flex flex-col relative transform transition-all duration-300 ease-in-out">
        <div>
          <div class="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
            <label className="flex items-center text-gray-700 font-semibold gap-2 pb-0">
              Editing {formData.username} Business Card
              <svg
                class="edit"
                viewBox="0 0 512 512"
                className="w-4 md:block hidden"
              >
                <path
                  fill="#B5BAC1"
                  d="M410.3 231l11.3-11.3-33.9-33.9-62.1-62.1L291.7 89.8l-11.3 11.3-22.6 22.6L58.6 322.9c-10.4 10.4-18 23.3-22.2 37.4L1 480.7c-2.5 8.4-.2 17.5 6.1 23.7s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L387.7 253.7 410.3 231zM160 399.4l-9.1 22.7c-4 3.1-8.5 5.4-13.3 6.9L59.4 452l23-78.1c1.4-4.9 3.8-9.4 6.9-13.3l22.7-9.1v32c0 8.8 7.2 16 16 16h32zM362.7 18.7L348.3 33.2 325.7 55.8 314.3 67.1l33.9 33.9 62.1 62.1 33.9 33.9 11.3-11.3 22.6-22.6 14.5-14.5c25-25 25-65.5 0-90.5L453.3 18.7c-25-25-65.5-25-90.5 0zm-47.4 168l-144 144c-6.2 6.2-16.4 6.2-22.6 0s-6.2-16.4 0-22.6l144-144c6.2-6.2 16.4-6.2 22.6 0s6.2 16.4 0 22.6z"
                ></path>
              </svg>
            </label>
          </div>
        </div>

        {/* Error Message Container - Keeps space even when empty */}
        {error && (
          <div className="h-12 mt-4">
            <div className="flex justify-between error-shake border p-3 rounded-md text-red-600 border-red-500 shadow-md bg-red-50">
              {error}
              <CloseRoundedIcon
                onClick={handleCancleError}
                className="cursor-pointer"
              />
            </div>
          </div>
        )}

        {success && (
          <div className="h-12 mt-4">
            <div className="flex justify-between error-shake border p-3 rounded-md text-green-600 border-green-500 shadow-md bg-green-50">
              {success}
              <CloseRoundedIcon
                onClick={handleCancleError}
                className="cursor-pointer"
              />
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex-grow mt-4">
          <div className="space-y-8 ml-2">
            {/* Username and Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-[14px]">
              <div className="flex flex-col">
                <label className="text-gray-700 font-medium mb-2">
                  Username
                </label>
                <div className="relative w-full">
                  <input
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    className="input"
                    placeholder="Your username"
                    disabled
                  />

                  <div className="absolute top-1/2 right-3 -translate-y-1/2 group">
                    <svg
                      className="lucide lucide-settings w-4 h-4 text-blue-600 hover:text-blue-900 transition-colors duration-200 cursor-pointer"
                      stroke-linejoin="round"
                      stroke-linecap="round"
                      stroke-width="2"
                      stroke="currentColor"
                      fill="none"
                      viewBox="0 0 24 24"
                      height="20"
                      width="20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
                      <circle r="3" cy="12" cx="12"></circle>
                    </svg>

                    <span className="absolute w-max pointer-events-none opacity-0 group-hover:opacity-100 px-4 py-2 text-sm font-medium text-slate-200 bg-[#1A1F2C] backdrop-blur-sm rounded-lg shadow-lg border border-neutral-800/10 transition-all duration-200 ease-in-out whitespace-nowrap z-50 bottom-full right-1/2 md:translate-x-1/2 translate-x-1/4 -translate-y-2 mb-2">
                      Username will not <br /> be Edited, once created.
                      <span className="absolute w-2 h-2 bg-[#1A1F2C] transform rotate-45 bottom-[-4px] right-1/2 md:translate-x-1/2 translate-x-1/4"></span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col">
                <label className="text-gray-700 font-medium mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="input bg-gray-100 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                  placeholder="Your name"
                />
              </div>
            </div>

            {/* Email and Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex flex-col">
                <label className="text-gray-700 font-medium mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="input bg-gray-100 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                  placeholder="Your email"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-gray-700 font-medium mb-2">
                  Phone No.
                </label>
                <input
                  type="number"
                  name="phoneno"
                  value={formData.phoneno}
                  onChange={handleInputChange}
                  className="input bg-gray-100 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                  placeholder="Your phone number"
                />
              </div>
            </div>

            {/* Introduction and Designation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex flex-col">
                <label className="text-gray-700 font-medium mb-2">
                  Introduction
                </label>
                <input
                  type="text"
                  name="introduction"
                  value={formData.introduction}
                  onChange={handleInputChange}
                  className="input bg-gray-100 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                  placeholder="Short introduction"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-gray-700 font-medium mb-2">
                  Designation
                </label>
                <input
                  type="text"
                  name="designation"
                  value={formData.designation}
                  onChange={handleInputChange}
                  className="input bg-gray-100 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                  placeholder="Your designation"
                />
              </div>
            </div>

            {/* Department */}
            <div className="flex flex-col">
              <label className="text-gray-700 font-medium mb-2">
                Department
              </label>
              <input
                type="text"
                name="department"
                value={formData.department}
                onChange={handleInputChange}
                className="input bg-gray-100 rounded-lg p-3 mb-3 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                placeholder="Your department"
              />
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
          </div>
        </form>

        {/* Button Container - Stays at the Bottom */}
        <div className="block bottom-0 bg-white pt-6 border-gray-200 mt-8 relative">
          <span className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-300 to-transparent"></span>
          <div className="flex justify-end gap-4">
            <button
              className="bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105"
              type="submit"
              onClick={handleSubmit}
            >
              Save
            </button>
            <button
              className="bg-gradient-to-tr from-red-600 to-red-400 text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
