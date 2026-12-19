import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { eventData } from "../data/eventData";
import { FileText, ExternalLink } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Submission() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".submission-card",
        { y: 60, opacity: 0, rotation: -2 },
        {
          y: 0, opacity: 1, rotation: 0, duration: 0.8, ease: "back.out(1.5)",
          scrollTrigger: { trigger: ".submission-card", start: "top 80%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-4 relative overflow-hidden"
      style={{ background: "#050508" }}>
      <div className="halftone-blue absolute inset-0 opacity-20" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1 border-2 border-blue-500 mb-4"
            style={{ background: "rgba(0,102,255,0.1)" }}>
            <span className="font-mono text-blue-400 text-xs tracking-widest">PPT SUBMISSION</span>
          </div>
          <h2 className="font-bangers text-5xl md:text-6xl text-white"
            style={{ fontFamily: "Bangers, cursive", letterSpacing: "0.05em" }}>
            YOUR IDEA DESERVES<br />
            <span style={{ color: "#FFD600" }}>THE SPOTLIGHT!</span>
          </h2>
        </div>

        {/* DOCUMENT CARD */}
        <div className="submission-card relative" style={{ border: "3px solid #0066FF", boxShadow: "8px 8px 0 #0066FF" }}>
          {/* DOCUMENT HEADER */}
          <div className="px-8 py-4 flex items-center gap-3" style={{ background: "#0066FF", borderBottom: "3px solid #0066FF" }}>
            <FileText size={20} className="text-white" />
            <span className="font-mono text-white text-sm font-bold tracking-wider">OFFICIAL_PPT_FORMAT.pptx</span>
            <div className="ml-auto flex gap-2">
              {["#ff5f57", "#febc2e", "#28c840"].map((c, i) => (
                <div key={i} className="w-3 h-3 rounded-full" style={{ background: c }} />
              ))}
            </div>
          </div>

          <div className="p-8" style={{ background: "#0a0a1a" }}>
            <p className="text-gray-300 mb-8 leading-relaxed">
              Every team must submit a PPT through Unstop. Your presentation must clearly cover all required sections to be considered for shortlisting.
            </p>

            {/* REQUIREMENTS */}
            <div className="grid md:grid-cols-2 gap-3 mb-8">
              {eventData.pptRequirements.map((req, i) => (
                <div key={i} className="flex items-center gap-3 p-3 border border-blue-900"
                  style={{ background: "rgba(0,102,255,0.06)" }}>
                  <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center border border-blue-500 font-mono text-xs text-blue-400">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <span className="text-gray-300 text-sm">{req}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={eventData.pptLink} target="_blank" rel="noopener noreferrer"
                className="btn-comic btn-blue flex-1 justify-center">
                <FileText size={18} /> OPEN OFFICIAL PPT FORMAT
              </a>
              <a href={eventData.registrationLink} target="_blank" rel="noopener noreferrer"
                className="btn-comic btn-yellow flex-1 justify-center">
                <ExternalLink size={18} /> SUBMIT ON UNSTOP
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
