import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-50 dark:bg-darkCard border-t border-gray-200 dark:border-gray-800 transition-colors mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-black dark:bg-white flex items-center justify-center text-white dark:text-black font-bold text-sm">
              N
            </div>
            <span className="font-heading font-bold text-xl tracking-tight">
              NovaCart
            </span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-500 dark:text-gray-400">
            <Link to="/about" className="hover:text-black dark:hover:text-white transition-colors">About</Link>
            <Link to="/privacy" className="hover:text-black dark:hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-black dark:hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/contact" className="hover:text-black dark:hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
        
        <div className="mt-8 text-center text-sm text-gray-400 dark:text-gray-500">
          © {new Date().getFullYear()} NovaCart. Crafted with premium details.
        </div>
      </div>
    </footer>
  );
};

export default Footer;