import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export const Footer = () => {
  const toggleTheme = () => {
    setIsDark(!isDark);
  };
  const { isDark, setIsDark } = useContext(ThemeContext);
  //   console.log(`footer isDark : ${isDark}`);

  return (
    <div
      className="footer"
      style={{
        backgroundColor: isDark ? "black" : "lightgray",
        color: isDark ? "white" : "black",
      }}
    >
      <button className="btn" onClick={toggleTheme}>
        Dark Mode
      </button>
    </div>
  );
};
