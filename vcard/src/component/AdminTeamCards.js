import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Table } from "flowbite-react";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import api from "./api";
import AddIcon from "@mui/icons-material/Add";
import BusinessCardModel from "./AdminCreateUserCard";
import { useMemo } from "react";
import { use } from "react";
import DeleteConfirm from "./DeleteCardConfirmModel";
import EditTeamCard from "./AdminUpdateUserCard";
import { Payment } from "@mui/icons-material";
import { useQuery } from "@tanstack/react-query";
import { useQueryClient } from "@tanstack/react-query";

function TeamCards() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModelOpen, setIsDeleteModelOpen] = useState(false);
  const [isEditModalOpen, setEditIsModalOpen] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [cardToDelete, setDeleteCardId] = useState(null);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState("");
  //const [adminData, setAdminData] = useState({});
  //const [businesscardData, setBusinessCardData] = useState([""]);
  const [loading, setLoading] = useState(true);
  const [companyData, setCompanyData] = useState({});
  const navigate = useNavigate();

  const queryClient = useQueryClient();

  const [searchTerm, setSearchTerm] = useState("");

  const fetchAdminData = async () => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      setError("No token found. Please log in.");
      navigate("/signin");
      throw new Error("No token found");
    }

    try {
      const response = await api.get("/admin");
      console.log("API Response:", response); // Log the full response
      return response.data; // Ensure this matches the data structure you need
    } catch (error) {
      console.error("Error in fetchAdminData:", error);
      throw error;
    }
  };

  const {
    data: adminData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["adminData"],
    queryFn: fetchAdminData,
    retry: 2, // Optional: Retry twice if the request fails
    onError: (error) => {
      console.error("Error fetching admin data:", error);
      setError("Failed to load user data.");

      if (error.response && error.response.status === 401) {
        sessionStorage.removeItem("token");
        navigate("/signin");
      }
    },
  });

  //Function to Fetch Admin Data
  // useEffect(() => {
  //   const fetchAdminData = async () => {
  //     try {
  //       const token = sessionStorage.getItem("token");
  //       if (!token) {
  //         setError("No token found. Please log in.");
  //         return navigate("/signin");
  //       }

  //       const response = await api.get("/admin"); // Using the custom Axios instance

  //       setAdminData(response.data.admin);
  //     } catch (error) {
  //       console.error("Error in fetching admin data:", error);
  //       //setError('Failed to load user data.');
  //     }
  //   };

  //   fetchAdminData();
  // }, []);

  // const adminId = AdminData.id;
  // console.log("AdminId", AdminData.id);
  // console.log("Admin Username", AdminData?.username);

  // const fetchAdminData = async () => {
  //   const token = sessionStorage.getItem("token");
  //   if (!token) {
  //     setError("No token found. Please log in.");
  //     navigate("/signin");
  //     throw new Error("No Token Found!");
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
  //   retry: 2,
  //   onError: (error) => {
  //     console.error("Error in fetching admin data", error);
  //     setError("Failed to fetch admin data");

  //     if (error.response && error.response.status === 4001) {
  //       sessionStorage.removeItem("token");
  //       navigate("/signin");
  //     }
  //   },
  // });

  console.log("AdminId", adminData?.admin);
  console.log("Admin Username", adminData?.admin?.username);
  const adminId = adminData?.admin?.id;

  //Function to Fetch Business Card Data
  // useEffect(() => {
  //   const fetchBusinessCardData = async () => {
  //     if (adminData.admin.id) {
  //       try {
  //         const token = sessionStorage.getItem("token");
  //         if (!token) {
  //           setError("No token found. Please log in.");
  //           return navigate("/signin");
  //         }

  //         const response = await api.get(`/businesscard/${adminData.admin.id}`); // Using the custom Axios instance

  //         setBusinessCardData(response.data);
  //         setLoading(false);
  //       } catch (error) {
  //         console.error("Error in fetching business card data:", error);
  //         //setError('Failed to load user data.');
  //       }
  //     }
  //   };

  //   fetchBusinessCardData();
  // }, [adminData.admin.id, isModalOpen]);

  // console.log("Business Card Data", businesscardData);

  const fetchBusinessCardData = async () => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      setError("No token found. Please log in.");
      navigate("/signin");
      throw new Error("No token found");
    }

    try {
      const response = await api.get(`/businesscard/${adminData.admin.id}`);
      console.log("API Response business card:", response);
      return response.data;
    } catch (error) {
      console.error("Error in fetchAdminData:", error);
      throw error;
    } finally {
      setLoading(false); // Stop loading whether success or error
    }
  };

  const {
    data: businesscardData = [],
    isLoadingBusinessCard,
    isErrorBusinesscard,
  } = useQuery({
    queryKey: ["businesscardData"],
    queryFn: fetchBusinessCardData,
    retry: 2,
    onError: (error) => {
      console.error("Error fetching admin data:", error);
      setError("Failed to load user data.");

      if (error.response && error.response.status === 401) {
        sessionStorage.removeItem("token");
        navigate("/signin");
      }
      setLoading(false); // Stop loading if error occurs in onError
    },
  });

  console.log("Business Card Data", businesscardData);

  // Filter data based on search term
  const filteredData = searchTerm
    ? businesscardData.filter(
        (item) =>
          item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.designation?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : businesscardData;

  console.log("FILTERED DATA", filteredData.length);

  useEffect(() => {
    if (adminData?.admin && adminData?.admin.id) {
      const fetchCompanyData = async () => {
        try {
          const token = sessionStorage.getItem("token");
          if (!token) {
            setError("No token found. Please log in.");
            return navigate("/signin");
          }

          const response = await api.get(`/companyinfo/${adminData.admin.id}`);
          setCompanyData(response.data); // Populate formData with response
        } catch (error) {
          console.error("Error in fetching company data:", error);
        }
      };

      fetchCompanyData();
    }
  }, [adminData?.admin?.id]);

  console.log("Company Data", companyData);

  //Function to Stop Scroll on model open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto"; // Reset on unmount
    };
  }, [isModalOpen]);

  //Function to Delete Business Card
  const handleDelete = async () => {
    // if (!window.confirm("Are you sure you want to delete this business card?")) {
    //     return;
    // }
    if (!cardToDelete) return;
    try {
      const token = sessionStorage.getItem("token"); // Ensure user is authenticated
      if (!token) {
        setError("No token found. Please log in.");
        return navigate("/signin");
      }

      await api.delete(`/businesscard/${cardToDelete}`, {
        headers: {
          Authorization: token,
        },
      });

      setIsDeleteModelOpen(false);
      // Remove the deleted card from state to update UI
      // setBusinessCardData((prevData) =>
      //   prevData.filter((card) => card.id !== cardToDelete)
      // );

      // Invalidate and refetch the data instead of using setBusinessCardData
      queryClient.invalidateQueries(["businesscardData"]);

      setMessage("Team Card has been deleted successfully.");
      // Scroll to the top of the page
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error("Error deleting business card:", error);
      alert("Failed to delete business card.");
    }
  };

  //Function to open Edit Team Model
  const handleEditClick = (id) => {
    const selected = businesscardData.find((item) => item.id === id);
    if (!selected) return;

    setSelectedCard(selected);
    navigate(`/edit-teamcard/${adminId}/${id}`); // Navigate with the selected card ID
    //setEditIsModalOpen(false);
  };

  const handleBusinessEditClick = (id) => {
    const selected = businesscardData.find((item) => item.id === id);
    if (!selected) return;

    setSelectedCard(selected);
    setEditIsModalOpen(true);
  };

  // Function to open the Business modal
  const openBusinessCardModel = () => {
    setIsModalOpen(true);
  };

  const closeLogoutModal = () => {
    setIsModalOpen(false);
  };

  const handleSaveBusinessCard = () => {
    setError(null);
    setIsModalOpen(false);
  };

  // Function to close the Delete modal
  const closeDeleteModal = () => {
    setIsDeleteModelOpen(false);
  };

  const handleSaveDeleteModel = (id) => {
    setDeleteCardId(id);
    setIsDeleteModelOpen(true);
  };

  //function to check which id item is clicked
  const handleIdClick = (id) => {
    console.log("Get Item Id", id);

    const selected = businesscardData.find((item) => item.id === id);
    if (!selected) return;

    setSelectedCard(selected);
    setEditIsModalOpen(true);
  };

  //skeleton Function
  const Skeleton = ({ width = "100%", height = "1rem" }) => {
    return (
      <div
        className="animate-pulse bg-gray-300 rounded"
        style={{ width, height }}
      ></div>
    );
  };

  const tableClass =
    filteredData.length >= 7
      ? "relative shadow-lg rounded-lg overflow-auto h-[495px]"
      : "relative shadow-lg rounded-lg overflow-auto";

  console.log("ADMIN DATA", adminData);
  console.log("BUSINESS CARD DATA", businesscardData);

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

      {/* Logout Modal */}
      <BusinessCardModel
        isOpen={isModalOpen}
        onClose={closeLogoutModal}
        onSubmit={handleSaveBusinessCard}
        adminId={adminId}
      />

      <DeleteConfirm
        isDeleteOpen={isDeleteModelOpen}
        onClose={closeDeleteModal}
        onDelete={handleDelete}
      />

      <EditTeamCard
        isOpen={isEditModalOpen}
        onClose={() => setEditIsModalOpen(false)}
        cardData={selectedCard}
      />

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
          <div className="flex justify-between px-6">
            <div class="group-search">
              <svg class="icon" aria-hidden="true" viewBox="0 0 24 24">
                <g>
                  <path d="M21.53 20.47l-3.66-3.66C19.195 15.24 20 13.214 20 11c0-4.97-4.03-9-9-9s-9 4.03-9 9 4.03 9 9 9c2.215 0 4.24-.804 5.808-2.13l3.66 3.66c.147.146.34.22.53.22s.385-.073.53-.22c.295-.293.295-.767.002-1.06zM3.5 11c0-4.135 3.365-7.5 7.5-7.5s7.5 3.365 7.5 7.5-3.365 7.5-7.5 7.5-7.5-3.365-7.5-7.5z"></path>
                </g>
              </svg>
              <input
                type="text"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-search"
              />
            </div>

            <div className="">
              <span href="#" className="block place-items-end ">
                <button
                  onClick={openBusinessCardModel}
                  class="w-max middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-md py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] md:hidden flex items-center gap-4 px-4 capitalize"
                  type="button"
                >
                  <AddIcon />
                </button>
              </span>
            </div>

            <div className="">
              <span href="#" className="block place-items-end ">
                <button
                  onClick={openBusinessCardModel}
                  class="w-max middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-md py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] md:flex hidden items-center gap-4 px-4 capitalize"
                  type="button"
                >
                  <AddIcon /> Create Card
                </button>
              </span>
            </div>
          </div>

          <div className="overflow-x-auto p-6">
            <div className={tableClass}>
              <table className="w-full text-sm text-left text-gray-600 bg-white table-auto xl:table-fixed m-0">
                {/* Table Head */}
                <thead className="text-gray-900 bg-blue-100 sticky top-0 z-10">
                  <tr>
                    <th className="py-3 px-4 text-sm text-slate-700 font-semibold text-left w-12">
                      Sr. no.
                    </th>
                    <th className="py-3 px-4 text-sm text-slate-700 font-semibold text-left">
                      Name
                    </th>
                    <th className="py-3 px-4 text-sm text-slate-700 font-semibold text-left">
                      Username
                    </th>
                    <th className="py-3 px-4 text-sm text-slate-700 font-semibold text-center">
                      Email
                    </th>
                    <th className="py-3 px-4 text-sm text-slate-700 font-semibold text-center">
                      Designation
                    </th>
                    <th className="py-3 px-4 text-sm text-slate-700 font-semibold text-end">
                      Edit Card
                    </th>
                    <th className="py-3 px-4 text-sm text-slate-700 font-semibold text-end">
                      View Card
                    </th>
                    <th className="py-3 px-4 text-sm text-slate-700 font-semibold text-end ">
                      Trash Card
                    </th>
                  </tr>
                </thead>

                {/* Table Body */}
                <tbody className="divide-y divide-gray-200 overflow-auto">
                  {loading ? (
                    // Show Skeletons when data is loading

                    <tr className="hover:bg-blue-50 transition duration-300">
                      <td className="py-3 px-4">
                        <Skeleton width="30%" />
                      </td>
                      <td className="py-3 px-4">
                        <Skeleton width="60%" />
                      </td>
                      <td className="py-3 px-4">
                        <Skeleton width="50%" />
                      </td>
                      <td className="py-3 px-4 text-center">
                        <Skeleton width="100%" />
                      </td>
                      <td className="py-3 px-8 text-center">
                        <Skeleton width="90%" />
                      </td>
                      <td className="py-3 px-8 text-end">
                        <Skeleton width="90%" />
                      </td>
                      <td className="py-3 px-8 text-end">
                        <Skeleton width="90%" />
                      </td>
                      <td className="py-6 px-8 text-end">
                        <Skeleton width="90%" />
                      </td>
                    </tr>
                  ) : // Show actual data after loading
                  // businesscardData.map((item, index) => (
                  //   <tr
                  //     key={index}
                  //     onClick={() => handleIdClick(item.id)}
                  //     className="hover:bg-blue-50 transition duration-300 cursor-pointer"
                  //   >
                  //     <td className="py-3 px-4 font-medium text-gray-900">
                  //       {item.name || <Skeleton />}
                  //     </td>
                  //     <td className="py-3 px-4">
                  //       {item.username || <Skeleton />}
                  //     </td>
                  //     <td className="py-3 px-4 text-center">
                  //       {item.email || <Skeleton />}
                  //     </td>
                  //     <td className="py-3 px-4 text-center">
                  //       {item.designation || <Skeleton />}
                  //     </td>
                  //     <td className="py-3 px-4 place-items-end">
                  //       <button
                  //         className="EditButton"
                  //         onClick={() => handleEditClick(item.id)}
                  //       >
                  //         <svg class="edit" viewBox="0 0 512 512">
                  //           <path
                  //             fill="#B5BAC1"
                  //             d="M410.3 231l11.3-11.3-33.9-33.9-62.1-62.1L291.7 89.8l-11.3 11.3-22.6 22.6L58.6 322.9c-10.4 10.4-18 23.3-22.2 37.4L1 480.7c-2.5 8.4-.2 17.5 6.1 23.7s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L387.7 253.7 410.3 231zM160 399.4l-9.1 22.7c-4 3.1-8.5 5.4-13.3 6.9L59.4 452l23-78.1c1.4-4.9 3.8-9.4 6.9-13.3l22.7-9.1v32c0 8.8 7.2 16 16 16h32zM362.7 18.7L348.3 33.2 325.7 55.8 314.3 67.1l33.9 33.9 62.1 62.1 33.9 33.9 11.3-11.3 22.6-22.6 14.5-14.5c25-25 25-65.5 0-90.5L453.3 18.7c-25-25-65.5-25-90.5 0zm-47.4 168l-144 144c-6.2 6.2-16.4 6.2-22.6 0s-6.2-16.4 0-22.6l144-144c6.2-6.2 16.4-6.2 22.6 0s6.2 16.4 0 22.6z"
                  //           ></path>
                  //         </svg>
                  //       </button>
                  //     </td>
                  //     <td className="py-3 px-4 place-items-end">
                  //       <button
                  //         className="ViewCardButton"
                  //         onClick={() =>
                  //           window.open(
                  //             `http://localhost:3000/u2/${adminId}/${item.username}`,
                  //             "_blank"
                  //           )
                  //         }
                  //       >
                  //         <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                  //           <svg
                  //             xmlns="http://www.w3.org/2000/svg"
                  //             fill="none"
                  //             viewBox="0 0 50 32"
                  //             className="viewcard"
                  //           >
                  //             <path
                  //               fill="#B5BAC1"
                  //               d="M25 0C15 0 6.153 6.471 1.153 16.055c-.32.62-.32 1.27 0 1.89C6.153 27.529 15 34 25 34s18.847-6.471 23.847-16.055c.32-.62.32-1.27 0-1.89C43.847 6.471 35 0 25 0Zm0 30c-8.281 0-15.786-5.02-20.347-13C9.214 9.02 16.719 4 25 4s15.786 5.02 20.347 13C40.786 24.98 33.281 30 25 30Z"
                  //             ></path>
                  //             <path
                  //               fill="#B5BAC1"
                  //               d="M25 8c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12Zm0 20c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8Z"
                  //             ></path>
                  //             <circle
                  //               cx="25"
                  //               cy="20"
                  //               r="4"
                  //               fill="#B5BAC1"
                  //             ></circle>
                  //           </svg>
                  //         </p>
                  //       </button>
                  //     </td>
                  //     <td className="py-3 px-4 place-items-end">
                  //       <button
                  //         className="deleteButton"
                  //         onClick={() => handleSaveDeleteModel(item.id)}
                  //       >
                  //         <svg
                  //           xmlns="http://www.w3.org/2000/svg"
                  //           fill="none"
                  //           viewBox="0 0 50 59"
                  //           class="bin"
                  //         >
                  //           <path
                  //             fill="#B5BAC1"
                  //             d="M0 7.5C0 5.01472 2.01472 3 4.5 3H45.5C47.9853 3 50 5.01472 50 7.5V7.5C50 8.32843 49.3284 9 48.5 9H1.5C0.671571 9 0 8.32843 0 7.5V7.5Z"
                  //           ></path>
                  //           <path
                  //             fill="#B5BAC1"
                  //             d="M17 3C17 1.34315 18.3431 0 20 0H29.3125C30.9694 0 32.3125 1.34315 32.3125 3V3H17V3Z"
                  //           ></path>
                  //           <path
                  //             fill="#B5BAC1"
                  //             d="M2.18565 18.0974C2.08466 15.821 3.903 13.9202 6.18172 13.9202H43.8189C46.0976 13.9202 47.916 15.821 47.815 18.0975L46.1699 55.1775C46.0751 57.3155 44.314 59.0002 42.1739 59.0002H7.8268C5.68661 59.0002 3.92559 57.3155 3.83073 55.1775L2.18565 18.0974ZM18.0003 49.5402C16.6196 49.5402 15.5003 48.4209 15.5003 47.0402V24.9602C15.5003 23.5795 16.6196 22.4602 18.0003 22.4602C19.381 22.4602 20.5003 23.5795 20.5003 24.9602V47.0402C20.5003 48.4209 19.381 49.5402 18.0003 49.5402ZM29.5003 47.0402C29.5003 48.4209 30.6196 49.5402 32.0003 49.5402C33.381 49.5402 34.5003 48.4209 34.5003 47.0402V24.9602C34.5003 23.5795 33.381 22.4602 32.0003 22.4602C30.6196 22.4602 29.5003 23.5795 29.5003 24.9602V47.0402Z"
                  //             clip-rule="evenodd"
                  //             fill-rule="evenodd"
                  //           ></path>
                  //           <path
                  //             fill="#B5BAC1"
                  //             d="M2 13H48L47.6742 21.28H2.32031L2 13Z"
                  //           ></path>
                  //         </svg>
                  //       </button>
                  //     </td>
                  //   </tr>
                  // ))}
                  filteredData.length > 0 ? (
                    filteredData
                      .sort((a, b) => a.id - b.id)
                      .map((item, index) => (
                        <tr
                          key={index}
                          onClick={() => handleIdClick(item.id)}
                          className="hover:bg-blue-50 transition duration-300 cursor-pointer"
                        >
                          <td className="py-3 px-4">{index + 1}</td>
                          <td className="py-3 px-4 font-medium text-gray-900 capitalize">
                            {item.name}
                          </td>
                          <td className="py-3 px-4 capitalize">
                            {item.username}
                          </td>
                          <td className="py-3 px-4 text-center capitalize">
                            {item.email}
                          </td>
                          <td className="py-3 px-4 text-center capitalize">
                            {item.designation}
                          </td>
                          <td className="py-3 px-4 place-items-end">
                            <button
                              className="EditButton"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEditClick(item.id);
                              }}
                            >
                              <svg class="edit" viewBox="0 0 512 512">
                                <path
                                  fill="#B5BAC1"
                                  d="M410.3 231l11.3-11.3-33.9-33.9-62.1-62.1L291.7 89.8l-11.3 11.3-22.6 22.6L58.6 322.9c-10.4 10.4-18 23.3-22.2 37.4L1 480.7c-2.5 8.4-.2 17.5 6.1 23.7s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L387.7 253.7 410.3 231zM160 399.4l-9.1 22.7c-4 3.1-8.5 5.4-13.3 6.9L59.4 452l23-78.1c1.4-4.9 3.8-9.4 6.9-13.3l22.7-9.1v32c0 8.8 7.2 16 16 16h32zM362.7 18.7L348.3 33.2 325.7 55.8 314.3 67.1l33.9 33.9 62.1 62.1 33.9 33.9 11.3-11.3 22.6-22.6 14.5-14.5c25-25 25-65.5 0-90.5L453.3 18.7c-25-25-65.5-25-90.5 0zm-47.4 168l-144 144c-6.2 6.2-16.4 6.2-22.6 0s-6.2-16.4 0-22.6l144-144c6.2-6.2 16.4-6.2 22.6 0s6.2 16.4 0 22.6z"
                                ></path>
                              </svg>
                            </button>
                          </td>
                          <td className="py-3 px-4 place-items-end">
                            <button
                              className="ViewCardButton"
                              onClick={(e) => {
                                e.stopPropagation();
                                const username = item.username.replace(
                                  /%20/g,
                                  "-"
                                ); // Replace spaces with hyphens
                                window.open(
                                  `http://localhost:3000/u2/${adminId}/${username}`,
                                  "_blank"
                                );
                              }}
                            >
                              <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  fill="none"
                                  viewBox="0 0 50 32"
                                  className="viewcard"
                                >
                                  <path
                                    fill="#B5BAC1"
                                    d="M25 0C15 0 6.153 6.471 1.153 16.055c-.32.62-.32 1.27 0 1.89C6.153 27.529 15 34 25 34s18.847-6.471 23.847-16.055c.32-.62.32-1.27 0-1.89C43.847 6.471 35 0 25 0Zm0 30c-8.281 0-15.786-5.02-20.347-13C9.214 9.02 16.719 4 25 4s15.786 5.02 20.347 13C40.786 24.98 33.281 30 25 30Z"
                                  ></path>
                                  <path
                                    fill="#B5BAC1"
                                    d="M25 8c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12Zm0 20c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8Z"
                                  ></path>
                                  <circle
                                    cx="25"
                                    cy="20"
                                    r="4"
                                    fill="#B5BAC1"
                                  ></circle>
                                </svg>
                              </p>
                            </button>
                          </td>
                          <td className="py-3 px-4 place-items-end">
                            <button
                              className="deleteButton"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSaveDeleteModel(item.id);
                              }}
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 50 59"
                                class="bin"
                              >
                                <path
                                  fill="#B5BAC1"
                                  d="M0 7.5C0 5.01472 2.01472 3 4.5 3H45.5C47.9853 3 50 5.01472 50 7.5V7.5C50 8.32843 49.3284 9 48.5 9H1.5C0.671571 9 0 8.32843 0 7.5V7.5Z"
                                ></path>
                                <path
                                  fill="#B5BAC1"
                                  d="M17 3C17 1.34315 18.3431 0 20 0H29.3125C30.9694 0 32.3125 1.34315 32.3125 3V3H17V3Z"
                                ></path>
                                <path
                                  fill="#B5BAC1"
                                  d="M2.18565 18.0974C2.08466 15.821 3.903 13.9202 6.18172 13.9202H43.8189C46.0976 13.9202 47.916 15.821 47.815 18.0975L46.1699 55.1775C46.0751 57.3155 44.314 59.0002 42.1739 59.0002H7.8268C5.68661 59.0002 3.92559 57.3155 3.83073 55.1775L2.18565 18.0974ZM18.0003 49.5402C16.6196 49.5402 15.5003 48.4209 15.5003 47.0402V24.9602C15.5003 23.5795 16.6196 22.4602 18.0003 22.4602C19.381 22.4602 20.5003 23.5795 20.5003 24.9602V47.0402C20.5003 48.4209 19.381 49.5402 18.0003 49.5402ZM29.5003 47.0402C29.5003 48.4209 30.6196 49.5402 32.0003 49.5402C33.381 49.5402 34.5003 48.4209 34.5003 47.0402V24.9602C34.5003 23.5795 33.381 22.4602 32.0003 22.4602C30.6196 22.4602 29.5003 23.5795 29.5003 24.9602V47.0402Z"
                                  clip-rule="evenodd"
                                  fill-rule="evenodd"
                                ></path>
                                <path
                                  fill="#B5BAC1"
                                  d="M2 13H48L47.6742 21.28H2.32031L2 13Z"
                                ></path>
                              </svg>
                            </button>
                          </td>
                        </tr>
                      ))
                  ) : (
                    <tr>
                      <td
                        colSpan="7"
                        className="py-6 px-4 text-center text-gray-500"
                      >
                        No data found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <span className="text-[12px] md:text-[14px] text-gray-600 text-start px-[32px] mb-4 mt-[-14px]">
            In Total {businesscardData.length} of 50 enteries
          </span>
        </div>
      </div>
    </div>
  );
}

export default TeamCards;
