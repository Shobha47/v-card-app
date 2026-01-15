import React, { useState, useEffect } from "react";
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';

const NotePopup = () => {
  // Initialize the state based on localStorage
  const [accepted, setAccepted] = useState(() => {
    // Check localStorage when the component is first loaded
    return localStorage.getItem("noteAccepted") === "true";
  });

  const acceptNote = () => {
    setAccepted(true);
    localStorage.setItem("noteAccepted", "true");
    localStorage.setItem("aboutMeId", 'true')
  };

  if (accepted) {
    return null; // If note is accepted, don't render the popup
  }

  return (
    <div id="aboutme" className="card relative flex flex-col justify-center items-start bg-clip-border rounded-xl bg-white text-gray-700 shadow-md mb-12 tracking-wider">
      <p className="m-3">Note: First Fill the About Information for further Updation.</p>
      <div
        onClick={acceptNote}
        className="absolute top-[-10px] right-[-8px] bg-white rounded-[50%] shadow-lg cursor-pointer"
      >
        <CloseRoundedIcon style={{ fontSize: 18 }} className="mx-[2px]" />
      </div>
    </div>
  );
};


export default NotePopup;
