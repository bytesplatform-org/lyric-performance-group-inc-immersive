// Home page content. Program facts come from the curriculum blueprints,
// not from the old site, which is out of date against them.

export const contact = {
  phone: "262-212-8742",
  phoneHref: "tel:+12622128742",
  email: "stevenw@lyricperformancegroupinc.com",
};

export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Frontline 360", href: "/frontline-360" },
  { label: "Programs", href: "/#programs" },
  { label: "Blog", href: "/blog" },
];

export const facts = [
  "On site, at your plant",
  "Three-hour sessions, a week apart",
  "Field assignments on your own shift",
  "Follow-ups 30 and 60 days after the program",
];

// The start-of-shift huddle from Frontline Leader, Session 3.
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
  name: "Frontline Leader",
  href: "/frontline-leader",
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
    name: "Frontline Manager",
    href: "/frontline-manager",
    summary:
      "For the supervisor who now owns an area’s results, leads through other leaders and trains their own relief.",
    audience: "Newly promoted managers",
    format: "6 sessions × 3 hours",
    leavesWith: "Manager Portfolio and 90-Day Plan",
  },
  {
    number: "03",
    name: "Frontline Safety",
    href: "/frontline-safety",
    summary:
      "Who owns what on safety at each level, how concerns move up and decisions come back down, and the meeting rhythm that keeps it going.",
    audience: "Leads, managers, safety staff and executives, together",
    format: "3 sessions × 3 hours",
    leavesWith: "Safety Cadence Plan for the site",
  },
  {
    number: "04",
    name: "Frontline Performance",
    href: "/frontline-performance",
    summary:
      "Teaches leads and managers to lead with the numbers the plant already tracks: read them, see problems coming and act.",
    audience: "A manager and the leads who report to them",
    format: "4 sessions × 3 hours, in three tiers",
    leavesWith: "Board Playbook",
  },
];

// Four NCO tools adapted for manufacturing in Frontline Leader. Each keeps its
// military name, paired with the plant-floor name that says what it does.
// After Action Review is already used widely outside the military, so it has none.
export const ncoTools: { name: string; civilian?: string; does: string }[] = [
  {
    name: "Commander’s Intent",
    civilian: "Purpose & End State",
    does: "Explain why the work matters and what success looks like, so people can make good decisions when the plan changes.",
  },
  {
    name: "Brief-back",
    civilian: "Confirm-Back",
    does: "The team repeats the plan in their own words, so the leader knows it landed and wasn’t just heard.",
  },
  {
    name: "Watch Turnover",
    civilian: "Shift Handoff",
    does: "A structured pass-down of status, open issues and risks, so nothing gets lost between shifts.",
  },
  {
    name: "After Action Review",
    does: "Four questions to learn from any shift or event, without blame.",
  },
];

export const posts = [
  {
    title: "The Leadership Gap Starts at the Point of Execution",
    date: "Nov 17",
    href: "/post/the-leadership-gap-starts-at-the-point-of-execution",
  },
  {
    title: "Who Is Training the Frontline Leader?",
    date: "Nov 17",
    href: "/post/who-is-training-the-frontline-leader",
  },
  {
    title:
      "Executive Coaching for the Few, Practical Leadership Support for the Many",
    date: "Nov 17",
    href: "/post/executive-coaching-for-the-fewpractical-leadership-support-for-the-many",
  },
];

export const footerColumns = [
  {
    title: "Programs",
    links: [
      { label: "Frontline Leader", href: "/frontline-leader" },
      { label: "Frontline Manager", href: "/frontline-manager" },
      { label: "Frontline Safety", href: "/frontline-safety" },
      { label: "Frontline Performance", href: "/frontline-performance" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "What is Frontline 360?", href: "/frontline-360" },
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

// Every article from the blog, newest first. Excerpts are the opening lines.
export const allPosts = [
  {
    title: "The Leadership Gap Starts at the Point of Execution",
    date: "Nov 17",
    slug: "the-leadership-gap-starts-at-the-point-of-execution",
    excerpt:
      "The point of execution is where strategy becomes daily behavior. It is where a team decides whether a standard will be followed, whether a problem will be raised, and whether a customer commitment will be met.",
  },
  {
    title: "Who Is Training the Frontline Leader?",
    date: "Nov 17",
    slug: "who-is-training-the-frontline-leader",
    excerpt:
      "Organizations invest heavily in executive development, but the people leading work every day are often left to learn by trial and error.",
  },
  {
    title: "Executive Coaching for the Few, Practical Leadership Support for the Many",
    date: "Nov 17",
    slug: "executive-coaching-for-the-fewpractical-leadership-support-for-the-many",
    excerpt:
      "Executive coaching can be valuable, but access to high-touch leadership support is often concentrated among senior leaders. Meanwhile, thousands of frontline leaders make decisions every day without comparable support.",
  },
  {
    title: "Investing in Employee Development for Manufacturing Success",
    date: "Oct 27",
    slug: "investing-in-employee-development-for-manufacturing-success",
    excerpt:
      "The key to sustained success in manufacturing lies not just in advanced machinery or innovative products, but in the people behind them.",
  },
  {
    title: "Boost Safety Standards in Industrial Manufacturing Today",
    date: "Oct 27",
    slug: "boost-safety-standards-in-industrial-manufacturing-today",
    excerpt:
      "With more complex operations and new technology on the floor, the need for robust safety standards has never been more critical.",
  },
  {
    title: "Enhancing Efficiency in Manufacturing Operations: Top Strategies",
    date: "Oct 27",
    slug: "enhancing-efficiency-in-manufacturing-operations-top-strategies",
    excerpt:
      "Manufacturing operations often face challenges that hold back productivity. Practical strategies, with examples, to help a plant run better.",
  },
].map((p) => ({ ...p, href: `/post/${p.slug}` }));

// About page: Steven's full bio, in the client's words.
export const bio = [
  "Steven Wieske is the Managing Principal of Lyric Performance Group, a Wisconsin-based operational leadership and business performance advisory firm serving industrial and manufacturing organizations. With more than 20 years of executive and operations leadership experience, Steven helps companies improve safety, productivity, profitability, and sustainable growth through fractional executive leadership and practical operational guidance.",
  "His experience spans continuous-process manufacturing, aviation, industrial fabrication, construction products, and flexible packaging. He has led multi-site operations and developed high-functioning leadership teams.",
  "Steven’s work has produced measurable results, including shorter order and value-stream cycle times, production schedule attainment at industry-leading levels, significant savings and higher gross margins. He has managed the scaling of several organizations in different industry sectors.",
  "Before founding Lyric Performance Group, Steven held leadership positions in manufacturing companies producing aviation components, machined parts, industrial processing and metal fabrication. His U.S. Navy service shaped the operational discipline, accountability, servant leadership, and people-development principles that guide his work today.",
  "Steven partners with business and leadership teams to strengthen systems, close performance gaps, and turn strategy into action.",
];

export const roles = ["Director of Operations", "Plant Manager", "Operations Manager", "Multi-Site Operations Leader"];

export const industries = [
  "Continuous-process manufacturing",
  "Aviation",
  "Industrial fabrication",
  "Construction products",
  "Flexible packaging",
];

// Business development: Leverage, Partnerships, Growth.
export const lpg = [
  { letter: "L", name: "Leverage", text: "Unlock the relationships, assets and insights you already have." },
  { letter: "P", name: "Partnerships", text: "Build strategic alliances that open new markets and opportunities." },
  { letter: "G", name: "Growth", text: "Turn opportunity into measurable, sustainable revenue." },
];

// Frontline 360 page: what each offering does, and its focus in a few words.
export const foundations = [
  {
    name: "Frontline Leader",
    href: "/frontline-leader",
    focus: "Leading people and crews on the floor",
    text: "Builds the core leadership skills supervisors need to set expectations, communicate clearly, and lead their crews with confidence.",
    image: "/images/programs/leader-coach.jpg",
    alt: "A supervisor going over paperwork with a team member in a plant aisle",
  },
  {
    name: "Frontline Manager",
    href: "/frontline-manager",
    focus: "Managing teams, priorities, and processes",
    text: "Equips managers to plan, coordinate, and support the supervisors who keep operations running day to day.",
    image: "/images/programs/manager-walk.jpg",
    alt: "A manager and a team member walking an aisle of warehouse racking together",
  },
  {
    name: "Frontline Safety",
    href: "/frontline-safety",
    focus: "Building safe work habits and accountability",
    text: "Helps frontline leaders own safety on the floor, model safe behavior, and hold the line on standards that protect their people.",
    image: "/images/programs/safety-briefing.jpg",
    alt: "A leader in a high-visibility vest briefing a crew in safety gear",
  },
  {
    name: "Frontline Performance",
    href: "/frontline-performance",
    focus: "Driving consistent operational results",
    text: "Connects leadership to results, giving frontline teams practical tools to improve execution and hit their targets consistently.",
    image: "/images/programs/performance-floor.jpg",
    alt: "A manager explaining the operation from a walkway above the production floor",
  },
];

export const interests = ["Frontline Leader", "Frontline Manager", "Frontline Safety", "Frontline Performance", "Fractional Executive Services", "Other"];

// Fractional Executive Services: a secondary offering alongside Frontline 360.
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
