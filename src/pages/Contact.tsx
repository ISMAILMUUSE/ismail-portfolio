import React, { useState } from "react";
import { motion, Variants } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Twitter,
  ExternalLink,
} from "lucide-react";

interface ContactLink {
  name: string;
  icon: React.ReactNode;
  href: string;
  color: string;
  label: string;
}

const Contact: React.FC = () => {
  const [hoveredIcon, setHoveredIcon] = useState<string | null>(null);
  const [ripple, setRipple] = useState<{ x: number; y: number } | null>(null);

  const contactLinks: ContactLink[] = [
    {
      name: "GitHub",
      icon: <Github className="w-6 h-6" />,
      href: "https://github.com/ISMAILMUUSE",
      color: "from-purple-400 to-pink-600",
      label: "GitHub",
    },
    {
      name: "Email",
      icon: <Mail className="w-6 h-6" />,
      href: "mailto:ismailmuuse731@gmail.com",
      color: "from-cyan-400 to-blue-600",
      label: "Email",
    },
    {
      name: "WhatsApp",
      icon: <MessageCircle className="w-6 h-6" />,
      href: "https://wa.me/254726088998",
      color: "from-green-400 to-emerald-600",
      label: "WhatsApp",
    },
    {
      name: "LinkedIn",
      icon: <Linkedin className="w-6 h-6" />,
      href: "https://linkedin.com",
      color: "from-blue-400 to-cyan-600",
      label: "LinkedIn",
    },
    {
      name: "Twitter",
      icon: <Twitter className="w-6 h-6" />,
      href: "https://twitter.com",
      color: "from-sky-400 to-blue-600",
      label: "Twitter",
    },
  ];

  const handleIconClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setRipple({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    setTimeout(() => setRipple(null), 600);
  };

  // Animated gradient text animation
  const titleVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const subtitleVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8, delay: 0.2 },
    },
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.5,
      },
    },
  };

  const iconVariants: Variants = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        type: "spring",
        stiffness: 200,
        damping: 20,
      },
    },
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 bg-gray-900 overflow-x-hidden">
      {/* Animated background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-purple-600/20 via-transparent to-cyan-600/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            rotate: -360,
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-cyan-600/20 via-transparent to-purple-600/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={titleVariants}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #a78bfa 0%, #06b6d4 25%, #a78bfa 50%, #06b6d4 75%, #a78bfa 100%)",
              backgroundSize: "200% auto",
            }}
            animate={{
              backgroundPosition: ["0%", "100%"],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          >
            Let&apos;s Build Something
            <br />
            Amazing Together
          </motion.h2>

          <motion.p
            variants={subtitleVariants}
            className="text-gray-300 text-base md:text-lg max-w-xl mx-auto"
          >
            Available for freelance, full-time, and collaborations. Let&apos;s
            connect and create something incredible.
          </motion.p>
        </motion.div>

        {/* Contact Info Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6 mb-16"
        >
          {/* Email Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-300"
          >
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/20 group-hover:from-cyan-500/40 group-hover:to-blue-600/40 transition-all duration-300">
                  <Mail className="h-6 w-6 text-cyan-400" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white mb-1">Email</h3>
                <a
                  href="mailto:ismailmuuse731@gmail.com"
                  className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center space-x-1 group/link"
                >
                  <span>ismailmuuse731@gmail.com</span>
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* WhatsApp Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-green-500/50 transition-all duration-300"
          >
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-600/20 group-hover:from-green-500/40 group-hover:to-emerald-600/40 transition-all duration-300">
                  <MessageCircle className="h-6 w-6 text-green-400" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white mb-1">
                  WhatsApp
                </h3>
                <a
                  href="https://wa.me/254726088998"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-green-400 transition-colors flex items-center space-x-1 group/link"
                >
                  <span>+254 072 6088 998</span>
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Social Links Section */}
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-gray-400 text-sm mb-8"
          >
            Connect with me on social media
          </motion.p>

          {/* Animated Circle Buttons */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex justify-center items-center gap-8 flex-wrap"
          >
            {contactLinks.map((link, index) => (
              <motion.div
                key={link.name}
                variants={iconVariants}
                className="relative group"
              >
                {/* Tooltip */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={
                    hoveredIcon === link.name
                      ? { opacity: 1, y: -10 }
                      : { opacity: 0, y: 10 }
                  }
                  transition={{ duration: 0.2 }}
                  className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap"
                >
                  <div className="bg-white/20 backdrop-blur-lg border border-white/30 text-white text-sm px-3 py-1.5 rounded-lg pointer-events-none">
                    {link.label}
                  </div>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-white/20 border-b border-r border-white/30 transform rotate-45 -mt-1" />
                </motion.div>

                {/* Icon Button */}
                <motion.button
                  onClick={(e) => handleIconClick(e)}
                  onMouseEnter={() => setHoveredIcon(link.name)}
                  onMouseLeave={() => setHoveredIcon(null)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative w-16 h-16 rounded-full flex items-center justify-center text-white transition-all duration-300 overflow-hidden`}
                  style={{
                    background: `linear-gradient(135deg, ${link.color})`,
                  }}
                  onError={(e) => {
                    const el = e.currentTarget as HTMLButtonElement;
                    el.style.background = "linear-gradient(135deg, #666, #888)";
                  }}
                >
                  {/* Neon Glow Border */}
                  <div
                    className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
                    style={{
                      boxShadow: `0 0 20px ${
                        link.name === "GitHub"
                          ? "rgba(168, 85, 247, 0.8)"
                          : link.name === "Email"
                            ? "rgba(34, 211, 238, 0.8)"
                            : link.name === "WhatsApp"
                              ? "rgba(34, 197, 94, 0.8)"
                              : link.name === "LinkedIn"
                                ? "rgba(59, 130, 246, 0.8)"
                                : "rgba(14, 165, 233, 0.8)"
                      }`,
                    }}
                  />

                  {/* Icon Content */}
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 flex items-center justify-center w-full h-full"
                  >
                    {link.icon}
                  </a>

                  {/* Ripple Effect */}
                  {ripple && hoveredIcon === link.name && (
                    <motion.div
                      initial={{ scale: 0, opacity: 1 }}
                      animate={{ scale: 4, opacity: 0 }}
                      transition={{ duration: 0.6 }}
                      className="absolute rounded-full bg-white/30"
                      style={{
                        width: 8,
                        height: 8,
                        left: ripple.x,
                        top: ripple.y,
                        pointerEvents: "none",
                      }}
                    />
                  )}
                </motion.button>

                {/* Pulsing Shadow */}
                <motion.div
                  animate={{
                    scale: hoveredIcon === link.name ? 1.2 : 1,
                    opacity: hoveredIcon === link.name ? 0.4 : 0.2,
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 -z-10 rounded-full blur-lg"
                  style={{
                    background: `linear-gradient(135deg, ${link.color})`,
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 text-sm">
            Response time: Usually within 24 hours ⚡
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;


