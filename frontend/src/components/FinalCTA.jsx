import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Zap, Calendar, MapPin } from "lucide-react";
import { eventData } from "../data/eventData";

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTA() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".final-headline-line",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.14,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="register"
      ref={sectionRef}
      className="py-28 px-4 relative overflow-hidden"
      style={{ background: "#050508" }}
    >
      <div className="speed-lines absolute inset-0 opacity-60" />
      <div className="halftone absolute inset-0 opacity-30" />

      {/* Dramatic Explosion Backdrop */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-15">
        <svg viewBox="0 0 400 400" className="w-[520px] h-[520px]" aria-hidden="true">
          <polygon
            points="200,10 235,115 340,55 280,155 390,195 285,235 350,335 240,280 205,390 165,280 60,340 115,240 10,200 115,160 55,60 160,115"
            fill="#FFD600"
          />
        </svg>
      </div>

      {/* Left & Right Illustrated Comic Dev Silhouettes */}
      <div className="hidden lg:block absolute bottom-0 left-8 opacity-90 pointer-events-none">
        <svg viewBox="0 0 140 170" className="w-36 h-44" aria-hidden="true">
          <path d="M25 90 L10 170 L130 170 L115 90 Z" fill="#0066FF" stroke="#111" strokeWidth="4" />
          <circle cx="70" cy="54" r="26" fill="#FFD600" stroke="#111" strokeWidth="4" />
          <rect x="48" y="45" width="44" height="12" rx="4" fill="#111" />
          <rect x="53" y="48" width="14" height="5" rx="2" fill="#0066FF" />
          <rect x="73" y="48" width="14" height="5" rx="2" fill="#0066FF" />
          <rect x="36" y="112" width="68" height="42" rx="4" fill="#111" stroke="#FFD600" strokeWidth="3" />
          <text x="70" y="138" textAnchor="middle" fill="#FFD600" fontSize="14" fontWeight="900" fontFamily="JetBrains Mono, monospace">
            {"<WIN/>"}
          </text>
        </svg>
      </div>

      <div className="hidden lg:block absolute bottom-0 right-8 opacity-90 pointer-events-none">
        <svg viewBox="0 0 140 170" className="w-36 h-44" aria-hidden="true">
          <path d="M25 90 L10 170 L130 170 L115 90 Z" fill="#E8001D" stroke="#111" strokeWidth="4" />
          <circle cx="70" cy="54" r="26" fill="#F5F0E8" stroke="#111" strokeWidth="4" />
          <path d="M44 48 C48 22, 92 22, 96 48 Z" fill="#111" />
          <rect x="48" y="45" width="44" height="12" rx="4" fill="#FFD600" stroke="#111" strokeWidth="2.5" />
          <circle cx="70" cy="128" r="18" fill="#FFD600" stroke="#111" strokeWidth="3" />
          <text x="70" y="134" textAnchor="middle" fill="#111" fontSize="14" fontWeight="900" fontFamily="Bangers, cursive">
            2027
          </text>
        </svg>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div
          className="ono inline-block font-bangers text-3xl md:text-4xl text-[#E8001D] mb-4 -rotate-3"
          style={{ fontFamily: "Bangers, cursive" }}
        >
          FINAL CALL!
        </div>

        <h2
          className="font-bangers leading-[0.92] mb-6"
          style={{ fontFamily: "Bangers, cursive", fontSize: "clamp(3.25rem, 9vw, 6.5rem)", letterSpacing: "0.04em" }}
        >
          <span className="final-headline-line block text-white">YOUR CODE.</span>
          <span className="final-headline-line block" style={{ color: "#FFD600" }}>YOUR IDEAS.</span>
          <span className="final-headline-line block" style={{ color: "#E8001D", WebkitTextStroke: "2px #fff", paintOrder: "stroke fill" }}>
            YOUR MOMENT.
          </span>
        </h2>

        <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-8 font-medium">
          The clock is ticking. The next big innovation could be yours.
        </p>

        {/* Date & Venue Stamp */}
        <div className="inline-flex flex-wrap justify-center items-center gap-4 px-6 py-3 mb-10 border-3 border-[#FFD600] bg-[#0A0A0F]" style={{ border: "3px solid #FFD600", boxShadow: "5px 5px 0 #E8001D" }}>
          <span className="flex items-center gap-2 font-bebas text-2xl tracking-widest text-white" style={{ fontFamily: "Bebas Neue, cursive" }}>
            <Calendar size={20} className="text-[#FFD600]" /> 17 JANUARY 2027
          </span>
          <span className="text-[#FFD600] font-bold hidden sm:inline">•</span>
          <span className="flex items-center gap-2 font-bebas text-2xl tracking-widest text-[#FFD600]" style={{ fontFamily: "Bebas Neue, cursive" }}>
            <MapPin size={20} className="text-[#E8001D]" /> MITS GWALIOR
          </span>
        </div>

        {/* Huge Comic CTA */}
        <div>
          <motion.a
            href={eventData.registrationLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, rotate: -1 }}
            whileTap={{ scale: 0.97 }}
            className="btn-comic btn-yellow text-2xl md:text-3xl px-12 py-5 inline-flex items-center gap-3"
            style={{ boxShadow: "8px 8px 0 #E8001D" }}
          >
            <Zap size={28} fill="#111" /> REGISTER NOW!
          </motion.a>
        </div>
      </div>
    </section>
  );
}
