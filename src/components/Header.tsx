import React from "react";
import { motion } from "framer-motion";

const Header: React.FC = () => {
  const navLinks = ["Home", "CV", "Projects", "Achievements", "Hobbies"];

  return (
    <header className="bg-black text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Profile Section */}
        <div className="flex items-center space-x-4">
          <motion.img
            src="https://scontent.febb9-1.fna.fbcdn.net/v/t39.30808-1/532261955_2176073189572077_3235954012115276005_n.jpg?stp=cp6_dst-jpg_s200x200_tt6&_nc_cat=106&ccb=1-7&_nc_sid=e99d92&_nc_ohc=QXBN3cn5hCsQ7kNvwEKYOHj&_nc_oc=AdlDoLGQ4zjxXM-OwKvSJj9cwNG6APMD5v_pb42heAMg-P8_GbwYQFIo5X_q_vERzkQ&_nc_zt=24&_nc_ht=scontent.febb9-1.fna&_nc_gid=zDqAt6TBxoLL8Ykn6Jkwmw&oh=00_AfV4tOUrONTwbfBir7V9r6M4fwj1UQWNHWQcF1akohE-6Q&oe=68AE6861"
            alt="Profile"
            className="w-14 h-14 rounded-full border-4 border-gray-300 shadow-md object-cover"
            whileHover={{ scale: 1.15 }}
            transition={{ type: "spring", stiffness: 300 }}
          />
          <div>
            <h1 className="text-xl font-extrabold tracking-wide">Ismail</h1>
            <p className="text-sm text-gray-400">Front-End Software Developer</p>
          </div>
        </div>

        {/* Navigation */}
        <nav>
          <ul className="hidden md:flex space-x-8">
            {navLinks.map((link, index) => (
              <motion.li
                key={index}
                className="relative group cursor-pointer font-semibold text-lg"
                whileHover={{ scale: 1.1 }}
              >
                <a
                  href={`#${link.toLowerCase()}`}
                  className="transition-colors duration-300 text-gray-200 hover:text-white"
                >
                  {link}
                </a>
                {/* Underline Animation */}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"></span>
              </motion.li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
