import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; 
import PaymentIcon from '@mui/icons-material/Payment';
import ContactsIcon from '@mui/icons-material/Contacts';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import WysiwygIcon from '@mui/icons-material/Wysiwyg';
import LogoutIcon from '@mui/icons-material/Logout';
import FavoriteIcon from '@mui/icons-material/Favorite';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import AboutMe from "./AboutMe";
import PresentToAllIcon from '@mui/icons-material/PresentToAll';
import SettingsIcon from '@mui/icons-material/Settings';
import Service from './Service'
import Contact from "./Contact";
import QRCode from "./QRCode"
import Settings from "./UserSettings";
import DemoAboutMe from './demoAboutMe';
import Pfp from './ProfilePicture';
import PersonSearchIcon from '@mui/icons-material/PersonSearch';
import MenuIcon from '@mui/icons-material/Menu';


function Userdashboard() {
    const [userData, setUserData] = useState(null);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const [model, setModel] = useState(null);
    const [dashboardContent, setDashboardContent] = useState(true);
    const [dashboardMenu, setDashboardMenu] = useState(true);
    const [aboutMenu, setAboutMenu] = useState(false);
    const [serviceMenu, setServiceMenu] = useState(false);
    const [qrCodeMenu, setQRCodeMenu] = useState(false);
    const [contactMenu, setContactMenu] = useState(false);
    const [settingsMenu, setSettingsMenu] = useState(false);
    const [menuBar, setMenuBar] = useState(false);
    const [pfp, setPfpMenu] = useState(false);

    const token = sessionStorage.getItem('token'); // Assuming the token is stored in sessionStorage

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const token = sessionStorage.getItem('token'); // Assuming the token is stored in sessionStorage
                if (!token) {
                    setError('No token found. Please log in.');
                    return navigate('/signin');
                }

                const response = await axios.get('http://localhost:3002/user', {
                    headers: {
                        Authorization: token
                    }
                });

                setUserData(response.data.user);
            } catch (error) {
                console.error("Error in fetching user data:", error);
                setError('Failed to load user data.');

                if (error.response && error.response.status === 401) {
                    sessionStorage.removeItem('token');
                    navigate('/signin');
                }
            }
        };

        fetchUserData();
    }, [navigate]);

    useEffect(() => {   
        if (model) {
            setDashboardContent(false);
        }
    }, [model]);

    const handleLogOut = () => {
        sessionStorage.removeItem('token');
        setUserData(null);
        setError(null);  

        navigate('/signin');
    };

    if (error) {
        return <div>Error: {error}</div>;
    }

    if (!userData) {
        return <div>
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
                </div>;
    }

    const handleModel = (event) => {
    // Get the name attribute of the clicked button
    setModel(event.currentTarget.name); // Update the state with the button's name
    setMenuBar(false);

    if (event.currentTarget.name === "dashboard") {
        setAboutMenu(false);
        setDashboardMenu(true);
        setContactMenu(false);
        setServiceMenu(false);
        setQRCodeMenu(false);
        setSettingsMenu(false);
        setPfpMenu(false);
    }
    else if (event.currentTarget.name === "aboutme") {
        navigate('/about');
        //setAboutMenu(true);
        setDashboardMenu(false);
        setContactMenu(false);
        setServiceMenu(false);
        setQRCodeMenu(false);
        setSettingsMenu(false);
        setPfpMenu(false);
    }
    else if(event.currentTarget.name === "service") {
        setAboutMenu(false);
        setDashboardMenu(false);
        setContactMenu(false);
        setServiceMenu(true);
        setQRCodeMenu(false);
        setSettingsMenu(false);
        setPfpMenu(false);
    }
    else if(event.currentTarget.name === "pay") {
        setAboutMenu(false);
        setDashboardMenu(false);
        setContactMenu(false);
        setServiceMenu(false);
        setQRCodeMenu(true);
        setSettingsMenu(false);
        setPfpMenu(false);
    }
    else if(event.currentTarget.name === "contact") {
        setAboutMenu(false);
        setDashboardMenu(false);
        setContactMenu(true);
        setServiceMenu(false);
        setQRCodeMenu(false);
        setSettingsMenu(false);
        setPfpMenu(false);
    }
    else if(event.currentTarget.name === "settings") {
        setAboutMenu(false);
        setDashboardMenu(false);
        setContactMenu(false);
        setServiceMenu(false);
        setQRCodeMenu(false);
        setPfpMenu(false);
        setSettingsMenu(true);
    }
    else if (event.currentTarget.name === "pfp") {
        setAboutMenu(false);
        setDashboardMenu(false);
        setContactMenu(false);
        setServiceMenu(false);
        setQRCodeMenu(false);
        setSettingsMenu(false);
        setPfpMenu(true);
    }
    else {  
        
    }
  };
  console.log("About Menu", aboutMenu)

  const renderContent = () => {

    switch (model) {
        case 'dashboard':
            return setDashboardContent(true);
        case 'aboutme':
            return <AboutMe />; 
        case 'service':
            return <Service/>;
        case 'pay':
            return <QRCode/>;
        case 'contact':
            return <Contact/>;
        case 'settings':
            return <Settings/>;
        case 'pfp':
            return <Pfp/>;
        default:
            return setDashboardContent(true);
    }
};

    const handleCard = (data) => {
        if(data === "aboutme") {
            navigate('/about');
            //setModel('aboutme');
            setAboutMenu(true);
            setDashboardMenu(false)
            setMenuBar(false)
        }
        else if ( data === 'service') {
            setModel('service');
            setServiceMenu(true);
            setDashboardMenu(false)
            setMenuBar(false)
        }
        else if ( data === 'pay') {
            setModel('pay');
            setQRCodeMenu(true);
            setDashboardMenu(false)
            setMenuBar(false)
        }
        else if ( data === 'contact') {
            setModel('contact');
            setContactMenu(true);
            setDashboardMenu(false)
            setMenuBar(false)
        }
        else if ( data === 'settings') {
            setModel('settings');
            setSettingsMenu(true);
            setDashboardMenu(false)
            setMenuBar(false)
        }
        else if ( data === 'pfp') {
            setModel('pfp');
            setSettingsMenu(true);
            setDashboardMenu(false)
            setMenuBar(false)
        }
        else {

        }
        console.log("data",data)
    };

    const handleMenuBar = () => {
        setMenuBar(true);
    }

  console.log("Model", model)

    return (
        <div className='blue'>
            <div class="min-h-screen bg-gray-100">
            <aside class="bg-gradient-to-br from-gray-800 to-gray-900 -translate-x-80 fixed inset-0 z-50 my-4 ml-4 h-[calc(100vh-32px)] w-72 rounded-xl transition-transform duration-300 xl:translate-x-0">
                <div class="relative border-b border-white/20">
                <a class="flex items-center gap-4 py-6 px-8" href="#/">
                    <h6 class="block antialiased tracking-normal font-sans text-base font-semibold leading-relaxed text-white">Dashboard</h6>
                </a>
                <button class="middle none font-sans font-medium text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none w-8 max-w-[32px] h-8 max-h-[32px] rounded-lg text-xs text-white hover:bg-white/10 active:bg-white/30 absolute right-0 top-0 grid rounded-br-none rounded-tl-none xl:hidden" type="button">
                    <span class="absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" aria-hidden="true" class="h-5 w-5 text-white">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                    </span>
                </button>
                </div>
                <div class="m-4">
                <ul class="mb-4 flex flex-col gap-1">
                    <li>
                    <div>
                        <button name="dashboard" onClick={handleModel} className={dashboardMenu ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-blue-400 text-black shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize" : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"} type="button">
                        <HomeRoundedIcon className="text-gray-100"/>
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">dashboard</p>
                        </button>  
                    </div>
                    </li>
                    <li>
                    <div>
                        <button onClick={handleModel} name="aboutme"  class={aboutMenu ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize" : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"} type="button">
                        <AccountCircleIcon className="text-gray-100"/>
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">About</p>
                        </button>
                    </div>
                    </li>
                    <li>

                    <div>
                        <button name="service" onClick={handleModel} class={serviceMenu ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize" : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"} type="button">
                        <WysiwygIcon className="text-gray-100"/>
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">Service</p>
                        </button>
                    </div>
                    </li>
                    <li>
                    <div>
                        <button name="pay" onClick={handleModel} class={qrCodeMenu ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize" : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"} type="button">
                        <PaymentIcon className="text-gray-100"/>
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">Pay</p>
                        </button>
                    </div>
                    </li>
                    <li>
                    <div>
                        <button name="contact" onClick={handleModel} class={contactMenu ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize" : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"} type="button">
                        <PersonSearchIcon className="text-gray-100"/>
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">Contact</p>
                        </button>
                    </div>
                    </li>
                    <li>
                    <div>
                        <button name="pfp" onClick={handleModel} class={pfp ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize" : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"} type="button">
                        <ContactsIcon className="text-gray-100"/>
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">Profile Picture</p>
                        </button>
                    </div>
                    </li>
                </ul>
                <ul class="mb-4 flex flex-col gap-1">
                    <li class="mx-3.5 mt-4 mb-2">
                    <p class="block antialiased font-sans text-sm leading-normal text-white font-black uppercase opacity-75">Card</p>
                    </li>
                    <li>
                    <a class="" href={`http://localhost:3000/${userData.name}`} target="_blank">
                        <button class="middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize" type="button">
                        <PresentToAllIcon className="text-gray-100"/>
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">View Card</p>
                        </button>
                    </a>
                    </li>
                </ul>  
                <ul class="mb-4 flex flex-col gap-1">
                    <li class="mx-3.5 mt-4 mb-2">
                    <p class="contents antialiased font-sans text-sm leading-normal text-white font-black uppercase opacity-75">auth pages</p>
                    </li>
                    <li>
                    <div>
                        <button name="settings" onClick={handleModel} class={settingsMenu ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize" : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"} type="button">
                        <SettingsIcon className="text-gray-100"/>
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">Settings</p>
                        </button>
                    </div>
                    </li>
                    <li>
                    <a class="" href="#">
                        <button onClick={handleLogOut} class="middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize" type="button">
                        <LogoutIcon className="text-gray-100"/>
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">logout</p>
                        </button>
                    </a>
                    </li>
                </ul>
                </div>
            </aside>

            {menuBar === true && (
            <div class="m-4 xl:hidden bg-slate-900 rounded-lg">
                <ul class="mb-4 flex flex-col gap-1">
                    <li>
                    <div>
                        <button name="dashboard" onClick={handleModel} class={dashboardMenu ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-blue-400 text-black shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize" : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"} type="button">
                        <HomeRoundedIcon className="text-gray-100"/>
                        <p class="block antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">dashboard</p>
                        </button>  
                    </div>
                    </li>
                    <li>
                    <div>
                        <button onClick={handleModel} name="aboutme"  class={aboutMenu ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize" : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"} type="button">
                        <AccountCircleIcon className="text-gray-100"/>
                        <p class="block antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">About</p>
                        </button>
                    </div>
                    </li>
                    <li>

                    <div>
                        <button name="service" onClick={handleModel} class={serviceMenu ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize" : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"} type="button">
                        <WysiwygIcon className="text-gray-100"/>
                        <p class="block antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">Service</p>
                        </button>
                    </div>
                    </li>
                    <li>
                    <div>
                        <button name="pay" onClick={handleModel} class={qrCodeMenu ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize" : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"} type="button">
                        <PaymentIcon className="text-gray-100"/>
                        <p class="block antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">Pay</p>
                        </button>
                    </div>
                    </li>
                    <li>
                    <div>
                        <button name="contact" onClick={handleModel} class={contactMenu ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize" : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"} type="button">
                        <PersonSearchIcon className="text-gray-100"/>
                        <p class="block antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">Contact</p>
                        </button>
                    </div>
                    </li>
                    <li>
                    <div>
                        <button name="pfp" onClick={handleModel} class={pfp ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize" : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"} type="button">
                        <ContactsIcon className="text-gray-100"/>
                        <p class="contents antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">Profile Picture</p>
                        </button>
                    </div>
                    </li>
                </ul>
                <ul class="mb-4 flex flex-col gap-1">
                    <li class="mx-3.5 mt-4 mb-2">
                    <p class="block antialiased font-sans text-sm leading-normal text-white font-black uppercase opacity-75">Card</p>
                    </li>
                    <li>
                    <a class="" href={`http://localhost:3000/${userData.name}?token=${encodeURIComponent(token)}`} target="_blank">
                        <button class="middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize" type="button">
                        <PresentToAllIcon className="text-gray-100"/>
                        <p class="block antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">View Card</p>
                        </button>
                    </a>
                    </li>
                </ul>  
                <ul class="mb-4 flex flex-col gap-1">
                    <li class="mx-3.5 mt-4 mb-2">
                    <p class="block antialiased font-sans text-sm leading-normal text-white font-black uppercase opacity-75">auth pages</p>
                    </li>
                    <li>
                    <div>
                        <button name="settings" onClick={handleModel} class={settingsMenu ? "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] w-full flex items-center gap-4 px-4 capitalize" : "middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize"} type="button">
                        <SettingsIcon className="text-gray-100"/>
                        <p class="block antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">Settings</p>
                        </button>
                    </div>
                    </li>
                    <li>
                    <a class="" href="#">
                        <button onClick={handleLogOut} class="middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 rounded-lg text-white hover:bg-white/10 active:bg-white/30 w-full flex items-center gap-4 px-4 capitalize" type="button">
                        <LogoutIcon className="text-gray-100"/>
                        <p class="block antialiased font-sans text-base leading-relaxed text-inherit font-medium capitalize">logout</p>
                        </button>
                    </a>
                    </li>
                </ul>
                </div>)}

            <div class="p-4 xl:ml-80">
                <nav class="block w-full max-w-full bg-transparent text-white shadow-none rounded-xl transition-all px-0 py-1">
                <div class="flex flex-row justify-between gap-6 md:flex-row md:items-center">
                    <div class="capitalize p-0">
                    <nav aria-label="breadcrumb" class="w-max">
                        <ol class="flex  items-center justify-center w-full bg-opacity-60 rounded-md bg-transparent p-0 transition-all">
                        <li class="flex justify-center items-center text-blue-gray-900 antialiased font-sans text-sm font-normal leading-normal cursor-pointer transition-colors duration-300 hover:text-light-blue-500">
                            <button name="dashboard" onClick={handleModel} >
                            <span class="block antialiased font-sans text-sm leading-normal text-blue-900 font-normal opacity-50 transition-all hover:text-blue-500 hover:opacity-100">Dashboard</span>
                            </button>   
                            <span class="text-gray-500 text-sm antialiased font-sans font-normal leading-normal mx-2 pointer-events-none select-none">/</span>
                        </li>
                        <li class="flex justify-center items-center text-blue-900 antialiased font-sans text-sm font-normal leading-normal cursor-pointer transition-colors duration-300 hover:text-blue-500">
                            <span class="block antialiased font-sans text-sm leading-normal text-blue-gray-900 font-normal">{model}</span>
                        </li>
                        </ol>
                    </nav>
                    <h6 class="block antialiased tracking-normal font-sans text-base font-semibold leading-relaxed text-gray-900">{model}</h6>
                    </div>
                    <div class="flex items-center">
                    <div class="mr-auto md:mr-4 md:w-56">
                    </div>
                    <button onClick={handleMenuBar} class="middle xl:hidden mx-2 none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-md rounded-lg bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] flex items-center gap-4 capitalize" type="button">
                        <MenuIcon/>
                    </button>
                    <a href="#">
                        <button class="middle none font-sans font-bold center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-md py-3 rounded-lg bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] md:flex hidden items-center gap-4 px-4 capitalize" type="button">
                        <AccountCircleIcon/> {userData.name}</button>
          
                    </a>
                    <button class="middle justify-center mx-2 items-center none font-sans font-bold  transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-md rounded-lg bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/40 active:opacity-[0.85] md:flex hidden gap-4 capitalize" type="button">

                        <SettingsIcon/>

                    </button>

                    </div>
                </div>
                </nav>

                {dashboardContent ? 
                
                <div class="mt-12">
                <div class="mb-12 grid gap-y-10 gap-x-6 md:grid-cols-2 xl:grid-cols-2">
                    
                    <div id="aboutme" onClick={() => handleCard('aboutme')} class="card relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md">
                    <div class="bg-clip-border mx-4 rounded-xl overflow-hidden bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-blue-500/40 shadow-lg absolute -mt-4 grid h-16 w-16 place-items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="w-6 h-6 text-white">
                        <path fill-rule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clip-rule="evenodd"></path>
                        </svg>
                    </div>
                    <div class="p-4 text-right">
                        <p class="block antialiased font-sans text-sm leading-normal font-normal text-blue-gray-600">About</p>
                        <h4 class="block antialiased tracking-normal font-sans text-2xl font-semibold leading-snug text-blue-gray-900">About</h4>
                    </div>

                    <div class="p-4 text-left">
                        <p class="block antialiased font-sans text-sm leading-normal font-normal text-blue-gray-600">Name</p>
                        <h4 class="block antialiased tracking-normal font-sans text-lg font-semibold leading-snug text-blue-gray-900">{userData.name}</h4>
                    </div>

                    <div class="border-t border-blue-gray-50 p-4">
                        <p class="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600">
                        <strong class="text-green-500">+55%</strong>&nbsp;About Info
                        </p>
                    </div>
                    </div>

                    <div id="service" onClick={() => handleCard('service')} class="card relative flex flex-col bg-clip-border mr-3 rounded-xl bg-white text-gray-700 shadow-md">
                    <div class="bg-clip-border mx-4 rounded-xl overflow-hidden bg-gradient-to-tr from-pink-600 to-pink-400 text-white shadow-pink-500/40 shadow-lg absolute -mt-4 grid h-16 w-16 place-items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="w-6 h-6 text-white">
                        <path d="M12 7.5a2.25 2.25 0 100 4.5 2.25 2.25 0 000-4.5z"></path>
                        <path fill-rule="evenodd" d="M1.5 4.875C1.5 3.839 2.34 3 3.375 3h17.25c1.035 0 1.875.84 1.875 1.875v9.75c0 1.036-.84 1.875-1.875 1.875H3.375A1.875 1.875 0 011.5 14.625v-9.75zM8.25 9.75a3.75 3.75 0 117.5 0 3.75 3.75 0 01-7.5 0zM18.75 9a.75.75 0 00-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 00.75-.75V9.75a.75.75 0 00-.75-.75h-.008zM4.5 9.75A.75.75 0 015.25 9h.008a.75.75 0 01.75.75v.008a.75.75 0 01-.75.75H5.25a.75.75 0 01-.75-.75V9.75z" clip-rule="evenodd"></path>
                        <path d="M2.25 18a.75.75 0 000 1.5c5.4 0 10.63.722 15.6 2.075 1.19.324 2.4-.558 2.4-1.82V18.75a.75.75 0 00-.75-.75H2.25z"></path>
                        </svg>
                    </div>
                    <div class="p-4 text-right">
                        <p class="block antialiased font-sans text-sm leading-normal font-normal text-blue-gray-600">Service</p>
                        <h4 class="block antialiased tracking-normal font-sans text-2xl font-semibold leading-snug text-blue-gray-900">Service</h4>
                    </div>

                    <div class="p-4 text-left">
                        <p class="block antialiased font-sans text-sm leading-normal font-normal text-blue-gray-600">Service</p>
                        <h4 class="block antialiased tracking-normal font-sans text-lg font-semibold leading-snug text-blue-gray-900">User Name</h4>
                    </div>

                    <div class="border-t border-blue-gray-50 p-4">
                        <p class="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600">
                        <strong class="text-green-500">+3%</strong>&nbsp;Completed
                        </p>
                    </div>
                    </div>

                    <div id="pay" onClick={() => handleCard('pay')} class="card relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md">
                    <div class="bg-clip-border mx-4 rounded-xl overflow-hidden bg-gradient-to-tr from-green-600 to-green-400 text-white shadow-green-500/40 shadow-lg absolute -mt-4 grid h-16 w-16 place-items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="w-6 h-6 text-white">
                        <path d="M18.375 2.25c-1.035 0-1.875.84-1.875 1.875v15.75c0 1.035.84 1.875 1.875 1.875h.75c1.035 0 1.875-.84 1.875-1.875V4.125c0-1.036-.84-1.875-1.875-1.875h-.75zM9.75 8.625c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-.75a1.875 1.875 0 01-1.875-1.875V8.625zM3 13.125c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v6.75c0 1.035-.84 1.875-1.875 1.875h-.75A1.875 1.875 0 013 19.875v-6.75z"></path>
                        </svg>
                    </div>
                    <div class="p-4 text-right">
                        <p class="block antialiased font-sans text-sm leading-normal font-normal text-blue-gray-600">Pay</p>
                        <h4 class="block antialiased tracking-normal font-sans text-2xl font-semibold leading-snug text-blue-gray-900">Pay</h4>
                    </div>
                    
                    <div class="p-4 text-left">
                        <p class="block antialiased font-sans text-sm leading-normal font-normal text-blue-gray-600">Payment Mode</p>
                        <h4 class="block antialiased tracking-normal font-sans text-lg font-semibold leading-snug text-blue-gray-900">QR Code</h4>
                    </div>

                    <div class="border-t border-blue-gray-50 p-4">
                        <p class="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600">
                        <strong class="text-red-500">-2%</strong>&nbsp;Completed
                        </p>
                    </div>
                    </div>

                    <div id="contact" onClick={() => handleCard('contact')} class="card relative flex flex-col bg-clip-border mr-3 rounded-xl bg-white text-gray-700 shadow-md">
                    <div class="bg-clip-border mx-4 rounded-xl overflow-hidden bg-gradient-to-tr from-yellow-600 to-yellow-300 text-white shadow-yellow-500/40 shadow-lg absolute -mt-4 grid h-16 w-16 place-items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="w-6 h-6 text-white">
                        <path d="M6.25 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM3.25 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM19.75 7.5a.75.75 0 00-1.5 0v2.25H16a.75.75 0 000 1.5h2.25v2.25a.75.75 0 001.5 0v-2.25H22a.75.75 0 000-1.5h-2.25V7.5z"></path>
                        </svg>
                    </div>
                    <div class="p-4 text-right">
                        <p class="block antialiased font-sans text-sm leading-normal font-normal text-blue-gray-600">Contact</p>
                        <h4 class="block antialiased tracking-normal font-sans text-2xl font-semibold leading-snug text-blue-gray-900">Contact</h4>
                    </div>
                    
                    <div class="p-4 text-left">
                        <p class="block antialiased font-sans text-sm leading-normal font-normal text-blue-gray-600">Phone no.</p>
                        <h4 class="block antialiased tracking-normal font-sans text-lg font-semibold leading-snug text-blue-gray-900">{userData.phoneno}</h4>
                    </div>

                    <div class="border-t border-blue-gray-50 p-4">
                        <p class="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600">
                        <strong class="text-green-500">+5%</strong>&nbsp;Completed
                        </p>
                    </div>
                    </div>

                    <div id="pfp" onClick={() => handleCard('pfp')} class="card relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md">
                    <div class="bg-clip-border mx-4 rounded-xl overflow-hidden bg-gradient-to-tr from-red-600 to-red-300 text-white shadow-red-500/40 shadow-lg absolute -mt-4 grid h-16 w-16 place-items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="w-6 h-6 text-white">
                        <path d="M6.25 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM3.25 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM19.75 7.5a.75.75 0 00-1.5 0v2.25H16a.75.75 0 000 1.5h2.25v2.25a.75.75 0 001.5 0v-2.25H22a.75.75 0 000-1.5h-2.25V7.5z"></path>
                        </svg>
                    </div>
                    <div class="p-4 text-right">
                        <p class="block antialiased font-sans text-sm leading-normal font-normal text-blue-gray-600">Profile Picture</p>
                        <h4 class="block antialiased tracking-normal font-sans text-2xl font-semibold leading-snug text-blue-gray-900">Logo</h4>
                    </div>
                    
                    <div class="p-4 text-left">
                        <p class="block antialiased font-sans text-sm leading-normal font-normal text-blue-gray-600">Info</p>
                        <h4 class="block antialiased tracking-normal font-sans text-lg font-semibold leading-snug text-blue-gray-900">User Picture</h4>
                    </div>

                    <div class="border-t border-blue-gray-50 p-4">
                        <p class="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600" onMouseDown={(e) => e.stopPropagation()}>
                        <strong class="text-green-500">+5%</strong>&nbsp;Completed
                        </p>
                    </div>  
                    </div>

                    <div id="settings" onClick={() => handleCard('settings')} class="card relative flex flex-col bg-clip-border mr-3 rounded-xl bg-white text-gray-700 shadow-md">
                    <div class="bg-clip-border mx-4 rounded-xl overflow-hidden bg-gradient-to-tr from-orange-600 to-orange-300 text-white shadow-orange-500/40 shadow-lg absolute -mt-4 grid h-16 w-16 place-items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="w-6 h-6 text-white">
                        <path d="M6.25 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM3.25 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM19.75 7.5a.75.75 0 00-1.5 0v2.25H16a.75.75 0 000 1.5h2.25v2.25a.75.75 0 001.5 0v-2.25H22a.75.75 0 000-1.5h-2.25V7.5z"></path>
                        </svg>
                    </div>
                    <div class="p-4 text-right">
                        <p class="block antialiased font-sans text-sm leading-normal font-normal text-blue-gray-600">settings</p>
                        <h4 class="block antialiased tracking-normal font-sans text-2xl font-semibold leading-snug text-blue-gray-900">Contact</h4>
                    </div>
                    
                    <div class="p-4 text-left">
                        <p class="block antialiased font-sans text-sm leading-normal font-normal text-blue-gray-600">Info</p>
                        <h4 class="block antialiased tracking-normal font-sans text-lg font-semibold leading-snug text-blue-gray-900">User phoneno</h4>
                    </div>

                    <div class="border-t border-blue-gray-50 p-4">
                        <p class="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600" onMouseDown={(e) => e.stopPropagation()}>
                        <strong class="text-green-500">+5%</strong>&nbsp;Completed
                        </p>
                    </div>  
                    </div>

                </div>
                </div>

                : 
                    <div className="mt-4">
                        {renderContent()}
                    </div>
                }

                
                
            </div>

                

            </div>

            <div class="text-blue-gray-600 relative bg-gray-100">
                <footer class="py-2">
                    <div class="flex w-full flex-wrap items-center justify-center gap-4 px-2 md:justify-around">
                    <a class="block  antialiased font-sans text-sm leading-normal font-normal text-inherit">© 2023, made with <FavoriteIcon style={{ fontSize: '1.3em' }} className="text-gray-900" />
                     {' '}by <a href="#" class="transition-colors hover:text-blue-500">Shobha</a> for a better web. </a>
                    <ul class="flex items-center gap-4">
                        <li>
                        <a href="https://www.creative-tim.com" target="_blank" class="block antialiased font-sans text-sm leading-normal py-0.5 px-1 font-normal text-inherit transition-colors hover:text-blue-500">Creative Tim</a>
                        </li>
                        <li>
                        <a href="https://www.creative-tim.com/presentation" target="_blank" class="block antialiased font-sans text-sm leading-normal py-0.5 px-1 font-normal text-inherit transition-colors hover:text-blue-500">About Us</a>
                        </li>
                        <li>
                        <a href="https://www.creative-tim.com/blog" target="_blank" class="block antialiased font-sans text-sm leading-normal py-0.5 px-1 font-normal text-inherit transition-colors hover:text-blue-500">Blog</a>
                        </li>
                        <li>
                        <a href="https://www.creative-tim.com/license" target="_blank" class="block antialiased font-sans text-sm leading-normal py-0.5 px-1 font-normal text-inherit transition-colors hover:text-blue-500">License</a>
                        </li>
                    </ul>
                    </div>  
                </footer>
                </div>
        </div>
    );
}

export default Userdashboard;
