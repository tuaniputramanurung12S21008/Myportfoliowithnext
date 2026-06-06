"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const certificates = [
  {
    title: "Problem Solving",
    issuer: "HackerRank",
    year: "2026",
    image: "/Image/problemsolve.jpg", 
  },
  {
    title: "Golang",
    issuer: "HackerRank",
    year: "2026",
    image: "/Image/go.jpg", 
  },
  {
    title: "Python",
    issuer: "HackerRank",
    year: "2026",
    image: "/Image/python.jpg", 
  },
  {
    title: "Software Engineer",
    issuer: "HackerRank",
    year: "2026",
    image: "/Image/se.jpg", 
  },
  {
    title: "Data Analysis",
    issuer: "Alibaba Cloud",
    year: "2025",
    image: "/Image/alibaba.jpg", 
  },
];

export default function Certificates() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      viewport={{ once: true }}
      className="py-32 px-6 bg-[#0F172A] text-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="mb-16">
          <p className="text-cyan-400 text-sm uppercase tracking-widest mb-4">
            Certificates
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Certifications 
          </h2>
        </div>

        {/* Certificates Container: Grid di Desktop, Scrollable di Mobile */}
        <div className="flex lg:grid lg:grid-cols-3 gap-8 overflow-x-auto lg:overflow-visible pb-6 scrollbar-thin scrollbar-thumb-cyan-500/20 scrollbar-track-transparent">
          
          {certificates.map((certificate, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: "easeOut",
              }}
              viewport={{ once: true }}
              className="
                group 
                flex-shrink-0 
                w-[300px] 
                sm:w-[350px] 
                lg:w-auto
                border border-white/10 
                bg-white/5 
                backdrop-blur-sm
                rounded-2xl 
                overflow-hidden
                hover:-translate-y-2
                hover:border-cyan-400/50
                hover:shadow-xl
                hover:shadow-cyan-500/10
                transition-all
                duration-300
              "
            >
              {/* Certificate Image Container */}
              <div className="relative w-full h-[200px] bg-slate-900 overflow-hidden border-b border-white/5">
                <Image
                  src={certificate.image}
                  alt={certificate.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 350px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  priority={index < 3}
                />
              </div>

              {/* Certificate Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 line-clamp-1 group-hover:text-cyan-400 transition-colors duration-300">
                  {certificate.title}
                </h3>
                
                <p className="text-slate-400 text-sm mb-4">
                  {certificate.issuer}
                </p>

                <div className="flex items-center justify-between mt-4">
                  <span className="
                    inline-block
                    px-3 py-1
                    rounded-full
                    bg-cyan-400/10
                    text-cyan-300
                    text-xs
                    font-medium
                    border border-cyan-400/20
                  ">
                    {certificate.year}
                  </span>
                  
                  {/* Efek panah interaktif kecil penambah estetika */}
                  <span className="text-cyan-400/0 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all duration-300 text-sm font-semibold">
                    View →
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </motion.section>
  );
}