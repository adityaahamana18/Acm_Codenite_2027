import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const bootMessages = [
  "INITIALIZING CODENITE...",
  "CONNECTING DEVELOPER NETWORK...",
  "LOADING INNOVATION MODULES...",
  "COMPILING IDEAS...",
  "BUILDING THE FUTURE...",
];

export default function Preloader({ onComplete }) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(12);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setProgress(100);
      onComplete();
      return;
    }

    let disposed = false;
    let loaded = document.readyState === "complete";
    let fontsReady = false;
    let finishing = false;
    let introTimeline;
    let finishTimeline;

    const finish = () => {
      if (disposed || finishing) return;
      finishing = true;
      setProgress(100);
      setMessageIndex(bootMessages.length - 1);

      finishTimeline = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });
      finishTimeline
        .to(".loader-title, .loader-terminal, .loader-progress, .loader-slogan", {
          scale: 1.08,
          opacity: 0,
          duration: 0.42,
          stagger: 0.035,
          ease: "power3.in",
        })
        .to(".loader-impact", { scale: 2.4, opacity: 0, duration: 0.38, ease: "power3.in" }, "<")
        .to(".loader-panel", { scaleX: 1.25, scaleY: 1.18, opacity: 0, duration: 0.42, stagger: 0.02, ease: "power3.in" }, "<")
        .to(ref.current, {
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          duration: 0.08,
        })
        .to(ref.current, {
          clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
          duration: 0.68,
          ease: "power4.inOut",
        });
    };

    const maybeFinish = () => {
      if (loaded && fontsReady) window.setTimeout(finish, 160);
    };

    const onLoad = () => {
      loaded = true;
      setProgress((value) => Math.max(value, 88));
      setMessageIndex(3);
      maybeFinish();
    };

    if (loaded) onLoad();
    else window.addEventListener("load", onLoad, { once: true });

    Promise.resolve(document.fonts?.ready).then(() => {
      if (disposed) return;
      fontsReady = true;
      setProgress((value) => Math.max(value, 68));
      setMessageIndex(2);
      maybeFinish();
    });

    const terminalTimer = window.setInterval(() => {
      if (disposed || finishing) return;
      setMessageIndex((index) => Math.min(index + 1, bootMessages.length - 1));
    }, 650);

    introTimeline = gsap.timeline({ repeat: 0 });
    introTimeline
      .set(".loader-point", { scale: 0, opacity: 1 })
      .set(".loader-grid, .loader-halftone, .loader-terminal-lines", { opacity: 0 })
      .set(".loader-panel", { scaleX: 0, scaleY: 0.2, rotate: (i) => (i % 2 ? -7 : 7) })
      .set(".loader-speed i", { scaleX: 0 })
      .set(".loader-title .char", { x: (i) => (i % 2 ? 44 : -44), y: (i) => (i % 3) * 18 - 18, opacity: 0, rotate: (i) => (i % 2 ? 8 : -8) })
      .set(".loader-year", { y: 35, opacity: 0, scale: 1.24 })
      .set(".loader-slogan", { y: 35, opacity: 0 })
      .set(".loader-terminal", { clipPath: "inset(50% 50% 50% 50%)", opacity: 0 })
      .set(".loader-progress", { scaleX: 0.2, opacity: 0 })

      .to(".loader-point", { scale: 18, duration: 0.72, ease: "power4.out" })
      .to(".loader-point", { scale: 2.4, opacity: 0.85, duration: 0.32, ease: "power2.out" }, "-=0.18")
      .to(".loader-grid", { opacity: 1, duration: 0.38, ease: "power2.out" }, "-=0.5")

      .to(".loader-panel", {
        scaleX: 1,
        scaleY: 1,
        rotate: 0,
        opacity: 0.16,
        stagger: 0.09,
        duration: 0.44,
        ease: "power4.out",
      }, "-=0.2")
      .to(".loader-speed i", { scaleX: 1, opacity: 1, stagger: 0.06, duration: 0.38, ease: "power3.out" }, "-=0.32")
      .to(".loader-halftone", { opacity: 1, duration: 0.35 }, "-=0.28")
      .to(".loader-impact", { scale: 1.8, opacity: 0.28, duration: 0.45, ease: "power4.out" }, "-=0.4")
      .to(".loader-impact", { scale: 1, opacity: 0.1, duration: 0.28, ease: "power2.out" })

      .to(".loader-title .char", {
        x: 0,
        y: 0,
        opacity: 1,
        rotate: 0,
        stagger: { each: 0.055, from: "center" },
        duration: 0.52,
        ease: "back.out(1.55)",
      }, "-=0.12")
      .to(".loader-title-sweep", { x: "720%", duration: 0.78, ease: "power2.inOut" }, "-=0.58")
      .to(".loader-year", { y: 0, opacity: 1, scale: 1, duration: 0.48, ease: "back.out(2.2)" }, "-=0.3")
      .to(".loader-slogan", { y: 0, opacity: 1, duration: 0.38, ease: "power3.out" }, "-=0.18")

      .to(".loader-terminal", { clipPath: "inset(0 0 0 0)", opacity: 1, duration: 0.58, ease: "power4.out" }, "-=0.1")
      .to(".loader-progress", { scaleX: 1, opacity: 1, duration: 0.42, ease: "power3.out" }, "-=0.34")
      .to(".loader-terminal-lines", { opacity: 1, duration: 0.2 }, "-=0.25")
      .to(".loader-grid", { backgroundPosition: "56px 56px", duration: 2.4, ease: "none" }, "-=0.15");

    const fallback = window.setTimeout(() => {
      if (disposed || finishing) return;
      loaded = true;
      setProgress(88);
      setMessageIndex(4);
      finish();
    }, 4200);

    return () => {
      disposed = true;
      window.clearTimeout(fallback);
      window.clearInterval(terminalTimer);
      window.removeEventListener("load", onLoad);
      introTimeline?.kill();
      finishTimeline?.kill();
    };
  }, [onComplete]);

  return (
    <div className="preloader boot-loader" ref={ref} aria-label="Loading ACM CodeNite 2027">
      <div className="loader-grid" />
      <div className="loader-halftone loader-halftone-left" />
      <div className="loader-halftone loader-halftone-right" />
      <div className="loader-panel loader-panel-one" />
      <div className="loader-panel loader-panel-two" />
      <div className="loader-panel loader-panel-three" />
      <div className="loader-panel loader-panel-four" />
      <div className="loader-speed" aria-hidden="true">
        {Array.from({ length: 7 }).map((_, index) => <i key={index} />)}
      </div>
      <div className="loader-point" />
      <div className="loader-impact" />
      <div className="loader-scan" />

      <div className="loader-center">
        <p className="loader-kicker"><span /> SYSTEM BOOT / ACM CODENITE 2027</p>
        <h1 className="loader-title" aria-label="CODENITE 2027">
          <span className="loader-word">
            {"CODENITE".split("").map((char, index) => (
              <b className="char" key={`${char}-${index}`}>{char}</b>
            ))}
            <i className="loader-title-sweep" />
          </span>
          <strong className="loader-year">2027</strong>
        </h1>
        <p className="loader-slogan">IDEAS <i /> CODE <i /> INNOVATE</p>

        <div className="loader-terminal">
          <div className="loader-terminal-bar">
            <span>CN://BOOT</span>
            <i /><i /><i />
          </div>
          <div className="loader-terminal-lines">
            {bootMessages.map((message, index) => (
              <p className={index <= messageIndex ? "active" : ""} key={message}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {message}
                {index === messageIndex && <b className="loader-cursor" />}
              </p>
            ))}
          </div>
        </div>

        <div className="loader-progress">
          <div className="loader-progress-track">
            <i style={{ transform: `scaleX(${progress / 100})` }} />
            {Array.from({ length: 12 }).map((_, index) => <b key={index} />)}
          </div>
          <span>{String(progress).padStart(3, "0")}%</span>
        </div>
      </div>

      <div className="loader-coordinates">
        <span>26.2183 N</span>
        <span>78.1828 E</span>
        <b>BOOT.SEQUENCE</b>
      </div>
    </div>
  );
}
