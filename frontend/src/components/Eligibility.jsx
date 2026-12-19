import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ShieldCheck, Users, GraduationCap, CheckCircle2 } from "lucide-react";
import { eventData } from "../data/eventData";

gsap.registerPlugin(ScrollTrigger);

const SQUAD_AVATARS = [
  {
    role: "THE ARCHITECT",
    quote: "System design locked!",
    accent: "#0066FF",
    bg: "#DBEAFE",
    visor: "#0066FF",
    suit: "#1E3A8A",
    badge: "</>",
  },
  {
    role: "THE CODE NINJA",
    quote: "APIs firing at 60fps!",
    accent: "#E8001D",
    bg: "#FEE2E2",
    visor: "#E8001D",
    suit: "#991B1B",
    badge: "⚡",
  },
  {
    role: "THE AI ALCHEMIST",
    quote: "Model trained & ready!",
    accent: "#7C3AED",
    bg: "#EDE9FE",
    visor: "#7C3AED",
    suit: "#4C1D95",
    badge: "AI",
  },
  {
    role: "THE UI MAVERICK",
    quote: "Pixels sharp as steel!",
    accent: "#FFD600",
    bg: "#FEF9C3",
    visor: "#111118",
    suit: "#CA8A04",
    badge: "✦",
  },
];

function SquadHeroSVG({ hero }) {
  return (
    <svg viewBox="0 0 120 130" className="w-24 h-28 mx-auto drop-shadow-[3px_3px_0_#111]" aria-hidden="true">
      {/* Cape / Aura */}
      <path d="M22 65 L10 122 L110 122 L98 65 Z" fill={hero.accent} stroke="#111" strokeWidth="3" />
      {/* Body / Suit */}
      <path d="M32 68 C32 54, 88 54, 88 68 L94 122 L26 122 Z" fill={hero.suit} stroke="#111" strokeWidth="3.5" />
      {/* Chest Emblem */}
      <circle cx="60" cy="88" r="13" fill="#FFD600" stroke="#111" strokeWidth="2.5" />
      <text x="60" y="93" textAnchor="middle" fill="#111" fontSize="11" fontWeight="900" fontFamily="JetBrains Mono, monospace">
        {hero.badge}
      </text>
      {/* Head */}
      <circle cx="60" cy="36" r="22" fill="#F5F0E8" stroke="#111" strokeWidth="3.5" />
      {/* Hair / Helmet */}
      <path d="M38 33 C40 12, 80 12, 82 33 C74 24, 46 24, 38 33 Z" fill="#111" />
      {/* Tech Visor */}
      <rect x="42" y="29" width="36" height="11" rx="4" fill={hero.visor} stroke="#111" strokeWidth="2.5" />
      <line x1="47" y1="33" x2="58" y2="33" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      {/* Confident Smile */}
      <path d="M52 47 Q60 52 68 47" fill="none" stroke="#111" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export default function Eligibility() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".squad-hero-card",
        { y: 70, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.12,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: ".squad-grid", start: "top 82%", toggleActions: "play none none reverse" },
        }
      );

      gsap.fromTo(
        ".elig-item",
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: ".elig-list", start: "top 82%", toggleActions: "play none none reverse" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="eligibility" ref={sectionRef} className="paper-white py-24 px-4 relative overflow-hidden text-[#111]">
      {/* Top & bottom comic dividers */}
      <div className="absolute top-0 left-0 w-full h-3 bg-[#111]" />
      <div className="absolute bottom-0 left-0 w-full h-3 bg-[#111]" />

      {/* Background comic watermark */}
      <div
        className="absolute -right-10 top-12 font-bangers text-[9rem] md:text-[14rem] leading-none opacity-[0.04] select-none pointer-events-none"
        style={{ fontFamily: "Bangers, cursive" }}
      >
        SQUAD!
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#111] text-[#FFD600] font-mono text-xs tracking-widest mb-4"
              style={{ boxShadow: "4px 4px 0 #E8001D" }}
            >
              <Users size={14} /> ELIGIBILITY &amp; TEAM FORMATION
            </div>
            <h2
              className="font-bangers text-5xl md:text-7xl leading-none text-[#111]"
              style={{ fontFamily: "Bangers, cursive", letterSpacing: "0.04em" }}
            >
              ASSEMBLE YOUR <span style={{ color: "#E8001D", WebkitTextStroke: "1.5px #111" }}>TEAM!</span>
            </h2>
          </div>

          <div
            className="speech-bubble px-5 py-3 max-w-xs font-mono text-xs font-bold"
            style={{ transform: "rotate(-1.5deg)" }}
          >
            &ldquo;3–4 heroes per squad. Every member must register on Unstop!&rdquo;
          </div>
        </div>

        {/* Asymmetrical Split: Squad Formation Left + Eligibility Dossier Right */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Squad Formation Panels */}
          <div className="lg:col-span-7 squad-grid grid grid-cols-2 gap-4">
            {SQUAD_AVATARS.map((hero, i) => (
              <motion.div
                key={hero.role}
                whileHover={{ y: -6, rotate: i % 2 === 0 ? -1.5 : 1.5 }}
                className="squad-hero-card comic-border relative p-5 flex flex-col justify-between overflow-hidden"
                style={{ background: hero.bg }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="font-mono text-[10px] font-bold px-2 py-0.5 border-2 border-[#111] bg-white text-[#111]"
                  >
                    MEMBER 0{i + 1}
                  </span>
                  <span
                    className="font-bangers text-sm px-2 py-0.5 border-2 border-[#111] text-white"
                    style={{ background: hero.accent === "#FFD600" ? "#111" : hero.accent, fontFamily: "Bangers, cursive" }}
                  >
                    READY
                  </span>
                </div>

                <div className="my-2">
                  <SquadHeroSVG hero={hero} />
                </div>

                <div className="mt-2 bg-white border-2 border-[#111] p-2.5" style={{ boxShadow: "3px 3px 0 #111" }}>
                  <div className="font-bangers text-lg text-[#111] leading-tight" style={{ fontFamily: "Bangers, cursive" }}>
                    {hero.role}
                  </div>
                  <div className="font-mono text-[11px] text-gray-700 mt-0.5">{hero.quote}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Eligibility Dossier */}
          <div className="lg:col-span-5">
            <div className="comic-border-lg bg-[#0A0A0F] text-[#F5F0E8] p-6 md:p-8 relative">
              <div
                className="absolute -top-4 right-5 px-3 py-1 bg-[#FFD600] text-[#111] font-bangers text-base border-2 border-[#111]"
                style={{ fontFamily: "Bangers, cursive", boxShadow: "3px 3px 0 #E8001D" }}
              >
                SQUAD CHECKLIST
              </div>

              <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-gray-800">
                <div className="w-11 h-11 bg-[#0066FF] border-2 border-white flex items-center justify-center">
                  <GraduationCap size={22} className="text-white" />
                </div>
                <div>
                  <div className="font-bangers text-2xl text-white" style={{ fontFamily: "Bangers, cursive" }}>
                    WHO CAN JOIN?
                  </div>
                  <div className="font-mono text-xs text-gray-400">UG &amp; PG Students Across India</div>
                </div>
              </div>

              <ul className="elig-list space-y-3.5">
                {eventData.eligibility.map((item, idx) => (
                  <li
                    key={idx}
                    className="elig-item flex items-start gap-3 p-3 border-2 border-gray-800 hover:border-yellow-400 transition-colors"
                    style={{ background: "rgba(255,255,255,0.03)" }}
                  >
                    <CheckCircle2 size={18} className="text-[#FFD600] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-200 leading-snug">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t-2 border-gray-800 flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-2 font-mono text-xs text-[#FFD600]">
                  <ShieldCheck size={16} />
                  <span>1 TEAM PER PARTICIPANT</span>
                </div>
                <a
                  href={eventData.registrationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-comic btn-yellow text-sm py-2.5 px-5"
                >
                  FORM SQUAD →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
