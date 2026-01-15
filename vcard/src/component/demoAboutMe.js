import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function DemoAboutMe() {
    const [isEditMode, setIsEditMode] = useState(false);
    const [formData, setFormData] = useState({
        introduction: "",
        companyName: "",
        companyAddress: "",
        designation: "",

    });
    const [userData, setUserData] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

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
                console.error("Error in fetching user data for About me:", error);
                setError('Failed to load user data for about me.');
            }
        };

        fetchUserData();
    }, []);

    const userId = userData.id; // Replace with the actual dynamic user ID
    console.log("User Id", userData.id);

    useEffect(() => {
        if (userData && userData.id) {

            const token = sessionStorage.getItem('token'); // Assuming the token is stored in sessionStorage
            if (!token) {
                setError('No token found. Please log in.');
                return navigate('/signin');
            }

            axios.get(`http://localhost:3002/aboutme/${userData.id}`, {
                headers: {
                    Authorization: token
                }
            })
                .then(response => {
                    if (response.data) {
                        setFormData(response.data);
                    }
                })
                .catch(error => console.error('Failed to fetch About Me data', error));
        }
    }, [userId]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const toggleEditMode = () => {
        setIsEditMode(!isEditMode);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (formData.id) {

            const token = sessionStorage.getItem('token'); // Assuming the token is stored in sessionStorage
            if (!token) {
                setError('No token found. Please log in.');
                return navigate('/signin');
            }

            // Update existing AboutMe data
            axios.put('http://localhost:3002/aboutme/update', { userId: userData.id, ...formData }, {
                headers: {
                    Authorization: token
                }
            })
                .then(() => {
                    alert('About Me updated successfully!');
                    setIsEditMode(false);
                })
                .catch(error => console.error('Failed to update About Me', error));
        } else {

            const token = sessionStorage.getItem('token'); // Assuming the token is stored in sessionStorage
            if (!token) {
                setError('No token found. Please log in.');
                return navigate('/signin');
            }
            
            // Create new AboutMe data
            axios.post('http://localhost:3002/aboutme/create', { userId: userData.id, ...formData }, {
                headers: {
                    Authorization: token
                }
            })
                .then(() => {
                    alert('About Me created successfully!');
                    setIsEditMode(false);
                })
                .catch(error => console.error('Failed to create About Me', error));
        }
    };

    return (
        <div>
            <div className="relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-md">
                <div className="bg-clip-border mx-4 rounded-xl overflow-hidden bg-gradient-to-tr from-blue-600 to-blue-400 text-white shadow-blue-500/40 shadow-lg absolute -mt-4 grid h-16 w-16 place-items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-6 h-6 text-white">
                        <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd"></path>
                    </svg>
                </div>
                <div className="p-4 text-right">
                    <p className="block antialiased font-sans text-sm leading-normal font-normal text-blue-gray-600">About</p>
                    <h4 className="block antialiased tracking-normal font-sans text-2xl font-semibold leading-snug text-blue-gray-900">About</h4>
                </div>
                <div className="border-t border-blue-gray-50 p-4">
                    {isEditMode ? (
                        <form onSubmit={handleSubmit}>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700">Introduction</label>
                                <input
                                    type="text"
                                    name="introduction"
                                    value={formData.introduction}
                                    onChange={handleInputChange}
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    placeholder="Your introduction here"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700">Company Name</label>
                                <input
                                    type="text"
                                    name="companyName"
                                    value={formData.companyName}
                                    onChange={handleInputChange}
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    placeholder="Company name"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700">Company Address</label>
                                <input
                                    type="text"
                                    name="companyAddress"
                                    value={formData.companyAddress}
                                    onChange={handleInputChange}
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    placeholder="Company name"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700">Designation</label>
                                <input
                                    type="text"
                                    name="designation"
                                    value={formData.designation}
                                    onChange={handleInputChange}
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    placeholder="Company name"
                                />
                            </div>

                            {/* Add the other fields similarly */}
                            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md shadow-lg">
                                Save
                            </button>
                        </form>
                    ) : (
                        <>
                            <div className="mb-4">
                                <p><strong>Introduction:</strong> {formData.introduction}</p>
                            </div>
                            <div className="mb-4">
                                <p><strong>Company Name:</strong> {formData.companyName}</p>
                            </div>
                            <div className="mb-4">
                                <p><strong>Company Address:</strong> {formData.companyAddress}</p>
                            </div>
                            <div className="mb-4">
                                <p><strong>Degisnation:</strong> {formData.designation}</p>
                            </div>

                            {/* Display the other fields similarly */}
                            <button onClick={toggleEditMode} className="bg-blue-500 text-white px-4 py-2 rounded-md shadow-lg">
                                Edit
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default DemoAboutMe;
