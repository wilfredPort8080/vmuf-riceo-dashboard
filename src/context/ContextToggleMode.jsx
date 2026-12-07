import { createContext, useEffect } from "react";
import useLocalStorage from "../hook/useLocalStorage";

const ContextToggleMode = createContext();

const ContextToggleProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useLocalStorage(false, "DarkModeNiBong");

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("darkMode");
      document.documentElement.classList.remove("lightMode");
    } else {
      document.documentElement.classList.add("lightMode");
      document.documentElement.classList.remove("darkMode");
    }
  }, [isDarkMode]);

  const toggleBtnDark = () => {
    setIsDarkMode((dark) => !dark);
  };

  const value = {
    toggleBtnDark,
    isDarkMode,
  };

  return (
    <ContextToggleMode.Provider value={value}>
      {children}
    </ContextToggleMode.Provider>
  );
};

/* eslint-disable react-refresh/only-export-components */
export { ContextToggleProvider, ContextToggleMode };
