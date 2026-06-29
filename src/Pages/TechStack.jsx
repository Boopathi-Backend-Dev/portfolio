import React from "react";
import { motion } from "framer-motion";

import {
  FaReact,
  FaBootstrap,
  FaPython,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiVite,
  SiTailwindcss,
  SiFastapi,
  SiPostgresql,
  SiPostman,
  SiDotnet,
  SiDjango,
} from "react-icons/si";

const technologies = [
  {
    name: "React.js",
    icon: <FaReact />,
    color: "text-cyan-400",
  },
  {
    name: "Vite",
    icon: <SiVite />,
    color: "text-purple-400",
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss />,
    color: "text-sky-400",
  },
  {
    name: "Bootstrap",
    icon: <FaBootstrap />,
    color: "text-violet-500",
  },
  {
    name: "Python",
    icon: <FaPython />,
    color: "text-yellow-400",
  },
  {
    name: "Django REST",
    icon: <SiDjango />,
    color: "text-green-500",
  },
  {
    name: "FastAPI",
    icon: <SiFastapi />,
    color: "text-emerald-400",
  },
  {
    name: ".NET Web API",
    icon: <SiDotnet />,
    color: "text-indigo-400",
  },
  {
    name: "PostgreSQL",
    icon: <SiPostgresql />,
    color: "text-blue-500",
  },
  {
    name: "Git",
    icon: <FaGitAlt />,
    color: "text-orange-500",
  },
  {
    name: "GitHub",
    icon: <FaGithub />,
    color: "text-white",
  },
  {
    name: "Postman",
    icon: <SiPostman />,
    color: "text-orange-400",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 60,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function TechStack() {
  return (
    <section
      id="services"
      className="bg-[#0B1220] py-20 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-sky-400 uppercase tracking-[3px] sm:tracking-[5px] text-sm sm:text-lg md:text-xl font-semibold">
            MY SKILLS
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4">
            Technology Stack
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-base sm:text-lg md:text-xl leading-7">
            I build modern, responsive, secure, and scalable web applications
            using industry-standard technologies and development tools.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mt-14 lg:mt-16"
        >
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{
                y: -8,
                scale: 1.05,
              }}
              whileTap={{ scale: 0.96 }}
              className="group bg-[#18233D] border border-slate-700 rounded-2xl lg:rounded-3xl p-5 sm:p-6 lg:p-8 flex flex-col items-center justify-center hover:border-sky-500 transition-all duration-300 cursor-pointer min-h-[170px] sm:min-h-[200px] lg:min-h-[220px]"
            >
              <div
                className={`text-4xl sm:text-5xl lg:text-6xl ${tech.color} group-hover:scale-125 transition-transform duration-300`}
              >
                {tech.icon}
              </div>

              <h3 className="text-white text-sm sm:text-lg lg:text-xl font-semibold mt-5 text-center leading-6">
                {tech.name}
              </h3>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}