"use client";

const projects = [
  {
    title: "Stress Prediction System Using Hybrid ARIMA-LSTM with Attention",
    description:
      "Developed a hybrid ARIMA–LSTM with Attention model for predicting student stress levels using time-series physiological and daily activity data, including preprocessing, residual learning, and forecasting evaluation.",
    tech: ["Python", "TensorFlow", "ARIMA", "LSTM"],
    github: "https://github.com/tuaniputramanurung12S21008/TASI-2425-109",
    documentation: "https://github.com/tuaniputramanurung12S21008/TASI-2425-109",
  },
  {
    title: "Web & Android Church Information System",
    description:
      "Developed a web–Android information system for managing church member data using Laravel and MySQL, enabling centralized data storage, real-time congregation management, and improved communication and event coordination.",
    tech: ["Laravel", "MySQL", "REST API", "Kotlin", "Java"],
    github: "https://github.com/tuaniputramanurung12S21008/PSI-SIGRA",
    documentation: "https://github.com/tuaniputramanurung12S21008/PSI-SIGRA",
  },
  {
    title: "Comparison Of the Effectiveness of IR Methods",
    description:
      "Developed an intelligent document retrieval system using TF-IDF ranking, semantic search with embedding models, and keyword proximity indexing to improve search relevance and retrieval accuracy.",
    tech: ["Python", "Machine Learning"],
    github: "https://github.com/tuaniputramanurung12S21008/Comparison-of-the-Effectiveness-of-IR-Methods",
    documentation: "https://github.com/tuaniputramanurung12S21008/Comparison-of-the-Effectiveness-of-IR-Methods"
  },
  {
    title: "House Price prediction (LightGBM)",
    description:
      "Developed a house price prediction system using the LightGBM algorithm with feature engineering and hyperparameter tuning, and deployed the model through a Flask-based web application.",
    tech: ["Python", "Machine Learning"],
    github: "https://github.com/tuaniputramanurung12S21008/House-Prices-Kelompok-2",
    documentation: "https://github.com/tuaniputramanurung12S21008/House-Prices-Kelompok-2",
  },
];

export default function Projects() {
  return (
    <section
    id="projects"
    className="py-32 px-6 bg-[#0B1120] text-white scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-cyan-400 text-sm uppercase tracking-widest mb-4">
            Projects
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Featured Projects
          </h2>
        </div>

        {/* Project Cards: Flex scrollable di mobile, Grid 2 kolom di desktop */}
        <div className="flex lg:grid lg:grid-cols-2 gap-8 overflow-x-auto lg:overflow-visible pb-6 lg:pb-0 scrollbar-thin scrollbar-thumb-cyan-500/10 scrollbar-track-transparent">
          
          {projects.map((project, index) => (
            <div
              key={index}
              className="
                flex-shrink-0
                w-[320px]
                sm:w-[360px]
                lg:w-auto
                border border-white/10
                bg-white/5
                backdrop-blur-sm
                rounded-2xl
                p-8
                hover:-translate-y-2
                hover:border-cyan-400/50
                hover:shadow-2xl
                hover:shadow-cyan-500/5
                transition-all
                duration-300
                flex flex-col
              "
            >
              {/* Project Title */}
              <h3 className="text-2xl font-semibold mb-4 text-slate-100 group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-slate-400 leading-relaxed mb-6 text-sm sm:text-base">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="
                      px-3 py-1
                      text-xs
                      font-medium
                      rounded-full
                      bg-cyan-400/10
                      text-cyan-300
                      border border-cyan-400/20
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Button: mt-auto memastikan tombol selalu sejajar di paling bawah */}
              <a
                href={project.documentation}
                target="_blank"
                rel="nooper noreferrer"
                className="
                  mt-auto
                  text-center
                  block
                  border border-white/10
                  bg-white/5
                  px-4 py-3
                  rounded-lg
                  text-sm
                  font-medium
                  hover:border-cyan-400
                  hover:bg-cyan-400/5
                  hover:text-cyan-400
                  transition-all
                  duration-300
                "
              >
                View Project
              </a>

            </div>
          ))}

         </div>
      </div>
    </section>
  );
}