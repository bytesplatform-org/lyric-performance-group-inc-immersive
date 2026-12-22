// Home page content. Program facts come from the curriculum blueprints,
// not from the old site, which is out of date against them.

export const contact = {
  phone: "262-212-8742",
  phoneHref: "tel:+12622128742",
  email: "stevenw@lyricperformancegroupinc.com",
};

// Where Lyric works, as used in every service-area line on the site. Steven still has
// to confirm the full list of counties and cities; widen it here once he has.
export const serviceArea = "Waukesha County and the Milwaukee area";

// `mobile` is the fuller label used in the mobile menu, where there is room for it.
export const navLinks: { label: string; mobile?: string; href: string }[] = [
  { label: "About", href: "/about" },
  { label: "The Deckplate System", href: "/deckplate-system" },
  { label: "Programs", href: "/#programs" },
  { label: "Fractional Services", mobile: "Fractional Executive Services", href: "/fractional-executive-services" },
  { label: "Blog", href: "/blog" },
];

export const facts = [
  "On site, at your plant",
  "Three-hour sessions, a week apart",
  "Field assignments on your own shift",
  "Follow-ups 30 and 60 days after the program",
];

// The start-of-shift huddle from The Deckplate Leader, Session 3.
export const huddle = ["Safety", "Results", "Plan", "Problems", "Recognition"];

export type Program = {
  number: string;
  name: string;
  href: string;
  summary: string;
  audience: string;
  format: string;
  leavesWith: string;
};

export const leader: Program & { pillars: string[] } = {
  number: "01",
  name: "The Deckplate Leader",
  href: "/deckplate-leader",
  summary:
    "Turns a new supervisor into a leader who leads themselves first, then their people, then the mission.",
  audience: "New supervisors and leads",
  format: "3 sessions × 3 hours",
  leavesWith: "30-Day Action Plan",
  pillars: ["Lead yourself", "Lead people", "Lead the mission"],
};

export const programs: Program[] = [
  {
    number: "02",
    name: "The Deckplate Manager",
    href: "/deckplate-manager",
    summary:
      "For the supervisor who now owns an area’s results, leads through other leaders and trains their own relief.",
    audience: "Newly promoted managers",
    format: "6 sessions × 3 hours",
    leavesWith: "Manager Portfolio and 90-Day Plan",
  },
  {
    number: "03",
    name: "Deckplate Safety",
    href: "/deckplate-safety",
    summary:
      "Who owns what on safety at each level, how concerns move up and decisions come back down, and the meeting rhythm that keeps it going.",
    audience: "Leads, managers, safety staff and executives, together",
    format: "3 sessions × 3 hours",
    leavesWith: "Safety Cadence Plan for the site",
  },
  {
    number: "04",
    name: "Deckplate Data",
    href: "/deckplate-data",
    summary:
      "Teaches leads and managers to lead with the numbers the plant already tracks: read them, see problems coming and act.",
    audience: "A manager and the leads who report to them",
    format: "4 sessions × 3 hours, in three tiers",
    leavesWith: "Board Playbook",
  },
];

// Four NCO tools adapted for manufacturing in The Deckplate Leader. Each leads with its
// plant-floor name, the one buyers search for, and credits the Navy tool it comes from.
// After Action Review goes by the same name in both, so it has no origin label.
export const ncoTools: { name: string; navy?: string; does: string }[] = [
  {
    name: "Purpose & End State",
    navy: "Commander’s Intent",
    does: "Explain why the work matters and what success looks like, so people can make good decisions when the plan changes.",
  },
  {
    name: "Confirm-Back",
    navy: "Brief-Back",
    does: "The team repeats the plan in their own words, so the leader knows it landed and wasn’t just heard.",
  },
  {
    name: "Shift Handoff",
    navy: "Watch Turnover",
    does: "A structured pass-down of status, open issues and risks, so nothing gets lost between shifts.",
  },
  {
    name: "After Action Review",
    does: "Four questions to learn from any shift or event, without blame.",
  },
];

export const footerColumns = [
  {
    title: "Programs",
    links: [
      { label: "The Deckplate Leader", href: "/deckplate-leader" },
      { label: "The Deckplate Manager", href: "/deckplate-manager" },
      { label: "Deckplate Safety", href: "/deckplate-safety" },
      { label: "Deckplate Data", href: "/deckplate-data" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "What is The Deckplate System?", href: "/deckplate-system" },
      { label: "Fractional Executive Services", href: "/fractional-executive-services" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Accessibility Statement", href: "/accessibility-statement" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

/* ------------------------------------------------------------ inner pages */

// About page: Steven's full bio.
export const bio = [
  "Steven Wieske is the Managing Principal of Lyric Performance Group, a veteran-owned firm in Pewaukee, Wisconsin, serving industrial and manufacturing organizations. A former Plant Manager and Director of Operations with more than 20 years of executive and operations leadership experience, Steven helps companies improve safety, productivity, profitability, and sustainable growth through frontline leadership training, fractional executive leadership and practical operational guidance.",
  "His experience spans continuous-process manufacturing, aviation, industrial fabrication, construction products, and flexible packaging. He has led multi-site operations and developed high-functioning leadership teams.",
  "Steven’s work has produced measurable results, including shorter order and value-stream cycle times, production schedule attainment at industry-leading levels, significant savings and higher gross margins. He has managed the scaling of several organizations in different industry sectors.",
  "Before founding Lyric Performance Group, Steven held leadership positions in manufacturing companies producing aviation components, machined parts, industrial processing and metal fabrication. He is a U.S. Navy veteran who deployed three times aboard guided-missile cruisers, and that service shaped the operational discipline, accountability, servant leadership, and people-development principles that guide his work today.",
  "Steven partners with business and leadership teams at manufacturers across southeast Wisconsin to strengthen systems, close performance gaps, and turn strategy into action.",
];

export const roles = ["Director of Operations", "Plant Manager", "Operations Manager", "Multi-Site Operations Leader"];

export const industries = [
  "Continuous-process manufacturing",
  "Aviation",
  "Industrial fabrication",
  "Construction products",
  "Flexible packaging",
];

// The Deckplate System page: who each program is for and what they leave with, its focus
// in a few words, and its session format (from the program data above).
export const foundations = [
  {
    name: "The Deckplate Leader",
    href: "/deckplate-leader",
    focus: "Leading people and crews on the floor",
    format: leader.format,
    text: "For new and developing supervisors and leads, including people just promoted from the floor. They learn to lead themselves, then their people, then the mission, and leave with a 30-Day Action Plan.",
    image: "/images/programs/leader-coach.jpg",
    alt: "A supervisor going over paperwork with a team member in a plant aisle",
  },
  {
    name: "The Deckplate Manager",
    href: "/deckplate-manager",
    focus: "Managing teams, priorities, and processes",
    format: programs[0].format,
    text: "For leads and supervisors newly promoted into a manager’s role. They learn to own the area’s results, lead through other leaders, make sound trade-offs and build the bench, and leave with a Manager Portfolio.",
    image: "/images/programs/manager-walk.jpg",
    alt: "A manager and a team member walking an aisle of warehouse racking together",
  },
  {
    name: "Deckplate Safety",
    href: "/deckplate-safety",
    focus: "Building safe work habits and accountability",
    format: programs[1].format,
    text: "For a mixed group from the floor to the executive team. Leaders learn who owns what on safety, how a concern reaches the person who can act and how the answer gets back. They leave with a Safety Cadence Plan.",
    image: "/images/programs/safety-briefing.jpg",
    alt: "A leader in a high-visibility vest briefing a crew in safety gear",
  },
  {
    name: "Deckplate Data",
    href: "/deckplate-data",
    focus: "Driving consistent operational results",
    format: programs[2].format,
    text: "For a manager or supervisor and the leads who report to them. They learn to read their board, see problems coming, act on what it shows and talk about the numbers without blame, and leave with a Board Playbook.",
    image: "/images/programs/performance-floor.jpg",
    alt: "A manager explaining the operation from a walkway above the production floor",
  },
];

export const interests = ["The Deckplate Leader", "The Deckplate Manager", "Deckplate Safety", "Deckplate Data", "Fractional Executive Services", "Other"];

// Fractional Executive Services: a secondary offering alongside The Deckplate System.
// The headline, summary, advantage and closing lines are the client's words from
// the old page. No prices or day counts: the old offer is out of date, so the
// page leaves terms to the conversation.
export const fractional = {
  href: "/fractional-executive-services",
  name: "Fractional Executive Services",
  summary:
    "Experienced operational leadership on a part-time basis to guide strategy, stabilize operations, and strengthen leadership teams.",
  advantage:
    "Get senior-level leadership, safety and operational expertise exactly when you need it, without the cost and commitment of a full-time hire. Fractional support plugs proven, Navy NCO-grounded leadership directly into your frontline, builds lasting capability in your teams, and scales up or down as your operation evolves.",
  does: [
    {
      title: "Guide strategy",
      text: "Set clear priorities with the leadership team and turn the plan into work the shift can actually carry out.",
      proof: "Strategic planning and organizational development",
    },
    {
      title: "Stabilize operations",
      text: "Find where the operation is losing time, safety or money, and put the standards and rhythm in place to hold it steady.",
      proof: "Operational turnarounds and lean manufacturing",
    },
    {
      title: "Strengthen leadership teams",
      text: "Coach the leaders you already have, so the capability stays in your business after the engagement ends.",
      proof: "He has developed high-functioning leadership teams",
    },
  ],
  principles: [
    {
      name: "Discipline",
      text: "Clear standards, a steady rhythm of meetings and follow-through, and problems raised early instead of worked around.",
    },
    {
      name: "Accountability",
      text: "Every commitment has an owner and a date, and leaders hold themselves to the standard first.",
    },
    {
      name: "Execution",
      text: "The plan isn’t done when it’s agreed. It’s done when it shows up on the floor, shift after shift.",
    },
  ],
  results: [
    "Shorter order and value-stream cycle times",
    "Production schedule attainment at industry-leading levels",
    "Significant savings",
    "Higher gross margins",
  ],
};
