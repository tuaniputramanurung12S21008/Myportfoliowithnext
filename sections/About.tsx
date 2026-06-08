import Image from "next/image";

export default function About() {
  return (
    <section
  id="about"
  className="py-32 px-6 bg-[#0F172A] text-white scroll-mt-24">

      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="mb-20">

          <p className="text-cyan-400 text-sm uppercase tracking-widest mb-4">
            About Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Passionate About Building Modern Web Applications
          </h2>

        </div>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <div>

            {/* Image */}
            <div className="flex justify-center lg:justify-start mb-10">

              <div
                className="
                  relative
                  w-[320px]
                  h-[320px]
                  rounded-3xl
                  overflow-hidden
                  border border-white/10
                  bg-white/5
                  backdrop-blur-sm
                  hover:border-cyan-400
                  transition-all
                  duration-300
                "
              >

                <Image
                  src="/Image/foto_resmi.jpg"
                  alt="Profile"
                  fill
                  className="
                    group
                    border border-white/10
                    bg-white/5
                    backdrop-blur-sm
                    rounded-2xl
                    overflow-hidden
                    hover:-translate-y-2
                    hover:border-cyan-400
                    transition-all
                    duration-300
                  "
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />

              </div>

            </div>

            {/* About Text */}
            <div className="space-y-6">

              <p className="text-gray-300 leading-relaxed">
                I am an Information Systems graduate with a strong interest in
                Backend and Fullstack Development. I enjoy building scalable web
                applications, REST APIs, and modern digital solutions using
                technologies such as Laravel, React, and MySQL.
              </p>

              <p className="text-gray-300 leading-relaxed">
                I also have experience in machine learning projects, especially
                time series forecasting and stress prediction systems using
                ARIMA, LSTM, and hybrid models.
              </p>

              <p className="text-gray-300 leading-relaxed">
                I am highly motivated to continue learning, improving my skills,
                and contributing to impactful technology projects.
              </p>

            </div>

          </div>

          {/* Right Side - Skills Cards */}
          <div className="space-y-6">

            <div
              className="
                border border-white/10
                rounded-2xl
                p-6
                bg-white/5
                backdrop-blur-sm
                hover:border-cyan-400
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >

              <h3 className="text-xl font-semibold mb-3">
                Backend Development
              </h3>

              <p className="text-gray-400 leading-relaxed">
                Building REST APIs, authentication systems, and scalable backend architectures.
              </p>

            </div>

            <div
              className="
                border border-white/10
                rounded-2xl
                p-6
                bg-white/5
                backdrop-blur-sm
                hover:border-cyan-400
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >

              <h3 className="text-xl font-semibold mb-3">
                Fullstack Development
              </h3>

              <p className="text-gray-400 leading-relaxed">
                Creating responsive and modern web applications with Laravel and React.
              </p>

            </div>

            <div
              className="
                border border-white/10
                rounded-2xl
                p-6
                bg-white/5
                backdrop-blur-sm
                hover:border-cyan-400
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >

              <h3 className="text-xl font-semibold mb-3">
                Machine Learning
              </h3>

              <p className="text-gray-400 leading-relaxed">
                Developing forecasting and prediction systems using ARIMA, LSTM, and hybrid models.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}