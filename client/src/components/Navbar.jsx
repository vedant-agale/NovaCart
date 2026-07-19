import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { FiShoppingBag, FiMenu, FiX } from "react-icons/fi";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Redux State
  const { user } = useSelector((state) => state.auth);
  const { items } = useSelector((state) => state.cart);

  // Backend URL (.env se lo agar available ho)
  const BACKEND_URL =
    import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

  // Profile Photo URL
  const profilePicUrl = user?.profilePic
    ? `${BACKEND_URL}${
        user.profilePic.startsWith("/") ? "" : "/"
      }${user.profilePic}`
    : "/default-avatar.jpg";

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Categories", path: "/categories" },
  ];

  return (
    <>
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 dark:bg-[#0a0a0a]/70 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blueAccent to-purpleAccent flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-105 transition-transform">
                N
              </div>

              <span className="font-heading font-bold text-2xl tracking-tight">
                NovaCart
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="relative text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
                >
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="underline"
                      className="absolute -bottom-2 left-0 right-0 h-0.5 bg-black dark:bg-white rounded-full"
                    />
                  )}
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Desktop Right Side */}
            <div className="hidden md:flex items-center gap-6">
              <ThemeToggle />

              {/* Cart */}
              <Link
                to="/cart"
                className="relative text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
              >
                <FiShoppingBag size={22} />

                {items.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-purpleAccent text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center">
                    {items.length}
                  </span>
                )}
              </Link>

              {/* Profile */}
              <Link to={user ? "/profile" : "/login"}>
                <img
                  src={profilePicUrl}
                  alt="Profile"
                  className="w-10 h-10 rounded-full object-cover border border-gray-300 hover:scale-105 transition-transform"
                  onError={(e) => {
                    e.currentTarget.src = "/default-avatar.png";
                  }}
                />
              </Link>
            </div>

            {/* Mobile Right Side */}
            <div className="md:hidden flex items-center gap-4">
              <ThemeToggle />

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-600 dark:text-gray-300"
              >
                {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-0 right-0 z-40 bg-white dark:bg-darkCard border-b border-gray-200 dark:border-gray-800 shadow-xl md:hidden"
          >
            <div className="flex flex-col px-4 py-6 space-y-4">
              {/* Nav Links */}
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-gray-700 dark:text-gray-200 hover:text-purpleAccent"
                >
                  {link.name}
                </Link>
              ))}

              <div className="h-px bg-gray-200 dark:bg-gray-800 w-full my-2"></div>

              {/* Cart */}
              <Link
                to="/cart"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 text-lg font-medium text-gray-700 dark:text-gray-200 hover:text-purpleAccent"
              >
                <FiShoppingBag />
                Cart
                {items.length > 0 && (
                  <span className="bg-purpleAccent text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {items.length}
                  </span>
                )}
              </Link>

              {/* Profile */}
              <Link
                to={user ? "/profile" : "/login"}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 text-lg font-medium text-gray-700 dark:text-gray-200 hover:text-purpleAccent"
              >
                <img
                  src={profilePicUrl}
                  alt="Profile"
                  className="w-9 h-9 rounded-full object-cover border border-gray-300"
                  onError={(e) => {
                    e.currentTarget.src = "/default-avatar.png";
                  }}
                />

                <span>{user ? user.name || "Profile" : "Account"}</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;