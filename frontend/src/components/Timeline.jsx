import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { eventData } from "../data/eventData";

gsap.registerPlugin(ScrollTrigger);

export default function Timeline() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".round-card").forEach((card, i) => {
        gsap.fromTo(card,
          { x: i === 0 ? -100 : 100, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 0.9, ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 80%", toggleActions: "play none none reverse" },
          }
        );
      });

      gsap.fromTo(".timeline-arrow",
        { scaleX: 0, opacity: 0 },
        {
          scaleX: 1, opacity: 1, duration: 0.6, ease: "power2.out",
          scrollTrigger: { trigger: ".timeline-arrow", start: "top 80%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="timeline" ref={sectionRef} className="py-24 px-4 relative overflow-hidden"
      style={{ background: "#0A0A0F" }}>
      <div className="halftone absolute inset-0 opacity-20" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* HEADING */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1 border-2 border-yellow-400 mb-4"
            style={{ background: "rgba(255,214,0,0.08)" }}>
            <span className="font-mono text-yellow-400 text-xs tracking-widest">THE JOURNEY</span>
          </div>
          <h2 className="font-bangers text-5xl md:text-7xl text-white"
            style={{ fontFamily: "Bangers, cursive", letterSpacing: "0.05em" }}>
            TWO ROUNDS.<br />
            <span style={{ color: "#FFD600" }}>ONE BIG OPPORTUNITY.</span>
          </h2>
        </div>

        {/* ROUNDS */}
        <div className="flex flex-col lg:flex-row gap-0 items-stretch" style={{ border: "3px solid #222" }}>
          {eventData.rounds.map((round, i) => (
            <div key={i} className="round-card flex-1 relative overflow-hidden"
              style={{
                background: i === 0 ? "#0f0f00" : "#0f0000",
                borderRight: i === 0 ? "3px solid #222" : "none",
              }}>

              {/* BIG ROUND NUMBER */}
              <div className="absolute top-0 right-0 font-bangers text-[12rem] leading-none opacity-5 select-none"
                style={{ fontFamily: "Bangers, cursive", color: round.color }}>
                {round.num}
              </div>

              <div className="p-8 md:p-12 relative z-10">
                {/* TYPE BADGE */}
                <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border-2 font-mono text-xs"
                  style={{ borderColor: round.color, color: round.color, background: `${round.color}15` }}>
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: round.color }} />
                  {round.type}
                </div>

                {/* ROUND LABEL */}
                <div className="font-bangers text-6xl md:text-8xl mb-2"
                  style={{ fontFamily: "Bangers, cursive", color: round.color, letterSpacing: "0.05em" }}>
                  ROUND {round.num}
                </div>

                <h3 className="font-bebas text-2xl md:text-3xl text-white mb-2 tracking-widest"
                  style={{ fontFamily: "Bebas Neue, cursive" }}>
                  {round.title}
                </h3>

                <div className="font-mono text-sm mb-8 px-3 py-2 border-l-4"
                  style={{ borderColor: round.color, color: round.color, background: `${round.color}10` }}>
                  📅 {round.dates}
                </div>

                {/* STEPS */}
                <div className="space-y-3">
                  {round.steps.map((step, si) => (
                    <div key={si} className="flex items-start gap-3">
                      <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center border-2 font-bangers text-xs mt-0.5"
                        style={{ borderColor: round.color, color: round.color, fontFamily: "Bangers, cursive" }}>
                        {si + 1}
                      </div>
                      <span className="text-gray-300 text-sm leading-relaxed">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CONNECTING ARROW (desktop) */}
        <div className="hidden lg:flex justify-center mt-8">
          <div className="timeline-arrow font-bangers text-4xl text-yellow-400"
            style={{ fontFamily: "Bangers, cursive", transformOrigin: "left" }}>
            ROUND 01 ──────────────────→ ROUND 02
          </div>
        </div>
      </div>
    </section>
  );
}
