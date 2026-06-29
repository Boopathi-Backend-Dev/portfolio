import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = ["Home", "Services", "Skills", "Experience", "Contact"];

  const active = "Home";

  return (
    <header className="w-full bg-[#0B1223] border-b border-white/10 sticky top-0 z-50 mb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center shadow-[0_0_25px_rgba(59,130,246,0.5)]">
            <span className="text-white text-2xl font-bold">W</span>
          </div>

          <h1 className="text-white text-xl sm:text-2xl font-bold">
            Work<span className="text-gray-300">folio</span>
          </h1>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-10 xl:gap-12">
          {navLinks.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`group relative text-[17px] transition-all duration-300 ${
                active === item
                  ? "text-sky-400"
                  : "text-gray-400 hover:text-sky-400"
              }`}
            >
              {item}

              <span
                className={`absolute left-0 -bottom-4 h-[3px] bg-sky-400 transition-all duration-300 ${
                  active === item ? "w-full" : "w-0 group-hover:w-full"
                }`}
              ></span>
            </a>
          ))}
        </nav>

        {/* Desktop Button */}
        <div className="hidden lg:block">
          <button
            onClick={() =>
              window.open(
                "https://wa.me/916380854832?text=Hi%20Boopathi,%20I%20would%20like%20to%20discuss%20a%20project.",
                "_blank",
              )
            }
            className="px-5 py-3 rounded-full bg-gradient-to-r from-sky-400 to-blue-300 text-white text-[16px] font-semibold shadow-[0_0_25px_rgba(56,189,248,0.5)] hover:scale-105 duration-300 flex items-center gap-2"
          >
            <span>Let's Talk</span>
            <ArrowUpRight size={20} strokeWidth={2.5} />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="px-6 py-5 bg-[#0B1223] border-t border-white/10 space-y-5">
          {navLinks.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className={`block text-lg ${
                active === item
                  ? "text-sky-400"
                  : "text-gray-300 hover:text-sky-400"
              }`}
            >
              {item}
            </a>
          ))}

          <button
            onClick={() =>
              window.open(
                "https://wa.me/916380854832?text=Hi%20Boopathi,%20I%20would%20like%20to%20discuss%20a%20project.",
                "_blank",
              )
            }
            className="w-full py-3 rounded-full bg-gradient-to-r from-sky-400 to-blue-300 text-white font-semibold flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(56,189,248,0.5)]"
          >
            Let's Talk
            <ArrowUpRight size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
