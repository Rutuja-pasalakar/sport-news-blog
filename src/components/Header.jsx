import { motion, AnimatePresence } from "framer-motion";
import { Search, Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import logo from "../assets/Sport News.png";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const navItems = [
    { name: "Home", active: true },
    { name: "Category", active: false },
    { name: "Trending News", active: false },
    { name: "Recent News", active: false },
    { name: "Clubs Ranking", active: false },
    { name: "Sports Article", active: false },
  ];

  const headerVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20,
        staggerChildren: 0.1,
      },
    },
  };

  const navItemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24,
      },
    },
  };

  const mobileMenuVariants = {
    hidden: {
      opacity: 0,
      height: 0,
      transition: { duration: 0.3, ease: "easeInOut" },
    },
    visible: {
      opacity: 1,
      height: "auto",
      transition: { duration: 0.4, ease: "easeOut", staggerChildren: 0.1 },
    },
  };

  return (
    <motion.header
      className="bg-white shadow-sm border-b border-gray-100"
      variants={headerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            className="flex-shrink-0"
            variants={navItemVariants}
            whileHover={{
              scale: 1.05,
              rotate: [0, -1, 1, 0],
              transition: { duration: 0.3 },
            }}
            whileTap={{ scale: 0.95 }}
          >
            <a href="/">
              <img src={logo} alt="Logo" className="h-10 w-auto" />
            </a>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <motion.a
                key={item.name}
                href="#"
                className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  item.active
                    ? "text-gray-900 border-b-2 border-gray-900"
                    : "text-gray-500 hover:text-gray-900"
                }`}
                variants={navItemVariants}
                whileHover={{
                  y: -3,
                  scale: 1.05,
                  transition: { type: "spring", stiffness: 400, damping: 10 },
                }}
                whileTap={{ scale: 0.95 }}
              >
                {item.name}
                {item.name === "Category" && (
                  <motion.div
                    className="inline-block ml-1"
                    animate={{ rotate: item.active ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                )}
              </motion.a>
            ))}
          </nav>

          {/* Search (Desktop) */}
          <motion.div
            className="relative hidden md:block"
            variants={navItemVariants}
          >
            <motion.div
              className="relative"
              animate={{
                scale: searchFocused ? 1.02 : 1,
                transition: { duration: 0.2 },
              }}
            >
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white w-4 h-4" />
              <motion.input
                type="text"
                placeholder="Search"
                className="pl-10 pr-4 py-2 w-64 bg-gray-200 text-white placeholder-white border border-transparent rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                whileFocus={{
                  scale: 1.02,
                  boxShadow: "0 0 0 3px rgba(14, 165, 233, 0.1)",
                }}
              />
            </motion.div>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.div
            className="md:hidden flex items-center"
            variants={navItemVariants}
          >
            <motion.button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              animate={{ rotate: mobileOpen ? 90 : 0 }}
              transition={{ duration: 0.2 }}
            >
              {mobileOpen ? (
                <X className="w-6 h-6 text-gray-900" />
              ) : (
                <Menu className="w-6 h-6 text-gray-900" />
              )}
            </motion.button>
          </motion.div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              className="md:hidden overflow-hidden"
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              <div className="mt-2 space-y-2">
                {navItems.map((item) => (
                  <motion.a
                    key={item.name}
                    href="#"
                    className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                      item.active
                        ? "text-gray-900 bg-gray-100"
                        : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                    }`}
                    variants={navItemVariants}
                    whileHover={{
                      x: 10,
                      backgroundColor: "#f3f4f6",
                      transition: { duration: 0.2 },
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {item.name}
                  </motion.a>
                ))}

                {/* Mobile Search */}
                <motion.div
                  className="relative mt-2"
                  variants={navItemVariants}
                >
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <motion.input
                    type="text"
                    placeholder="Search"
                    className="pl-10 pr-4 py-2 w-full bg-gray-100 border border-transparent rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                    whileFocus={{
                      scale: 1.02,
                      boxShadow: "0 0 0 3px rgba(14, 165, 233, 0.1)",
                    }}
                  />
                </motion.div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;
