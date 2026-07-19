import { useTheme } from "../contexts/ThemeContext";
import { FiSun, FiMoon, FiMonitor } from "react-icons/fi";
import { motion } from "framer-motion";

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();

  const options = [
    { id: "light", icon: <FiSun size={16} /> },
    { id: "system", icon: <FiMonitor size={16} /> },
    { id: "dark", icon: <FiMoon size={16} /> },
  ];

  return (
    <div className="flex items-center bg-gray-100 dark:bg-darkCard p-1 rounded-full border border-gray-200 dark:border-gray-800">
      {options.map((opt) => (
        <button
          key={opt.id}
          onClick={() => setTheme(opt.id)}
          className={`relative p-2 rounded-full flex items-center justify-center transition-colors z-10 ${
            theme === opt.id ? "text-white dark:text-black" : "text-gray-500 hover:text-black dark:hover:text-white"
          }`}
        >
          {theme === opt.id && (
            <motion.div
              layoutId="theme-bubble"
              className="absolute inset-0 bg-black dark:bg-white rounded-full -z-10"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}
          {opt.icon}
        </button>
      ))}
    </div>
  );
};

export default ThemeToggle;