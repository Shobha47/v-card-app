import React from "react";
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { useParams } from "react-router-dom";
import PersonIcon from "@mui/icons-material/Person";
import BrushIcon from "@mui/icons-material/Brush";
import CropFreeIcon from "@mui/icons-material/CropFree";
import AlternateEmailIcon from "@mui/icons-material/AlternateEmail";
import covid from "../image/covid.png";
import DownloadIcon from "@mui/icons-material/Download";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import CallIcon from "@mui/icons-material/Call";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { FaLinkedinIn } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { BiWorld } from "react-icons/bi";
import CheckIcon from "@mui/icons-material/Check";
import SensorOccupiedIcon from "@mui/icons-material/SensorOccupied";
import profilepicture from "../image/profilepicture.webp";
import { Helmet } from "react-helmet-async";
import api from "./api";
import "../styles/vcard.css";

function VCard() {
  const [formData, setFormData] = useState({
    introduction: "",
    companyName: "",
    companyAddress: "",
    designation: "",
  });
  const [userData, setUserData] = useState("");
  const [publicData, setPublicData] = useState({});
  const [aboutMeData, setAboutMeData] = useState("");
  const [serviceData, setServiceData] = useState("");
  const [contactData, setContactData] = useState("");
  const [qRCodeData, setQRCode] = useState("");
  const [logo, setLogo] = useState("");
  const [profilePictureData, setProfilePictureData] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const token = query.get("token"); // Get the token from the URL

  // State to track the active card
  const [activeCard, setActiveCard] = useState("about-card");
  const [preload, setPreload] = useState(true);
  const [showCompany, setShowCompany] = useState(false);
  const [message, setMessage] = useState("");
  const [AdminData, setAdminData] = useState({});
  const [prevCard, setPrevCard] = useState(null);
  const [animationClass, setAnimationClass] = useState({});
  //const [animationClass, setAnimationClass] = useState("fadeInRight");

  // Debug: Check location.search and token
  console.log("location.search:", location.search);
  console.log("Token:", token);
  //Retrive token

  // Click handler to change the active card
  // const handleMenuClick = (cardId) => {
  //   //setActiveCard(cardId);

  //   // if (cardId === activeCard) return;

  //   // const direction = cardId > activeCard ? "Left" : "Right";
  //   // setAnimationClass(`fadeOut${direction}`);

  //   // setTimeout(() => {
  //   //   setActiveCard(cardId);
  //   //   setAnimationClass(`fadeIn${direction}`);
  //   // }, 500); // Should match the animation duration

  //   if (cardId === activeCard) return;

  //   // Fade out the currently active card to the left
  //   setAnimationClass("fadeOutLeft");

  //   setTimeout(() => {
  //     // Set the newly clicked card and fade it in from the right
  //     setActiveCard(cardId);
  //     setAnimationClass("fadeInRightBig");
  //   }, 500); // Match this duration with your CSS animation timing
  // };

  const handleMenuClick = (cardId) => {
    setActiveCard(cardId);
    // if (cardId === activeCard) return;

    // setAnimationClass("fadeOutLeft");
    // setActiveCard(cardId);
    // setAnimationClass("fadeInLeft");
  };

  const { username, adminId } = useParams();

  console.log("USERNAME", username);

  console.log("Admin ID:", adminId);

  // useEffect(() => {
  //   if (username) {
  //     console.log("API is Called");

  //     api
  //       .get(`/public/${username}`)
  //       .then((response) => {
  //         if (response.data) {
  //           setPublicData(response.data.userData);
  //         }
  //       })
  //       .catch((error) => console.error("Failed to fetch Public data", error));
  //   }

  //   setTimeout(() => {
  //     setPreload(false);
  //   }, 5000);
  // }, [username]);

  // useEffect(() => {
  //   if (username && adminId) {
  //     console.log("API is Called with AdminId", adminId);

  //     api
  //       .post(`/public/admin/${username}`, { adminId })
  //       .then((response) => {
  //         if (response.data) {
  //           setPublicData(response.data.adminData);
  //         }
  //       })
  //       .catch((error) => console.error("Failed to fetch Public data", error));
  //   }

  //   setTimeout(() => {
  //     setPreload(false);
  //   }, 5000);
  // }, [adminId]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (adminId && username) {
          console.log("Admin API is Called with AdminId:", adminId);
          const response = await api.post(`/public/admin/${username}`, {
            adminId,
          });
          if (response.data) setPublicData(response.data.adminData);
        } else if (username) {
          console.log("User API is Called");
          const response = await api.get(`/public/${username}`);
          if (response.data) setPublicData(response.data.userData);
        }
      } catch (error) {
        if (error.response && error.response.status === 301) {
          // 🔄 Redirect based on the URL provided by the backend
          window.location.href = error.response.data.redirectUrl;
        } else {
          console.error("Error fetching Public data:", error);
        }
      } finally {
        setTimeout(() => setPreload(false), 5000);
      }
    };

    fetchData();
  }, [username, adminId]);

  console.log("Public Data", publicData?.businessCards);
  console.log("Public Data All", publicData?.company);

  useEffect(() => {
    // Set the logo when profilePictureData is updated
    if (publicData.profileimages && publicData.profileimages?.logoFilePath) {
      setLogo(`http://localhost:3002${publicData.profileimages?.logoFilePath}`);
    } else {
      setLogo(
        `http://localhost:3002${publicData?.company?.companylogoFilePath}`
      );
    }
  }, [publicData]);

  const handleDownload = async (event) => {
    // Prevent the default anchor click behavior
    event.preventDefault();

    try {
      // Fetch the VCF file
      // Replace with the correct username
      const response = await axios.get(
        `http://localhost:3002/public/download-vcf/${username}`,
        {
          responseType: "blob", // Needed for file download
        }
      );

      console.log("line109", username);

      // Create a URL for the blob
      const url = window.URL.createObjectURL(new Blob([response.data]));

      // Create a temporary link element
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${username}.vcf`); // Set the file name for download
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

  const handleAdminVcfDownload = async (event) => {
    // Prevent the default anchor click behavior
    event.preventDefault();

    try {
      // Determine if the user is an admin by checking if companyName exists
      const isAdmin = !!publicData?.company?.companyName;

      // Determine the URL based on whether the user is an admin or not
      const url = isAdmin
        ? `http://localhost:3002/public/download-vcf/admin/${publicData?.company?.companyName}/${username}`
        : `http://localhost:3002/public/download-vcf/${username}`;

      // Fetch the VCF file
      const response = await axios.get(url, {
        responseType: "blob", // Needed for file download
      });
      console.log(
        "get Admin vcf download data",
        publicData?.company?.companyName,
        username
      );

      // Create a URL for the blob
      const blobUrl = window.URL.createObjectURL(new Blob([response.data]));

      // Create a temporary link element
      const link = document.createElement("a");
      link.href = blobUrl;
      link.setAttribute("download", `${username}.vcf`); // Set the file name for download
      document.body.appendChild(link);

      // Programmatically trigger the download
      link.click();

      // Cleanup
      link.remove();
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Error in downloading VCF file:", error);
      setMessage("Failed to download VCF file.");
    }
  };

  useEffect(() => {
    // Toggle between designation and company name repeatedly
    const interval = setInterval(() => {
      setShowCompany((prevShowCompany) => !prevShowCompany);
    }, 3000); // Adjust time based on the animation length (6 seconds for a smooth transition)

    return () => clearInterval(interval); // Cleanup the interval
  }, []);

  const email =
    publicData?.users?.email || publicData?.businessCards?.[0]?.email || "";

  // Utility function to convert text to Camel Case
  const toCamelCase = (text) => {
    if (!text) return "";
    return text
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  // console.log("USERDATA", userData);
  // console.log("ABOUT ME", aboutMeData);
  // console.log("Service", serviceData);
  // console.log("Contact", contactData);
  // console.log("QRCode", qRCodeData);
  // console.log("Profile", profilePictureData);
  // console.log("Logo", logo);
  // console.log("public data", publicData);
  // console.log("public data userData", publicData.userData?.abouts);

  return (
    <div className="dark">
      <Helmet>
        <title>{`${toCamelCase(username || "User")} - ${
          toCamelCase(publicData.businessCards?.[0]?.designation) ||
          toCamelCase(publicData.abouts?.designation)
        } | ${
          toCamelCase(publicData.company?.companyName) ||
          toCamelCase(publicData.abouts?.companyName)
        }`}</title>
        <meta
          name="description"
          content={`View ${toCamelCase(username)}'s profile details.`}
        />
      </Helmet>

      <div
        className={
          (publicData && publicData.abouts?.color) || publicData.company?.color
        }
      >
        <div class="page new-skin">
          {preload && publicData && (
            <div class="preloader">
              <div class="centrize full-width">
                <div class="vertical-center">
                  <div class="spinner">
                    <div class="double-bounce1"></div>

                    <div class="double-bounce2"></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div class="background gradient">
            <ul class="bg-bubbles">
              <li></li>

              <li></li>

              <li></li>

              <li></li>

              <li></li>

              <li></li>

              <li></li>

              <li></li>

              <li></li>

              <li></li>
            </ul>
          </div>

          <div
            class="container opened"
            data-animation-in="fadeInLeft"
            data-animation-out="fadeOutLeft"
          >
            <header class="header">
              <div class="profile">
                <div className="title text-xl text-blue-950 font-semibold">
                  {publicData.users?.name ||
                    publicData.businessCards?.[0]?.name}
                </div>

                <div class="subtitle subtitle-typed">
                  <div class="typing-title">
                    <p>
                      {publicData.abouts?.designation} ||{" "}
                      {publicData.businessCards?.[0]?.designation}
                    </p>

                    <p>
                      {publicData.abouts?.companyName ||
                        publicData.company?.companyName}
                    </p>
                  </div>
                </div>
              </div>

              <div class="top-menu">
                <ul>
                  <li
                    className={activeCard === "about-card" ? "active" : ""}
                    onClick={() => handleMenuClick("about-card")}
                  >
                    <a className="cursor-pointer">
                      {" "}
                      {/* href="#about-card" */}
                      <span class="icon ion-person ion-android-add">
                        <PersonIcon />
                      </span>
                      <span class="link">About</span>
                    </a>
                  </li>

                  <li
                    className={activeCard === "service-card" ? "active" : ""}
                    onClick={() => handleMenuClick("service-card")}
                  >
                    <a className="cursor-pointer">
                      {" "}
                      {/* href="#service-card" */}
                      <span class="icon ion-paintbrush">
                        <BrushIcon />
                      </span>
                      <span class="link">Services</span>
                    </a>
                  </li>

                  <li
                    className={activeCard === "payment-card" ? "active" : ""}
                    onClick={() => handleMenuClick("payment-card")}
                  >
                    <a className="cursor-pointer">
                      {" "}
                      {/* href="#payment-card" */}
                      <span class="icon ion-qr-scanner">
                        <CropFreeIcon />
                      </span>
                      <span class="link">Pay</span>
                    </a>
                  </li>

                  <li
                    className={activeCard === "contacts-card" ? "active" : ""}
                    onClick={() => handleMenuClick("contacts-card")}
                  >
                    <a className="cursor-pointer">
                      {" "}
                      {/* href="#contacts-card" */}
                      <span class="icon ion-at">
                        <AlternateEmailIcon />
                      </span>
                      <span class="link">Contact</span>
                    </a>
                  </li>
                </ul>
              </div>
            </header>

            <div class="card-started" id="home-card">
              <div class="profile">
                <div
                  className="slide"
                  style={{ backgroundImage: `url(${logo})` }}
                ></div>

                <div class="image">
                  {publicData.profileimages?.pfpFilePath ||
                  publicData.businessCards?.[0]?.profilePicture?.pfpFilePath ? (
                    <img
                      src={`http://localhost:3002${
                        publicData.profileimages?.pfpFilePath ||
                        publicData.businessCards?.[0]?.profilePicture
                          ?.pfpFilePath
                      }`}
                      alt="Profile Picture"
                    />
                  ) : (
                    <img src={profilepicture} alt="Default Profile Picture" />
                  )}
                </div>

                <div class="badge">
                  <img src={covid} alt="I am Vaccinated" />
                </div>

                <div class="title pt-4 text-xl text-blue-950 font-semibold capitalize">
                  {publicData.users?.name ||
                    publicData.businessCards?.[0]?.name}
                </div>

                <div class="subtitle subtitle-typed">
                  <div className="typing-title">
                    {!showCompany && (
                      <p className="designation uppercase">
                        {publicData.abouts?.designation ||
                          publicData?.businessCards?.[0]?.designation}
                      </p>
                    )}

                    {showCompany && (
                      <p className="companyName uppercase">
                        {publicData.abouts?.companyName ||
                          publicData.company?.companyName}
                      </p>
                    )}
                  </div>
                </div>

                <div class="social">
                  <a
                    target="_blank"
                    href={
                      publicData.contacts?.indeed ||
                      publicData?.businessCards?.[0]?.contacts?.indeed
                    }
                  >
                    <span className="social-icons text-[#323232] hover:text-[#0856C1]">
                      <FaLinkedinIn />
                    </span>
                  </a>

                  <a
                    target="_blank"
                    href={
                      publicData.contacts?.twitter ||
                      publicData?.businessCards?.[0]?.contacts?.twitter
                    }
                  >
                    <span class=" social-icons text-[#323232] hover:text-[#0856C1]">
                      <FaTwitter />
                    </span>
                  </a>

                  <a
                    target="_blank"
                    href={
                      publicData.contacts?.facebook ||
                      publicData?.businessCards?.[0]?.contacts?.facebook
                    }
                  >
                    <span class=" social-icons text-[#323232] hover:text-[#0856C1]">
                      <FaFacebookF />
                    </span>
                  </a>

                  <a
                    target="_blank"
                    href={
                      publicData.contacts?.instagram ||
                      publicData?.businessCards?.[0]?.contacts?.instagram
                    }
                  >
                    <span class=" social-icons text-[#323232] hover:text-[#0856C1]">
                      <FaInstagram />
                    </span>
                  </a>

                  <a
                    target="_blank"
                    href={
                      publicData.contacts?.website ||
                      publicData?.businessCards?.[0]?.contacts?.website
                    }
                  >
                    <span class=" social-icons text-[#323232] hover:text-[#0856C1]">
                      <BiWorld />
                    </span>
                  </a>
                </div>

                <div class="lnks">
                  <a
                    role="button"
                    aria-label="Download VCF file"
                    href="/vcf"
                    className="lnk"
                    onClick={handleAdminVcfDownload}
                  >
                    <span className="text font-semibold">Download VCF</span>
                    <span className="ion ion-archive">
                      <DownloadIcon style={{ fontSize: 20 }} />
                    </span>
                  </a>

                  <a
                    href={`https://api.whatsapp.com/send?phone=${
                      publicData.users?.phoneno ||
                      publicData?.businessCards?.[0]?.phoneno
                    }&amp;text=Hi!%20Got%20your%20number%20from%20vC@rd.%20Can%20we%20connect?`}
                    target="_blank"
                    class="lnk"
                  >
                    <span class="text font-semibold">WhatsApp Me</span>

                    <span class="fa fa-whatsapp">
                      <WhatsAppIcon style={{ fontSize: 20 }} />
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {activeCard === "about-card" && (
              <div
                className={`card-inner animated ${animationClass}`}
                id="about-card"
              >
                <div class="card-wrap">
                  <div class="content about mrb0-mobile">
                    <div class="title">
                      <span className="first-word">About</span> Me
                    </div>

                    <div class="row">
                      <div class="col col-d-12 col-t-12 col-m-12 border-line-v">
                        <div class="text-box">
                          <p>
                            {publicData.abouts?.introduction ||
                              publicData.businessCards?.[0]?.introduction ||
                              "Introduction..."}
                          </p>
                        </div>
                      </div>

                      <div class="col col-d-12 col-t-12 col-m-12 border-line-v">
                        <div className="info-list">
                          <ul>
                            <li>
                              <strong>Designation . . .</strong>{" "}
                              {publicData.abouts?.designation ||
                                publicData?.businessCards?.[0]?.designation ||
                                "-"}
                            </li>

                            <li>
                              <strong>Company Name . . .</strong>{" "}
                              {publicData.abouts?.companyName ||
                                publicData.company?.companyName ||
                                "-"}
                            </li>

                            <li>
                              <strong>Email Address . . .</strong>{" "}
                              <a
                                href={
                                  email
                                    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`
                                    : "#"
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {email || "-"}
                              </a>
                            </li>

                            <li>
                              <strong>Contact Number . . .</strong>
                              <a
                                href={`tel:${
                                  publicData.users?.phoneno ||
                                  publicData?.businessCards?.[0]?.phoneno
                                }`}
                              >
                                +91{" "}
                                {publicData.users?.phoneno ||
                                  publicData?.businessCards?.[0]?.phoneno ||
                                  "-"}
                              </a>
                            </li>

                            <li>
                              <strong>Company Address . . .</strong>
                              {publicData.abouts?.companyAddress ||
                                publicData.company?.companyAddress ||
                                "-"}
                            </li>
                          </ul>
                        </div>
                      </div>

                      <div class="clear"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeCard === "service-card" && (
              <div
                className={`card-inner animated ${animationClass}`}
                id="service-card"
              >
                <div class="card-wrap">
                  <div class="content works mrb0-mobile">
                    <div class="title">
                      <span className="first-word">About</span> the Company
                    </div>

                    <div class="row border-line-v">
                      <div class="col col-d-12 col-t-12 col-m-12 border-line-v ptb15-mobile">
                        <div class="text-box">
                          <p>
                            {publicData.services?.serviceIntroduction ||
                              publicData?.businessCards?.[0]?.service
                                ?.introduction ||
                              "Service Introduction..."}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div class="clear"></div>
                  </div>

                  <div class="content skills mrb0-mobile">
                    <div class="title">
                      <span className="first-word">Services</span> We Offer
                    </div>

                    <div class="row border-line-v">
                      <div class="col serv col-d-6 col-t-6 col-m-12 border-line-v">
                        <div class="skills-list list">
                          <ul class="pt20-mobile">
                            <li>
                              <div>
                                <span>
                                  <CheckIcon
                                    style={{ fontSize: 20 }}
                                    className="mr-4"
                                  />
                                </span>
                                {publicData.services?.serviceName1 ||
                                  publicData?.businessCards?.[0]?.service
                                    ?.serviceName1 ||
                                  "-"}
                              </div>
                            </li>

                            <li>
                              <div>
                                <span>
                                  <CheckIcon
                                    style={{ fontSize: 20 }}
                                    className="mr-4"
                                  />
                                </span>
                                {publicData.services?.serviceName2 ||
                                  publicData?.businessCards?.[0]?.service
                                    ?.serviceName2 ||
                                  "-"}
                              </div>
                            </li>

                            <li>
                              <div>
                                <span>
                                  <CheckIcon
                                    style={{ fontSize: 20 }}
                                    className="mr-4"
                                  />
                                </span>
                                {publicData.services?.serviceName3 ||
                                  publicData?.businessCards?.[0]?.service
                                    ?.serviceName3 ||
                                  "-"}
                              </div>
                            </li>

                            <li>
                              <div>
                                <span>
                                  <CheckIcon
                                    style={{ fontSize: 20 }}
                                    className="mr-4"
                                  />
                                </span>
                                {publicData.services?.serviceName4 ||
                                  publicData?.businessCards?.[0]?.service
                                    ?.serviceName4 ||
                                  "-"}
                              </div>
                            </li>

                            <li>
                              <div>
                                <span>
                                  <CheckIcon
                                    style={{ fontSize: 20 }}
                                    className="mr-4"
                                  />
                                </span>
                                {publicData.services?.serviceName5 ||
                                  publicData?.businessCards?.[0]?.service
                                    ?.serviceName5 ||
                                  "-"}
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>

                      <div class="col serv col-d-6 col-t-6 col-m-12 border-line-v">
                        <div class="skills-list list">
                          <ul class="pt0-mobile">
                            <li>
                              <div>
                                <span>
                                  <CheckIcon
                                    style={{ fontSize: 20 }}
                                    className="mr-4"
                                  />
                                </span>
                                {publicData.services?.serviceName6 ||
                                  publicData?.businessCards?.[0]?.service
                                    ?.serviceName6 ||
                                  "-"}
                              </div>
                            </li>

                            <li>
                              <div>
                                <span>
                                  <CheckIcon
                                    style={{ fontSize: 20 }}
                                    className="mr-4"
                                  />
                                </span>
                                {publicData.services?.serviceName7 ||
                                  publicData?.businessCards?.[0]?.service
                                    ?.serviceName7 ||
                                  "-"}
                              </div>
                            </li>

                            <li>
                              <div>
                                <span>
                                  <CheckIcon
                                    style={{ fontSize: 20 }}
                                    className="mr-4"
                                  />
                                </span>
                                {publicData.services?.serviceName8 ||
                                  publicData?.businessCards?.[0]?.service
                                    ?.serviceName8 ||
                                  "-"}
                              </div>
                            </li>

                            <li>
                              <div>
                                <span>
                                  <CheckIcon
                                    style={{ fontSize: 20 }}
                                    className="mr-4"
                                  />
                                </span>
                                {publicData.services?.serviceName9 ||
                                  publicData?.businessCards?.[0]?.service
                                    ?.serviceName9 ||
                                  "-"}
                              </div>
                            </li>

                            <li>
                              <div>
                                <span>
                                  <CheckIcon
                                    style={{ fontSize: 20 }}
                                    className="mr-4"
                                  />
                                </span>
                                {publicData.services?.serviceName10 ||
                                  publicData?.businessCards?.[0]?.service
                                    ?.serviceName10 ||
                                  "-"}
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div class="clear"></div>
                  </div>
                </div>
              </div>
            )}

            {activeCard === "payment-card" && (
              <div
                className={`card-inner animated ${animationClass} blog`}
                id="payment-card"
              >
                <div class="card-wrap">
                  <div class="content blog mrb0-mobile">
                    <div class="title">
                      <span>
                        <span className="first-word">Scan</span> the QR Code to
                        make direct payment
                      </span>
                    </div>

                    <div class="row">
                      <div class="col col-d-6 col-t-6 col-m-12 pb0">
                        <div class="image">
                          {publicData?.qrcodes?.qrCodeUpi ||
                          publicData?.qrcodes?.qrCodeFilePath ||
                          publicData?.businessCards?.[0]?.qrCode ||
                          publicData?.businessCards?.[0]?.qrCode?.qrCodeUpi ? (
                            <div className="pb-0">
                              <div className="flex justify-start items-center pb-3 pay-code">
                                <span>
                                  <SensorOccupiedIcon
                                    style={{ fontSize: 22 }}
                                    className="mr-4"
                                  />
                                </span>
                                <p className="">
                                  {publicData.qrcodes?.qrCodeUpi ||
                                    publicData?.businessCards?.[0]?.qrCode
                                      ?.qrCodeUpi ||
                                    "N/A"}
                                </p>
                              </div>

                              {publicData?.qrcodes?.qrCodeFilePath ||
                                (publicData?.businessCards?.[0]?.qrCode
                                  ?.qrCodeFilePath && (
                                  <img
                                    className="h-[200px]"
                                    src={`http://localhost:3002${
                                      publicData.qrcodes?.qrCodeFilePath ||
                                      publicData?.businessCards?.[0]?.qrCode
                                        ?.qrCodeFilePath
                                    }`}
                                    alt="QR Code"
                                  />
                                ))}
                            </div>
                          ) : (
                            <p>
                              No Payment Method Available. <br />
                              Contact me for further details.
                            </p>
                          )}
                        </div>
                      </div>

                      <div class="clear"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeCard === "contacts-card" && (
              <div
                className={`card-inner animated ${animationClass} contacts`}
                id="contacts-card"
              >
                <div class="card-wrap">
                  <div class="content contacts mb20-mobile">
                    <div class="title">
                      <span className="first-word">Get</span> in Touch
                    </div>

                    <div class="row">
                      <div class="col-d-12 col-t-12 col-m-12 border-line-v">
                        <div class="contact-lnks">
                          <a
                            href={`tel:${
                              publicData.users?.phoneno ||
                              publicData?.businessCards?.[0]?.phoneno
                            }`}
                            class="lnk"
                          >
                            <span class="text font-semibold">Call Me</span>

                            <span class="fa fa-phone">
                              <CallIcon style={{ fontSize: 20 }} />
                            </span>
                          </a>

                          <a
                            class="lnk"
                            href={`https://api.whatsapp.com/send?phone=${
                              publicData.users?.phoneno ||
                              publicData?.businessCards?.[0]?.phoneno
                            }&amp;text=Hi!%20Got%20your%20number%20from%20vC@rd.%20Can%20we%20connect?`}
                            id="whatsapp"
                            target="blank"
                          >
                            <span class="text font-semibold">WhatsApp</span>

                            <span class="fa fa-whatsapp">
                              <WhatsAppIcon style={{ fontSize: 20 }} />
                            </span>
                          </a>

                          <a
                            href={
                              publicData.contacts?.mapLink ||
                              publicData.company?.mapLink
                            }
                            target="_blank"
                            class="lnk"
                          >
                            <span class="text font-semibold">Visit Us</span>

                            <span class="fa fa-map-marker">
                              <LocationOnIcon style={{ fontSize: 20 }} />
                            </span>
                          </a>
                        </div>
                      </div>

                      <div class="clear"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <p class="license">
            Powered By{" "}
            <a
              href="https://www.webtechneeq.com"
              target="_blank"
              rel="noreferrer"
            >
              Web Techneeq
            </a>
            . &#169; 2021 - 2024.{" "}
            <span class="text">
              <a href="https://v-card.pro/" target="_blank" rel="noreferrer">
                Get your own vC@rd
              </a>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default VCard;
