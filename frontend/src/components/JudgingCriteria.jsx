import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Sparkles, Cpu, Globe, Palette, Users, Award } from "lucide-react";
import { eventData } from "../data/eventData";

gsap.registerPlugin(ScrollTrigger);

const CRITERIA_STYLES = [
  { Icon: Sparkles, color: "#FFD600", bg: "#171406", tag: "NOVELTY", meter: 95 },
  { Icon: Cpu, color: "#0066FF", bg: "#071024", tag: "EXECUTION", meter: 92 },
  { Icon: Globe, color: "#22C55E", bg: "#06190E", tag: "REAL-WORLD", meter: 90 },
  { Icon: Palette, color: "#E8001D", bg: "#1C070A", tag: "CRAFT", meter: 88 },
  { Icon: Users, color: "#A855F7", bg: "#140A24", tag: "SYNERGY", meter: 86 },
];

export default function JudgingCriteria() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".judge-panel").forEach((panel, i) => {
        gsap.fromTo(
          panel,
          { y: 60, opacity: 0, rotate: i % 2 === 0 ? -1.5 : 1.5 },
          {
            y: 0,
            opacity: 1,
            rotate: 0,
            duration: 0.7,
            ease: "back.out(1.4)",
            scrollTrigger: { trigger: panel, start: "top 85%", toggleActions: "play none none reverse" },
            delay: i * 0.07,
          }
        );
      });

      gsap.utils.toArray(".judge-meter-fill").forEach((bar) => {
        const target = bar.dataset.meter || "90";
        gsap.fromTo(
          bar,
          { width: "0%" },
          {
            width: `${target}%`,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: bar, start: "top 90%" },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="judging" ref={sectionRef} className="py-24 px-4 relative overflow-hidden" style={{ background: "#0A0A0F" }}>
      <div className="halftone absolute inset-0 opacity-30" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading */}
        <div className="text-center mb-14">
          <div
            className="inline-block px-4 py-1 border-2 border-[#7C3AED] mb-4"
            style={{ background: "rgba(124,58,237,0.14)" }}
          >
            <span className="font-mono text-purple-300 text-xs tracking-widest">JURY SCORECARD</span>
          </div>
          <h2
            className="font-bangers text-5xl md:text-7xl text-white"
            style={{ fontFamily: "Bangers, cursive", letterSpacing: "0.05em" }}
          >
            WHAT MAKES AN <span style={{ color: "#FFD600" }}>IDEA WIN?</span>
          </h2>
        </div>

        {/* Asymmetric 2 + 3 Comic Panel Layout */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {eventData.judging.map((item, i) => {
            const style = CRITERIA_STYLES[i % CRITERIA_STYLES.length];
            const IconComp = style.Icon;
            const spanClass = i < 2 ? "md:col-span-3" : "md:col-span-2";

            return (
              <motion.div
                key={item.title}
                whileHover={{ y: -5 }}
                className={`judge-panel ${spanClass} relative p-6 md:p-7 flex flex-col justify-between overflow-hidden`}
                style={{
                  background: style.bg,
                  border: `3px solid ${style.color}`,
                  boxShadow: `6px 6px 0 ${style.color}`,
                }}
              >
                {/* Giant Background Number */}
                <div
                  className="absolute -bottom-3 right-3 font-bangers text-8xl opacity-10 select-none pointer-events-none"
                  style={{ fontFamily: "Bangers, cursive", color: style.color }}
                >
                  0{i + 1}
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div
                      className="w-12 h-12 flex items-center justify-center border-2 border-[#111]"
                      style={{ background: style.color, boxShadow: "3px 3px 0 #111" }}
                    >
                      <IconComp size={24} className={style.color === "#FFD600" ? "text-[#111]" : "text-white"} />
                    </div>
                    <span
                      className="font-mono text-[11px] font-bold px-2.5 py-1 border"
                      style={{ borderColor: style.color, color: style.color, background: `${style.color}18` }}
                    >
                      {style.tag}
                    </span>
                  </div>

                  <h3
                    className="font-bangers text-2xl md:text-3xl mb-2 tracking-wide"
                    style={{ fontFamily: "Bangers, cursive", color: style.color }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-6">{item.desc}</p>
                </div>

                {/* Power Meter Bar */}
                <div>
                  <div className="flex justify-between font-mono text-[11px] text-gray-400 mb-1.5">
                    <span>JURY IMPACT WEIGHT</span>
                    <span style={{ color: style.color }}>HIGH PRIORITY</span>
                  </div>
                  <div className="h-2.5 w-full bg-black/70 border border-gray-800 overflow-hidden">
                    <div
                      className="judge-meter-fill h-full"
                      data-meter={style.meter}
                      style={{ background: style.color }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Evaluation Callout Banner */}
        <div
          className="mt-8 p-6 md:p-7 flex flex-col md:flex-row items-center gap-5 border-3 border-[#111]"
          style={{
            background: "#FFD600",
            color: "#111",
            border: "3px solid #111",
            boxShadow: "6px 6px 0 #E8001D",
          }}
        >
          <div className="w-12 h-12 bg-[#111] text-[#FFD600] flex items-center justify-center flex-shrink-0">
            <Award size={26} />
          </div>
          <div className="flex-1 text-center md:text-left">
            <div className="font-bangers text-2xl tracking-wide" style={{ fontFamily: "Bangers, cursive" }}>
              EVALUATION NOTE FOR ALL ROUNDS
            </div>
            <p className="text-sm font-medium text-gray-900 mt-1">
              PPT clarity, feasibility, scalability, creativity, and presentation quality matter heavily during both online screening and final jury evaluation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
