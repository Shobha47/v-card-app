// src/component/NotFound.js
import React from 'react';
import error404 from '../image/error404.png'

const NotFound = () => {
    return (
        <div>
            <div className='flex flex-col justify-center items-center h-screen' style={{ textAlign: 'center', marginTop: '' }}>
                <h3 className='text-center '>Page Not Available!</h3>
                <img className='flex justify-center items-center drop-shadow-sm' src={error404}></img>
            </div>
        </div>
    );
};

export default NotFound;
