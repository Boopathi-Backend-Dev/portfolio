import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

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

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#0B1220]  overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Get In <span className="text-sky-400">Touch</span>
          </h2>

          <p className="text-gray-400 mt-5 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-7">
            Tell me about your project and I'll be in touch shortly.
          </p>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14"
        >
          <motion.div
            variants={item}
            whileHover={{ scale: 1.05 }}
            className="flex items-center justify-center gap-3 bg-[#18233D] border border-white/10 rounded-2xl p-5 text-white"
          >
            <Mail className="text-sky-400 w-6 h-6" />
            <span className="text-sm sm:text-base break-all">
              boopathibio143@gmail.com
            </span>
          </motion.div>

          <motion.div
            variants={item}
            whileHover={{ scale: 1.05 }}
            className="flex items-center justify-center gap-3 bg-[#18233D] border border-white/10 rounded-2xl p-5 text-white"
          >
            <Phone className="text-sky-400 w-6 h-6" />
            <span className="text-sm sm:text-base">
              +91 63808 54832
            </span>
          </motion.div>

          <motion.div
            variants={item}
            whileHover={{ scale: 1.05 }}
            className="flex items-center justify-center gap-3 bg-[#18233D] border border-white/10 rounded-2xl p-5 text-white sm:col-span-2 lg:col-span-1"
          >
            <MapPin className="text-sky-400 w-6 h-6" />
            <span className="text-sm sm:text-base">
              Tamil Nadu, India
            </span>
          </motion.div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-[#18233D] rounded-3xl p-6 sm:p-8 md:p-10 mt-16 border border-white/10"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <motion.input
              whileFocus={{ scale: 1.02 }}
              type="text"
              placeholder="Your Name"
              className="bg-[#0B1220] border border-slate-700 rounded-xl px-5 py-4 outline-none text-white placeholder:text-gray-500 focus:border-sky-400 transition"
            />

            <motion.input
              whileFocus={{ scale: 1.02 }}
              type="email"
              placeholder="Your Email"
              className="bg-[#0B1220] border border-slate-700 rounded-xl px-5 py-4 outline-none text-white placeholder:text-gray-500 focus:border-sky-400 transition"
            />

          </div>

          <motion.input
            whileFocus={{ scale: 1.01 }}
            type="text"
            placeholder="Subject"
            className="w-full mt-6 bg-[#0B1220] border border-slate-700 rounded-xl px-5 py-4 outline-none text-white placeholder:text-gray-500 focus:border-sky-400 transition"
          />

          <motion.textarea
            whileFocus={{ scale: 1.01 }}
            rows={7}
            placeholder="Your Message"
            className="w-full mt-6 bg-[#0B1220] border border-slate-700 rounded-xl px-5 py-4 outline-none text-white placeholder:text-gray-500 resize-none focus:border-sky-400 transition"
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="flex justify-center mt-10"
          >
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 0px 30px rgba(56,189,248,.6)",
              }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto flex justify-center items-center gap-3 bg-gradient-to-r from-sky-400 to-blue-500 px-8 sm:px-10 py-4 rounded-full text-white text-base sm:text-lg font-semibold"
            >
              Send Message
              <Send size={20} />
            </motion.button>
          </motion.div>

        </motion.form>

      </div>
    </section>
  );
}