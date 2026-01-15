import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Dialog, Tab } from "@headlessui/react";
import api from "./api";
import { useNavigate } from "react-router-dom";
import { FileUpload } from "./FileUpload";
import { Editor } from "primereact/editor";

function EditTeamDetails() {
  const [selectedTab, setSelectedTab] = useState(0);
  const [imagePreview, setImagePreview] = useState(null); // For preview
  const [profilePicturePreview, setProfilePicturePreview] = useState(null);
  const [businesscardData, setBusinessCardData] = useState({});
  const [AdminData, setAdminData] = useState({});
  const [businessCardUser, setBusinessCardUser] = useState({});
  const [error, setError] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [originalService, setOriginalService] = useState(null);
  const [originalContact, setOriginalContact] = useState(null);
  const [originalQRCode, setOriginalQRCode] = useState(null);
  const [originalVcf, setOriginalVcf] = useState(null);
  const [originalProfilePicture, setOriginalProfilePicture] = useState(null);
  const [teamService, setTeamService] = useState({});
  const [teamContact, setTeamContact] = useState({});
  const [service, setService] = useState({
    id: null,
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
  const [contact, setContact] = useState({
    id: null,
    mapLink: "",
    instagram: "",
    indeed: "",
    facebook: "",
    twitter: "",
    youtube: "",
    dribble: "",
    github: "",
    linkedin: "",
    dropbox: "",
    behance: "",
    snapchat: "",
    website: "",
  });
  const [qrcodeImage, setqrcodeImage] = useState({
    id: null,
    filePath: "",
    upiId: "",
  }); // Existing QR code image

  const [vcfData, setVcfData] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
  });
  const [wordCount, setWordCount] = useState(0);
  const maxWords = 500;

  const [profilePicture, setProfilePicture] = useState({
    id: null,
    pfpFilePath: "",
  });
  const navigate = useNavigate();
  const { id } = useParams(); // Get the dynamic ID
  console.log("Editing card with ID:", id);

  const tabs = ["Services", "Social", "QR Code", "Profile", "VCF"];

  useEffect(() => {
    if (id) {
      setBusinessCardData(id);
      setService({
        id: id.service?.id || null,
        introduction: id.service?.introduction || "",
        serviceName1: id.service?.serviceName1 || "",
        serviceName2: id.service?.serviceName2 || "",
        serviceName3: id.service?.serviceName3 || "",
        serviceName4: id.service?.serviceName4 || "",
        serviceName5: id.service?.serviceName5 || "",
        serviceName6: id.service?.serviceName6 || "",
        serviceName7: id.service?.serviceName7 || "",
        serviceName8: id.service?.serviceName8 || "",
        serviceName9: id.service?.serviceName9 || "",
        serviceName10: id.service?.serviceName10 || "",
      });
      setContact({
        id: id.contact?.id || null,
        mapLink: id.contact?.mapLink || "",
        instagram: id.contact?.instagram || "",
        facebook: id.contact?.facebook || "",
        indeed: id.contact?.indeed || "",
        website: id.contact?.website || "",
        youtube: id.contact?.youtube || "",
        dribble: id.contact?.dribble || "",
        github: id.contact?.github || "",
        linkedin: id.contact?.linkedin || "",
        dropbox: id.contact?.dropbox || "",
        behance: id.contact?.behance || "",
        snapchat: id.contact?.behance || "",
        twitter: id.contact?.twitter || "",
      });
      setqrcodeImage({
        id: id.qrcodeImage?.id || null,
        upiId: id.qrcodeImage?.upiId || "",
        filePath: id.qrcodeImage?.filePath || "",
      });
      setVcfData({
        id: id.vcfData?.id || null,
        name: id.vcfData?.name || "",
        phone: id.vcfData?.phone || "",
        email: id.vcfData?.email || "",
        company: id.vcfData?.company || "",
      });
      setProfilePicture({
        id: id.profilePicture?.id || null,
        pfpFilePath: id.profilePicture?.pfpFilePath || null,
      });
      setOriginalService(id.service || null);
      setOriginalContact(id.contact || null);
      setOriginalQRCode(id.qrcodeImage || null);
      setOriginalVcf(id.vcfData || null);
      setOriginalProfilePicture(id.profilePicture || null);
    }
  }, [id]);

  console.log("CardData", id);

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
    if (!id) return;
    if (id) {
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

          const response = await api.get(`/businesscard/user/${id}`); // Using the custom API instance

          // Check if the response has no data and set loading state accordingly
          if (response.data && Object.keys(response.data).length === 0) {
          } else {
            setBusinessCardUser(response.data);
            console.log("Business Card User Response", response.data);
          }
        } catch (error) {
          console.error("Error in fetching business card user data:", error);
          //setError('Failed to load service data.');
        } finally {
        }
      };

      fetchBusinessData();
    }
  }, [id]); // Make sure useEffect runs only after aboutMeId is available

  const resetForm = (event) => {
    setImagePreview(null);
    event.target.reset();
    setProfilePicturePreview(null);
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

  // const handleInputChangeText = (e) => {
  //   const htmlText = e.htmlValue;
  //   const plainText = htmlText.replace(/<[^>]+>/g, ""); // ✅ Remove HTML tags
  //   const words = plainText.trim().split(/\s+/);
  //   const wordCount = plainText ? words.length : 0;

  //   if (wordCount <= maxWords) {
  //     setService((prev) => ({
  //       ...prev,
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
      setService((prev) => ({
        ...prev,
        introduction: plainText, // ✅ Save plain text instead of HTML
      }));
      setWordCount(wordCount);
    }
  };

  const handleImageChangeProfile = (event) => {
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
      reader.onload = () => setProfilePicturePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // // Create FormData and conditionally append fields
    // const qrcodeData = new FormData();
    // if (qrcodeImage.upiId) qrcodeData.append("upiId", qrcodeImage.upiId);

    // // Ensure formData gets the correct file input
    // if (event.target.qrcode.files[0])
    //   qrcodeData.append("qrcode", event.target.qrcode.files[0]);

    // Ensure QR Code Data is sent correctly
    const qrcodeData = new FormData();
    const profilePictureData = new FormData();

    if (qrcodeImage.upiId) {
      qrcodeData.append("upiId", qrcodeImage.upiId);
    }

    if (event.target.qrcode && event.target.qrcode.files.length > 0) {
      qrcodeData.append("qrcode", event.target.qrcode.files[0]); // Append file
    }

    if (
      event.target.profilepicture &&
      event.target.profilepicture.files.length > 0
    ) {
      profilePictureData.append(
        "profilepicture",
        event.target.profilepicture.files[0]
      ); // Append file
    }

    if (
      !qrcodeImage.upiId &&
      !(event.target.qrcode && event.target.qrcode.files.length > 0)
    ) {
      setError("Either UPI ID or QR code image must be provided.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    console.log(
      "handlesubmit service",
      service,
      contact,
      qrcodeImage,
      vcfData,
      profilePictureData
    );
    console.log("Before API call, cardData:", id);

    if (!id) {
      setError("Card data is missing. Please try again.");
      return;
    }

    const token = sessionStorage.getItem("token"); // Retrieve token
    if (!token) {
      setError("No token found. Please log in.");
      return navigate("/signin");
    }

    console.log("profile picture id", profilePicture.id);

    // First-time creation: Ensure BOTH service & contact are filled
    if (
      !service.id &&
      !contact.id &&
      !qrcodeImage.id &&
      !vcfData.id &&
      !profilePicture.id
    ) {
      if (!service || Object.keys(service).length === 0) {
        setError("Please fill in the service details.");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (!contact || Object.keys(contact).length === 0) {
        setError("Please fill in the contact details.");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (!qrcodeImage || Object.keys(qrcodeImage).length === 0) {
        setError("Please fill in the QR Code details.");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (!vcfData || Object.keys(vcfData).length === 0) {
        setError("Please fill in the VCF details.");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (!profilePicture || Object.keys(profilePicture).length === 0) {
        setError("Please fill in the profile Picture details.");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      try {
        // Create both Service & Contact
        console.log("GET QRCODEDATA", qrcodeData, id);
        const [
          serviceResponse,
          contactResponse,
          qrcodeResponse,
          vcfResponse,
          profilePictureResponse,
        ] = await Promise.all([
          api.post(
            "/service/team/create",
            { ...service, cardId: id },
            { headers: { Authorization: token } }
          ),
          api.post(
            "/contact/team/create",
            { ...contact, cardId: id },
            { headers: { Authorization: token } }
          ),
          api.post(`/qr-code/team/create/${id}`, qrcodeData, {
            headers: {
              Authorization: token,
              "Content-Type": "multipart/form-data",
            },
          }),
          api.post(
            "/vcf/team/create",
            { ...vcfData, cardId: id, adminId: AdminData.id },
            { headers: { Authorization: token } }
          ),
          api.post(`/profile-picture/team/create/${id}`, profilePictureData, {
            headers: {
              Authorization: token,
              "Content-Type": "multipart/form-data",
            },
          }),
        ]);

        // Update state with response data (IDs)
        setService((prev) => ({
          ...prev,
          id: serviceResponse?.data?.newService?.id,
        }));
        setContact((prev) => ({
          ...prev,
          id: contactResponse?.data?.contact?.id,
        }));
        setqrcodeImage((prev) => ({
          ...prev,
          id: qrcodeResponse?.data?.qrcodeImage?.id,
        }));
        setVcfData((prev) => ({
          ...prev,
          id: vcfResponse?.data?.vcfData?.id,
        }));
        setProfilePicture((prev) => ({
          ...prev,
          id: profilePictureResponse?.data?.profilePicture?.id,
        }));

        // Update the original data state
        setOriginalService(serviceResponse?.data?.newService);
        setOriginalContact(contactResponse?.data?.contact);
        setOriginalQRCode(qrcodeResponse?.data?.qrcode);
        setOriginalVcf(vcfResponse?.data?.vcf);
        setOriginalProfilePicture(profilePictureResponse?.data?.profilePicture);

        // Show success message
        setMessage("Service and Contact created successfully!");
        resetForm(event);

        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (error) {
        console.error(
          "Error in Create Team Service:",
          error.response?.data || error.message
        );
        setError(
          error.response?.data?.message || "Failed to create team service."
        );
      }
    }
    // Update Service or Contact separately
    else {
      try {
        const requests = [];

        // Create FormData and conditionally append fields
        // Ensure QR Code Data is sent correctly
        const qrcodeData = new FormData();
        const profilePictureData = new FormData();

        if (qrcodeImage.upiId) {
          qrcodeData.append("upiId", qrcodeImage.upiId);
        }

        if (event.target.qrcode && event.target.qrcode.files.length > 0) {
          qrcodeData.append("qrcode", event.target.qrcode.files[0]); // Append file
        }

        if (
          event.target.profilepicture &&
          event.target.profilepicture.files.length > 0
        ) {
          profilePictureData.append(
            "profilepicture",
            event.target.profilepicture.files[0]
          ); // Append file
        }

        console.log("ELSE IS BEING FETCHED");

        if (
          service.id &&
          JSON.stringify(service) !== JSON.stringify(originalService)
        ) {
          requests.push(
            api.put(
              "/service/team/update",
              { cardId: id, ...service },
              { headers: { Authorization: token } }
            )
          );
        }

        if (
          contact.id &&
          JSON.stringify(contact) !== JSON.stringify(originalContact)
        ) {
          requests.push(
            api.put(
              "/contact/team/update",
              { cardId: id, ...contact },
              { headers: { Authorization: token } }
            )
          );
        }

        if (
          qrcodeImage.id &&
          (qrcodeImage.upiId !== originalQRCode?.upiId ||
            event.target.qrcode?.files?.length > 0)
        ) {
          requests.push(
            api.put(`/qr-code/team/update/${id}`, qrcodeData, {
              headers: {
                Authorization: token,
                "Content-Type": "multipart/form-data",
              },
            })
          );
        }

        if (
          vcfData.id &&
          JSON.stringify(vcfData) !== JSON.stringify(originalVcf)
        ) {
          requests.push(
            api.post(
              "/vcf/team/create",
              { cardId: id, ...vcfData, adminId: AdminData.id },
              { headers: { Authorization: token } }
            )
          );
        }

        if (
          profilePicture.id &&
          event.target.profilepicture?.files?.length > 0
        ) {
          requests.push(
            api.put(`/profile-picture/team/update/${id}`, profilePictureData, {
              headers: {
                Authorization: token,
                "Content-Type": "multipart/form-data",
              },
            })
          );
        }

        const response = await Promise.all(requests);

        const serviceMessage =
          response[0]?.data?.message || "Service updated successfully!";
        const contactMessage =
          response[1]?.data?.message || "Contact updated successfully!";
        const qrcodeMessage =
          response[3]?.data?.message || "QR Code updated successfully!";
        const vcfMessage =
          response[4]?.data?.message || "QR Code updated successfully!";
        const profilePictureMessage =
          response[5]?.data?.message || "QR Code updated successfully!";

        setMessage(
          `${serviceMessage} ${contactMessage} ${qrcodeMessage} ${vcfMessage} ${profilePictureMessage}`
        );
        resetForm(event);

        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (error) {
        console.error(
          "Error in Update Team Service:",
          error.response?.data || error.message
        );
        setError(
          error.response?.data?.message || "Failed to update team service."
        );
      }
    }
  };

  // const handleInputChange = (e) => {
  //   const { name, value } = e.target;
  //   setService({ ...service, [name]: value });

  //   setContact({ ...contact, [name]: value });
  // };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (
      [
        "instagram",
        "facebook",
        "indeed",
        "twitter",
        "website",
        "youtube",
        "dribble",
        "linkedin",
        "behance",
        "snapchat",
        "dropbox",
        "github",
      ].includes(name)
    ) {
      setContact((prev) => ({ ...prev, [name]: value }));
    } else if (
      [
        "serviceName1",
        "serviceName2",
        "serviceName3",
        "serviceName4",
        "serviceName5",
        "serviceName6",
        "serviceName7",
        "serviceName8",
        "serviceName9",
        "serviceName10",
      ].includes(name)
    ) {
      setService((prev) => ({ ...prev, [name]: value })); // Update service state for both inputs
    } else if (["upiId"].includes(name)) {
      setqrcodeImage((prev) => ({ ...prev, [name]: value }));
    } else if (["name", "email", "phone", "company"].includes(name)) {
      setVcfData((prev) => ({ ...prev, [name]: value }));
    }
  };

  console.log("Get Vcf Data while Writing", vcfData);

  const handleTeamCardNav = () => {
    navigate("/teamcard");
  };

  useEffect(() => {
    if (!id) return;
    if (id) {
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

          const response = await api.get(`/service/team/${id}`); // Using the custom API instance

          // Check if the response has no data and set loading state accordingly
          if (response.data && Object.keys(response.data).length === 0) {
          } else {
            setService(response.data);
            setOriginalService(response?.data); // Save initial service data
            console.log("Service Response", response.data);
          }
        } catch (error) {
          console.error("Error in fetching team service data:", error);
          //setError('Failed to load service data.');
        } finally {
        }
      };

      fetchServiceData();
    }
  }, [id, message]); // Make sure useEffect runs only after aboutMeId is available

  useEffect(() => {
    if (!id) return;
    if (id) {
      // Ensure aboutMeId is defined before making the request
      const fetchContactData = async () => {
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

          const response = await api.get(`/contact/team/${id}`); // Using the custom API instance

          // Check if the response has no data and set loading state accordingly
          if (response.data && Object.keys(response.data).length === 0) {
          } else {
            setContact(response.data);
            setOriginalContact(response?.data);
            console.log("Contact Response", response.data);
          }
        } catch (error) {
          console.error("Error in fetching team contach data:", error);
          //setError('Failed to load service data.');
        } finally {
        }
      };

      fetchContactData();
    }
  }, [id, message]); // Make sure useEffect runs only after aboutMeId is available

  useEffect(() => {
    if (!id) return;
    if (id) {
      // Ensure aboutMeId is defined before making the request
      const fetchQRCodeData = async () => {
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

          const response = await api.get(`/qr-code/team/${id}`); // Using the custom API instance

          // Check if the response has no data and set loading state accordingly
          if (response.data && Object.keys(response.data).length === 0) {
          } else {
            setqrcodeImage(response.data);
            setOriginalQRCode(response?.data);
            console.log("qr code Response", response.data);
          }
        } catch (error) {
          console.error("Error in fetching team qr code data:", error);
          //setError('Failed to load service data.');
        } finally {
        }
      };

      fetchQRCodeData();
    }
  }, [id, message]); // Make sure useEffect runs only after aboutMeId is available

  useEffect(() => {
    if (!id) return; // Ensure both id and AdminData.id are available

    const fetchVcfData = async () => {
      try {
        const token = sessionStorage.getItem("token");
        if (!token) {
          setError("No token found. Please log in.");
          return navigate("/signin");
        }

        const response = await api.get(`/vcf/team/${id}`);

        if (response.data && Object.keys(response.data).length !== 0) {
          const getVcfParsedData = parseVCard(response.data);
          setVcfData(getVcfParsedData);
          setOriginalVcf(response?.data);
          console.log("VCF Response:", response.data);
        }
      } catch (error) {
        console.error("Error in fetching team vcf data:", error);
      }
    };

    fetchVcfData();
  }, [id]); // Added AdminData as a dependency

  useEffect(() => {
    if (!id) return;
    if (id) {
      // Ensure aboutMeId is defined before making the request
      const fetchProfilePictureData = async () => {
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

          const response = await api.get(`/profile-picture/team/${id}`); // Using the custom API instance

          // Check if the response has no data and set loading state accordingly
          if (response.data && Object.keys(response.data).length === 0) {
          } else {
            setProfilePicture(response.data);
            setOriginalProfilePicture(response?.data);
            console.log("Profile Picture Response", response.data);
          }
        } catch (error) {
          console.error("Error in fetching team Profile Picture data:", error);
          //setError('Failed to load service data.');
        } finally {
        }
      };

      fetchProfilePictureData();
    }
  }, [id, message]); // Make sure useEffect runs only after aboutMeId is available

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

      <div className="relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md">
        <div className="p-6 text-right">
          <p className="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">
            Edit
          </p>
          <h4 className="block antialiased tracking-normal font-sans text-md md:text-2xl font-bold leading-snug text-blue-gray-900">
            <span className="bg-clip-text text-[16px] text-transparent bg-blue-950 uppercase">
              Edit{" "}
              <span className="text-yellow-500">
                {businessCardUser.username}
              </span>{" "}
              Details
            </span>
          </h4>
        </div>
        <div className="p-4 text-center">
          <p className="block antialiased font-sans text-md leading-normal font-normal text-blue-gray-600">
            Update your personal details, including your name, occupation, and
            bio, to keep your profile current and accurate.
          </p>
        </div>
        <div className="border-t border-blue-gray-50 p-4 space-y-4">
          <h5 className="mb-0 text-gray-600 text-[16px] font-semibold inline-block mt-[10px] mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400">
            SERVICES
          </h5>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col">
              <label className="block text-gray-600 font-sans text-sm font-bold leading-snug">
                INTRODUCTION
              </label>
              <div className="card">
                <Editor
                  name="introduction"
                  value={service.introduction}
                  onTextChange={handleInputChangeText}
                  style={{ height: "320px" }}
                />
              </div>
              <div className="text-sm mt-2 text-gray-500">
                {wordCount}/{maxWords} words
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[...Array(10)].map((_, index) => (
                <div key={index} className="mt-4">
                  <label className="block text-gray-600 font-sans text-sm font-bold leading-snug">
                    SERVICE {index + 1}
                  </label>
                  <input
                    type="text"
                    placeholder="Service"
                    name={`serviceName${index + 1}`}
                    value={service[`serviceName${index + 1}`]}
                    onChange={handleInputChange}
                    className="input"
                  />
                </div>
              ))}
            </div>

            <h5 className="flex mb-0 text-gray-600 text-[16px] font-semibold md:inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400 mt-8">
              SOCIAL LINKS
            </h5>

            <span className="md:flex flex-col md:flex-row flex-wrap items-center gap-2 text-sm text-blue-600 mt-1 w-full">
              # Add Social Profiles which are applicable to you or your
              Business.
              <span className="tooltip-container inline-block items-center relative group">
                <svg
                  className="lucide lucide-settings w-4 h-4 text-blue-600 hover:text-blue-900 transition-colors duration-200"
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
                <span className="absolute pointer-events-none opacity-0 group-hover:opacity-100 px-4 py-2 text-[12px] md:text-sm md:font-medium text-slate-200 bg-[#1A1F2C] backdrop-blur-sm rounded-lg shadow-lg border border-neutral-800/10 transition-all duration-200 ease-in-out whitespace-nowrap z-50 bottom-full left-1/2 -translate-x-1/2 -translate-y-2 mb-2">
                  All URLs should begin
                  <br />
                  with https:// or http://
                  <span className="absolute w-2 h-2 bg-[#1A1F2C] transform rotate-45 bottom-[-4px] left-1/2 -translate-x-1/2"></span>
                </span>
              </span>
            </span>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
              {[
                { label: "INSTAGRAM", name: "instagram" },
                { label: "FACEBOOK", name: "facebook" },
                { label: "INDEED", name: "indeed" },
                { label: "WEBSITE URL", name: "website" },
                { label: "TWITTER", name: "twitter" },
                { label: "YOUTUBE", name: "youtube" },
                { label: "DRIBBLE", name: "dribble" },
                { label: "LINKEDIN", name: "linkedin" },
                { label: "DROPBOX", name: "dropbox" },
                { label: "GITHUB", name: "github" },
                { label: "BEHANCE", name: "behance" },
                { label: "SNAPCHAT", name: "snapchat" },
              ].map(({ label, name }) => (
                <div key={name} className="mt-4">
                  <label className="block text-gray-600 font-sans text-sm font-bold leading-snug">
                    {label}
                  </label>
                  <input
                    type="text"
                    placeholder={`www.${name}.com/your-id`}
                    name={name}
                    value={contact[name]}
                    onChange={handleInputChange}
                    className="input"
                  />
                </div>
              ))}
            </div>

            <h5 className="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400 mt-8">
              QR CODE
            </h5>

            <div className="mt-8">
              <div className="mb-6">
                <p className="block text-gray-600 font-sans text-sm font-bold leading-snug">
                  UPI ID
                </p>
                <input
                  type="text"
                  name="upiId"
                  value={qrcodeImage.upiId}
                  onChange={handleInputChange}
                  className="input"
                  placeholder="Enter UPI Id"
                />
              </div>

              <p className="block text-gray-600 font-sans text-sm font-bold leading-snug mt-6">
                UPLOAD QR CODE IMAGE
              </p>

              <div className="flex justify-start w-full max-w-[20rem] min-h-[18rem] border border-dashed bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 rounded-lg">
                <FileUpload
                  onChange={handleImageChange}
                  type="file"
                  name="qrcode"
                  accept="image/*"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-blue-600 font-semibold italic">
                  Disclaimer: (keep the image dimension of 500*500 for better
                  view)
                </span>
              </div>

              {imagePreview && (
                <div className="mt-4">
                  <p className="block text-gray-600 font-sans text-sm font-bold leading-snug mt-6">
                    UPDATING QR CODE PREVIEW:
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

              <div className="mt-4 flex justify-start items-center max-h-[200px] max-w-[200px] rounded-md overflow-hidden">
                {qrcodeImage && qrcodeImage?.filePath ? (
                  <img
                    src={`http://localhost:3002${qrcodeImage.filePath}`}
                    alt="QR Code"
                    className="w-auto max-h-full object-contain rounded-[10px]"
                  />
                ) : (
                  "N/A"
                )}
              </div>
            </div>

            <h5 className="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400 mt-8">
              PROFILE PICTURE
            </h5>

            <p className="block text-gray-600 font-sans text-sm font-bold leading-snug mt-6">
              UPLOAD PROFILE IMAGE
            </p>

            <div className="flex justify-start w-full mt-6 max-w-[20rem] min-h-[18rem] border border-dashed bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 rounded-lg">
              <FileUpload
                onChange={handleImageChangeProfile}
                type="file"
                name="profilepicture"
                accept="image/*"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm text-blue-600 font-semibold italic">
                Disclaimer: (keep the image dimension of 500*500 for better
                view)
              </span>
            </div>

            {profilePicturePreview && (
              <div className="mt-4">
                <p className="block text-gray-600 font-sans text-sm font-bold leading-snug mt-6">
                  UPDATING PROFILE PREVIEW:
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

            <div className="mt-4 flex justify-start items-center max-h-[200px] max-w-[200px] rounded-md overflow-hidden">
              {profilePicture && profilePicture?.pfpFilePath ? (
                <img
                  src={`http://localhost:3002${profilePicture.pfpFilePath}`}
                  alt="Profile Picture"
                  className="w-auto max-h-full object-contain rounded-[10px]"
                />
              ) : (
                "N/A"
              )}
            </div>

            <h5 className="mb-0 text-gray-600 text-[16px] font-semibold inline-block mr-2 leading-[1.4] bg-gray-100 px-10 py-2.5 border-l-[10px] border-yellow-400 mt-8">
              VCF
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              {[
                { label: "NAME", name: "name" },
                { label: "PHONE NO.", name: "phone" },
                { label: "EMAIL", name: "email" },
                { label: "COMPANY", name: "company" },
              ].map(({ label, name }) => (
                <div key={name} className="mb-4">
                  <label className="block text-gray-600 font-sans text-sm font-bold leading-snug">
                    {label}
                  </label>
                  <input
                    type={name === "phone" ? "number" : "text"}
                    name={name}
                    value={vcfData[name] || ""}
                    onChange={handleInputChange}
                    className="input"
                    placeholder={`Enter ${label.toLowerCase()}`}
                  />
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-between">
              <button
                type="submit"
                className="bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105"
              >
                Save
              </button>

              <button
                type="submit"
                onClick={handleTeamCardNav}
                className="bg-gradient-to-tr from-red-600 to-red-400 text-white rounded-lg font-semibold px-6 py-3 transition transform hover:scale-105"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditTeamDetails;
