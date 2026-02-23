import React, { createContext, useContext, useState, useEffect } from 'react';

const RTLContext = createContext();

export const RTLProvider = ({ children }) => {
  const [isRTL, setIsRTL] = useState(false);

  // Load RTL preference from localStorage on initial render
  useEffect(() => {
    const savedRTL = localStorage.getItem('rtl');
    // Only set RTL if explicitly saved as 'true', otherwise default to LTR
    const rtlValue = savedRTL === 'true';
    setIsRTL(rtlValue);
    document.documentElement.dir = rtlValue ? 'rtl' : 'ltr';

    // If no preference saved, ensure LTR is set
    if (!savedRTL) {
      localStorage.setItem('rtl', 'false');
    }
  }, []);

  const toggleRTL = () => {
    const newRTL = !isRTL;
    setIsRTL(newRTL);
    localStorage.setItem('rtl', String(newRTL));
    document.documentElement.dir = newRTL ? 'rtl' : 'ltr';
  };

  return (
    <RTLContext.Provider value={{ isRTL, toggleRTL }}>
      {children}
    </RTLContext.Provider>
  );
};

export const useRTL = () => {
  const context = useContext(RTLContext);
  if (!context) {
    throw new Error('useRTL must be used within an RTLProvider');
  }
  return context;
};

export default RTLContext;