import { createContext, useState } from "react";
import ToggleButton from "./ToggleButton";

export const ThemeContext = createContext({
  theme: "light",
  toggleTheme: () => {},
});


const ContextExample = () => {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <ToggleButton />
    </ThemeContext.Provider>
  );
};

export default ContextExample;
