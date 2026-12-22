import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ChevronDown, ExternalLink, FileText,
  Mail, MapPin, Menu, Terminal, Trophy, X
} from "lucide-react";
import { eventData } from "./data/eventData";
import acmLogo from "./assets/acm-logo.png";
import { CinematicBackground, IncursionRail, MouseLighting, ParticleNetwork } from "./components/VisualSystems";
import Preloader from "./components/Preloader";

gsap.registerPlugin(ScrollTrigger);

const tracks = [
  ["01", "AGRICULTURE\n& FOOD", "Precision farming, resilient supply chains and better food systems.", "#C8FF3D"],
  ["02", "AI +\nDIGITAL TRUST", "AI systems, cybersecurity, privacy and secure digital infrastructure.", "#84A7FF"],
  ["03", "SMART CITIES\n+ MOBILITY", "Civic technology, connected transit and next-generation retail.", "#F4F2EA"],
  ["04", "MSME +\nINDUSTRY", "Manufacturing, finance, enterprise tools and compliance.", "#C8FF3D"],
  ["05", "HEALTH +\nCOMMUNITY", "Healthcare access, assisted living and community livelihoods.", "#84A7FF"],
];

const judging = [
  ["01", "Innovation", "Originality and problem framing"],
  ["02", "Implementation", "Engineering depth and working prototype"],
  ["03", "Applicability", "Real-world viability"],
  ["04", "Experience", "Usability and interface clarity"],
  ["05", "Contribution", "Team ownership and collaboration"],
  ["06", "Feasibility", "PPT clarity and technical scope"],
];

function Countdown() {
  const targetTimestamp = Date.UTC(2027, 0, 17, 3, 30, 0);
  const calculate = () => {
    const remaining = Math.max(0, targetTimestamp - Date.now());
    if (remaining === 0) return null;
    return {
      days: Math.floor(remaining / 86400000),
      hours: Math.floor((remaining / 3600000) % 24),
      minutes: Math.floor((remaining / 60000) % 60),
      seconds: Math.floor((remaining / 1000) % 60),
    };
  };
  const [time, setTime] = useState(calculate);

  useEffect(() => {
    const update = () => setTime(calculate());
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  if (!time) {
    return (
      <div className="countdown countdown-live" role="timer" aria-label="CODENITE is live">
        <p>THE COUNTDOWN TO CODENITE BEGINS</p>
        <strong>CODENITE IS LIVE!</strong>
        <span>17 JANUARY 2027 • MITS GWALIOR</span>
      </div>
    );
  }

  const units = [
    ["days", "DAYS"],
    ["hours", "HOURS"],
    ["minutes", "MINUTES"],
    ["seconds", "SECONDS"],
  ];
  return (
    <div className="countdown" role="timer" aria-label={`${time.days} days, ${time.hours} hours, ${time.minutes} minutes, ${time.seconds} seconds until CODENITE 2027`}>
      <div className="countdown-heading">
        <p>THE COUNTDOWN TO CODENITE BEGINS</p>
        <span>17 JANUARY 2027 • MITS GWALIOR</span>
      </div>
      <div className="countdown-grid">
        {units.map(([key, label]) => (
          <motion.div className={`countdown-unit countdown-${key}`} key={key}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.strong
                key={time[key]}
                initial={{ y: key === "seconds" ? 8 : 14, opacity: 0, scale: 0.94 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: key === "seconds" ? -8 : -14, opacity: 0, scale: 0.94 }}
                transition={{ duration: key === "seconds" ? 0.22 : 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                {String(time[key]).padStart(key === "days" ? 2 : 2, "0")}
              </motion.strong>
            </AnimatePresence>
            <span>{label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Navbar({ onOpenDeveloper }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");
  const navRef = useRef(null);
  const menuRef = useRef(null);
  const links = [
    ["Arena", "hero"], ["About", "about"], ["Tracks", "tracks"],
    ["Journey", "timeline"], ["Submit", "submission"], ["Prizes", "prizes"],
    ["Rules", "rules"], ["FAQ", "faq"]
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-40% 0px -50%", threshold: 0.01 });
    links.forEach(([, id]) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const closeOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        !navRef.current?.querySelector(".nav-toggle")?.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    const firstLink = menuRef.current?.querySelector("a");
    window.requestAnimationFrame(() => firstLink?.focus());

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <nav ref={navRef} className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <a className="nav-brand" href="#hero" aria-label="ACM CodeNite 2027">
        <img className="brand-mark" src={acmLogo} alt="MITS ACM Student Chapter" />
        <span className="brand-name">ACM <b>/</b> CODENITE 2027</span>
      </a>
      <div className="nav-links">
        {links.map(([label, id]) => (
          <a key={id} href={`#${id}`} className={active === id ? "active" : ""}>{label}</a>
        ))}
      </div>
      <button className="nav-developer" type="button" onClick={onOpenDeveloper}>
        Developer
      </button>
      <a className="nav-cta" href={eventData.registrationLink} target="_blank" rel="noreferrer">
        Register <ArrowRight size={15}/>
      </a>
      <button
        className="nav-toggle"
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
      >
        {open ? <X/> : <Menu/>}
      </button>
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              className="mobile-menu-backdrop"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
            />
            <motion.div
              ref={menuRef}
              id="mobile-navigation"
              className="mobile-menu"
              role="menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mobile-menu-head"><span>EXPLORE</span><b>CODENITE 2027</b></div>
              {links.map(([label, id], index) => (
                <a role="menuitem" key={id} href={`#${id}`} onClick={closeMenu}>
                  <span>0{index + 1}</span>{label}<ArrowRight/>
                </a>
              ))}
              <a role="menuitem" className="mobile-register" href={eventData.registrationLink} target="_blank" rel="noreferrer" onClick={closeMenu}>
                Register your team <ExternalLink/>
              </a>
              <button
                type="button"
                role="menuitem"
                className="mobile-developer"
                onClick={() => {
                  closeMenu();
                  onOpenDeveloper();
                }}
              >
                Official Portal Developer
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Progress() {
  const bar = useRef(null);
  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      bar.current.style.transform = `scaleX(${scrollable ? window.scrollY / scrollable : 0})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <div ref={bar} className="page-progress"/>;
}

function Hero({ ready = true }) {
  const ref = useRef(null);
  const [typedLines, setTypedLines] = useState([false, false, false, false]);
  useEffect(() => {
    if (!ready) return undefined;
    const timers = typedLines.map((_, index) =>
      window.setTimeout(() => {
        setTypedLines((current) => current.map((value, i) => i <= index ? true : value));
      }, 900 + index * 420)
    );
    return () => timers.forEach(window.clearTimeout);
  }, []);
  useEffect(() => {
    if (!ready) return undefined;
    const ctx = gsap.context(() => {
      const mobile = window.matchMedia("(max-width:780px)").matches;
      gsap.from(".hero-kicker", { y: 14, opacity: 0, duration: 0.55, delay: 0.35 });
      gsap.from(".hero-title .char", {
        y: mobile ? 42 : 72,
        opacity: 0,
        clipPath: "inset(100% 0 0 0)",
        duration: mobile ? 0.55 : 0.72,
        stagger: { each: 0.035, from: "start" },
        ease: "power4.out",
        delay: 0.4,
      });
      gsap.to(".hero-title .title-sweep", { x: "240%", duration: 1.25, delay: 1.15, ease: "power2.inOut" });
      gsap.from(".hero-title .impact-burst", { scale: 0, rotation: -18, opacity: 0, duration: 0.42, delay: 1.32, ease: "back.out(2.4)" });
      gsap.from(".hero-tagline", { x: -18, opacity: 0, duration: 0.55, delay: 0.78 });
      gsap.from(".countdown", { y: 18, opacity: 0, duration: 0.55, delay: 0.9, ease: "power3.out" });
      gsap.from(".hero-side", { x: mobile ? 18 : 30, rotate: mobile ? 0 : -2, opacity: 0, duration: 0.75, delay: 0.65, ease: "power3.out" });
      gsap.from(".hero-meta, .hero-actions", { y: 20, opacity: 0, duration: 0.55, stagger: 0.08, delay: 0.85 });
      gsap.from(".hero-meta div", { scaleY: 0, transformOrigin: "bottom", duration: 0.55, stagger: 0.07, delay: 0.95, ease: "power3.out" });
      gsap.to(".hero-grid", { backgroundPosition: "56px 56px", duration: 1.8, ease: "power1.out" });
      gsap.to(".hero-speedlines i", { x: "110%", duration: 2.8, stagger: 0.15, repeat: -1, repeatDelay: 2.2, ease: "none" });
      gsap.to(".hero-halftone", { backgroundPosition: "24px 24px", duration: 5, repeat: -1, yoyo: true, ease: "sine.inOut" });
      ScrollTrigger.create({
        trigger: ref.current, start: "top top", end: "bottom top", scrub: 1,
        animation: gsap.to(".hero-main", { y: 80, opacity: 0.7 })
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" className="hero" ref={ref}>
      <ParticleNetwork/>
      <div className="hero-grid"/>
      <div className="hero-halftone" aria-hidden="true"/>
      <div className="hero-speedlines" aria-hidden="true"><i/><i/><i/><i/></div>
      <div className="hero-annotation" aria-hidden="true"><span>SYS.07</span><i/></div>
      <div className="hero-main">
        <div className="hero-copy">
          <p className="hero-kicker"><span/>National-level 12-hour software development hackathon</p>
          <h1 className="hero-title" aria-label="CodeNite 2027">
            <span className="line">
              {"CODENITE".split("").map((char, index) => <b className="char" key={`${char}-${index}`}>{char}</b>)}
              <i className="title-sweep"/>
            </span>
            <span className="line line-accent">
              {"2027".split("").map((char, index) => <b className="char" key={`${char}-${index}`}>{char}</b>)}
              <i className="impact-burst" aria-hidden="true"/>
            </span>
          </h1>
          <p className="hero-tagline">IDEAS <i/> CODE <i/> INNOVATE</p>
          <Countdown/>
        </div>
        <div className="hero-side">
          <div className="side-index">07</div>
          <div className="system-window">
            <div className="window-bar"><span>ARENA / SYSTEM</span><i/><i/><i/></div>
            <div className="window-code">
              {["initialize arena", "assemble team", "build solution", "ship prototype"].map((command, index) => (
                <p className={`${typedLines[index] ? "typed" : ""} ${index === 3 ? "active-line" : ""}`} key={command}>
                  <b>{String(index + 1).padStart(2, "0")}</b>
                  <span>{command}{index === 3 && <i className="cursor-block"/>}</span>
                </p>
              ))}
            </div>
            <div className="window-status"><span>STATUS</span><strong>READY</strong></div>
          </div>
          <div className="side-circuit"><span/><span/><span/><b>LIVE</b></div>
        </div>
      </div>
      <div className="hero-bottom">
        <div className="hero-meta">
          <div><small>DATE</small><strong>17.01.2027</strong></div>
          <div><small>LOCATION</small><a href="https://maps.google.com/?q=Madhav+Institute+of+Technology+and+Science+Gwalior" target="_blank" rel="noreferrer"><strong>MITS GWALIOR</strong></a></div>
          <div><small>TEAM</small><strong>03—04</strong></div>
          <div><small>PRIZE POOL</small><strong>₹50,000+</strong></div>
        </div>
        <div className="hero-actions">
          <a className="button button-primary" href={eventData.registrationLink} target="_blank" rel="noreferrer">Register your team <ArrowRight/></a>
          <a className="button button-secondary" href="#about">Explore <ArrowDown/></a>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ index, label, title, accent, light = false }) {
  return (
    <header className={`section-heading ${light ? "heading-light" : ""}`}>
      <p><span>{index}</span> / {label}</p>
      <h2>{title} {accent && <em>{accent}</em>}</h2>
    </header>
  );
}

function About() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-lead", { y: 50, opacity: 0, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 70%" } });
      gsap.from(".about-item", { y: 30, opacity: 0, stagger: 0.08, duration: 0.5, scrollTrigger: { trigger: ".about-list", start: "top 82%" } });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section id="about" className="about" ref={ref}>
      <SectionTitle index="01" label="The hackathon" title="WHERE IDEAS" accent="BECOME SYSTEMS."/>
      <div className="about-grid">
        <div className="about-lead">
          <p>ACM CodeNite 2027 brings developers, designers and innovators together for twelve focused hours of building software for real-world problems.</p>
        </div>
        <div className="about-list">
          {[
            ["NATIONAL", "Software development, open to teams across India"],
            ["SCREENING", "Online PPT evaluation before the finale"],
            ["SHORTLIST", "Top 50 teams selected"],
            ["FINALE", "12-hour offline build at MITS Gwalior"],
          ].map(([label, text], index) => (
            <motion.div className="about-item" key={label} whileHover={{ x: 6 }}>
              <span>0{index + 1}</span><strong>{label}</strong><p>{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".stat-number[data-count]").forEach((element) => {
        const target = Number(element.dataset.count);
        const state = { value: 0 };
        gsap.to(state, {
          value: target, duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 72%", once: true },
          onUpdate: () => { element.textContent = String(Math.round(state.value)).padStart(target < 10 ? 2 : 1, "0"); }
        });
      });
      gsap.from(".stat-cell", { y: 50, opacity: 0, stagger: 0.08, duration: 0.6, scrollTrigger: { trigger: ref.current, start: "top 72%" } });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section className="stats" ref={ref}>
      <div className="stat-cell"><p>01 / DURATION</p><strong className="stat-number" data-count="12">00</strong><span>HOURS</span></div>
      <div className="stat-cell"><p>02 / PRIZE POOL</p><strong className="stat-number">₹50K+</strong><span>TOTAL</span></div>
      <div className="stat-cell"><p>03 / FINALISTS</p><strong className="stat-number" data-count="50">00</strong><span>TOP TEAMS</span></div>
      <div className="stat-cell"><p>04 / TEAM SIZE</p><strong className="stat-number">03—04</strong><span>MEMBERS</span></div>
    </section>
  );
}

function Tracks() {
  const [active, setActive] = useState(0);
  return (
    <section id="tracks" className="tracks">
      <SectionTitle index="02" label="Innovation tracks" title="CHOOSE YOUR" accent="DOMAIN."/>
      <div className="tracks-layout">
        <div className="track-list">
          {tracks.map(([number, title, description, color], index) => (
            <button className={active === index ? "track-row active" : "track-row"} type="button" key={number} onClick={() => setActive(index)} onMouseEnter={() => setActive(index)}>
              <span>{number}</span>
              <strong>{title.split("\n").map((line) => <i key={line}>{line}<br/></i>)}</strong>
              <b style={{ background: color }} />
            </button>
          ))}
        </div>
        <motion.div className="track-detail" key={active} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <p>TRACK / {tracks[active][0]}</p>
          <div className="track-figure" style={{ "--track-color": tracks[active][3] }}>
            <span/><span/><span/><span/>
          </div>
          <h3>{tracks[active][1].replace("\n", " ")}</h3>
          <p>{tracks[active][2]}</p>
          <a className="track-link" href={eventData.problemStatementsLink} target="_blank" rel="noreferrer">View problem statements <ExternalLink size={14}/></a>
        </motion.div>
      </div>
      <a className="open-track" href={eventData.registrationLink} target="_blank" rel="noreferrer" aria-label="Register now for ACM CodeNite 2027">
        <span>OPEN INNOVATION</span><strong>NO LIMITS. JUST BUILD.</strong><b>→</b>
      </a>
    </section>
  );
}

function Timeline() {
  return (
    <section id="timeline" className="timeline">
      <SectionTitle index="03" label="The journey" title="TWO ROUNDS." accent="ONE MISSION."/>
      <div className="timeline-grid">
        <article>
          <div className="stage-number">01</div>
          <p>REMOTE / 14 DEC — 03 JAN</p>
          <h3>Online screening</h3>
          <ol>
            {["Register on Unstop", "Choose a problem", "Prepare official PPT", "Submit the proposal", "Qualify among top 50"].map((item, i) => <li key={item}><span>{i + 1}</span>{item}</li>)}
          </ol>
        </article>
        <div className="timeline-connector"><span/><i/><span/></div>
        <article>
          <div className="stage-number">02</div>
          <p>ON-SITE / 17 JAN / 09:00—21:00</p>
          <h3>Grand finale</h3>
          <ol>
            {["12-hour development", "Prototype implementation", "Mentorship", "Final demonstration"].map((item, i) => <li key={item}><span>{i + 1}</span>{item}</li>)}
          </ol>
          <a className="venue" href="https://maps.google.com/?q=Madhav+Institute+of+Technology+and+Science+Gwalior" target="_blank" rel="noreferrer"><MapPin/> MITS GWALIOR</a>
        </article>
      </div>
    </section>
  );
}

function Participation() {
  const steps = [
    ["01", "Assemble", "Build a team of 3–4 eligible students."],
    ["02", "Register", "Complete registration on Unstop."],
    ["03", "Frame", "Choose or define a real-world problem."],
    ["04", "Submit", "Prepare and submit the official PPT."],
    ["05", "Build", "Top 50 teams develop at the finale."],
  ];
  return (
    <section className="participation">
      <SectionTitle index="04" label="Participation" title="HOW TO" accent="ENTER."/>
      <div className="participation-grid">
        {steps.map(([number, title, text], index) => (
          <motion.article key={number} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.45, delay: index * 0.05 }}>
            <span>{number}</span><h3>{title}</h3><p>{text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Submission() {
  return (
    <section id="submission" className="submission">
      <div className="submission-copy">
        <SectionTitle index="05" label="PPT submission" title="MAKE THE IDEA" accent="DEFENSIBLE."/>
        <p>Every team presents a clear problem, a practical solution and a credible path to implementation.</p>
        <div className="submission-actions">
          <a className="button button-primary" href={eventData.pptLink} target="_blank" rel="noreferrer"><FileText/> View official template</a>
          <a className="button button-secondary" href={eventData.registrationLink} target="_blank" rel="noreferrer">Submit on Unstop <ExternalLink/></a>
        </div>
      </div>
      <div className="submission-spec">
        {eventData.pptRequirements.map((item, index) => (
          <motion.div key={item.title} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}>
            <span>{item.idx}</span><div><strong>{item.title}</strong><p>{item.detail}</p></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Judging() {
  return (
    <section className="judging">
      <SectionTitle index="06" label="Judging" title="CODE ISN'T" accent="ENOUGH."/>
      <div className="judging-grid">
        {judging.map(([number, title, text]) => (
          <motion.article key={number} whileHover={{ y: -5 }}>
            <span>{number}</span><h3>{title}</h3><p>{text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Prizes() {
  return (
    <section id="prizes" className="prizes">
      <div className="prize-main">
        <p>07 / PRIZES & PERKS</p>
        <h2>₹50,000<span>+</span></h2>
        <strong>TOTAL PRIZE POOL</strong>
      </div>
      <div className="prize-side">
        <Trophy/>
        <p>Cash prizes up to <strong>₹15,000</strong> for winning teams.</p>
        <ul>{eventData.prizesExtras.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
    </section>
  );
}

function Rules() {
  const [open, setOpen] = useState(0);
  return (
    <section id="rules" className="rules">
      <SectionTitle index="08" label="Rules & eligibility" title="PLAY TO" accent="BUILD."/>
      <div className="rules-layout">
        <aside>
          <p>ELIGIBILITY</p>
          {eventData.eligibility.map((item) => <div key={item}><span>✓</span>{item}</div>)}
        </aside>
        <div className="rules-list">
          {eventData.rules.map((rule, index) => (
            <div className={open === index ? "rule open" : "rule"} key={rule}>
              <button type="button" onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index}>
                <span>{String(index + 1).padStart(2, "0")}</span><b>{rule}</b><ChevronDown/>
              </button>
              <AnimatePresence initial={false}>
                {open === index && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>Official participant requirement. Organizer and judge decisions remain final.</motion.p>}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="faq">
      <SectionTitle index="09" label="FAQ" title="CLEAR" accent="ANSWERS."/>
      <div className="faq-list">
        {eventData.faq.map((item, index) => (
          <div className={open === index ? "faq-item open" : "faq-item"} key={item.question}>
            <button type="button" onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index}>
              <span>{String(index + 1).padStart(2, "0")}</span><strong>{item.question}</strong><ChevronDown/>
            </button>
            <AnimatePresence initial={false}>
              {open === index && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>{item.answer}</motion.p>}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="final-grid"/>
      <p>17 JANUARY 2027 / MITS GWALIOR</p>
      <h2>THE NEXT<br/><span>BIG BUILD</span><br/>STARTS HERE.</h2>
      <a className="button button-primary" href={eventData.registrationLink} target="_blank" rel="noreferrer">Register your team <ArrowRight/></a>
    </section>
  );
}

function Footer({ onOpenDeveloper }) {
  return (
    <footer>
      <a href="#hero" className="footer-brand"><img src={acmLogo} alt="MITS ACM Student Chapter" /><strong>CODENITE 2027</strong></a>
      <button className="developer-button" type="button" onClick={onOpenDeveloper}>
        Developed by <strong>Aditya Ahamana</strong> <ExternalLink size={13}/>
      </button>
      <a href="#hero" className="footer-top">Back to top <ArrowRight/></a>
    </footer>
  );
}

function DeveloperModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
          <motion.div
            className="developer-modal-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) onClose();
            }}
          >
            <motion.section
              className="developer-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="developer-name"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="developer-modal-kicker">
                <span><b>&lt;/&gt;</b> OFFICIAL PORTAL DEVELOPER</span>
                <button type="button" onClick={onClose} aria-label="Close developer profile"><X size={18}/></button>
              </div>
              <div className="developer-modal-content">
                <img className="developer-photo" src="/aditya-ahamana.jpg" alt="Aditya Ahamana" />
                <div className="developer-heading">
                  <h2 id="developer-name">Aditya Ahamana</h2>
                  <span>DEV</span>
                </div>
                <p className="developer-role">Full Stack Web Developer</p>
                <p className="developer-lead">ACM CodeNite 2027 • Web Experience</p>
                <p className="developer-bio">Built and maintained the ACM CodeNite 2027 web experience.</p>
                <div className="developer-links">
                  <a href="https://linkedin.com/in/adityaahamana" target="_blank" rel="noreferrer">LinkedIn Profile <ExternalLink size={13}/></a>
                  <a href="https://github.com/adityaahamana18" target="_blank" rel="noreferrer">GitHub Profile <ExternalLink size={13}/></a>
                </div>
                <a className="developer-email" href="mailto:adityaahamana18@gmail.com"><Mail size={15}/> adityaahamana18@gmail.com</a>
                <div className="developer-modal-footer"><span>Built for <b>ACM CodeNite 2027</b></span><span>CODENITE • 2027</span></div>
              </div>
            </motion.section>
          </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [developerOpen, setDeveloperOpen] = useState(false);
  const finishLoading = useCallback(() => {
    document.body.classList.remove("loader-active");
    setLoading(false);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const hash = window.location.hash;
        if (hash) {
          const target = document.querySelector(hash);
          target?.scrollIntoView({ behavior: "auto", block: "start" });
        }
      });
    });
  }, []);
  useEffect(() => {
    document.body.classList.add("loader-active");
    document.getElementById("initial-loader")?.remove();
    return () => document.body.classList.remove("loader-active");
  }, []);
  useEffect(() => {
    if (loading) return undefined;
    const magneticHandlers = [];
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".section-heading").forEach((heading) => {
        gsap.from(heading, { y: 35, opacity: 0, duration: 0.65, ease: "power3.out", scrollTrigger: { trigger: heading, start: "top 82%" } });
      });
      gsap.utils.toArray("main > section").forEach((section) => {
        gsap.fromTo(section, { "--section-wipe": 1 }, {
          "--section-wipe": 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 88%", once: true }
        });
      });
      gsap.to(".ambient-grid", {
        backgroundPosition: "56px 112px",
        ease: "none",
        scrollTrigger: { trigger: ".site", start: "top top", end: "bottom bottom", scrub: 1.2 }
      });
      gsap.to(".ambient-circuit", {
        yPercent: 8,
        opacity: 0.42,
        ease: "none",
        scrollTrigger: { trigger: ".site", start: "top top", end: "bottom bottom", scrub: 1.5 }
      });
      gsap.utils.toArray(".track-row").forEach((row, index) => {
        gsap.from(row, { y: 28, opacity: 0, duration: 0.45, delay: index * 0.035, scrollTrigger: { trigger: ".tracks-layout", start: "top 82%" } });
      });
      gsap.utils.toArray(".timeline-grid article").forEach((article, index) => {
        gsap.from(article, { y: 45, opacity: 0, duration: 0.7, ease: "power3.out", delay: index * 0.12, scrollTrigger: { trigger: ".timeline-grid", start: "top 78%" } });
      });
      gsap.from(".timeline-connector i", { scaleX: 0, transformOrigin: "left", duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".timeline-grid", start: "top 78%" } });
      gsap.utils.toArray(".participation-grid article").forEach((step, index) => {
        gsap.from(step, { y: 30, opacity: 0, duration: 0.5, delay: index * 0.07, scrollTrigger: { trigger: ".participation-grid", start: "top 82%" } });
      });
      gsap.utils.toArray(".submission-spec > div").forEach((row, index) => {
        gsap.from(row, { x: 24, opacity: 0, duration: 0.45, delay: index * 0.06, scrollTrigger: { trigger: ".submission-spec", start: "top 82%" } });
      });
      gsap.utils.toArray(".judging-grid article").forEach((card, index) => {
        gsap.from(card, { y: 30, opacity: 0, duration: 0.5, delay: index * 0.06, scrollTrigger: { trigger: ".judging-grid", start: "top 82%" } });
      });
      gsap.from(".prize-main h2", { y: 70, opacity: 0, scale: 0.94, duration: 0.85, ease: "power4.out", scrollTrigger: { trigger: ".prizes", start: "top 68%" } });
      gsap.from(".prize-side li", { x: 24, opacity: 0, stagger: 0.06, duration: 0.45, scrollTrigger: { trigger: ".prize-side", start: "top 82%" } });
      gsap.utils.toArray(".faq-item").forEach((item, index) => {
        gsap.from(item, { y: 18, opacity: 0, duration: 0.45, delay: index * 0.05, scrollTrigger: { trigger: ".faq-list", start: "top 82%" } });
      });
      gsap.from(".final-cta h2", { y: 55, opacity: 0, duration: 0.85, ease: "power4.out", scrollTrigger: { trigger: ".final-cta", start: "top 72%" } });
      gsap.from("footer", { y: 20, opacity: 0, duration: 0.5, scrollTrigger: { trigger: "footer", start: "top 92%" } });
    });
    if (window.matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll(".button-primary, .nav-cta").forEach((button) => {
        const move = (event) => {
          const rect = button.getBoundingClientRect();
          gsap.to(button, {
            x: (event.clientX - rect.left - rect.width / 2) * 0.1,
            y: (event.clientY - rect.top - rect.height / 2) * 0.1,
            duration: 0.25,
            ease: "power2.out",
          });
        };
        const reset = () => gsap.to(button, { x: 0, y: 0, duration: 0.35, ease: "power3.out" });
        button.addEventListener("pointermove", move);
        button.addEventListener("pointerleave", reset);
        magneticHandlers.push([button, move, reset]);
      });
    }
    return () => {
      magneticHandlers.forEach(([button, move, reset]) => {
        button.removeEventListener("pointermove", move);
        button.removeEventListener("pointerleave", reset);
      });
      ctx.revert();
    };
  }, [loading]);
  return (
    <MotionConfig reducedMotion="user">
      <div className="site">
        {loading && <Preloader onComplete={finishLoading} />}
        <div className={`homepage-shell ${loading ? "homepage-hidden" : "homepage-ready"}`} aria-hidden={loading}>
          <CinematicBackground/>
          <IncursionRail/>
          <MouseLighting/><Progress/><Navbar onOpenDeveloper={() => setDeveloperOpen(true)}/>
          <main>
            <Hero key={loading ? "hero-loading" : "hero-ready"} ready={!loading}/><About/><Stats/><Tracks/><Timeline/><Participation/><Submission/><Judging/><Prizes/><Rules/><FAQ/><FinalCTA/>
          </main>
          <Footer onOpenDeveloper={() => setDeveloperOpen(true)}/>
        </div>
        <DeveloperModal open={developerOpen} onClose={() => setDeveloperOpen(false)} />
      </div>
    </MotionConfig>
  );
}
