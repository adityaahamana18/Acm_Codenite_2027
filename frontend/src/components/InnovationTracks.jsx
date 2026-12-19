import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { eventData } from "../data/eventData";

gsap.registerPlugin(ScrollTrigger);

export default function InnovationTracks() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".track-panel").forEach((panel, i) => {
        gsap.fromTo(panel,
          { y: 80, opacity: 0, skewY: 3 },
          {
            y: 0, opacity: 1, skewY: 0, duration: 0.7, ease: "power3.out",
            scrollTrigger: { trigger: panel, start: "top 85%", toggleActions: "play none none reverse" },
            delay: i * 0.08,
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="tracks" ref={sectionRef} className="py-24 px-4 relative overflow-hidden"
      style={{ background: "#050508" }}>
      <div className="halftone-blue absolute inset-0 opacity-30" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* HEADING */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1 border-2 border-blue-500 mb-4"
            style={{ background: "rgba(0,102,255,0.1)" }}>
            <span className="font-mono text-blue-400 text-xs tracking-widest">CHOOSE YOUR DOMAIN</span>
          </div>
          <h2 className="font-bangers text-5xl md:text-7xl text-white"
            style={{ fontFamily: "Bangers, cursive", letterSpacing: "0.05em" }}>
            CHOOSE YOUR <span style={{ color: "#FFD600" }}>BATTLEFIELD!</span>
          </h2>
        </div>

        {/* TRACKS GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0" style={{ border: "3px solid #222" }}>
          {eventData.tracks.map((track, i) => (
            <div key={i} className="track-panel relative overflow-hidden group hoverable"
              style={{
                background: track.bg,
                borderRight: (i + 1) % 3 !== 0 ? "3px solid #222" : "none",
                borderBottom: i < 3 ? "3px solid #222" : "none",
                minHeight: 260,
              }}>

              {/* HOVER OVERLAY */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `${track.color}15` }} />

              {/* TRACK NUMBER */}
              <div className="absolute top-4 right-4 font-bangers text-5xl opacity-15"
                style={{ fontFamily: "Bangers, cursive", color: track.color }}>
                {track.id}
              </div>

              <div className="p-8 relative z-10 h-full flex flex-col">
                {/* ICON */}
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {track.icon}
                </div>

                {/* LABEL */}
                <div className="inline-block px-2 py-0.5 mb-3 font-mono text-xs border"
                  style={{ borderColor: track.color, color: track.color, background: `${track.color}15` }}>
                  {track.short}
                </div>

                {/* TITLE */}
                <h3 className="font-bangers text-xl mb-3 group-hover:translate-x-1 transition-transform"
                  style={{ fontFamily: "Bangers, cursive", color: track.color, letterSpacing: "0.05em" }}>
                  {track.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed flex-1">{track.desc}</p>

                {/* BOTTOM LINE */}
                <div className="mt-4 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                  style={{ background: track.color }} />
              </div>
            </div>
          ))}

          {/* OPEN INNOVATION */}
          <div className="track-panel relative overflow-hidden group hoverable md:col-span-2 lg:col-span-3"
            style={{ background: "#0A0A0F", borderTop: "3px solid #222", minHeight: 180 }}>
            <div className="absolute inset-0 speed-lines opacity-20" />
            <div className="p-8 relative z-10 flex flex-col md:flex-row items-center gap-6">
              <div className="text-6xl">💡</div>
              <div className="flex-1 text-center md:text-left">
                <div className="inline-block px-3 py-1 mb-3 border-2 border-yellow-400 font-mono text-xs text-yellow-400"
                  style={{ background: "rgba(255,214,0,0.1)" }}>
                  OPEN INNOVATION
                </div>
                <h3 className="font-bangers text-3xl md:text-4xl text-white mb-2"
                  style={{ fontFamily: "Bangers, cursive", letterSpacing: "0.05em" }}>
                  HAVE YOUR OWN IDEA?
                </h3>
                <p className="text-gray-400 text-sm max-w-2xl">
                  Build any software solution in any domain. No boundaries. No limits. Bring your imagination to life.
                </p>
              </div>
              <div className="font-bangers text-6xl text-yellow-400 opacity-20 hidden lg:block"
                style={{ fontFamily: "Bangers, cursive" }}>
                ∞
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
