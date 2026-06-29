import React from "react";
import { motion } from "framer-motion";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";
import { HiArrowDownTray } from "react-icons/hi2";

const work = [
  {
    year: "2025 - Present",
    title: "Freelance Full Stack Developer",
    company: "NOVA EDGE",
    description:
      "Developing responsive websites, REST APIs, admin dashboards, and business applications using React, FastAPI, PostgreSQL, and Tailwind CSS.",
  },
  {
    year: "2025",
    title: "Backend Developer Intern",
    company: "RD Infrotechnology",
    description:
      "Worked on ASP.NET Web API, PostgreSQL, Dapper, authentication, CRUD APIs, and API integration.",
  },
  {
    year: "2024",
    title: "Academic Projects",
    company: "JKKN College",
    description:
      "Built full-stack projects using React, Python, FastAPI, PostgreSQL, and GitHub.",
  },
];

const education = [
  {
    year: "2022 - 2026",
    title: "B.Tech Information Technology",
    company: "JKKN Nataraja College of Engineering & Technology",
    description:
      "Focused on Web Development, Database Management, Software Engineering, and Full Stack Development.",
  },
  {
    year: "Certification",
    title: "Python & Full Stack Development",
    company: "Self Learning / Online",
    description:
      "Completed projects using React, FastAPI, PostgreSQL, Git, GitHub, and Postman.",
  },
  {
    year: "Skills",
    title: "Technical Skills",
    company: "Programming",
    description:
      "React, Vite, Tailwind CSS, Bootstrap, Python, Django REST, FastAPI, .NET Web API, PostgreSQL, Git, GitHub, Postman.",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 50,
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

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#0B1220] py-20 sm:py-24 lg:py-5 overflow-hidden"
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
            Experience
          </h2>

          <p className="text-gray-400 mt-5 text-base sm:text-lg md:text-xl max-w-2xl mx-auto">
            My education, internship and professional journey.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">

          {/* Work */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.div
              variants={item}
              className="flex items-center gap-4 mb-10"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#18233D] flex items-center justify-center text-sky-400 text-xl sm:text-2xl">
                <FaBriefcase />
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl text-white font-bold">
                Work
              </h3>
            </motion.div>

            <div className="relative border-l border-slate-700 ml-3">
              {work.map((job, index) => (
                <motion.div
                  key={index}
                  variants={item}
                  whileHover={{ x: 8 }}
                  className="relative pl-8 pb-12"
                >
                  <span className="absolute -left-[10px] top-2 w-4 h-4 rounded-full bg-sky-400 border-4 border-[#0B1220]" />

                  <p className="text-sky-400 font-semibold text-sm sm:text-base">
                    {job.year}
                  </p>

                  <h4 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mt-2">
                    {job.title}
                  </h4>

                  <p className="text-gray-400 mt-2 text-sm sm:text-base">
                    {job.company}
                  </p>

                  <p className="text-gray-400 mt-4 leading-7 text-sm sm:text-base">
                    {job.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.div
              variants={item}
              className="flex items-center gap-4 mb-10"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#18233D] flex items-center justify-center text-sky-400 text-xl sm:text-2xl">
                <FaGraduationCap />
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl text-white font-bold">
                Education
              </h3>
            </motion.div>

            <div className="relative border-l border-slate-700 ml-3">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  variants={item}
                  whileHover={{ x: 8 }}
                  className="relative pl-8 pb-12"
                >
                  <span className="absolute -left-[10px] top-2 w-4 h-4 rounded-full bg-sky-400 border-4 border-[#0B1220]" />

                  <p className="text-sky-400 font-semibold text-sm sm:text-base">
                    {edu.year}
                  </p>

                  <h4 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mt-2">
                    {edu.title}
                  </h4>

                  <p className="text-gray-400 mt-2 text-sm sm:text-base">
                    {edu.company}
                  </p>

                  <p className="text-gray-400 mt-4 leading-7 text-sm sm:text-base">
                    {edu.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Resume Button */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex justify-center mt-14 lg:mt-20"
        >
          <a
            href="/Resume.pdf"
            download="Boopathi_Resume.pdf"
            className="group w-full sm:w-auto inline-flex justify-center items-center gap-3 px-8 sm:px-10 py-4 rounded-full bg-gradient-to-r from-sky-400 to-blue-500 text-white text-base sm:text-lg font-semibold shadow-[0_0_25px_rgba(56,189,248,.45)] hover:scale-105 transition-all duration-300"
          >
            Download Resume

            <HiArrowDownTray className="text-xl sm:text-2xl transition-transform duration-300 group-hover:translate-y-1" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}