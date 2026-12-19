import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Trophy, Award, Utensils, Network, Sparkles } from "lucide-react";
import { eventData } from "../data/eventData";

gsap.registerPlugin(ScrollTrigger);

const PERK_ICONS = [Trophy, Award, Sparkles, Utensils, Network];

function TrophyIllustration() {
  return (
    <svg viewBox="0 0 220 230" className="w-48 h-52 md:w-56 md:h-60 mx-auto drop-shadow-[6px_6px_0_#111]" aria-hidden="true">
      {/* Explosion rays behind trophy */}
      <polygon
        points="110,8 128,48 172,22 158,66 205,72 170,104 202,138 156,142 168,186 126,162 110,204 94,162 52,186 64,142 18,138 50,104 15,72 62,66 48,22 92,48"
        fill="#E8001D"
        stroke="#111"
        strokeWidth="3.5"
      />
      {/* Left Handle */}
      <path d="M62 66 C34 66, 34 114, 68 114" fill="none" stroke="#FFD600" strokeWidth="10" strokeLinecap="round" />
      <path d="M62 66 C34 66, 34 114, 68 114" fill="none" stroke="#111" strokeWidth="3" strokeLinecap="round" />
      {/* Right Handle */}
      <path d="M158 66 C186 66, 186 114, 152 114" fill="none" stroke="#FFD600" strokeWidth="10" strokeLinecap="round" />
      <path d="M158 66 C186 66, 186 114, 152 114" fill="none" stroke="#111" strokeWidth="3" strokeLinecap="round" />
      {/* Trophy Cup */}
      <path d="M60 52 L160 52 L148 128 C144 150, 76 150, 72 128 Z" fill="#FFD600" stroke="#111" strokeWidth="4" />
      {/* Shine */}
      <path d="M74 64 L82 122" stroke="#FFF9C4" strokeWidth="5" strokeLinecap="round" />
      {/* Star inside cup */}
      <polygon
        points="110,72 116,88 133,88 119,98 124,114 110,104 96,114 101,98 87,88 104,88"
        fill="#111"
      />
      {/* Stem & Base */}
      <rect x="100" y="142" width="20" height="28" fill="#FFD600" stroke="#111" strokeWidth="3.5" />
      <rect x="74" y="170" width="72" height="16" fill="#0066FF" stroke="#111" strokeWidth="3.5" />
      <rect x="64" y="186" width="92" height="18" fill="#111" stroke="#FFD600" strokeWidth="3" />
      <text x="110" y="199" textAnchor="middle" fill="#FFD600" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace">
        CODENITE 27
      </text>
    </svg>
  );
}

export default function Prizes() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".prize-trophy-wrap",
        { scale: 0.7, opacity: 0, rotate: -8 },
        {
          scale: 1,
          opacity: 1,
          rotate: 0,
          duration: 0.9,
          ease: "back.out(1.7)",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );

      gsap.fromTo(
        ".prize-perk",
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".prize-perks-list", start: "top 82%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="prizes"
      ref={sectionRef}
      className="py-24 px-4 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #050508 0%, #12060B 100%)" }}
    >
      <div className="speed-lines absolute inset-0 opacity-40" />
      <div className="halftone-red absolute inset-0 opacity-25" />

      {/* Floating Comic Coins & Stars */}
      <div className="hidden md:flex absolute top-16 left-12 w-12 h-12 rounded-full bg-[#FFD600] border-3 border-[#111] items-center justify-center font-bangers text-xl text-[#111] float" style={{ border: "3px solid #111", fontFamily: "Bangers, cursive" }}>
        ₹
      </div>
      <div className="hidden md:flex absolute bottom-20 right-14 w-14 h-14 starburst bg-[#FFD600] items-center justify-center font-bangers text-sm text-[#111] float-slow" style={{ fontFamily: "Bangers, cursive" }}>
        WIN!
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <div
            className="inline-block px-4 py-1 border-2 border-[#FFD600] mb-4"
            style={{ background: "rgba(255,214,0,0.12)" }}
          >
            <span className="font-mono text-[#FFD600] text-xs tracking-widest">PRIZES &amp; REWARDS</span>
          </div>
          <h2
            className="font-bangers text-5xl md:text-7xl text-white"
            style={{ fontFamily: "Bangers, cursive", letterSpacing: "0.05em" }}
          >
            THE REWARDS ARE <span style={{ color: "#FFD600" }}>WORTH THE FIGHT!</span>
          </h2>
        </div>

        {/* Spectacle Split */}
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left: Giant Prize Pool & Trophy */}
          <div className="lg:col-span-6 text-center">
            <div className="prize-trophy-wrap relative inline-block">
              <div
                className="ono font-bangers text-2xl md:text-3xl text-[#FFD600] absolute -top-2 -left-4 md:-left-8 -rotate-12 z-20"
                style={{ fontFamily: "Bangers, cursive" }}
              >
                BOOM!
              </div>
              <TrophyIllustration />
            </div>

            <div
              className="mt-4 inline-block px-8 py-6 bg-[#FFD600] text-[#111] border-4 border-[#111]"
              style={{ boxShadow: "10px 10px 0 #E8001D" }}
            >
              <div
                className="font-bangers leading-none"
                style={{ fontFamily: "Bangers, cursive", fontSize: "clamp(3.5rem, 8vw, 5.5rem)" }}
              >
                {eventData.prizePool}
              </div>
              <div className="font-bebas text-2xl tracking-[0.2em] mt-1" style={{ fontFamily: "Bebas Neue, cursive" }}>
                TOTAL PRIZE POOL
              </div>
            </div>
          </div>

          {/* Right: Reward Banners */}
          <div className="lg:col-span-6 prize-perks-list space-y-4">
            {eventData.prizes.map((perk, i) => {
              const IconComp = PERK_ICONS[i % PERK_ICONS.length];
              const isHighlight = i === 0;
              return (
                <motion.div
                  key={perk}
                  whileHover={{ x: 6 }}
                  className="prize-perk flex items-center gap-4 p-4 md:p-5 border-3 transition-colors"
                  style={{
                    border: isHighlight ? "3px solid #FFD600" : "2.5px solid #2A2A35",
                    background: isHighlight ? "rgba(255,214,0,0.12)" : "rgba(255,255,255,0.03)",
                    boxShadow: isHighlight ? "5px 5px 0 #FFD600" : "4px 4px 0 #111",
                  }}
                >
                  <div
                    className="w-11 h-11 flex-shrink-0 flex items-center justify-center border-2 border-[#111]"
                    style={{ background: isHighlight ? "#FFD600" : "#E8001D" }}
                  >
                    <IconComp size={22} className={isHighlight ? "text-[#111]" : "text-white"} />
                  </div>
                  <div className="flex-1">
                    <span className={`font-semibold ${isHighlight ? "text-[#FFD600] text-lg" : "text-gray-200 text-base"}`}>
                      {perk}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
