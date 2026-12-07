import { useContext } from "react";
import { ContextToggleMode } from "../context/ContextToggleMode";

const useDarkMode = () => {
  const context = useContext(ContextToggleMode);

  if (context === undefined) throw new Error("Context is out range!");

  return context;
};

export { useDarkMode };
