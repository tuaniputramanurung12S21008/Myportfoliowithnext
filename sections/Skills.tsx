"use client";
import Image from "next/image";

const skills = [
  { name: "Laravel", logo: "/icon/Laravel.svg" },
  { name: "PHP", logo: "/icon/PHP.svg" },
  { name: "React.js", logo: "/icon/React.svg" },
  { name: "Next.js", logo: "/icon/Next.js.svg" }, 
  { name: "Python", logo: "/icon/Python.svg" },
  { name: "MySQL", logo: "/icon/MySQL.svg" },
  { name: "TensorFlow", logo: "/icon/TensorFlow.svg" },
  { name: "Git", logo: "/icon/Git.svg" },
  { name: "Postman", logo: "/icon/Postman.svg" },
  { name: "Tableau", logo: "/icon/Tableau.svg" }, 
  { name: "Tailwind CSS", logo: "/icon/Tailwind CSS.svg" },
  { name: "JavaScript", logo: "/icon/JavaScript.svg" },
  { name: "REST API", logo: "/icon/REST API.svg" }, 
  { name: "Odoo", logo: "/icon/Odoo.svg" },         
  { name: "Java", logo: "/icon/Java.svg" }          
];

export default function Skills() {
  const innerOrbit = skills.slice(0, 3);   
  const middleOrbit = skills.slice(3, 8);  
  const outerOrbit = skills.slice(8);      

  const isTextOnly = (name: string) => ["REST API", "Odoo", "Java","Tableau"].includes(name);

  return (
    <section
  id="skills"
  className="py-32 px-6 bg-[#0B1120] text-white scroll-mt-24">
      {/* CSS Animation: Kecepatan putaran ring dan item harus sama agar saling mengunci posisi tegak */}
      <style jsx global>{`
        @keyframes custom-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes custom-spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        
        .animate-orbit-ring-1 { animation: custom-spin 25s linear infinite; }
        .animate-orbit-item-1 { animation: custom-spin-reverse 25s linear infinite; }

        .animate-orbit-ring-2 { animation: custom-spin-reverse 30s linear infinite; }
        .animate-orbit-item-2 { animation: custom-spin 30s linear infinite; }

        .animate-orbit-ring-3 { animation: custom-spin 40s linear infinite; }
        .animate-orbit-item-3 { animation: custom-spin-reverse 40s linear infinite; }
      `}</style>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* KIRI: Section Title */}
        <div className="lg:col-span-5 mb-8 lg:mb-0 z-10">
          <p className="text-cyan-400 text-sm uppercase tracking-widest mb-4">Skills</p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">Technologies & Tools</h2>
        </div>

        {/* KANAN: Visual Orbit / Grid */}
        <div className="lg:col-span-7 flex justify-center items-center relative min-h-[450px] sm:min-h-[550px]">
          
          {/* TAMPILAN MOBILE */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 w-full lg:hidden">
            {skills.map((skill, index) => (
              <div
                key={index}
                title={skill.name}
                className={`flex items-center justify-center border border-white/10 bg-white/5 backdrop-blur-sm rounded-xl p-4 transition-all duration-300 hover:border-cyan-400 ${
                  isTextOnly(skill.name) ? "col-span-1 h-auto" : "aspect-square"
                }`}
              >
                {isTextOnly(skill.name) ? (
                  <h3 className="text-sm font-medium text-slate-200">{skill.name}</h3>
                ) : (
                  <div className="relative w-10 h-10">
                    <Image src={skill.logo} alt={skill.name} fill className="object-contain" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* TAMPILAN DESKTOP: Orbit Stabil Tanpa Zoom */}
          <div className="hidden lg:flex relative items-center justify-center w-[550px] h-[550px]">
            
            {/* CORE / PUSAT ORBIT */}
            <div className="absolute z-10 flex items-center justify-center w-16 h-16 bg-cyan-500 rounded-full shadow-lg shadow-cyan-500/50 animate-pulse">
              <span className="text-slate-950 font-bold text-xs uppercase tracking-wider">Tech</span>
            </div>

            {/* RING 1: ORBIT DALAM */}
            <div className="absolute w-[200px] h-[200px] border border-dashed border-slate-700/60 rounded-full animate-orbit-ring-1">
              {innerOrbit.map((skill, i) => {
                const angle = (i / innerOrbit.length) * 360;
                return (
                  <div
                    key={skill.name}
                    title={skill.name}
                    className="absolute top-1/2 left-1/2 -mt-7 -ml-7 w-14 h-14 flex items-center justify-center bg-[#0F172A] border border-cyan-500/30 rounded-xl shadow-md hover:border-cyan-400 transition-colors duration-300"
                    style={{ transform: `rotate(${angle}deg) translate(100px) rotate(-${angle}deg)` }}
                  >
                    <div className="relative w-8 h-8 flex items-center justify-center animate-orbit-item-1">
                      <Image src={skill.logo} alt={skill.name} fill className="object-contain" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* RING 2: ORBIT TENGAH */}
            <div className="absolute w-[360px] h-[360px] border border-dashed border-slate-700/40 rounded-full animate-orbit-ring-2">
              {middleOrbit.map((skill, i) => {
                const angle = (i / middleOrbit.length) * 360;
                return (
                  <div
                    key={skill.name}
                    title={skill.name}
                    className="absolute top-1/2 left-1/2 -mt-7 -ml-7 w-14 h-14 flex items-center justify-center bg-[#0F172A] border border-purple-500/30 rounded-xl shadow-md hover:border-purple-400 transition-colors duration-300"
                    style={{ transform: `rotate(${angle}deg) translate(180px) rotate(-${angle}deg)` }}
                  >
                    <div className="relative w-8 h-8 flex items-center justify-center animate-orbit-item-2">
                      <Image src={skill.logo} alt={skill.name} fill className="object-contain" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* RING 3: ORBIT LUAR (REST API, Odoo, Java) */}
            <div className="absolute w-[520px] h-[520px] border border-dashed border-slate-800 rounded-full animate-orbit-ring-3">
              {outerOrbit.map((skill, i) => {
                const angle = (i / outerOrbit.length) * 360;
                const isText = isTextOnly(skill.name);

                return (
                  <div
                    key={skill.name}
                    title={skill.name}
                    className={`absolute top-1/2 left-1/2 flex items-center justify-center bg-[#0F172A] border border-emerald-500/30 rounded-xl shadow-md hover:border-emerald-400 transition-all duration-300 ${
                      isText ? "-mt-5 -ml-12 w-24 h-10 px-2" : "-mt-7 -ml-7 w-14 h-14"
                    }`}
                    style={{ transform: `rotate(${angle}deg) translate(260px) rotate(-${angle}deg)` }}
                  >
                    <div className={`relative flex items-center justify-center animate-orbit-item-3 ${isText ? "w-full" : "w-8 h-8"}`}>
                      {isText ? (
                        <span className="text-xs font-semibold tracking-wide text-emerald-400 whitespace-nowrap">
                          {skill.name}
                        </span>
                      ) : (
                        <Image src={skill.logo} alt={skill.name} fill className="object-contain" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}