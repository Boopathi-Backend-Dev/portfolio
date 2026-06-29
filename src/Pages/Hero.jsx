import React from "react";
import { motion } from "framer-motion";
import img from "../img/Boopathi.png";

import { FaLinkedinIn, FaGithub, FaWhatsapp } from "react-icons/fa";
import { BiLogoTelegram } from "react-icons/bi";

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
    y: 60,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

export default function Hero() {
  return (
    <motion.section
      id="home"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="relative min-h-screen bg-[#0B1220] flex items-center justify-center overflow-hidden  sm:py-24 lg:py-0"
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 text-center"
      >
        {/* Profile Image */}
        <motion.div
          variants={item}
          className="flex justify-center mb-8 lg:mb-5"
        >
          <img
            src={img}
            alt="Boopathi"
            className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 lg:w-40 lg:h-40 xl:w-44 xl:h-44 rounded-full border-4 border-sky-500 object-cover "
          />
        </motion.div>

        {/* Badge */}
        <motion.div
          variants={item}
          className="inline-flex items-center gap-2 bg-slate-800 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm md:text-base text-sky-400 font-medium mb-8 lg:mb-10"
        >
          <span className="w-3 h-3 rounded-full bg-sky-400 animate-pulse"></span>
          Available for new projects
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={item}
          className="font-bold text-white leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
        >
          I'm <span className="text-sky-500">Boopathi</span>,
          <br className="hidden sm:block" />
          <span className="sm:ml-2">
            a <span className="text-sky-500">Full Stack Developer</span>
          </span>
          <br />
          building modern, secure and scalable web applications.
        </motion.h1>

        {/* Paragraph */}
        <motion.p
          variants={item}
          className="mt-6 sm:mt-8 text-gray-400 max-w-4xl mx-auto leading-7 sm:leading-8 text-base sm:text-lg md:text-xl"
        >
          Passionate about developing responsive websites, scalable web
          applications, and user-friendly digital experiences using React,
          FastAPI, PostgreSQL, and Tailwind CSS.
        </motion.p>

        {/* Buttons */}
        <motion.div
          variants={item}
          className="mt-10 sm:mt-12 flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6"
        >
          <button className="w-full sm:w-auto px-8 lg:px-10 py-3 rounded-full bg-gradient-to-r from-sky-400 to-blue-500 text-white text-base md:text-lg font-semibold shadow-[0_0_25px_rgba(56,189,248,.45)] hover:scale-105 transition duration-300">
            Hire Me
          </button>

          <button className="group w-full sm:w-auto px-8 lg:px-10 py-3 rounded-full border border-slate-700 text-white text-base md:text-lg font-semibold hover:bg-slate-800 hover:border-sky-400 hover:text-sky-400 transition duration-300">
            View Projects
            <span className="inline-block ml-2 group-hover:translate-x-2 transition-transform duration-300">
              →
            </span>
          </button>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          variants={item}
          className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 mt-10 lg:mt-12"
        >
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/boopathipythondev"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-11 h-11 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xl sm:text-2xl text-white hover:bg-sky-500 hover:border-sky-500 hover:scale-110 transition duration-300 shadow-lg"
          >
            <FaLinkedinIn className="group-hover:-translate-y-1 transition duration-300" />
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/Boopathi-Backend-Dev"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-11 h-11 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xl sm:text-2xl text-white hover:bg-sky-500 hover:border-sky-500 hover:scale-110 transition duration-300 shadow-lg"
          >
            <FaGithub className="group-hover:-translate-y-1 transition duration-300" />
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/916380854832"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-11 h-11 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xl sm:text-2xl text-white hover:bg-green-500 hover:border-green-500 hover:scale-110 transition duration-300 shadow-lg"
          >
            <FaWhatsapp className="group-hover:-translate-y-1 transition duration-300" />
          </a>

          {/* Telegram */}
          <a
            href="https://t.me/916380854832"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-11 h-11 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xl sm:text-2xl text-white hover:bg-purple-500 hover:border-purple-500 hover:scale-110 transition duration-300 shadow-lg"
          >
            <BiLogoTelegram className="group-hover:-translate-y-1 transition duration-300" />
          </a>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
