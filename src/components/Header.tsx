import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Header: React.FC = () => {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "CV", path: "/cv" },
    { name: "Projects", path: "/projects" },
    { name: "Achievements", path: "/achievements" },
    { name: "Hobbies", path: "/hobbies" },
  ];

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-r from-gray-900 via-gray-800 to-blue-700 shadow-lg sticky top-0 z-50 backdrop-blur-md"
    >
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        
        {/* Profile Section */}
        <div className="flex items-center space-x-4">
          <motion.img
            src="https://scontent.febb9-1.fna.fbcdn.net/v/t39.30808-6/486174143_2057792548066809_1872882940017539903_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=103&ccb=1-7&_nc_sid=a5f93a&_nc_ohc=tIwihl5rxwMQ7kNvwFtMxFe&_nc_oc=Adn1QmPcV_Nmo0bxGdFI7eWeY59x2NdYN3Rsakz2_fM8pLjDtrXLXfEdjLRTqdizmnY&_nc_zt=23&_nc_ht=scontent.febb9-1.fna&_nc_gid=-sAVdNdCFgmQmOO8RtquQA&oh=00_AfU_VQknrr0chwjnVtxKfjFLgMHDvVdDL1z5tUCejmWQIw&oe=68B39A2A" // Change to your actual image path
            alt="Profile"
            className="w-14 h-14 rounded-full border-4 border-blue-500 shadow-lg object-cover hover:shadow-[0_0_20px_#3b82f6]"
            whileHover={{ scale: 1.15, rotate: 3 }}
            transition={{ type: "spring", stiffness: 250 }}
          />
          <div>
            <h1 className="text-2xl font-extrabold text-white tracking-wide">
              Ismail
            </h1>
            <p className="text-sm text-gray-400 font-medium">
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
                {/* Blue underline */}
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
