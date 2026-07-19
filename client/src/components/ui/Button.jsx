import { motion } from 'framer-motion';
import { FiLoader } from 'react-icons/fi';

const Button = ({ children, isLoading, type = 'button', variant = 'primary', className = '', ...props }) => {
  
  const baseStyles = "relative w-full flex items-center justify-center py-3 px-4 rounded-xl font-medium transition-all disabled:opacity-70 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "text-white bg-gradient-to-r from-blueAccent to-purpleAccent shadow-lg shadow-purpleAccent/25 hover:shadow-purpleAccent/40",
    outline: "text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      disabled={isLoading}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {isLoading ? <FiLoader className="animate-spin text-xl" /> : children}
    </motion.button>
  );
};

export default Button;