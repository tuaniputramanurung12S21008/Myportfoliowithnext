import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section
  id="contact"
  className="py-32 px-6 bg-[#0B1120] text-white scroll-mt-24"
>

      <div className="max-w-4xl mx-auto text-center">

        {/* Section Header */}
        <p className="text-cyan-400 text-sm uppercase tracking-widest mb-4">
          Contact
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Let's Work Together
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed mb-12">
          I’m open to opportunities in Backend Development,
          Fullstack Development, and Software Engineering.
          Feel free to reach out for collaboration or professional opportunities.
        </p>

        {/* Contact Buttons */}
        <div className="flex flex-wrap justify-center gap-6">

          {/* Email */}
          <a
            href="mailto:tuanimanurung17@gmail.com"
            className="
              flex items-center gap-3
              px-6 py-4
              rounded-2xl
              border border-white/10
              bg-white/5
              hover:border-cyan-400
              hover:-translate-y-1
              transition-all duration-300
            "
          >
            <FaEnvelope size={20} />
            <span>Email</span>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/tuaniputramanurung12S21008/"
            target="_blank"
            className="
              flex items-center gap-3
              px-6 py-4
              rounded-2xl
              border border-white/10
              bg-white/5
              hover:border-cyan-400
              hover:-translate-y-1
              transition-all duration-300
            "
          >
            <FaGithub size={20} />
            <span>GitHub</span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/tuani-putra-0ba61a227//"
            target="_blank"
            className="
              flex items-center gap-3
              px-6 py-4
              rounded-2xl
              border border-white/10
              bg-white/5
              hover:border-cyan-400
              hover:-translate-y-1
              transition-all duration-300
            "
          >
            <FaLinkedin size={20} />
            <span>LinkedIn</span>
          </a>

        </div>

      </div>

    </section>
  );
}