import React, { useContext } from "react";
import { ThemeContext } from "./ContextExample";

const ToggleButton = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);


  return (
    <button onClick={toggleTheme}>
      Toggle to {theme === "light" ? "dark" : "light"} mode
    </button>
  );
};

export default ToggleButton;
