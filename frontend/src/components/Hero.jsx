import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { eventData } from "../data/eventData";

const STICKERS = ["BOOM!", "CODE!", "BUILD!", "HACK!", "WIN!", "INNOVATE!"];

export default function Hero() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const stickersRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title letter animation
      const letters = titleRef.current?.querySelectorAll(".letter");
      if (letters) {
        gsap.fromTo(letters,
          { y: 120, opacity: 0, rotateX: -90 },
          { y: 0, opacity: 1, rotateX: 0, duration: 0.8, stagger: 0.05, ease: "back.out(1.7)", delay: 0.3 }
        );
      }

      gsap.fromTo(subtitleRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 1.2, ease: "power3.out" }
      );

      gsap.fromTo(ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, delay: 1.6, ease: "power3.out" }
      );

      // Stickers float in
      stickersRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(el,
          { scale: 0, rotation: -20 },
          { scale: 1, rotation: el.dataset.rot, duration: 0.5, delay: 1.8 + i * 0.1, ease: "back.out(2)" }
        );
      });

      // Parallax on mouse move
      const onMove = (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 30;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        gsap.to(".hero-bg-layer", { x: x * 0.3, y: y * 0.3, duration: 1, ease: "power1.out" });
        gsap.to(".hero-char", { x: x * 0.6, y: y * 0.4, duration: 1.2, ease: "power1.out" });
        gsap.to(".hero-sticker", { x: x * 0.8, y: y * 0.6, duration: 0.8, ease: "power1.out" });
      };
      window.addEventListener("mousemove", onMove);
      return () => window.removeEventListener("mousemove", onMove);
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const titleWords = ["ACM", "CODENITE", "2027"];

  return (
    <section id="hero" ref={heroRef}
      className="relative min-h-screen pt-24 pb-20 flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "var(--darker)" }}>

      {/* SPEED LINES BG */}
      <div className="absolute inset-0 speed-lines opacity-40 hero-bg-layer" />

      {/* HALFTONE */}
      <div className="absolute inset-0 halftone opacity-30" />

      {/* COMIC PANEL BORDERS */}
      <div className="absolute top-0 left-0 w-full h-2 bg-yellow-400" />
      <div className="absolute bottom-0 left-0 w-full h-2 bg-yellow-400" />
      <div className="absolute top-0 left-0 h-full w-2 bg-yellow-400" />
      <div className="absolute top-0 right-0 h-full w-2 bg-yellow-400" />

      {/* FLOATING STICKERS */}
      {STICKERS.map((s, i) => {
        const positions = [
          "top-20 left-8", "top-32 right-12", "bottom-32 left-16",
          "bottom-20 right-8", "top-1/2 left-4", "top-1/2 right-4"
        ];
        const rots = ["-12", "8", "-6", "14", "-10", "6"];
        const colors = ["#FFD600", "#E8001D", "#0066FF", "#FFD600", "#E8001D", "#0066FF"];
        return (
          <div key={s}
            ref={el => stickersRef.current[i] = el}
            data-rot={rots[i]}
            className={`absolute ${positions[i]} hero-sticker hidden md:block z-10`}
            style={{ transform: `rotate(${rots[i]}deg)` }}>
            <div className="font-bangers text-lg px-3 py-1 border-2 border-black"
              style={{
                fontFamily: "Bangers, cursive",
                background: colors[i],
                color: i === 1 || i === 4 ? "#fff" : "#111",
                boxShadow: "3px 3px 0 #111",
                letterSpacing: "0.05em"
              }}>
              {s}
            </div>
          </div>
        );
      })}

      {/* ILLUSTRATED TECH HEROES (Original Comic SVGs) */}
      <div className="absolute bottom-0 left-4 hero-char hidden lg:block z-10 pointer-events-none" style={{ width: 210 }}>
        <svg viewBox="0 0 180 220" className="w-full h-auto drop-shadow-[5px_5px_0_#111]" aria-hidden="true">
          {/* Flowing Cape */}
          <path d="M34 108 L6 220 L150 220 L134 108 Z" fill="#E8001D" stroke="#111" strokeWidth="4" />
          {/* Tech Hoodie Body */}
          <path d="M44 114 C44 92, 132 92, 132 114 L142 220 L34 220 Z" fill="#0066FF" stroke="#111" strokeWidth="4" />
          {/* Circuit Lines */}
          <path d="M62 124 L62 160 L82 175" fill="none" stroke="#FFD600" strokeWidth="3" />
          <circle cx="82" cy="175" r="4" fill="#FFD600" />
          {/* Head */}
          <circle cx="88" cy="64" r="30" fill="#F5F0E8" stroke="#111" strokeWidth="4" />
          {/* Spiky Hair */}
          <path d="M56 58 L64 30 L82 44 L96 24 L110 44 L122 34 L120 60 C105 46, 70 46, 56 58 Z" fill="#111" />
          {/* Cyber Visor */}
          <rect x="64" y="54" width="48" height="14" rx="5" fill="#FFD600" stroke="#111" strokeWidth="3" />
          <line x1="72" y1="60" x2="90" y2="60" stroke="#111" strokeWidth="3" strokeLinecap="round" />
          {/* Glowing Laptop */}
          <polygon points="48,162 132,162 144,208 36,208" fill="#111" stroke="#FFD600" strokeWidth="3.5" />
          <text x="90" y="191" textAnchor="middle" fill="#22C55E" fontSize="16" fontWeight="900" fontFamily="JetBrains Mono, monospace">
            {"</>"}
          </text>
        </svg>
      </div>

      <div className="absolute bottom-0 right-4 hero-char hidden lg:block z-10 pointer-events-none" style={{ width: 210 }}>
        <svg viewBox="0 0 180 220" className="w-full h-auto drop-shadow-[5px_5px_0_#111]" aria-hidden="true">
          {/* Aura Cape */}
          <path d="M40 108 L18 220 L166 220 L144 108 Z" fill="#FFD600" stroke="#111" strokeWidth="4" />
          {/* Suit Body */}
          <path d="M46 114 C46 92, 134 92, 134 114 L144 220 L36 220 Z" fill="#E8001D" stroke="#111" strokeWidth="4" />
          {/* Chest Core */}
          <polygon points="90,126 106,144 90,162 74,144" fill="#FFD600" stroke="#111" strokeWidth="3" />
          {/* Head */}
          <circle cx="90" cy="64" r="30" fill="#F5F0E8" stroke="#111" strokeWidth="4" />
          <path d="M60 58 C62 28, 118 28, 120 58 C108 46, 72 46, 60 58 Z" fill="#111" />
          {/* Visor */}
          <rect x="66" y="54" width="48" height="14" rx="5" fill="#0066FF" stroke="#111" strokeWidth="3" />
          <line x1="74" y1="60" x2="92" y2="60" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
          {/* Hologram Shield */}
          <circle cx="90" cy="188" r="22" fill="#0A0A0F" stroke="#FFD600" strokeWidth="3.5" />
          <text x="90" y="194" textAnchor="middle" fill="#FFD600" fontSize="14" fontWeight="900" fontFamily="Bangers, cursive">
            ACM
          </text>
        </svg>
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">

        {/* BADGE */}
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border-2 border-yellow-400"
          style={{ background: "rgba(255,214,0,0.1)", boxShadow: "3px 3px 0 #FFD600" }}>
          <span className="font-mono text-yellow-400 text-xs tracking-widest">
            ⚡ NATIONAL LEVEL HACKATHON
          </span>
        </div>

        {/* TITLE */}
        <div ref={titleRef} className="mb-4" style={{ perspective: "800px" }}>
          {titleWords.map((word, wi) => (
            <div key={wi} className="block overflow-hidden">
              <div className="flex justify-center flex-wrap">
                {word.split("").map((char, ci) => (
                  <span key={ci} className="letter font-bangers inline-block"
                    style={{
                      fontFamily: "Bangers, cursive",
                      fontSize: "clamp(4rem, 12vw, 10rem)",
                      lineHeight: 0.9,
                      color: wi === 2 ? "#FFD600" : wi === 0 ? "#E8001D" : "#fff",
                      WebkitTextStroke: "2px #111",
                      paintOrder: "stroke fill",
                      letterSpacing: "0.05em",
                    }}>
                    {char}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* TAGLINE */}
        <div ref={subtitleRef}>
          <p className="font-bebas text-2xl md:text-4xl tracking-widest mb-2"
            style={{ fontFamily: "Bebas Neue, cursive", color: "#FFD600", letterSpacing: "0.3em" }}>
            {eventData.tagline}
          </p>
          <p className="font-mono text-sm md:text-base text-gray-400 mb-2 tracking-wider">
            {eventData.subtitle}
          </p>
          <p className="text-gray-500 text-sm font-mono">{eventData.organizer}</p>
        </div>

        {/* EVENT INFO PILLS */}
        <div className="flex flex-wrap justify-center gap-3 my-8">
          {[
            { icon: "📅", text: eventData.date },
            { icon: "📍", text: eventData.venue },
            { icon: "👥", text: eventData.teamSize + " per Team" },
            { icon: "🏆", text: eventData.prizePool + " Prize Pool" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 px-4 py-2 border-2 border-gray-700"
              style={{ background: "rgba(255,255,255,0.04)" }}>
              <span>{item.icon}</span>
              <span className="font-mono text-xs text-gray-300">{item.text}</span>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href={eventData.registrationLink} target="_blank" rel="noopener noreferrer"
            className="btn-comic btn-yellow text-lg px-8 py-4">
            ⚡ REGISTER YOUR TEAM
          </a>
          <a href="#about" className="btn-comic btn-outline text-lg px-8 py-4">
            EXPLORE THE EVENT →
          </a>
        </div>

        {/* DEADLINE */}
        <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 border border-red-500/50"
          style={{ background: "rgba(232,0,29,0.08)" }}>
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="font-mono text-xs text-red-400">
            REGISTRATION DEADLINE: {eventData.registrationDeadline}, 11:59 PM IST
          </span>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20">
        <span className="font-mono text-xs text-gray-500 tracking-widest">SCROLL</span>
        <div className="w-0.5 h-12 bg-gradient-to-b from-yellow-400 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
