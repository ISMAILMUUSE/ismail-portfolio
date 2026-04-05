import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Header: React.FC = () => {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "CV", path: "/cv" },
    { name: "Projects", path: "/projects" },
    { name: "Skills", path: "/skills" },
    { name: "Achievements", path: "/achievements" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-r from-gray-900 via-gray-800 to-blue-700 shadow-lg sticky top-0 z-50 backdrop-blur-md"
    >
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Profile Section with local image and glowing frame */}
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-500 via-purple-500 to-pink-500 p-[3px] shadow-[0_0_25px_rgba(59,130,246,0.8)]">
              <motion.img
                src="/profile.jpeg"
                alt="Profile"
                className="w-full h-full rounded-full object-cover border border-gray-900"
                whileHover={{ scale: 1.08, rotate: 2 }}
                transition={{ type: "spring", stiffness: 260 }}
              />
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white tracking-wide">
              Ismail
            </h1>
            <p className="text-sm text-gray-300 font-medium">
              Front-End Software Developer
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav>
          <ul className="hidden md:flex space-x-8">
            {navLinks.map((link, index) => (
              <motion.li
                key={index}
                className="relative group cursor-pointer font-semibold text-lg"
                whileHover={{ scale: 1.08 }}
              >
                <Link
                  to={link.path}
                  className="transition-all duration-300 text-gray-200 hover:text-blue-400"
                >
                  {link.name}
                </Link>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-500 ease-in-out"></span>
              </motion.li>
            ))}
          </ul>
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;
