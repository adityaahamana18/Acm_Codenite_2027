import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ShieldAlert, FileCheck2, MapPin } from "lucide-react";
import { eventData } from "../data/eventData";

const RULE_GROUPS = [
  {
    id: "eligibility",
    title: "TEAM & REGISTRATION RULES",
    subtitle: "Squad size, Unstop registration & membership",
    color: "#FFD600",
    Icon: ShieldAlert,
    items: eventData.rules.slice(0, 4),
  },
  {
    id: "submissions",
    title: "SUBMISSIONS & FAIR PLAY",
    subtitle: "Deadlines, originality & jury authority",
    color: "#0066FF",
    Icon: FileCheck2,
    items: eventData.rules.slice(4, 8),
  },
  {
    id: "onsite",
    title: "ON-SITE & VENUE GUIDELINES",
    subtitle: "IDs, equipment, internet & campus conduct",
    color: "#E8001D",
    Icon: MapPin,
    items: eventData.rules.slice(8),
  },
];

export default function Rules() {
  const [openGroups, setOpenGroups] = useState(["eligibility"]);

  const toggleGroup = (id) => {
    setOpenGroups((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allOpen = openGroups.length === RULE_GROUPS.length;

  return (
    <section id="rules" className="paper-white py-24 px-4 relative overflow-hidden text-[#111]">
      <div className="absolute top-0 left-0 w-full h-3 bg-[#111]" />
      <div className="absolute bottom-0 left-0 w-full h-3 bg-[#111]" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div
              className="inline-block px-4 py-1 bg-[#111] text-[#FFD600] font-mono text-xs tracking-widest mb-4"
              style={{ boxShadow: "4px 4px 0 #0066FF" }}
            >
              CODE OF CONDUCT
            </div>
            <h2
              className="font-bangers text-5xl md:text-7xl leading-none text-[#111]"
              style={{ fontFamily: "Bangers, cursive", letterSpacing: "0.04em" }}
            >
              KNOW THE RULES. <span style={{ color: "#0066FF" }}>PLAY FAIR.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setOpenGroups(allOpen ? [] : RULE_GROUPS.map((g) => g.id))}
            className="btn-comic btn-yellow text-sm py-2.5 px-5 self-start md:self-auto"
          >
            {allOpen ? "COLLAPSE ALL" : "EXPAND ALL PANELS"}
          </button>
        </div>

        {/* Comic Accordion Panels */}
        <div className="space-y-5">
          {RULE_GROUPS.map((group, gi) => {
            const isOpen = openGroups.includes(group.id);
            const IconComp = group.Icon;

            return (
              <div
                key={group.id}
                className="comic-border bg-white overflow-hidden transition-all"
                style={{ boxShadow: isOpen ? `8px 8px 0 ${group.color}` : "5px 5px 0 #111" }}
              >
                <button
                  type="button"
                  onClick={() => toggleGroup(group.id)}
                  aria-expanded={isOpen}
                  className="w-full p-5 md:p-6 flex items-center justify-between gap-4 text-left hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 flex-shrink-0 flex items-center justify-center border-2 border-[#111]"
                      style={{ background: group.color }}
                    >
                      <IconComp
                        size={22}
                        className={group.color === "#FFD600" ? "text-[#111]" : "text-white"}
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-gray-500">
                          SECTION 0{gi + 1}
                        </span>
                        <span className="font-mono text-xs px-2 py-0.5 bg-[#111] text-white">
                          {group.items.length} RULES
                        </span>
                      </div>
                      <h3
                        className="font-bangers text-2xl md:text-3xl text-[#111] mt-0.5"
                        style={{ fontFamily: "Bangers, cursive", letterSpacing: "0.04em" }}
                      >
                        {group.title}
                      </h3>
                      <p className="font-mono text-xs text-gray-600 hidden sm:block">{group.subtitle}</p>
                    </div>
                  </div>

                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="w-10 h-10 border-2 border-[#111] bg-[#FFD600] flex items-center justify-center flex-shrink-0"
                  >
                    <ChevronDown size={20} className="text-[#111]" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden border-t-3 border-[#111]"
                      style={{ borderTop: "3px solid #111", background: "#0A0A0F", color: "#F5F0E8" }}
                    >
                      <div className="p-5 md:p-7 grid sm:grid-cols-2 gap-3.5">
                        {group.items.map((rule, ri) => (
                          <div
                            key={ri}
                            className="flex items-start gap-3 p-3.5 border border-gray-800"
                            style={{ background: "rgba(255,255,255,0.03)" }}
                          >
                            <span
                              className="w-6 h-6 flex-shrink-0 flex items-center justify-center font-mono text-xs font-bold border"
                              style={{ borderColor: group.color, color: group.color }}
                            >
                              {ri + 1}
                            </span>
                            <span className="text-sm text-gray-200 leading-relaxed">{rule}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
