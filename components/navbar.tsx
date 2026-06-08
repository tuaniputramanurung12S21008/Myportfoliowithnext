import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full border-b border-white/10 bg-black/30 backdrop-blur-md z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        <h1 className="text-white font-bold text-xl">
          TPM
        </h1>

        <ul className="flex gap-6 text-sm text-gray-300">
          <li>
            <Link href="#about" className="hover:text-white transition">
              About
            </Link>
          </li>

          <li>
            <Link href="#skills" className="hover:text-white transition">
              Skills
            </Link>
          </li>

          <li>
            <Link href="#projects" className="hover:text-white transition">
              Projects
            </Link>
          </li>

          <li>
            <Link href="#contact" className="hover:text-white transition">
              Contact
            </Link>
          </li>
        </ul>

      </div>
    </nav>
  );
}