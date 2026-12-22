import { useEffect, useRef } from "react";

export function MouseLighting() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const move = (event) => {
      if (!ref.current) return;
      ref.current.style.setProperty("--mx", `${event.clientX}px`);
      ref.current.style.setProperty("--my", `${event.clientY}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return <div ref={ref} className="mouse-light" aria-hidden="true" />;
}

export function AnimatedGrid({ variant = "global" }) {
  return (
    <div className={`visual-grid visual-grid-${variant}`} aria-hidden="true">
      <div className="grid-floor" />
      <div className="grid-circuit">
        {[0, 1, 2, 3, 4].map((item) => <i key={item} />)}
      </div>
      {["26.2183 N", "78.1828 E", "SYS.2027", "NODE.01"].map((label) => (
        <span className="grid-coordinate" key={label}>{label}</span>
      ))}
    </div>
  );
}

export function HalftoneOverlay({ variant = "black" }) {
  return <div className={`halftone-overlay halftone-${variant}`} aria-hidden="true" />;
}

export function FloatingCode({ density = "normal" }) {
  const lines = density === "dense"
    ? ["const build = () => impact", "0x1A // debug", "if (idea) ship()", "<50> teams.ready", "npm run future", "0 1 1 0 2 0 7", "AI.status = trust", "git push origin change"]
    : ["const impact = build()", "compile('future')", "async: 12h", "team.lock()", "NODE_01"];
  return (
    <div className="floating-code" aria-hidden="true">
      {lines.map((line, index) => (
        <span key={line} style={{ "--float-index": index }}>{line}</span>
      ))}
    </div>
  );
}

export function ComicBurst({ variant = "yellow" }) {
  return (
    <div className={`comic-burst burst-${variant}`} aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <path d="M100 7l18 52 48-29-24 50 53 5-43 29 40 36-53-4 20 47-49-27-10 55-23-52-38 40 10-55-51 13 32-45-56-18 53-25-45-34 55 8z" />
      </svg>
    </div>
  );
}

export function CinematicBackground() {
  return (
    <div className="cinematic-background" aria-hidden="true">
      <div className="ambient-grid" />
      <svg className="ambient-circuit" viewBox="0 0 1440 900" preserveAspectRatio="none">
        <path d="M-20 180H210l70 70h170l55 55h180" />
        <path d="M1460 310h-210l-64 64H990l-75 75H735" />
        <path d="M130 760h180l65-65h220l78-78h190" />
        <path d="M1280 720h-130l-55-55H910l-72-72H680" />
        <circle cx="210" cy="180" r="4"/>
        <circle cx="685" cy="305" r="4"/>
        <circle cx="990" cy="449" r="4"/>
        <circle cx="375" cy="695" r="4"/>
      </svg>
      <div className="ambient-scan" />
      <div className="ambient-data" aria-hidden="true">
        {["0x1A", "const future", "NODE.07", "50 teams", "build()", "0 1 1 0"].map((text, index) => (
          <span key={text} style={{ "--data-index": index }}>{text}</span>
        ))}
      </div>
    </div>
  );
}

export function IncursionRail() {
  const rail = useRef(null);
  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (rail.current) {
        rail.current.style.setProperty("--rail-progress", `${scrollable ? (window.scrollY / scrollable) * 100 : 0}%`);
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <aside className="incursion-rail" ref={rail} aria-hidden="true">
      <span className="rail-track" />
      <span className="rail-node rail-node-one" />
      <span className="rail-node rail-node-two" />
      <span className="rail-node rail-node-three" />
    </aside>
  );
}

export function ParticleNetwork() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let frame = 0;
    let running = true;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const particles = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = width * scale;
      canvas.height = height * scale;
      context.setTransform(scale, 0, 0, scale, 0, 0);
    };

    const seed = () => {
      particles.length = 0;
      const count = window.innerWidth < 700 ? 18 : 34;
      for (let i = 0; i < count; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.16,
          vy: (Math.random() - 0.5) * 0.16,
        });
      }
    };

    const draw = () => {
      if (!running) return;
      context.clearRect(0, 0, width, height);
      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < 0 || particle.x > width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > height) particle.vy *= -1;
        context.fillStyle = "rgba(223,255,0,.55)";
        context.fillRect(particle.x, particle.y, 1.5, 1.5);
        for (let next = index + 1; next < particles.length; next += 1) {
          const other = particles[next];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 110) {
            context.strokeStyle = `rgba(66,99,255,${0.12 * (1 - distance / 110)})`;
            context.lineWidth = 0.7;
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(other.x, other.y);
            context.stroke();
          }
        }
      });
      if (!reduceMotion) frame = requestAnimationFrame(draw);
    };

    resize();
    seed();
    draw();
    const visibility = new IntersectionObserver((entries) => {
      running = entries[0]?.isIntersecting ?? true;
      if (running && !reduceMotion) {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(draw);
      }
    }, { threshold: 0.05 });
    visibility.observe(canvas);
    window.addEventListener("resize", resize);
    return () => {
      running = false;
      cancelAnimationFrame(frame);
      visibility.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);
  return <canvas className="particle-network" ref={canvasRef} aria-hidden="true" />;
}

export function CustomCursor() {
  const ring = useRef(null);
  const dot = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let x = 0;
    let y = 0;
    let rx = 0;
    let ry = 0;
    let frame = 0;
    const move = (event) => {
      x = event.clientX;
      y = event.clientY;
      dot.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    const animate = () => {
      rx += (x - rx) * 0.14;
      ry += (y - ry) * 0.14;
      ring.current.style.transform = `translate(${rx}px, ${ry}px)`;
      frame = requestAnimationFrame(animate);
    };
    const enter = () => ring.current.classList.add("cursor-active");
    const leave = () => ring.current.classList.remove("cursor-active");
    document.addEventListener("pointermove", move, { passive: true });
    document.querySelectorAll("a, button, .track, .stage, .profile").forEach((element) => {
      element.addEventListener("pointerenter", enter);
      element.addEventListener("pointerleave", leave);
    });
    animate();
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <>
      <div ref={ring} className="custom-cursor-ring" aria-hidden="true" />
      <div ref={dot} className="custom-cursor-dot" aria-hidden="true" />
    </>
  );
}
