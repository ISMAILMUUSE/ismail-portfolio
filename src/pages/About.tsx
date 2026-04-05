import React from "react";
import { motion, Variants } from "framer-motion";

const About: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const profileVariants: Variants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.8, type: "spring", stiffness: 100 },
    },
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950 text-white overflow-x-hidden">
      {/* Animated background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute w-96 h-96 rounded-full bg-purple-600/30 blur-3xl top-1/4 left-1/4"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute w-96 h-96 rounded-full bg-blue-600/25 blur-3xl bottom-1/4 right-1/4"
        />
      </div>

      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-6 py-24 flex flex-col items-center justify-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        {/* Greeting with emoji */}
        <motion.div
          variants={itemVariants}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4">
            <span className="text-5xl md:text-6xl">👋</span> Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Ismail Abdinur Muuse
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 font-light">
            Frontend Developer | UI & UX Enthusiast | Nairobi, Kenya
          </p>
        </motion.div>

        {/* Profile Image with Glow */}
        <motion.div
          variants={profileVariants}
          className="relative mb-12"
        >
          {/* Outer glow effect */}
          <motion.div
            animate={{
              boxShadow: [
                "0 0 40px rgba(168, 85, 247, 0.5), 0 0 80px rgba(59, 130, 246, 0.3)",
                "0 0 60px rgba(168, 85, 247, 0.7), 0 0 100px rgba(59, 130, 246, 0.5)",
                "0 0 40px rgba(168, 85, 247, 0.5), 0 0 80px rgba(59, 130, 246, 0.3)",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 blur-2xl opacity-60"
          />

          {/* Profile Image */}
          <div className="relative rounded-full p-2 bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500 shadow-2xl">
            <img
              src="/profile.jpeg"
              alt="Ismail Abdinur Muuse"
              className="w-48 h-48 md:w-56 md:h-56 rounded-full object-cover border-4 border-slate-900"
            />
          </div>
        </motion.div>

        {/* Description Paragraphs */}
        <motion.div
          variants={itemVariants}
          className="text-center space-y-6 mb-12 max-w-2xl"
        >
          <p className="text-gray-300 text-lg leading-relaxed">
            I&apos;m a passionate frontend developer with a love for crafting interactive and visually stunning
            digital experiences.
          </p>

          <p className="text-gray-300 text-lg leading-relaxed">
            With React, Tailwind CSS, and Framer Motion, I build web apps that are fast, smooth, and
            engaging.
          </p>

          <p className="text-gray-300 text-lg leading-relaxed">
            I constantly explore new tools and techniques to create beautiful user interfaces that leave a
            lasting impression.
          </p>
        </motion.div>

        {/* Skills Highlights */}
        <motion.div
          variants={itemVariants}
          className="w-full mb-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {["React", "TypeScript", "Tailwind CSS", "Framer Motion", "JavaScript", "Node.js", "MySQL", "Git & GitHub"].map(
              (skill) => (
                <motion.div
                  key={skill}
                  whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(139, 92, 246, 0.6)" }}
                  className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-md border border-purple-500/30 rounded-lg py-2 md:py-3 px-3 text-center text-sm md:text-base font-medium text-gray-200 hover:border-purple-400/60 transition-all duration-300"
                >
                  {skill}
                </motion.div>
              )
            )}
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.div variants={itemVariants}>
          <motion.a
            href="/contact"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 40px rgba(139, 92, 246, 0.8), 0 0 60px rgba(59, 130, 246, 0.6)",
            }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-10 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-white font-bold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
          >
            <span className="relative z-10">Let&apos;s Work Together</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full"
              initial={{ x: "100%" }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;
