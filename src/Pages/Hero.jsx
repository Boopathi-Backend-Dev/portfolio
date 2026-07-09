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
      className="relative flex min-h-screen items-center justify-center overflow-hidden sm:py-24 lg:py-0"
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto w-full max-w-7xl px-5 text-center sm:px-8 md:px-10 lg:px-12 xl:px-16"
      >
        <motion.div
          variants={item}
          className="mb-8 flex justify-center lg:mb-5"
        >
          <img
            src={img}
            alt="Boopathi"
            className="h-28 w-28 rounded-full border-4 border-sky-500/80 object-cover shadow-[0_20px_80px_rgba(14,165,233,0.24)] sm:h-32 sm:w-32 md:h-36 md:w-36 lg:h-40 lg:w-40 xl:h-44 xl:w-44"
          />
        </motion.div>

        <motion.div
          variants={item}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-medium text-sky-300 shadow-[0_20px_80px_rgba(8,15,35,0.35)] backdrop-blur-xl sm:px-5 sm:text-sm md:text-base lg:mb-10"
        >
          <span className="h-3 w-3 rounded-full bg-sky-400 animate-pulse"></span>
          Available for new projects
        </motion.div>

        <motion.h1
          variants={item}
          className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
        >
          I'm <span className="text-sky-400">Boopathi</span>,
          <br className="hidden sm:block" />
          <span className="sm:ml-2">
            <span className="text-sky-400">Full Stack Developer</span>
          </span>
          <br />
          building modern, secure and scalable web applications.
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-4xl text-base leading-7 text-slate-300 sm:mt-8 sm:text-lg sm:leading-8 md:text-xl"
        >
          Passionate about developing responsive websites, scalable web
          applications, and user-friendly digital experiences using React,
          FastAPI, PostgreSQL, and Tailwind CSS.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:mt-12 sm:flex-row sm:gap-6"
        >
          <a
            href="#contact"
            className="w-full rounded-full bg-gradient-to-r from-sky-400 to-blue-500 px-8 py-3 text-center text-base font-semibold text-white shadow-[0_0_25px_rgba(56,189,248,.45)] transition duration-300 hover:scale-105 sm:w-auto md:text-lg lg:px-10"
          >
            Hire Me
          </a>

          <a
            href="https://github.com/Boopathi-Backend-Dev"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full rounded-full border border-white/10 bg-white/[0.03] px-8 py-3 text-center text-base font-semibold text-white backdrop-blur-xl transition duration-300 hover:border-sky-400 hover:bg-white/[0.06] hover:text-sky-300 sm:w-auto md:text-lg lg:px-10"
          >
            View Projects
            <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-2">
              -&gt;
            </span>
          </a>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6 lg:mt-12"
        >
          <a
            href="https://www.linkedin.com/in/boopathipythondev"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-xl text-white shadow-lg backdrop-blur-xl transition duration-300 hover:scale-110 hover:border-sky-500 hover:bg-sky-500 sm:h-12 sm:w-12 sm:text-2xl lg:h-14 lg:w-14"
          >
            <FaLinkedinIn className="transition duration-300 group-hover:-translate-y-1" />
          </a>

          <a
            href="https://github.com/Boopathi-Backend-Dev"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-xl text-white shadow-lg backdrop-blur-xl transition duration-300 hover:scale-110 hover:border-sky-500 hover:bg-sky-500 sm:h-12 sm:w-12 sm:text-2xl lg:h-14 lg:w-14"
          >
            <FaGithub className="transition duration-300 group-hover:-translate-y-1" />
          </a>

          <a
            href="https://wa.me/916380854832"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-xl text-white shadow-lg backdrop-blur-xl transition duration-300 hover:scale-110 hover:border-green-500 hover:bg-green-500 sm:h-12 sm:w-12 sm:text-2xl lg:h-14 lg:w-14"
          >
            <FaWhatsapp className="transition duration-300 group-hover:-translate-y-1" />
          </a>

          <a
            href="https://t.me/916380854832"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-xl text-white shadow-lg backdrop-blur-xl transition duration-300 hover:scale-110 hover:border-violet-500 hover:bg-violet-500 sm:h-12 sm:w-12 sm:text-2xl lg:h-14 lg:w-14"
          >
            <BiLogoTelegram className="transition duration-300 group-hover:-translate-y-1" />
          </a>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
