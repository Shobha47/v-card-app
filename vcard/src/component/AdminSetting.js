import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import PhoneVerificationModal from "./PhoneVerification";
import api from "./api";
import ChangePassword from "./ChangePasswordModal";
import GppMaybeIcon from "@mui/icons-material/GppMaybe";

function AdminSettings() {
  const [payment, setPayment] = useState([]);
  const [adminData, setAdminData] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [invoice, setInvoice] = useState("");
  const [isChangePasswordModalOpen, setIsChangePasswordModalOpen] =
    useState(false);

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
        console.log("ADMIN DATA RESPONSE", response.data.admin);
      } catch (error) {
        console.error("Error in fetching admin data:", error);
        setError("Failed to load useadminr data.");

        if (error.response && error.response.status === 401) {
          sessionStorage.removeItem("token");
          navigate("/signin");
        }
      }
    };

    fetchAdminData();
  }, []);

  const adminId = adminData?.admin?.id; // Replace with the actual dynamic user ID
  console.log("Admin Id", adminData?.admin?.id);
  console.log("Admin Payment Id", adminData?.admin?.paymentId);

  useEffect(() => {
    const fetchPayment = async () => {
      if (adminData?.admin && adminData?.admin?.id) {
        try {
          const token = sessionStorage.getItem("token"); // Assuming the token is stored in sessionStorage
          if (!token) {
            setError("No token found. Please log in.");
            return navigate("/signin");
          }

          const resp = await api.get(`/payment/${adminData.admin.id}`, {
            headers: {
              Authorization: token,
            },
          });

          setPayment(resp.data);
          setIsLoading(false);
        } catch (error) {
          console.log("error in Fetching Invoice Details", error);
          //setError('Failed to load Payment Details for User Settings.');
        } finally {
          setIsLoading(false); // Ensure loading stops even if an error occurs
        }
      }
    };
    fetchPayment();
  }, [adminData?.admin?.paymentId, adminData?.admin?.id]);

  // useEffect(() => {
  //   const fetchPaymentInvoice = async () => {
  //     try {
  //       const token = sessionStorage.getItem("token"); // Assuming the token is stored in sessionStorage
  //       if (!token) {
  //         setError("No token found. Please log in.");
  //         return navigate("/signin");
  //       }

  //       console.log("RazorPayPaymentId");

  //       const resp = await api.get(`/payment/${adminData.admin.paymentId}`, {
  //         headers: {
  //           Authorization: token,
  //         },
  //       });

  //       setInvoice(resp.data);
  //       console.log("INVOICE DATA", resp.data);
  //       //setIsLoading(false);
  //     } catch (error) {
  //       console.log("error in Fetching Payment Details", error);
  //       //setError('Failed to load Payment Details for User Settings.');
  //     } finally {
  //       //setIsLoading(false); // Ensure loading stops even if an error occurs
  //     }
  //   };
  //   fetchPaymentInvoice();
  // }, [adminData?.admin?.paymentId, adminData?.admin?.id]);

  const handleDownload = async (razorpayPaymentId) => {
    // Prevent the default anchor click behavior

    try {
      // Fetch the VCF file
      // Replace with the correct username
      const response = await axios.get(
        `http://localhost:3002/payment/invoice-download/${razorpayPaymentId}`,
        {
          responseType: "blob", // Needed for file download
        }
      );

      console.log("line109", razorpayPaymentId);

      // Create a URL for the blob
      const url = window.URL.createObjectURL(new Blob([response.data]));

      // Create a temporary link element
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `Webtechneeq_Invoice_${razorpayPaymentId}.pdf`
      ); // Set the file name for download
      document.body.appendChild(link);

      // Programmatically trigger the download
      link.click();

      // Cleanup
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error in downloading Invoice file:", error);
      setMessage("Failed to download Invoice file.");
    }
  };

  const handleVerificationSuccess = () => {
    // Refresh data or update UI
    console.log("Phone verified successfully");
  };

  const closeChangePasswordModal = () => {
    setIsChangePasswordModalOpen(false);
    setError("");
    setMessage("");
  };

  const handleChangePasswordSubmit = () => {};

  const email = adminData?.admin?.email;

  const openChangePasswordModal = () => {
    setIsChangePasswordModalOpen(true);
  };

  console.log("Payments Details", payment);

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

      {isChangePasswordModalOpen && (
        <ChangePassword
          isOpen={isChangePasswordModalOpen}
          onClose={closeChangePasswordModal}
          onSubmit={handleChangePasswordSubmit}
          email={email}
        />
      )}

      <div className="p-4">
        <div class="relative hidden flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md">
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
            <p class="block antialiased font-sans text-sm leading-normal font-normal text-blue-gray-600">
              Contact
            </p>
            <h4 class="block antialiased tracking-normal font-sans text-2xl font-semibold leading-snug text-blue-gray-900">
              Contact
            </h4>
          </div>
          <div className="p-4 text-center">
            <p className="block antialiased font-sans text-md leading-normal font-normal text-blue-gray-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
          <div className="border-t border-blue-gray-50 p-4">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                type="text"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Company name"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Phone No.
              </label>
              <input
                type="text"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Company name"
              />
            </div>

            <button className="bg-clip-border mx-4 rounded-xl bg-gray-400 bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white font-semibold shadow-blue-500/40 shadow-lg h-10 w-16">
              Save
            </button>
            <button className="bg-clip-border mx-4 rounded-xl bg-gradient-to-tr from-red-600 to-red-400 text-white font-semibold shadow-red-500/40 shadow-lg h-10 w-16">
              Cancel
            </button>
          </div>
        </div>

        <div class="relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md mt-6">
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
          {/* Payment Details */}
          <div class="p-6 text-right">
            <p className="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
              Payment
            </p>
            <h4 class="block antialiased tracking-normal font-sans text-md md:text-2xl font-bold leading-snug text-blue-gray-900">
              <span class="bg-clip-text text-[16px] text-transparent bg-black">
                Payment Details
              </span>
            </h4>
          </div>
          <div className="p-6 text-center">
            <p className="block antialiased font-sans text-md leading-normal font-normal text-blue-gray-600">
              View your successful payment transactions here to keep track of
              your completed payments.
            </p>
          </div>
          <div className="border-t border-blue-gray-50 p-6">
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border border-gray-200 rounded-lg overflow-hidden">
                <thead className="bg-blue-100 text-black rounded-t-lg border-r-2 border-l-2">
                  <tr>
                    <th className="px-4 py-3 text-sm text-slate-700 font-semibold text-left">
                      Sr No.
                    </th>
                    <th className="px-4 py-3 text-sm text-slate-700 font-semibold text-left">
                      Subscription Renew Date
                    </th>
                    <th className="px-4 py-3 text-sm text-slate-700 font-semibold text-left">
                      Price
                    </th>
                    <th className="px-4 py-3 text-sm text-slate-700 font-semibold text-left">
                      Currency
                    </th>
                    <th className="px-4 py-3 text-sm text-slate-700 font-semibold text-left">
                      Date
                    </th>
                    <th className="px-4 py-3 text-sm text-slate-700 font-semibold text-left">
                      Status
                    </th>
                    <th className="px-4 py-3 text-sm text-slate-700 font-semibold text-left">
                      Invoice
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white border border-r-2 border-l-2 border-b-2">
                  {isLoading ? (
                    <tr className="hover:bg-blue-50">
                      <td className="px-4 py-3">
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-1/4"></div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-2/4"></div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-2/3"></div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2"></div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-3/5"></div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-2/3"></div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-2/3"></div>
                      </td>
                    </tr>
                  ) : (
                    payment
                      .sort((a, b) => b.id - a.id) // Sort in descending order (highest ID first)
                      .map((paymentData, index) => (
                        <tr key={index} className="hover:bg-blue-50">
                          <td className="px-4 py-3 text-gray-700 text-sm">
                            {index + 1}
                          </td>
                          <td className="px-4 py-3 text-gray-700 text-sm">
                            {new Date(
                              paymentData.subscriptionEndDate
                            ).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "2-digit",
                            })}
                          </td>

                          <td className="px-4 py-3 font-semibold text-gray-700 text-sm">
                            {paymentData.amount}
                          </td>
                          <td className="px-4 py-3 text-gray-700 text-sm">
                            {paymentData.currency}
                          </td>
                          <td className="px-4 py-3 text-gray-700 text-sm">
                            {new Date(paymentData.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "long",
                                day: "2-digit",
                              }
                            )}
                          </td>
                          <td className="px-4 py-3 text-green-600 font-bold text-sm">
                            {paymentData.status}
                          </td>
                          <td
                            className="px-4 py-3 text-green-600 font-bold text-sm"
                            onClick={() =>
                              handleDownload(paymentData.razorpayPaymentId)
                            }
                          >
                            <span className="downloadButton">
                              <svg
                                viewBox="0 0 256 256"
                                height="32"
                                width="38"
                                xmlns="http://www.w3.org/2000/svg"
                                class="download"
                              >
                                <path
                                  d="M74.34 85.66a8 8 0 0 1 11.32-11.32L120 108.69V24a8 8 0 0 1 16 0v84.69l34.34-34.35a8 8 0 0 1 11.32 11.32l-48 48a8 8 0 0 1-11.32 0ZM240 136v64a16 16 0 0 1-16 16H32a16 16 0 0 1-16-16v-64a16 16 0 0 1 16-16h52.4a4 4 0 0 1 2.83 1.17L111 145a24 24 0 0 0 34 0l23.8-23.8a4 4 0 0 1 2.8-1.2H224a16 16 0 0 1 16 16m-40 32a12 12 0 1 0-12 12a12 12 0 0 0 12-12"
                                  fill="#B5BAC1"
                                ></path>
                              </svg>
                            </span>
                          </td>
                        </tr>
                      ))
                  )}
                </tbody>
              </table>
              <div className="flex items-center gap-2">
                <span className="text-sm text-blue-600 font-semibold italic">
                  Keep the payment details secure by not sharing the paymentId.
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md mt-6">
          {/* verify phone no. Details */}
          <div class="p-4 text-right">
            <p className="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
              Profile
            </p>
            <h4 class="block antialiased tracking-normal font-sans text-md md:text-2xl font-bold leading-snug text-blue-gray-900">
              <span class="bg-clip-text text-[16px] text-transparent bg-black">
                Personal Information
              </span>
            </h4>
          </div>
          <div className="p-4 text-center">
            <p className="block antialiased font-sans text-md leading-normal font-normal text-blue-gray-600">
              {" "}
              Verify your personal details to complete the setup and ensure
              secure access information to your account.
            </p>
          </div>
          {isLoading ? (
            <div className="border-t border-blue-gray-50 p-4">
              <div className="mx-3">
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
            <div className="border-t border-blue-gray-50 p-4">
              {/* Name Section */}
              <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 my-6 pb0">
                <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                  Name:
                </p>
                <p className="text-gray-700 text-pretty md:text-right max-w-sm truncate">
                  {adminData?.admin?.name}
                </p>
              </div>

              {/* Username Section */}
              <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 my-6 pb0">
                <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                  Username:
                </p>
                <p className="text-gray-700 text-pretty md:text-right max-w-sm truncate">
                  {adminData?.admin?.username}
                </p>
              </div>

              {/* Email Section */}
              <div className="flex flex-col md:flex-row md:justify-between md:items-start space-y-1 md:space-y-0 my-6 pb0">
                <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                  Gmail:
                </p>
                <div className="flex justify-start items-center">
                  <p className="text-gray-700 text-pretty md:text-right max-w-sm truncate">
                    {adminData?.admin?.email}
                  </p>
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-green-500 text-white text-sm font-bold mx-2">
                    ✓
                  </span>
                </div>
              </div>

              {/* Phone Section */}
              <div className="flex md:flex-row flex-col items-start justify-between mt-4 pb0">
                <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                  Phone No.:
                </p>
                <div className="flex items-center gap-2">
                  <p className="text-gray-800 ">
                    +91 {adminData?.admin?.phoneno}
                  </p>
                  {adminData?.admin?.phoneVerified ? (
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-green-500 text-white text-sm font-bold">
                      ✓
                    </span>
                  ) : (
                    <button
                      disabled
                      className="VerifyButton hover:text-white bg-green-500"
                      onClick={() => setIsModalOpen(true)}
                    >
                      verify
                    </button>
                  )}
                </div>
              </div>

              {/* Change Password Section */}
              <div className="flex md:flex-row flex-col items-start justify-between mt-4 pb0">
                <p className="tracking-normal font-sans text-[16px] font-bold leading-snug text-blue-gray-900">
                  Change Password:
                </p>
                <button
                  className="EditButton"
                  onClick={openChangePasswordModal}
                >
                  <svg class="edit" viewBox="0 0 512 512">
                    <path
                      fill="#B5BAC1"
                      d="M410.3 231l11.3-11.3-33.9-33.9-62.1-62.1L291.7 89.8l-11.3 11.3-22.6 22.6L58.6 322.9c-10.4 10.4-18 23.3-22.2 37.4L1 480.7c-2.5 8.4-.2 17.5 6.1 23.7s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L387.7 253.7 410.3 231zM160 399.4l-9.1 22.7c-4 3.1-8.5 5.4-13.3 6.9L59.4 452l23-78.1c1.4-4.9 3.8-9.4 6.9-13.3l22.7-9.1v32c0 8.8 7.2 16 16 16h32zM362.7 18.7L348.3 33.2 325.7 55.8 314.3 67.1l33.9 33.9 62.1 62.1 33.9 33.9 11.3-11.3 22.6-22.6 14.5-14.5c25-25 25-65.5 0-90.5L453.3 18.7c-25-25-65.5-25-90.5 0zm-47.4 168l-144 144c-6.2 6.2-16.4 6.2-22.6 0s-6.2-16.4 0-22.6l144-144c6.2-6.2 16.4-6.2 22.6 0s6.2 16.4 0 22.6z"
                    ></path>
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {isModalOpen && (
        <PhoneVerificationModal
          adminId={adminData.id}
          onClose={() => setIsModalOpen(false)}
          onVerified={handleVerificationSuccess}
        />
      )}
    </div>
  );
}

export default AdminSettings;
