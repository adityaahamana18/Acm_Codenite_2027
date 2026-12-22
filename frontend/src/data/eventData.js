export const eventData = {
  brand: "ACM / CODE NITE 2027",
  name: "ACM CodeNite 2027",
  heroLabel: "NATIONAL LEVEL SOFTWARE DEVELOPMENT HACKATHON",
  tagline: "12 HOURS. ONE ARENA. LIMITLESS POSSIBILITIES.",
  organizer: "ACM Student Chapter, MITS-DU Gwalior",
  date: "17 JANUARY 2027",
  venue: "MITS GWALIOR",
  prizePool: "₹50,000+",
  teamSize: "03–04",
  topTeams: 50,
  duration: "12 HOURS",
  deadline: "03 JANUARY 2027 | 11:59 PM IST",
  registrationLink: "https://unstop.com/o/4UsLu01?lb=usefssPD&utm_medium=Share&utm_source=WhatsApp&utm_campaign=Btec2jad1755",
  pptLink: "https://docs.google.com/presentation/d/1fDvSrjqYB0So0VaSbYs6swlQIc3uB3kH/edit?usp=sharing",
  problemStatementsLink: "https://drive.google.com/file/d/1izEMtS8mRDC-OtPeK-PLgtH2wuOJe_i_/view?usp=sharing",

  navLinks: [
    { label: "01 // ARENA", href: "#hero" },
    { label: "02 // ABOUT", href: "#about" },
    { label: "03 // TRACKS", href: "#tracks" },
    { label: "04 // JOURNEY", href: "#timeline" },
    { label: "05 // PRIZES", href: "#prizes" },
    { label: "06 // RULES", href: "#rules" },
  ],

  introPillars: [
    { code: "SYS.01", label: "National-level software development hackathon" },
    { code: "SYS.02", label: "Online PPT screening round" },
    { code: "SYS.03", label: "Top 50 finalist teams selected" },
    { code: "SYS.04", label: "Offline 12-hour development finale at MITS Gwalior" },
    { code: "SYS.05", label: "Live mentorship and working prototype demonstration" },
  ],

  stats: [
    { num: 12, prefix: "", suffix: "HOURS", label: "NON-STOP DEVELOPMENT", coord: "T+12:00:00" },
    { num: 50, prefix: "₹", suffix: "K+", label: "TOTAL PRIZE POOL", coord: "BOUNTY.POOL" },
    { num: 50, prefix: "TOP ", suffix: "", label: "FINALIST TEAMS", coord: "QUALIFIERS" },
    { num: null, display: "03–04", suffix: "DEVS", label: "TEAM MEMBERS", coord: "SQUAD.SIZE" },
  ],

  tracks: [
    {
      id: "01",
      code: "TRK_AGRI",
      title: "AGRICULTURE & FOOD",
      desc: "Software systems for precision farming, supply chain transparency, food quality assurance, and market access.",
      accent: "#DFFF00",
      tags: ["AgriTech", "Supply Chain", "IoT / Data"],
    },
    {
      id: "02",
      code: "TRK_CYBER",
      title: "AI, CYBERSECURITY & DIGITAL TRUST",
      desc: "Reliable AI pipelines, threat detection, cryptographic verification, data security, and digital privacy infrastructure.",
      accent: "#4263FF",
      tags: ["AI Systems", "Zero Trust", "Privacy"],
    },
    {
      id: "03",
      code: "TRK_URBAN",
      title: "SMART CITIES, MOBILITY & RETAIL",
      desc: "Intelligent transit routing, urban logistics optimization, civic infrastructure, and next-gen retail platforms.",
      accent: "#F4F2EA",
      tags: ["Mobility", "Logistics", "Civic Tech"],
    },
    {
      id: "04",
      code: "TRK_MSME",
      title: "MSME, MANUFACTURING & FINANCE",
      desc: "Digital tooling for small enterprises, automated manufacturing workflows, compliance, and financial inclusion.",
      accent: "#DFFF00",
      tags: ["FinTech", "Industry 4.0", "ERP"],
    },
    {
      id: "05",
      code: "TRK_HEALTH",
      title: "HEALTH, COMMUNITY & LIVELIHOODS",
      desc: "Accessible healthcare software, assisted elderly care, community resilience, and local livelihood enablement.",
      accent: "#4263FF",
      tags: ["HealthTech", "Accessibility", "Impact"],
    },
  ],

  stages: [
    {
      stage: "STAGE 01",
      title: "ONLINE SCREENING",
      window: "14 DECEMBER 2026 – 03 JANUARY 2027",
      mode: "REMOTE // PPT EVALUATION",
      accent: "#DFFF00",
      steps: [
        "Team registration on Unstop",
        "Choose an organiser-provided or self-defined problem",
        "Prepare the official PPT",
        "Submit through Unstop",
        "Top 50 teams qualify",
      ],
    },
    {
      stage: "STAGE 02",
      title: "OFFLINE GRAND FINALE",
      window: "17 JANUARY 2027 | 09:00 AM – 09:00 PM",
      mode: "MITS GWALIOR // ON-SITE",
      accent: "#4263FF",
      steps: [
        "12-hour software development",
        "Prototype implementation",
        "Mentorship from industry & technical experts",
        "Final project demonstration before jury",
      ],
    },
  ],

  pptRequirements: [
    { idx: "01", title: "Problem statement", detail: "Clear definition of the real-world bottleneck being solved." },
    { idx: "02", title: "Proposed solution", detail: "Core software approach, differentiation, and user flow." },
    { idx: "03", title: "Technology stack", detail: "Frameworks, languages, APIs, and infrastructure choices." },
    { idx: "04", title: "System architecture / workflow", detail: "Data flow, modular design, and component interaction." },
    { idx: "05", title: "Expected impact and use case", detail: "Practical deployment scenario and measurable value." },
  ],

  teamProfiles: [
    {
      handle: "dev_node_01",
      tag: "SYSTEMS & BACKEND",
      focus: "Architecture, APIs & data pipelines",
      accent: "#4263FF",
    },
    {
      handle: "dev_node_02",
      tag: "INTERFACE & UX",
      focus: "Client engineering & interaction flow",
      accent: "#DFFF00",
    },
    {
      handle: "dev_node_03",
      tag: "APPLIED AI & LOGIC",
      focus: "Core algorithms, models & integration",
      accent: "#F4F2EA",
    },
    {
      handle: "dev_node_04",
      tag: "PRODUCT & DEPLOY",
      focus: "Testing, pitch clarity & shipping",
      accent: "#4263FF",
    },
  ],

  judgingParams: [
    { code: "EVAL_01", title: "Innovation and creativity", desc: "Originality of concept and technical problem framing.", weight: 95, accent: "#DFFF00" },
    { code: "EVAL_02", title: "Technical implementation", desc: "Code quality, engineering depth, and working prototype.", weight: 96, accent: "#4263FF" },
    { code: "EVAL_03", title: "Practical applicability", desc: "Real-world viability and deployment readiness.", weight: 90, accent: "#F4F2EA" },
    { code: "EVAL_04", title: "User experience", desc: "Interface clarity, responsiveness, and usability.", weight: 88, accent: "#DFFF00" },
    { code: "EVAL_05", title: "Team contribution", desc: "Collaborative execution and individual ownership.", weight: 86, accent: "#4263FF" },
    { code: "EVAL_06", title: "PPT clarity and feasibility", desc: "Structured architecture, scope, and presentation rigor.", weight: 92, accent: "#F4F2EA" },
  ],

  prizesExtras: [
    "Cash prizes up to ₹15,000 for winning teams",
    "Participation certificates for all participants",
    "Winner recognition & showcase",
    "Food and refreshments throughout the event",
    "Networking opportunities with mentors & judges",
  ],

  eligibility: [
    "Open to undergraduate and postgraduate students from recognised institutions in India.",
    "Teams must contain 3–4 eligible students.",
    "Every participant must register on Unstop.",
    "A participant may belong to only one team.",
  ],

  faq: [
    {
      question: "Who can participate in ACM CodeNite 2027?",
      answer: "Undergraduate and postgraduate students from recognised institutions across India may participate in teams of 3–4 members.",
    },
    {
      question: "How do teams register?",
      answer: "All participants must register on Unstop. One team per participant is allowed, and teams should follow the official submission process.",
    },
    {
      question: "What happens after PPT submission?",
      answer: "Registered teams submit through the online screening round. The top 50 teams qualify for the offline 12-hour grand finale at MITS Gwalior.",
    },
    {
      question: "What should the PPT include?",
      answer: "Include the problem statement, proposed solution, technology stack, system architecture or workflow, and expected impact and use case.",
    },
    {
      question: "What is the prize pool?",
      answer: "The total prize pool is ₹50,000+, with cash prizes up to ₹15,000 for winning teams.",
    },
  ],

  rules: [
    "Team size 3–4 members per team.",
    "All participants must register on Unstop.",
    "One team per participant — no multiple team memberships.",
    "No late submissions will be accepted.",
    "Follow the official PPT format for Stage 01 screening.",
    "No plagiarism or unauthorised third-party work.",
    "Carry valid college ID or government-issued ID.",
    "Bring personal laptops and required equipment.",
    "Internet and basic infrastructure will be provided.",
    "Maintain discipline and fair participation.",
    "Teams are responsible for damage to venue property.",
    "Organiser and judges' decisions are final.",
  ],

  socials: [
    { label: "Website", href: "" },
    { label: "GitHub", href: "" },
    { label: "LinkedIn", href: "" },
    { label: "Instagram", href: "" },
  ],
};
