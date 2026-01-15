import React from "react";
import { useState, useEffect } from "react";

function ExitPopUp () {
    // Create a context for the exit listener
const ExitListenerContext = createContext();

// Custom hook to use the exit listener
 const useExitListener = () => useContext(ExitListenerContext);

// Provider component
 const ExitListenerProvider = ({ children, onExit }) => {
  useEffect(() => {
    const handleBeforeUnload = (event) => {
      // Call the onExit function
      onExit();

      // Modern browsers require returnValue to be set
      event.preventDefault();
      event.returnValue = '';
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    // Cleanup function
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [onExit]);

  return (
    <ExitListenerContext.Provider value={onExit}>
      {children}
    </ExitListenerContext.Provider>
  );
};
}

export default ExitPopUp;