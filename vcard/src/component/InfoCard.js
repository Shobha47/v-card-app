import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

    function InfoCard({userData}) {
    const navigate = useNavigate();

    const Cards = [
            {
                handleCard: 'card1',  // Example handle (can be any unique identifier)
                heading: 'Card Title',  // Heading of the card
                subHeading: 'Subheading of the card',  // Subheading below the heading
                name: 'John Doe',  // Name for the card
                username: 'john_doe',  // Username for the card
                complete: 5,  // Percentage (e.g., 5% completion)
                },
            {
                handleCard: 'card2',  // Example handle (can be any unique identifier)
                heading: 'Card Title',  // Heading of the card
                subHeading: 'Subheading of the card',  // Subheading below the heading
                name: 'John Doe',  // Name for the card
                username: 'john_doe',  // Username for the card
                complete: 5,  // Percentage (e.g., 5% completion)
                },
            {
                handleCard: 'card3',  // Example handle (can be any unique identifier)
                heading: 'Card Title',  // Heading of the card
                subHeading: 'Subheading of the card',  // Subheading below the heading
                name: 'John Doe',  // Name for the card
                username: 'john_doe',  // Username for the card
                complete: 5,  // Percentage (e.g., 5% completion)
                },
            {
                handleCard: 'card4',  // Example handle (can be any unique identifier)
                heading: 'Card Title',  // Heading of the card
                subHeading: 'Subheading of the card',  // Subheading below the heading
                name: 'John Doe',  // Name for the card
                username: 'john_doe',  // Username for the card
                complete: 5,  // Percentage (e.g., 5% completion)
                },
            {
                handleCard: 'card5',  // Example handle (can be any unique identifier)
                heading: 'Card Title',  // Heading of the card
                subHeading: 'Subheading of the card',  // Subheading below the heading
                name: 'John Doe',  // Name for the card
                username: 'john_doe',  // Username for the card
                complete: 5,  // Percentage (e.g., 5% completion)
                },
            {
                handleCard: 'card6',  // Example handle (can be any unique identifier)
                heading: 'Card Title',  // Heading of the card
                subHeading: 'Subheading of the card',  // Subheading below the heading
                name: 'John Doe',  // Name for the card
                username: 'john_doe',  // Username for the card
                complete: 5,  // Percentage (e.g., 5% completion)
                },
            {
                handleCard: 'card7',  // Example handle (can be any unique identifier)
                heading: 'Card Title',  // Heading of the card
                subHeading: 'Subheading of the card',  // Subheading below the heading
                name: 'John Doe',  // Name for the card
                username: 'john_doe',  // Username for the card
                complete: 5,  // Percentage (e.g., 5% completion)
                },
        ]
    
    const handleCard = (data) => {
        if(data === "aboutme") {
            navigate('/about');

        }
        else if ( data === 'service') {
            navigate('/service');
        }
        else if ( data === 'payment') {
            navigate('/payment');
        }
        else if ( data === 'contact') {
            navigate('/contact');
        }
        else if ( data === 'vcf') {
            navigate('/vcf');
        }
        else if ( data === 'settings') {
            navigate('/settings');
        }
        else if ( data === 'pfp') {
            navigate('/profile');
        }
        else {

        }
        console.log("data",data)
    };
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {Cards.map((info, index) => {
                return (
                    <div
                        id="aboutme"
                        key={info.handleCard}
                        onClick={() => handleCard(`${info.handleCard}`)}
                        className="card relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 transform cursor-pointer"
                    >
                        <div className="bg-clip-border mx-4 rounded-xl overflow-hidden bg-gradient-to-tr from-blue-600 to-[#00BCD4] text-white shadow-blue-500/40 absolute -mt-4 grid h-16 w-16 place-items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-6 h-6 text-white">
                                <path d="M6.25 6.375a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0zM3.25 19.125a7.125 7.125 0 0114.25 0v.003l-.001.119a.75.75 0 01-.363.63 13.067 13.067 0 01-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 01-.364-.63l-.001-.122zM19.75 7.5a.75.75 0 00-1.5 0v2.25H16a.75.75 0 000 1.5h2.25v2.25a.75.75 0 001.5 0v-2.25H22a.75.75 0 000-1.5h-2.25V7.5z"></path>
                            </svg>
                        </div>
    
                        <div className="p-4 text-right">
                            <p className="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">{info.heading}</p>
                            <h4 className="block antialiased tracking-normal font-sans text-md md:text-2xl font-bold leading-snug text-blue-gray-900">
                                <span className="bg-clip-text text-transparent bg-blue-950">{info.subHeading}</span>
                            </h4>
                        </div>
    
                        <div className="p-4 text-left">
                            <p className="block antialiased font-sans text-sm leading-normal font-medium text-blue-gray-600">{info.name}</p>
                            <h4 className="block antialiased tracking-normal font-sans text-lg font-bold leading-snug text-blue-gray-900">
                                {userData?.user?.name || "Loading.."}
                            </h4>
                        </div>
    
                        <div className="border-t border-gray-200 p-4">
                            <label className="block antialiased font-sans text-base leading-relaxed font-normal text-blue-gray-600 w-max" onMouseDown={(e) => e.stopPropagation()}>
                                <strong className="text-green-500">+5%</strong> &nbsp;Completed
                            </label>
                        </div>
                    </div>
                );
            })}
        </div>
    );
    
}

export default InfoCard;