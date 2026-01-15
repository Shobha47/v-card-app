import React, { useEffect } from "react";
import { Route, Routes, BrowserRouter as Router, Navigate, useLocation } from "react-router-dom";
import Register from "../pages/Register";
import Login from "../pages/Login"
import EmailVerification from "../component/EmailVerify";
import ForgotPassword from "../component/ForgotPassword";
import ResetPassword from "../component/ResetPass";
import DemoDashRoute from "../pages/demodash";
import VCard from "../component/vCard";
import AboutMe from "../component/AboutMe";
import Test from "../component/DashboardLayout";
import Admin from "../component/DashboardCard";
import Service from "../component/Service";
import Contact from "../component/Contact";
import QRCode from "../component/QRCode";
import Profile from "../component/ProfilePicture";
import Settings from "../component/UserSettings";
import Pricing from "../component/Pricing";
import VCFManager from "../component/Vcf";
import PaymentSuccess from "../component/PaymentSuccess";
import Experiment from "../component/Experiment";
import NotFound from "../component/PageNotFound";
import Landing from "../component/Landing";
import ScrollToTop from "../component/ScrollToTop";
import AdminSignUp from "../component/AdminSignUp";
import AdminTest from "../component/AdminUserDashboard";
import AdminData from "../component/Admindata";
import TeamCards from "../component/AdminTeamCards";
import TeamInfo from "../component/AdminCompanyInfo";
import EditTeamDetails from "../component/AdminUserEdit";
import AdminSettings from "../component/AdminSetting";

const ProtechtedRoute = ({ element: Element, ...rest }) => {
    const token = sessionStorage.getItem("token");

    return token ? <Element {...rest} /> : <Navigate to="/signin" />;
};

function AppRouter () {

    return(
        <Router>
            <ScrollToTop /> {/* Add the ScrollToTop component here */}
            <Routes>
                {/* All Public Routes */}
                <Route path="/" element={<Register/>}></Route>
                <Route path="/admin-signup" element={<AdminSignUp/>}></Route>
                <Route path="/signin" element={<Login/>}></Route>
                <Route path="/homepage" element={<Landing/>}></Route>
                <Route path="/demodash" element={<DemoDashRoute/>}></Route>
                <Route path="/pricing" element={<Pricing/>}></Route>
                <Route path="/payment-success" element={<PaymentSuccess/>}></Route>
                <Route path="/Example" element={<Experiment/>}></Route>
                
                {/* All User Routes */}
                <Route element={<ProtechtedRoute element={Test}/>}>
                <Route path="/dashboard" element={<Admin/> } />
                <Route path="/about" element={<AboutMe />} />
                <Route path="/service" element={<Service />} />
                <Route path="/payment" element={<QRCode />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/vcf" element={<VCFManager />} />
                </Route>

                {/* All Admin Routes */}
                <Route element={<ProtechtedRoute element={AdminTest}/>}>
                <Route path="/admin-dashboard" element={<AdminData/> } />
                <Route path="/teamcard" element={<TeamCards />} />
                <Route path="/companyinfo" element={<TeamInfo />} />
                <Route path="/edit-teamcard/:adminId/:id" element={<EditTeamDetails />} />
                <Route path="/admin-settings" element={<AdminSettings />} />
                </Route>

                {/* Auth Routes */}
                <Route path="/test-demo" element={<ProtechtedRoute element={Test}/>}></Route>
                <Route path="/verify-email" element={<EmailVerification/>}></Route>
                <Route path="/forgot-pass" element={<ForgotPassword/>}></Route>
                <Route path="/reset-password" element={<ResetPassword/>}></Route>
                
                {/* Catch-all route for undefined paths */}
                <Route path="*" element={<NotFound />} />
                <Route path="/u/:username" element={<VCard/>}></Route>
                <Route path="/u2/:adminId/:username" element={<VCard/>}></Route>
            </Routes>
        </Router>
    )
};

export default AppRouter;