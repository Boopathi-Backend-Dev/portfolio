import React from "react";
import { motion } from "framer-motion";

const skills = [
  { title: "React.js", percentage: 90 },
  { title: "FastAPI", percentage: 88 },
  { title: "Python", percentage: 85 },
  { title: "PostgreSQL", percentage: 82 },
  { title: "Git & GitHub", percentage: 90 },
];

const tools = [
  "React.js",
  "Vite",
  "Tailwind CSS",
  "Bootstrap",
  "Python",
  "Django REST",
  "FastAPI",
  ".NET Web API",
  "PostgreSQL",
  "Git",
  "GitHub",
  "Postman",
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
    y: 40,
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

export default function Progress() {
  return (
    <section
      id="skills"
      className="bg-[#0B1220] py-8 sm:py-10 lg:py-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-14 lg:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Skills <span className="text-sky-400">& Tools</span>
          </h2>

          <p className="text-gray-400 text-base sm:text-lg md:text-xl mt-5 max-w-2xl mx-auto">
            Technologies I use to build modern web applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Building Modern &
              <br />
              Scalable Web Applications.
            </h3>

            <p className="text-gray-400 text-base sm:text-lg leading-8 mt-6">
              I specialize in developing responsive, secure and
              high-performance web applications using modern frontend and
              backend technologies. I enjoy building intuitive user interfaces,
              scalable REST APIs and database-driven solutions.
            </p>

            {/* Technology Tags */}
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="flex flex-wrap gap-3 sm:gap-4 mt-10"
            >
              {tools.map((tool, index) => (
                <motion.span
                  key={index}
                  variants={item}
                  whileHover={{
                    scale: 1.05,
                    y: -4,
                  }}
                  className="px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-[#18233D] border border-slate-700 text-white text-sm sm:text-base font-medium hover:border-sky-400 hover:text-sky-400 transition duration-300 cursor-pointer"
                >
                  {tool}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Side */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                variants={item}
                className="mb-8 sm:mb-10"
              >
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-white text-lg sm:text-xl lg:text-2xl font-semibold">
                    {skill.title}
                  </h3>

                  <span className="text-sky-400 font-bold text-base sm:text-lg lg:text-xl">
                    {skill.percentage}%
                  </span>
                </div>

                <div className="w-full h-3 rounded-full bg-[#1E293B] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1.5,
                      ease: "easeOut",
                      delay: index * 0.2,
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-sky-400 to-blue-500"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
}