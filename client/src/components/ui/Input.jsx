import { forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiAlertCircle } from 'react-icons/fi';

const Input = forwardRef(({ label, error, type = 'text', ...props }, ref) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          ref={ref}
          type={type}
          className={`w-full px-4 py-3 rounded-xl bg-gray-50/50 dark:bg-darkBg/50 border backdrop-blur-sm transition-all outline-none focus:ring-2 focus:ring-purpleAccent/50 ${
            error 
              ? 'border-red-500 focus:border-red-500' 
              : 'border-gray-200 dark:border-gray-800 focus:border-purpleAccent'
          }`}
          {...props}
        />
        {error && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500">
            <FiAlertCircle size={18} />
          </div>
        )}
      </div>
      <AnimatePresence>
        {error && (
          <motion.span
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className="text-xs text-red-500 font-medium ml-1"
          >
            {error.message}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
});

Input.displayName = 'Input';
export default Input;