import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const panels = [
  {
    num: "01", color: "#FFD600", bg: "#111108",
    title: "Welcome to the Arena",
    text: "A national-level 12-hour hackathon organised by the ACM Student Chapter, MITS-DU Gwalior.",
    icon: "⚡",
  },
  {
    num: "02", color: "#E8001D", bg: "#110808",
    title: "Build Real Solutions",
    text: "Bring together developers, designers, and innovators from across India to solve real-world problems using emerging technologies.",
    icon: "🔧",
  },
  {
    num: "03", color: "#0066FF", bg: "#08081a",
    title: "Two Rounds. One Goal.",
    text: "Online PPT screening → Top 40 teams → Offline finale at MITS Gwalior. Build. Experiment. Collaborate. Innovate.",
    icon: "🚀",
  },
];

export default function ComicIntro() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".comic-panel-intro").forEach((panel, i) => {
        gsap.fromTo(panel,
          { x: i % 2 === 0 ? -80 : 80, opacity: 0, rotation: i % 2 === 0 ? -3 : 3 },
          {
            x: 0, opacity: 1, rotation: 0, duration: 0.8, ease: "power3.out",
            scrollTrigger: { trigger: panel, start: "top 80%", toggleActions: "play none none reverse" }
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 px-4 relative overflow-hidden"
      style={{ background: "#0A0A0F" }}>
      <div className="halftone-red absolute inset-0 opacity-20" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* HEADING */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1 border-2 border-red-500 mb-4"
            style={{ background: "rgba(232,0,29,0.1)" }}>
            <span className="font-mono text-red-400 text-xs tracking-widest">CHAPTER ONE</span>
          </div>
          <h2 className="font-bangers text-5xl md:text-7xl text-white"
            style={{ fontFamily: "Bangers, cursive", WebkitTextStroke: "1px #111", letterSpacing: "0.05em" }}>
            THE NEXT CHAPTER OF<br />
            <span style={{ color: "#FFD600" }}>INNOVATION</span> BEGINS HERE!
          </h2>
        </div>

        {/* COMIC PANELS */}
        <div className="grid md:grid-cols-3 gap-0 border-3 border-black" style={{ border: "3px solid #111" }}>
          {panels.map((p, i) => (
            <div key={i} className="comic-panel-intro relative overflow-hidden"
              style={{ background: p.bg, borderRight: i < 2 ? "3px solid #111" : "none", minHeight: 320 }}>

              {/* PANEL NUMBER */}
              <div className="absolute top-3 left-3 font-bangers text-6xl opacity-10"
                style={{ fontFamily: "Bangers, cursive", color: p.color }}>
                {p.num}
              </div>

              {/* CONTENT */}
              <div className="p-8 pt-12 h-full flex flex-col justify-between">
                <div>
                  <div className="text-4xl mb-4">{p.icon}</div>
                  <h3 className="font-bangers text-2xl mb-3"
                    style={{ fontFamily: "Bangers, cursive", color: p.color, letterSpacing: "0.05em" }}>
                    {p.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{p.text}</p>
                </div>

                {/* SPEECH BUBBLE */}
                <div className="mt-6 relative">
                  <div className="px-4 py-3 border-2 border-black text-xs font-mono text-gray-400"
                    style={{ background: "rgba(255,255,255,0.04)", boxShadow: "3px 3px 0 #111" }}>
                    {i === 0 && "// Register. Compete. Win."}
                    {i === 1 && "// Code that changes the world."}
                    {i === 2 && "// Your idea. Your moment."}
                  </div>
                </div>
              </div>

              {/* CORNER FOLD */}
              <div className="absolute bottom-0 right-0 w-8 h-8"
                style={{ background: p.color, clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }} />
            </div>
          ))}
        </div>

        {/* BOTTOM ONOMATOPOEIA */}
        <div className="flex justify-center gap-8 mt-12 flex-wrap">
          {["BUILD!", "HACK!", "INNOVATE!", "WIN!"].map((word, i) => (
            <span key={i} className="ono font-bangers text-3xl md:text-5xl"
              style={{
                fontFamily: "Bangers, cursive",
                color: ["#FFD600", "#E8001D", "#0066FF", "#FFD600"][i],
                WebkitTextStroke: "2px #111",
                transform: `rotate(${[-3, 2, -2, 3][i]}deg)`,
                display: "inline-block",
              }}>
              {word}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
