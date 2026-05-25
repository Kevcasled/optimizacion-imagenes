import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

const ThemeToggle = () => {
  const [darkMode, setDarkMode] = useState(() =>
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      aria-label={darkMode ? "Activar modo claro" : "Activar modo oscuro"}
      className="
        flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium
        bg-gray-100/80 dark:bg-white/10
        text-gray-600 dark:text-gray-300
        hover:bg-gray-200/80 dark:hover:bg-white/20
        hover:text-gray-900 dark:hover:text-white
        transition-all duration-200 border border-transparent
        hover:border-gray-200/60 dark:hover:border-white/20
      "
    >
      {darkMode ? (
        <Sun className="w-3.5 h-3.5" strokeWidth={2} />
      ) : (
        <Moon className="w-3.5 h-3.5" strokeWidth={2} />
      )}
      <span className="hidden sm:inline">
        {darkMode ? "Claro" : "Oscuro"}
      </span>
    </button>
  );
};

export default ThemeToggle;
