import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { eventData } from "../data/eventData";

gsap.registerPlugin(ScrollTrigger);

export default function EventStats() {
  const sectionRef = useRef(null);
  const [counts, setCounts] = useState(eventData.stats.map(() => 0));

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 70%",
        onEnter: () => {
          eventData.stats.forEach((stat, i) => {
            const numericVal = parseInt(stat.value.replace(/\D/g, "")) || 0;
            if (numericVal > 0) {
              gsap.to({}, {
                duration: 1.5,
                ease: "power2.out",
                onUpdate: function () {
                  const progress = this.progress();
                  setCounts(prev => {
                    const next = [...prev];
                    next[i] = Math.round(numericVal * progress);
                    return next;
                  });
                },
              });
            }
          });
        },
        once: true,
      });

      gsap.utils.toArray(".stat-card").forEach((card, i) => {
        gsap.fromTo(card,
          { y: 60, opacity: 0, rotation: i % 2 === 0 ? -5 : 5 },
          {
            y: 0, opacity: 1, rotation: 0, duration: 0.7, ease: "back.out(1.5)",
            scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none reverse" },
            delay: i * 0.1,
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const displayVal = (stat, i) => {
    const numeric = parseInt(stat.value.replace(/\D/g, ""));
    if (!numeric) return stat.value;
    const counted = counts[i];
    if (stat.value.includes("K+")) return counted >= numeric ? stat.value : counted + "K+";
    if (stat.value.includes("-")) return stat.value;
    return counted;
  };

  return (
    <section ref={sectionRef} className="py-24 px-4 relative overflow-hidden"
      style={{ background: "#FFD600" }}>
      <div className="absolute inset-0 halftone opacity-40" style={{
        backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.15) 1px, transparent 1px)",
        backgroundSize: "20px 20px"
      }} />

      {/* TOP BORDER */}
      <div className="absolute top-0 left-0 w-full h-3 bg-black" />
      <div className="absolute bottom-0 left-0 w-full h-3 bg-black" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-bangers text-5xl md:text-7xl text-black"
            style={{ fontFamily: "Bangers, cursive", WebkitTextStroke: "2px #111", letterSpacing: "0.05em" }}>
            THE NUMBERS BEHIND<br />THE ACTION!
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-0 border-3 border-[#111]" style={{ border: "3px solid #111" }}>
          {eventData.stats.map((stat, i) => (
            <div key={i} className={`stat-card relative p-6 md:p-8 text-center border-[#111] ${i < 4 ? "md:border-r-[3px]" : ""} ${i % 2 === 0 ? "border-r-[3px] md:border-r" : ""} ${i < 4 ? "border-b-[3px] md:border-b-0" : ""} ${i === 4 ? "col-span-2 md:col-span-1" : ""}`}
              style={{
                background: i % 2 === 0 ? "#FFD600" : "#111",
              }}>

              {/* BIG NUMBER */}
              <div className="font-bangers leading-none mb-2"
                style={{
                  fontFamily: "Bangers, cursive",
                  fontSize: "clamp(2.5rem, 6vw, 5rem)",
                  color: i % 2 === 0 ? "#111" : "#FFD600",
                  WebkitTextStroke: i % 2 === 0 ? "2px #111" : "none",
                }}>
                {stat.prefix && <span style={{ fontSize: "0.6em" }}>{stat.prefix}</span>}
                {displayVal(stat, i)}
              </div>

              <div className="font-bebas text-sm tracking-widest mb-1"
                style={{ fontFamily: "Bebas Neue, cursive", color: i % 2 === 0 ? "#111" : "#FFD600" }}>
                {stat.suffix}
              </div>
              <div className="font-mono text-xs"
                style={{ color: i % 2 === 0 ? "#333" : "#999" }}>
                {stat.label}
              </div>

              {/* STARBURST DECORATION */}
              {i === 1 && (
                <div className="absolute -top-4 -right-4 w-12 h-12 starburst flex items-center justify-center z-10"
                  style={{ background: "#E8001D" }}>
                  <span className="font-bangers text-white text-xs" style={{ fontFamily: "Bangers, cursive" }}>HOT!</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* EXPLOSION GRAPHIC */}
        <div className="text-center mt-12">
          <span className="font-bangers text-6xl md:text-9xl text-black opacity-10 select-none"
            style={{ fontFamily: "Bangers, cursive", WebkitTextStroke: "3px #111" }}>
            POW!
          </span>
        </div>
      </div>
    </section>
  );
}
