import React from "react";
import { motion } from "framer-motion";
import {
  Code,
  Palette,
  Zap,
  Box,
  Layers,
  Lightbulb,
  Sparkles,
  Server,
  Database,
  GitBranch,
  Settings,
  Github,
} from "lucide-react";

interface Skill {
  name: string;
  description: string;
  icon: React.ReactNode;
  gradient: string; // optional gradient background if needed
}

const skills: Skill[] = [
  {
    name: "HTML",
    description: "Structuring semantic and accessible web pages.",
    icon: <Code className="w-12 h-12 text-orange-500" />,
    gradient: "from-orange-400 to-orange-600",
  },
  {
    name: "CSS",
    description: "Styling responsive layouts and animations.",
    icon: <Palette className="w-12 h-12 text-blue-500" />,
    gradient: "from-blue-400 to-blue-600",
  },
  {
    name: "JavaScript",
    description: "Creating interactive and dynamic user experiences.",
    icon: <Zap className="w-12 h-12 text-yellow-400" />,
    gradient: "from-yellow-400 to-yellow-600",
  },
  {
    name: "TypeScript",
    description: "Writing scalable and type-safe applications.",
    icon: <Settings className="w-12 h-12 text-blue-400" />,
    gradient: "from-sky-400 to-blue-600",
  },
  {
    name: "React",
    description: "Building reusable UI components.",
    icon: <Box className="w-12 h-12 text-sky-300" />,
    gradient: "from-sky-400 to-blue-600",
  },
  {
    name: "Tailwind CSS",
    description: "Utility-first modern styling.",
    icon: <Lightbulb className="w-12 h-12 text-cyan-400" />,
    gradient: "from-cyan-400 to-teal-600",
  },
  {
    name: "Framer Motion",
    description: "Smooth animations for React apps.",
    icon: <Sparkles className="w-12 h-12 text-pink-400" />,
    gradient: "from-pink-400 to-rose-600",
  },
  {
    name: "Node.js",
    description: "Backend development with JavaScript.",
    icon: <Server className="w-12 h-12 text-green-400" />,
    gradient: "from-green-400 to-green-600",
  },
  {
    name: "Express",
    description: "Building REST APIs and backend logic.",
    icon: <Layers className="w-12 h-12 text-gray-300" />,
    gradient: "from-gray-400 to-gray-600",
  },
  {
    name: "SQL & Sequelize",
    description: "Database modeling and ORM integration.",
    icon: <Database className="w-12 h-12 text-purple-400" />,
    gradient: "from-purple-400 to-indigo-600",
  },
  {
    name: "Git & GitHub",
    description: "Version control and collaboration.",
    icon: (
      <div className="flex space-x-2">
        <GitBranch className="w-6 h-6 text-red-500" />
        <Github className="w-6 h-6 text-white" />
      </div>
    ),
    gradient: "from-red-400 to-red-600",
  },
];

const Skills: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-gray-900">
      <div className="max-w-6xl mx-auto">
        {/* header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="flex items-center justify-center text-center text-4xl md:text-5xl font-bold font-sans text-white">
            <span className="mr-3 text-yellow-300 text-3xl">⚡</span>
            My Skills
          </h2>
        </motion.div>
        {/* grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 flex flex-col items-center text-center transition-transform duration-300 hover:border-indigo-300 hover:shadow-[0_0_15px_rgba(79,70,229,0.5)] hover:bg-white/20"
            >
              <div className="mb-4">{skill.icon}</div>
              <h3 className="text-xl font-semibold text-white">
                {skill.name}
              </h3>
              <p className="mt-2 text-sm text-gray-300">
                {skill.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
