import { eventData } from "../data/eventData";

const FOOTER_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Tracks", href: "#tracks" },
  { label: "Timeline", href: "#timeline" },
  { label: "Prizes", href: "#prizes" },
  { label: "Rules", href: "#rules" },
];

export default function Footer() {
  const configuredSocials = (eventData.socials || []).filter((s) => s.href && s.href.trim() !== "");

  return (
    <footer className="bg-[#050508] text-[#F5F0E8] border-t-4 border-[#FFD600] py-14 px-4 relative overflow-hidden">
      <div className="halftone absolute inset-0 opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-10 border-b border-gray-800">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-11 h-11 bg-[#FFD600] border-2 border-[#111] flex items-center justify-center font-bangers text-[#111] text-xl"
                style={{ fontFamily: "Bangers, cursive", boxShadow: "3px 3px 0 #E8001D" }}
              >
                ACM
              </div>
              <div className="font-bangers text-3xl tracking-wider text-white" style={{ fontFamily: "Bangers, cursive" }}>
                ACM CODE<span style={{ color: "#FFD600" }}>NITE</span> 2027
              </div>
            </div>
            <p className="font-mono text-xs text-gray-400">
              Organized by {eventData.organizer}.
            </p>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 items-center">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-xs uppercase tracking-widest text-gray-300 hover:text-[#FFD600] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={eventData.registrationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bangers text-base px-4 py-1.5 bg-[#E8001D] text-white border-2 border-[#111] hover:bg-[#FFD600] hover:text-[#111] transition-colors"
              style={{ fontFamily: "Bangers, cursive", boxShadow: "3px 3px 0 #111" }}
            >
              Register
            </a>
          </nav>
        </div>

        {/* Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-mono text-xs text-gray-500 text-center sm:text-left">
            &copy; 2027 ACM Student Chapter, MITS-DU Gwalior. All rights reserved.
          </p>

          {configuredSocials.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {configuredSocials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs px-3 py-1 border border-gray-700 text-gray-300 hover:border-[#FFD600] hover:text-[#FFD600] transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
