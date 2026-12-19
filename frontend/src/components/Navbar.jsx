import { useState, useEffect } from "react";
import { eventData } from "../data/eventData";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar px-6 py-4 ${scrolled ? "scrolled" : ""}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* LOGO */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-yellow-400 border-2 border-black flex items-center justify-center font-bangers text-black text-lg"
            style={{ boxShadow: "3px 3px 0 #111", fontFamily: "Bangers, cursive" }}>
            ACM
          </div>
          <span className="font-bangers text-xl text-white hidden sm:block" style={{ fontFamily: "Bangers, cursive", letterSpacing: "0.05em" }}>
            CODE<span style={{ color: "#FFD600" }}>NITE</span> 2027
          </span>
        </a>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-1">
          {eventData.navLinks.map((link) => (
            <a key={link.href} href={link.href}
              className="px-4 py-2 font-mono text-sm text-gray-300 hover:text-yellow-400 transition-colors relative group">
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <a href={eventData.registrationLink} target="_blank" rel="noopener noreferrer"
            className="btn-comic btn-yellow ml-4 text-sm py-2 px-5">
            REGISTER NOW
          </a>
        </div>

        {/* MOBILE TOGGLE */}
        <button className="md:hidden text-white p-2" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* MOBILE NAV */}
      <div className={`mobile-nav md:hidden fixed top-0 right-0 h-full w-72 z-50 p-8 flex flex-col gap-6 ${open ? "open" : ""}`}
        style={{ background: "#0A0A0F", borderLeft: "3px solid #FFD600" }}>
        <button className="self-end text-white mb-4" onClick={() => setOpen(false)}>
          <X size={28} />
        </button>
        {eventData.navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}
            className="font-bangers text-2xl text-white hover:text-yellow-400 transition-colors"
            style={{ fontFamily: "Bangers, cursive", letterSpacing: "0.05em" }}>
            {link.label}
          </a>
        ))}
        <a href={eventData.registrationLink} target="_blank" rel="noopener noreferrer"
          className="btn-comic btn-yellow text-center mt-4">
          REGISTER NOW
        </a>
      </div>
      {open && <div className="fixed inset-0 bg-black/60 z-40 md:hidden" onClick={() => setOpen(false)} />}
    </nav>
  );
}
