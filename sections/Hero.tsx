"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FiDownload } from "react-icons/fi";
import Link from "next/link";

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen flex items-center bg-[#0B1120] text-white px-6"
    >
      <div className="max-w-6xl mx-auto w-full">
        <p className="text-cyan-400 mb-4 text-lg">
          Hello, I'm
        </p>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-bold leading-tight mb-6"
        >
          Tuani Putra <br />
          Manurung
        </motion.h1>

        <h2 className="text-2xl md:text-3xl text-gray-400 mb-6">
          Backend & Fullstack Developer
        </h2>

        <TypeAnimation
          sequence={[
            `Information Systems graduate with hands-on experience in backend development and database-driven web applications. Experienced in building Laravel-based systems, designing relational databases, and implementing RESTful APIs. Skilled in developing scalable backend services, managing data workflows, and integrating machine learning models into web applications.`,
          ]}
          wrapper="p"
          speed={70}
          repeat={5}
          className="max-w-2xl text-gray-300 leading-relaxed text-lg mb-8"
        />

        {/* <div className="flex gap-4">
          <Link
            href="/Projects"
            className="px-6 py-3 bg-cyan-400 text-black font-medium rounded-lg hover:scale-105 active:scale-95 transition"
          >
            View Projects
          </Link> */}

          <a
            href="/CV_TuaniPutraManurung.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-cyan-400/30 text-cyan-400 font-semibold rounded-lg hover:border-cyan-400 hover:bg-cyan-400/10 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            <FiDownload />
            View CV
          </a>
        </div>
      {/* </div> */}
    </motion.section>
  );
} 