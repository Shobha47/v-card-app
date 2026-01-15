import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { Outlet } from "react-router-dom";
import { useNavigate, useLocation } from "react-router-dom";
import PaymentIcon from "@mui/icons-material/Payment";
import ContactsIcon from "@mui/icons-material/Contacts";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import WysiwygIcon from "@mui/icons-material/Wysiwyg";
import LogoutIcon from "@mui/icons-material/Logout";
import FavoriteIcon from "@mui/icons-material/Favorite";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import PresentToAllIcon from "@mui/icons-material/PresentToAll";
import SettingsIcon from "@mui/icons-material/Settings";
import PersonSearchIcon from "@mui/icons-material/PersonSearch";
import MenuIcon from "@mui/icons-material/Menu";
import { OverlayPanel } from "primereact/overlaypanel";
import DownloadIcon from "@mui/icons-material/Download";
import Logout from "./LogoutModal";
import api from "../component/api";

function Test() {
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const [model, setModel] = useState("Dashboard");
  const [dashboardContent, setDashboardContent] = useState(true);
  const [dashboardMenu, setDashboardMenu] = useState(false);
  const [aboutMenu, setAboutMenu] = useState(false);
  const [serviceMenu, setServiceMenu] = useState(false);
  const [qrCodeMenu, setQRCodeMenu] = useState(false);
  const [contactMenu, setContactMenu] = useState(false);
  const [settingsMenu, setSettingsMenu] = useState(false);
  const [menuBar, setMenuBar] = useState(false);
  const [pfp, setPfpMenu] = useState(false);
  const [vcfMenu, setVCF] = useState(false);
  const [navCard, setNavCard] = useState(false);
  const navCardRef = useRef(null); // To reference the navCard element
  const op = useRef(null); // Initialize the ref for OverlayPanel
  const [isModalOpen, setIsModalOpen] = useState(false);

  const token = sessionStorage.getItem("token"); // Assuming the token is stored in sessionStorage

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = sessionStorage.getItem("token"); // Assuming the token is stored in sessionStorage
        if (!token) {
          setError("No token found. Please log in.");
          return navigate("/signin");
        }

        const response = await axios.get("http://localhost:3002/user", {
          headers: {
            Authorization: token,
          },
        });

        setUserData(response.data);
      } catch (error) {
        console.error("Error in fetching user data:", error);
        setError("Failed to load user data.");

        if (error.response && error.response.status === 403) {
          sessionStorage.removeItem("token");
          navigate("/signin");
        }
      }
    };

    fetchUserData();
  }, [navigate]);

  console.log("Token", token);

  //console.log(`http://localhost:3000/${userData.user.name}?token=${encodeURIComponent(token)}`);

  const handleNavCard = () => {
    setNavCard(!navCard);
  };

  useEffect(() => {
    // Helper function to reset all menus
    const resetMenus = () => {
      setDashboardMenu(false);
      setAboutMenu(false);
      setServiceMenu(false);
      setQRCodeMenu(false);
      setContactMenu(false);
      setPfpMenu(false);
      setSettingsMenu(false);
      setVCF(false);
      setMenuBar(false);
    };

    resetMenus();

    if (location.pathname === "/dashboard") {
      setDashboardMenu(true);
      setModel("Dashboard");
    } else if (location.pathname === "/about") {
      setAboutMenu(true);
      setDashboardMenu(false);
      setModel("About");
    } else if (location.pathname === "/service") {
      setServiceMenu(true);
      setDashboardMenu(false);
      setModel("service");
    } else if (location.pathname === "/contact") {
      setContactMenu(true);
      setDashboardMenu(false);
      setModel("contact");
    } else if (location.pathname === "/vcf") {
      setVCF(true);
      setDashboardMenu(false);
      setModel("vcf");
    } else if (location.pathname === "/payment") {
      setQRCodeMenu(true);
      setDashboardMenu(false);
      setModel("payment");
    } else if (location.pathname === "/profile") {
      setPfpMenu(true);
      setDashboardMenu(false);
      setModel("profile");
    } else if (location.pathname === "/settings") {
      setSettingsMenu(true);
      setDashboardMenu(false);
      setModel("settings");
    }
  }, [location, navigate]);

  console.log("Location", location.pathname);

  useEffect(() => {
    if (model) {
      setDashboardContent(false);
    }
  }, [model]);

  const handleLogOut = () => {
    sessionStorage.removeItem("token");
    setUserData(null);
    setError(null);

    navigate("/signin");
  };

  // Function to open the modal
  const openLogoutModal = () => {
    setIsModalOpen(true);
  };

  // Function to close the modal
  const closeLogoutModal = () => {
    setIsModalOpen(false);
  };

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!userData) {
    return (
      <div>
        <div class="preloader">
          <div class="centrize full-width bg-black">
            <div class="vertical-center">
              <div class="spinner">
                <div class="double-bounce1"></div>

                <div class="double-bounce2"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleModel = (e) => {
    const name = e.currentTarget.getAttribute("data-name");
    setModel(name);
    setNavCard(false);

    // Helper function to reset all menus
    const resetMenus = () => {
      setDashboardMenu(false);
      setAboutMenu(false);
      setServiceMenu(false);
      setQRCodeMenu(false);
      setContactMenu(false);
      setPfpMenu(false);
      setSettingsMenu(false);
      setVCF(false);
      setMenuBar(false);
    };

    resetMenus();

    switch (name) {
      case "dashboard":
        navigate("/dashboard");
        setDashboardMenu(true);
        setModel("Dashboard");
        break;
      case "aboutme":
        navigate("/about");
        setAboutMenu(true);
        setModel("About");
        break;
      case "service":
        navigate("/service");
        setServiceMenu(true);
        setModel("Service");
        break;
      case "payment":
        navigate("/payment");
        setQRCodeMenu(true);
        setModel("Payment");
        break;
      case "contact":
        navigate("/contact");
        setContactMenu(true);
        setModel("Contact");
        break;
      case "vcf":
        navigate("/vcf");
        setVCF(true);
        setModel("VCF");
        break;
      case "pfp":
        navigate("/profile");
        setPfpMenu(true);
        setModel("Profile");
        break;
      case "settings":
        navigate("/settings");
        setSettingsMenu(true);
        setModel("Settings");
        break;
      default:
        break;
    }
  };

  console.log("About Menu", aboutMenu);

  const handleMenuBar = () => {
    setMenuBar(!menuBar);
  };

  const handleNavDashboard = () => {
    navigate("/dashboard");
    setDashboardMenu(true);
    setAboutMenu(false);
    setServiceMenu(false);
    setQRCodeMenu(false);
    setContactMenu(false);
    setPfpMenu(false);
    setSettingsMenu(false);
    setMenuBar(false);
    setNavCard(false);
    setVCF(false);
  };

  console.log("Model", model);

  return (
    <div className="blue">
      <div class="min-h-screen bg-gray-100">
        <aside class="overflow-y-scroll bg-gradient-to-br from-gray-800 to-gray-900 -translate-x-80 fixed inset-0 z-50 my-4 ml-4 h-[calc(100vh-32px)] w-72 rounded-xl transition-transform duration-300 xl:translate-x-0">
          <div class="relative border-b border-white/20">
            <a class="flex items-center gap-4 py-6 px-8" href="#/">
              <h6 class="block antialiased tracking-normal font-sans text-base font-semibold leading-relaxed text-white">
                Dashboard
              </h6>
            </a>
            <button
              class="middle none font-sans font-medium text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none w-8 max-w-[32px] h-8 max-h-[32px] rounded-lg text-xs text-white hover:bg-white/10 active:bg-white/30 absolute right-0 top-0 grid rounded-br-none rounded-tl-none xl:hidden"
              type="button"
            >
              <span class="absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2.5"
                  stroke="currentColor"
                  aria-hidden="true"
                  class="h-5 w-5 text-white"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              </span>
            </button>
          </div>
          <div class="m-4">
            <ul class="mb-4 flex flex-col gap-1">
              <li>
                <div className="input-aside">
                  <button
                    data-name="dashboard"
                    onClick={handleModel}
                    className={
                      dashboardMenu
                        ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                        : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                    }
                    type="button"
                  >
                    <HomeRoundedIcon className="text-gray-100" />
                    <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                      dashboard
                    </p>
                  </button>
                </div>
              </li>
              <li>
                <div className="input-aside">
                  <button
                    onClick={handleModel}
                    data-name="aboutme"
                    class={
                      aboutMenu
                        ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                        : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                    }
                    type="button"
                  >
                    <AccountCircleIcon className="text-gray-100" />
                    <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                      About
                    </p>
                  </button>
                </div>
              </li>
              <li>
                <div className="input-aside">
                  <button
                    data-name="service"
                    onClick={handleModel}
                    class={
                      serviceMenu
                        ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                        : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                    }
                    type="button"
                  >
                    <WysiwygIcon className="text-gray-100" />
                    <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                      Service
                    </p>
                  </button>
                </div>
              </li>
              <li>
                <div className="input-aside">
                  <button
                    data-name="payment"
                    onClick={handleModel}
                    class={
                      qrCodeMenu
                        ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                        : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                    }
                    type="button"
                  >
                    <PaymentIcon className="text-gray-100" />
                    <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                      Payment
                    </p>
                  </button>
                </div>
              </li>
              <li>
                <div className="input-aside">
                  <button
                    data-name="contact"
                    onClick={handleModel}
                    class={
                      contactMenu
                        ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                        : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                    }
                    type="button"
                  >
                    <PersonSearchIcon className="text-gray-100" />
                    <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                      Contact
                    </p>
                  </button>
                </div>
              </li>
              <li>
                <div className="input-aside">
                  <button
                    data-name="vcf"
                    onClick={handleModel}
                    class={
                      vcfMenu
                        ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                        : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                    }
                    type="button"
                  >
                    <DownloadIcon className="text-gray-100" />
                    <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                      VCF
                    </p>
                  </button>
                </div>
              </li>
              <li>
                <div className="input-aside">
                  <button
                    data-name="pfp"
                    onClick={handleModel}
                    class={
                      pfp
                        ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                        : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                    }
                    type="button"
                  >
                    <ContactsIcon className="text-gray-100" />
                    <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                      Profile Picture
                    </p>
                  </button>
                </div>
              </li>
            </ul>
            <ul class="mb-4 flex flex-col gap-1">
              <li class="mx-3.5 mt-4 mb-2">
                <p class="contents antialiased font-sans text-sm leading-normal text-white font-black uppercase opacity-75">
                  Card
                </p>
              </li>
              <li>
                <a
                  className="input-aside"
                  href={`http://localhost:3000/u/${userData.user.username}`}
                  target="_blank"
                >
                  <button
                    class="middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                    type="button"
                  >
                    <PresentToAllIcon className="text-gray-100" />
                    <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                      View Card
                    </p>
                  </button>
                </a>
              </li>
            </ul>
            <ul class="mb-4 flex flex-col gap-1">
              <li class="mx-3.5 mt-4 mb-2">
                <p class="contents antialiased font-sans text-sm leading-normal text-white font-black uppercase opacity-75">
                  auth pages
                </p>
              </li>
              <li>
                <div className="input-aside">
                  <button
                    data-name="settings"
                    onClick={handleModel}
                    class={
                      settingsMenu
                        ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                        : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                    }
                    type="button"
                  >
                    <SettingsIcon className="text-gray-100" />
                    <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                      Settings
                    </p>
                  </button>
                </div>
              </li>
              <li>
                <a className="input-aside" href="#">
                  <button
                    onClick={openLogoutModal}
                    class="middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                    type="button"
                  >
                    <LogoutIcon className="text-gray-100" />
                    <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                      logout
                    </p>
                  </button>
                </a>
              </li>
            </ul>
          </div>
        </aside>

        <aside class="overflow-y-scroll bg-gradient-to-br from-gray-800 to-gray-900 -translate-x-80 xl:-translate-x-80 fixed inset-0 z-50 my-4 ml-4 h-[calc(100vh-32px)] w-24 rounded-xl transition-transform duration-300 md:translate-x-0">
          <div class="relative border-b border-white/20">
            <a
              class="flex justify-center items-center gap-4 py-6 px-8"
              href="#/"
            >
              <AccountCircleIcon className="text-gray-100" />
            </a>
          </div>
          <div class="m-4">
            <ul class="mb-4 flex flex-col gap-1">
              <li>
                <div className="input-aside">
                  <button
                    data-name="dashboard"
                    onClick={handleModel}
                    className={
                      dashboardMenu
                        ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                        : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex justify-center items-center gap-4 px-4 capitalize"
                    }
                    type="button"
                  >
                    <HomeRoundedIcon className="text-gray-100" />
                  </button>
                </div>
              </li>
              <li>
                <div className="input-aside">
                  <button
                    onClick={handleModel}
                    data-name="aboutme"
                    class={
                      aboutMenu
                        ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                        : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex justify-center items-center gap-4 px-4 capitalize"
                    }
                    type="button"
                  >
                    <AccountCircleIcon className="text-gray-100" />
                  </button>
                </div>
              </li>
              <li>
                <div className="input-aside">
                  <button
                    data-name="service"
                    onClick={handleModel}
                    class={
                      serviceMenu
                        ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                        : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex justify-center items-center gap-4 px-4 capitalize"
                    }
                    type="button"
                  >
                    <WysiwygIcon className="text-gray-100" />
                  </button>
                </div>
              </li>
              <li>
                <div className="input-aside">
                  <button
                    data-name="payment"
                    onClick={handleModel}
                    class={
                      qrCodeMenu
                        ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                        : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex justify-center items-center gap-4 px-4 capitalize"
                    }
                    type="button"
                  >
                    <PaymentIcon className="text-gray-100" />
                  </button>
                </div>
              </li>
              <li>
                <div className="input-aside">
                  <button
                    data-name="contact"
                    onClick={handleModel}
                    class={
                      contactMenu
                        ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                        : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex justify-center items-center gap-4 px-4 capitalize"
                    }
                    type="button"
                  >
                    <PersonSearchIcon className="text-gray-100" />
                  </button>
                </div>
              </li>
              <li>
                <div className="input-aside">
                  <button
                    data-name="vcf"
                    onClick={handleModel}
                    class={
                      vcfMenu
                        ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                        : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex justify-center items-center gap-4 px-4 capitalize"
                    }
                    type="button"
                  >
                    <DownloadIcon className="text-gray-100" />
                  </button>
                </div>
              </li>
              <li>
                <div className="input-aside">
                  <button
                    data-name="pfp"
                    onClick={handleModel}
                    class={
                      pfp
                        ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                        : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex justify-center items-center gap-4 px-4 capitalize"
                    }
                    type="button"
                  >
                    <ContactsIcon className="text-gray-100" />
                  </button>
                </div>
              </li>
            </ul>
            <ul class="mb-4 flex flex-col gap-1">
              <li class="mx-3.5 mt-4 mb-2">
                <div class="flex justify-center items-center bg-gray-800">
                  <p class="contents antialiased font-sans text-sm leading-normal text-white font-black uppercase opacity-75">
                    Card
                  </p>
                </div>
              </li>
              <li>
                <a
                  className="input-aside"
                  href={`http://localhost:3000/u/${userData.user.username}`}
                  target="_blank"
                >
                  <button
                    class="middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex  justify-center items-center gap-4 px-4 capitalize"
                    type="button"
                  >
                    <PresentToAllIcon className="text-gray-100" />
                  </button>
                </a>
              </li>
            </ul>
            <ul class="mb-4 flex flex-col gap-1">
              <li class="mx-3.5 mt-4 mb-2">
                <div class="flex justify-center items-center bg-gray-800">
                  <p class="contents antialiased font-sans text-sm leading-normal text-white font-black uppercase opacity-75">
                    auth pages
                  </p>
                </div>
              </li>
              <li>
                <div className="input-aside">
                  <button
                    data-name="settings"
                    onClick={handleModel}
                    class={
                      settingsMenu
                        ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                        : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex justify-center items-center gap-4 px-4 capitalize"
                    }
                    type="button"
                  >
                    <SettingsIcon className="text-gray-100" />
                  </button>
                </div>
              </li>
              <li>
                <a className="input-aside" href="#">
                  <button
                    onClick={openLogoutModal}
                    class="middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex justify-center items-center gap-4 px-4 capitalize"
                    type="button"
                  >
                    <LogoutIcon className="text-gray-100" />
                  </button>
                </a>
              </li>
            </ul>
          </div>
        </aside>

        {/* Logout Modal */}
        <Logout
          isOpen={isModalOpen}
          onClose={closeLogoutModal}
          onLogout={handleLogOut}
        />

        <div class="p-4 xl:ml-80 md:ml-32">
          <nav class="block w-full max-w-full bg-transparent text-white shadow-none rounded-xl transition-all px-0 py-1">
            <div class="flex flex-row justify-between gap-6 md:flex-row md:items-center xl:mx-4">
              <div class="capitalize p-0">
                <nav aria-label="breadcrumb" class="w-max">
                  <ol class="flex  items-center justify-center w-full bg-opacity-60 rounded-md bg-transparent p-0 transition-all py-3">
                    <li class="flex justify-center items-center text-blue-gray-900 antialiased font-sans text-sm font-normal leading-normal cursor-pointer transition-colors duration-300 hover:text-light-blue-500">
                      <span name="dashboard" onClick={handleNavDashboard}>
                        <span class="block antialiased font-sans text-sm leading-normal text-blue-900 font-normal opacity-50 transition-all hover:text-blue-500 hover:opacity-100">
                          <HomeRoundedIcon />
                        </span>
                      </span>
                      <span class="text-gray-500 text-sm antialiased font-sans font-normal leading-normal mx-2 pointer-events-none select-none">
                        /
                      </span>
                    </li>
                    <li class="flex justify-center items-center text-blue-900 antialiased font-sans text-sm font-normal leading-normal cursor-pointer transition-colors duration-300 hover:text-blue-500">
                      <span class="block antialiased font-sans text-sm leading-normal text-blue-gray-900 font-normal">
                        {model}
                      </span>
                    </li>
                  </ol>
                </nav>
                <h6 class="block antialiased tracking-normal font-sans text-base font-semibold leading-relaxed text-gray-900">
                  {model}
                </h6>
              </div>
              <div class="flex items-center">
                <div class="mr-auto md:mr-4 md:w-56"></div>

                <button
                  onClick={handleMenuBar}
                  class="middle md:hidden ml-2 none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-md mx-2 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] flex items-center gap-4 capitalize"
                  type="button"
                >
                  <MenuIcon style={{ fontSize: 19 }} />
                </button>

                <a href="#">
                  <button
                    class="middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-md py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] md:flex hidden items-center gap-4 px-4 capitalize"
                    type="button"
                  >
                    <AccountCircleIcon /> {userData.user.name}
                  </button>
                </a>
                <button
                  onClick={(e) => op.current.toggle(e)}
                  class="middle justify-center ml-2 items-center none font-sans font-bold  transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-md rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] md:flex hidden gap-4 capitalize"
                  type="button"
                >
                  <SettingsIcon />
                </button>
              </div>
            </div>
          </nav>

          {error && (
            <div className="mx-4">
              <div className="bg-white rounded-lg p-4 shadow-lg max-w w-full">
                <h2 className="text-red-600 text-lg font-semibold mb-0">
                  Error
                </h2>
                <p className="text-gray-800 mb-0">{error}</p>
              </div>
            </div>
          )}

          {menuBar === true && (
            <div class="my-6 xl:hidden bg-slate-900 rounded-lg">
              <div className="pb-0 mx-2 pt-2">
                <ul class="mb-4 flex flex-col gap-1">
                  <li>
                    <div className="input-aside">
                      <button
                        data-name="dashboard"
                        onClick={handleModel}
                        class={
                          dashboardMenu
                            ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                            : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                        }
                        type="button"
                      >
                        <HomeRoundedIcon className="text-gray-100" />
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                          dashboard
                        </p>
                      </button>
                    </div>
                  </li>
                  <li>
                    <div className="input-aside">
                      <button
                        onClick={handleModel}
                        data-name="aboutme"
                        class={
                          aboutMenu
                            ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                            : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                        }
                        type="button"
                      >
                        <AccountCircleIcon className="text-gray-100" />
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                          About
                        </p>
                      </button>
                    </div>
                  </li>
                  <li>
                    <div className="input-aside">
                      <button
                        data-name="service"
                        onClick={handleModel}
                        class={
                          serviceMenu
                            ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                            : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                        }
                        type="button"
                      >
                        <WysiwygIcon className="text-gray-100" />
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                          Service
                        </p>
                      </button>
                    </div>
                  </li>
                  <li>
                    <div className="input-aside">
                      <button
                        data-name="payment"
                        onClick={handleModel}
                        class={
                          qrCodeMenu
                            ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                            : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                        }
                        type="button"
                      >
                        <PaymentIcon className="text-gray-100" />
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                          Payment
                        </p>
                      </button>
                    </div>
                  </li>
                  <li>
                    <div className="input-aside">
                      <button
                        data-name="contact"
                        onClick={handleModel}
                        class={
                          contactMenu
                            ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                            : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                        }
                        type="button"
                      >
                        <PersonSearchIcon className="text-gray-100" />
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                          Contact
                        </p>
                      </button>
                    </div>
                  </li>
                  <li>
                    <div className="input-aside">
                      <button
                        data-name="vcf"
                        onClick={handleModel}
                        class={
                          vcfMenu
                            ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                            : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                        }
                        type="button"
                      >
                        <DownloadIcon className="text-gray-100" />
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                          VCF
                        </p>
                      </button>
                    </div>
                  </li>
                  <li>
                    <div className="input-aside">
                      <button
                        data-name="pfp"
                        onClick={handleModel}
                        class={
                          pfp
                            ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                            : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                        }
                        type="button"
                      >
                        <ContactsIcon className="text-gray-100" />
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                          Profile Picture
                        </p>
                      </button>
                    </div>
                  </li>
                </ul>
                <ul class="mb-4 flex flex-col gap-1">
                  <li class="mx-3.5 mt-4 mb-2">
                    <p class="block antialiased font-sans text-sm leading-normal text-white font-black uppercase opacity-75">
                      Card
                    </p>
                  </li>
                  <li>
                    <a
                      className="input-aside"
                      href={`http://localhost:3000/u/${userData.user.username}`}
                      target="_blank"
                    >
                      <button
                        class="middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                        type="button"
                      >
                        <PresentToAllIcon className="text-gray-100" />
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                          View Card
                        </p>
                      </button>
                    </a>
                  </li>
                </ul>
                <ul class="mb-4 flex flex-col gap-1">
                  <li class="mx-3.5 mt-4 mb-2">
                    <p class="block antialiased font-sans text-sm leading-normal text-white font-black uppercase opacity-75">
                      auth pages
                    </p>
                  </li>
                  <li>
                    <div className="input-aside">
                      <button
                        data-name="settings"
                        onClick={handleModel}
                        class={
                          settingsMenu
                            ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                            : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                        }
                        type="button"
                      >
                        <SettingsIcon className="text-gray-100" />
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                          Settings
                        </p>
                      </button>
                    </div>
                  </li>
                  <li>
                    <a className="input-aside" href="#">
                      <button
                        onClick={openLogoutModal}
                        class="middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 mb-3 capitalize"
                        type="button"
                      >
                        <LogoutIcon className="text-gray-100" />
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                          logout
                        </p>
                      </button>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {!menuBar && <Outlet />}

          <OverlayPanel ref={op}>
            <div class=" bg-slate-900 w-[300px] left-[-250px] absolute rounded-lg blue">
              <div className="pb-0 relative mx-2">
                <ul class="mb-4 flex flex-col gap-1">
                  <li class="mx-3.5 mt-4 mb-2">
                    <p class="block antialiased font-sans text-sm leading-normal text-white font-black uppercase opacity-75">
                      Card
                    </p>
                  </li>
                  <li>
                    <a
                      className="input-aside"
                      href={`http://localhost:3000/u/${userData.user.username}`}
                      target="_blank"
                    >
                      <button
                        class="middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                        type="button"
                      >
                        <PresentToAllIcon className="text-gray-100" />
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                          View Card
                        </p>
                      </button>
                    </a>
                  </li>
                </ul>
                <ul class="mb-4 flex flex-col gap-1">
                  <li class="mx-3.5 mt-4 mb-2">
                    <p class="block antialiased font-sans text-sm leading-normal text-white font-black uppercase opacity-75">
                      auth pages
                    </p>
                  </li>
                  <li>
                    <div className="input-aside">
                      <button
                        data-name="settings"
                        onClick={handleModel}
                        class={
                          settingsMenu
                            ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize"
                            : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                        }
                        type="button"
                      >
                        <SettingsIcon className="text-gray-100" />
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                          Settings
                        </p>
                      </button>
                    </div>
                  </li>
                  <li>
                    <a className="input-aside" href="#">
                      <button
                        onClick={openLogoutModal}
                        class="middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"
                        type="button"
                      >
                        <LogoutIcon className="text-gray-100" />
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">
                          logout
                        </p>
                      </button>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </OverlayPanel>
        </div>
      </div>

      <div class="text-blue-gray-600 relative bg-gray-100">
        <footer class="py-2">
          <div class="flex w-full flex-wrap items-center justify-center gap-4 px-2 md:justify-end ">
            <a class="block  antialiased font-sans text-sm leading-normal font-normal text-inherit">
              © 2025, made with{" "}
              <FavoriteIcon
                style={{ fontSize: "1.3em" }}
                className="text-gray-900"
              />{" "}
              by{" "}
              <a href="#" class="transition-colors hover:text-blue-500">
                Webtechneeq
              </a>{" "}
              for a better web.{" "}
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default Test;
