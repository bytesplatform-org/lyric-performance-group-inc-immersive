import { leader, programs, serviceArea, type Program } from "./content";

/*
 * The four program pages, from each program's curriculum blueprint.
 * Frontline Safety copy follows that blueprint's language guardrails.
 */

export type Session = {
  title: string;
  /** the pillar or tier the session belongs to */
  tag: string;
  text: string;
  tools: string[];
  /** the work done on the floor before the next session */
  field?: { title: string; items: string[] };
};

export type Stat = { value: number; after?: string; label: string };

export type ProgramDetail = {
  program: Program;
  image: string;
  imageAlt: string;
  intro: string;
  /** who the program is for, in a sentence, under its label */
  audience: string;
  audienceLabel?: string;
  /** what the training is called in the sessions heading, e.g. "Supervisor training" */
  topic: string;
  sessionsIntro: string;
  /** the short "where we deliver it" section above the closing banner */
  area: { title: string; text: string };
  /** the line above the closing banner's heading */
  ctaKicker: string;
  stats: Stat[];
  /** short tool names for the white ribbon */
  tools: string[];
  /** big words for the gold ribbon */
  words: string[];
  sessions: Session[];
  /** the program's main take-away */
  leaves: { name: string; text: string; items: string[] };
  /** the program's calendar, from before Session 1 to the last follow-up */
  timeline: { when: string; title: string; text: string }[];
  /** a line from the blueprint */
  quote: string;
};

const byHref = (href: string) => programs.find((p) => p.href === href)!;

export const leaderDetail: ProgramDetail = {
  program: leader,
  image: "/images/programs/leader-coach.jpg",
  imageAlt: "A frontline supervisor coaching a team member on the plant floor",
  intro:
    "On-site supervisor training for new and developing supervisors and team leads, including people just promoted from the floor. They learn to lead themselves first, then their people, then the mission, where the work gets done.",
  audienceLabel: "Who this new supervisor training is for",
  audience:
    "New and developing frontline supervisors and team leads at manufacturers, machine shops and distributors, including people recently promoted from the floor.",
  topic: "Supervisor training",
  sessionsIntro:
    "Three sessions of three hours each, mostly practice. Between sessions, everyone takes the work back to the floor and tries it.",
  area: {
    title: "Frontline supervisor training near Milwaukee and Waukesha",
    text: `Lyric Performance Group delivers frontline supervisor training on site for manufacturers in ${serviceArea}. Training runs at your plant, around your shifts.`,
  },
  ctaKicker: "Bring supervisor training to your plant in Waukesha County",
  stats: [
    { value: 3, label: "Sessions of three hours, about a week apart" },
    { value: 9, label: "Contact hours, about 60% of them hands-on practice" },
    { value: 15, label: "Participants at most, each with a Leadership Partner" },
    { value: 2, label: "Follow-ups of 90 minutes, at Day 30 and Day 60" },
  ],
  tools: [
    "Trust Equation",
    "Four-Part Directive",
    "Commander’s Intent",
    "Brief-Back",
    "Behavior, Impact, Next Step",
    "Start-of-Shift Huddle",
    "Team Scoreboard",
    "Watch Turnover",
    "After Action Review",
  ],
  words: ["Lead yourself", "Lead people", "Lead the mission"],
  sessions: [
    {
      title: "Lead Yourself",
      tag: "Pillar one",
      text: "The supervisor’s new mission: moving from doing the work to leading it. Leaders set their own standard, build trust by keeping their word and write a personal leadership philosophy.",
      tools: ["Doer-to-Leader Check", "Trust Equation", "Leadership Philosophy"],
      field: {
        title: "Lead yourself on the floor",
        items: [
          "Keep a doing-versus-leading log for three shifts and change one habit",
          "Make one public promise, and keep it",
          "Share your leadership philosophy with your own manager",
        ],
      },
    },
    {
      title: "Lead People",
      tag: "Pillar two",
      text: "Clear direction, listening and feedback, accountability and the difficult conversation, practiced in a role play with the Leadership Partner.",
      tools: ["Four-Part Directive", "Commander’s Intent", "Brief-Back", "Behavior, Impact, Next Step", "Accountability Plan", "Prepare, Open, Listen, Close"],
      field: {
        title: "Lead people on the floor",
        items: [
          "Give one directive and get a brief-back",
          "Hold two feedback conversations, one positive and one corrective",
          "Have the conversation you have been avoiding",
        ],
      },
    },
    {
      title: "Lead the Mission",
      tag: "Pillar three",
      text: "Running the shift: the huddle, the scoreboard and the shift handoff (adapted from Navy Watch Turnover). The capstone case brings it together, then each leader builds a 30-Day Action Plan and the group graduates with an After Action Review.",
      tools: ["Start-of-Shift Huddle", "Team Scoreboard", "Shift Handoff (Navy Watch Turnover)", "30-Day Action Plan", "After Action Review"],
    },
  ],
  leaves: {
    name: "30-Day Action Plan",
    text: "Every participant gets three on-site sessions, a 30-Day Action Plan, and follow-ups at Day 30 and Day 60. Each leader leaves with their top three priorities turned into weekly actions, with dates and the support they need. The plan is reviewed at Day 30 and carried into both follow-ups.",
    items: ["Top three priorities as weekly actions", "Commitment Cards and a graduation commitment", "Pocket Tools for the floor", "A shift handoff (Watch Turnover) pass-down log"],
  },
  timeline: [
    { when: "Before", title: "Pre-work", text: "About 20 minutes: a 16-behavior leadership baseline and the participant’s real leadership challenge." },
    { when: "Weeks 1–3", title: "Three sessions", text: "Each opens with a Safety Share and a field report, and ends with work to try on the floor." },
    { when: "Day 30", title: "Follow-up one", text: "90 minutes: partners report on their plans, an After Action Review of the first 30 days, and leading through change." },
    { when: "Between", title: "Coaching call", text: "A 30-minute one-on-one call with the facilitator." },
    { when: "Day 60", title: "Follow-up two", text: "90 minutes: re-rate the baseline, peer coaching rounds, a refresher drill and a plan to sustain it." },
  ],
  quote: "NCOs lead where the work gets done, take care of their people, accomplish the mission and develop the next leader.",
};

export const managerDetail: ProgramDetail = {
  program: byHref("/frontline-manager"),
  image: "/images/programs/manager-walk.jpg",
  imageAlt: "A frontline manager walking the floor with the leads who report to her",
  intro:
    "On-site new manager training for leads and supervisors promoted into a manager’s role. They learn to own the area’s results, lead through other leaders, make sound trade-offs and build the people who will replace them.",
  audienceLabel: "Who this production manager development is for",
  audience:
    "Leads and supervisors newly promoted into frontline or production management at a manufacturer, leading supervisors, leads or several shifts.",
  topic: "Manager training",
  sessionsIntro:
    "Six sessions of three hours each, mostly practice. Between sessions, everyone takes the work back to the floor and tries it.",
  area: {
    title: "Manager training for manufacturers in southeast Wisconsin",
    text: `Lyric Performance Group delivers Frontline Manager on site for manufacturers in ${serviceArea}. Sessions run at your plant, around your shifts.`,
  },
  ctaKicker: "Bring manager training to your manufacturing plant",
  stats: [
    { value: 6, label: "Weekly sessions of three hours, with work in between" },
    { value: 18, label: "Contact hours, built around one case plant" },
    { value: 4, label: "Pillars, ending with Build the Bench" },
    { value: 90, after: " days", label: "Of applying the plan, with three sponsor reviews" },
  ],
  tools: [
    "Manager Role Charter",
    "Operating Plan",
    "Delegation Agreement",
    "Handoff Agreement",
    "Decision Brief",
    "Pilot Plan",
    "Bench Map",
    "Cross-Training Matrix",
    "Coach, Mentor, Sponsor",
  ],
  words: ["Lead the operation", "Lead through others", "Lead business results", "Build the bench"],
  sessions: [
    {
      title: "Step Into the Manager Role",
      tag: "Lead the Operation",
      text: "From leading the work to leading the leaders: what the manager owns, what they decide and what they stop doing.",
      tools: ["Retain, Delegate, Stop", "Decision Rights Map", "Manager Role Charter", "Bench Map"],
      field: {
        title: "Confirm your charter",
        items: ["Confirm the charter and approval limits with your sponsor", "Hand off one task you should stop doing", "Ask each lead who covers for them"],
      },
    },
    {
      title: "Plan and Review Performance",
      tag: "Lead the Operation",
      text: "Turn priorities into a plan, and run reviews that end in actions, owners and dates.",
      tools: ["Priorities and Competing Requests", "Operating Plan", "Weekly Area Review", "Cross-Training Matrix"],
      field: {
        title: "Run the rhythm",
        items: ["Run one review with the four questions", "Complete the cross-training matrix with your leads", "Confirm the plan with your sponsor"],
      },
    },
    {
      title: "Delegate and Coach",
      tag: "Lead Through Others",
      text: "Delegate outcomes, not errands, and coach without taking the work back.",
      tools: ["Delegation Agreement", "Delegation and Coaching Plan", "Coach, Mentor, Sponsor"],
      field: {
        title: "Hand it over",
        items: ["Hold the delegation conversation and the first checkpoint", "Have one coaching conversation", "Take one mentoring or sponsoring action for a bench candidate"],
      },
    },
    {
      title: "Hold Leaders Accountable",
      tag: "Lead Through Others",
      text: "Diagnose the gap, set a shared standard, hold the accountability conversation, work across functions and manage up.",
      tools: ["Gap Diagnosis", "Accountability Conversation Planner", "Handoff Agreement", "Sponsor Update"],
      field: {
        title: "Close the loop",
        items: ["Check one handoff with both teams", "Give a lead the bench expectation", "Brief your sponsor in four lines"],
      },
    },
    {
      title: "Make Trade-offs and Test Improvements",
      tag: "Lead Business Results",
      text: "Read the business impact of a decision, recommend within your authority and design a pilot before anything launches.",
      tools: ["Business Impact Comparison", "Decision Brief", "Pilot Plan", "Cost of an Empty Bench"],
      field: {
        title: "Get the green light",
        items: ["Review the brief and pilot with your sponsor: no launch without approval", "Finish the Bench Map", "Gather your worksheets for the capstone"],
      },
    },
    {
      title: "Develop Your Successors and Present Your Plan",
      tag: "Build the Bench",
      text: "Assess readiness and plan the bench. Each manager then gives a five-minute capstone briefing to their sponsor and graduates.",
      tools: ["Readiness Assessment", "Bench Plan", "Career Conversation", "Capstone Briefing", "90-Day Action Plan"],
    },
  ],
  leaves: {
    name: "Manager Portfolio",
    text: "Every participant gets six on-site sessions, a Manager Portfolio and sponsor reviews at Day 30, Day 60 and Day 90. The portfolio holds every worksheet that matters, built week by week on the manager’s own area, and a 90-Day Plan with at least one bench action.",
    items: ["Role Charter and Operating Plan", "Delegation and Coaching Plan", "Handoff Agreement", "Decision Brief and Pilot Plan", "Bench Map and Bench Plan", "Capstone briefing and 90-Day Plan"],
  },
  timeline: [
    { when: "Two weeks before", title: "Kickoff and pre-work", text: "A 30-minute sponsor kickoff, then about 45 minutes of pre-work: a baseline, the workplace challenge and three bench questions." },
    { when: "Weeks 1–6", title: "Six sessions", text: "One a week, each followed by a short check-in with the sponsor." },
    { when: "Day 30", title: "Sponsor review and coaching", text: "30 minutes with the sponsor on the portfolio, plus 60 minutes of follow-up coaching with Lyric." },
    { when: "Day 60", title: "Sponsor review", text: "30 minutes: what was applied, what happened and what will be tried next." },
    { when: "Day 90", title: "Results", text: "The manager re-rates the baseline and reports the area measure and the bench measure against where they started." },
  ],
  quote: "A manager who can’t be replaced can’t be promoted.",
};

export const safetyDetail: ProgramDetail = {
  program: byHref("/frontline-safety"),
  image: "/images/programs/safety-briefing.jpg",
  imageAlt: "A supervisor leading a safety conversation with a crew at the start of a shift",
  intro:
    "Safety leadership training for every level of the site: who owns what on safety, how a concern on the floor reaches the person who can act and how the answer gets back, and the meeting rhythm that keeps it going every shift.",
  audience:
    "Leads and supervisors, managers, the site’s safety personnel and executives, in one mixed group, ideally a vertical slice of one organization.",
  topic: "Safety leadership training",
  sessionsIntro:
    "Three sessions of three hours each, mostly practice. Between sessions, everyone takes the work back to the floor and tries it.",
  area: {
    title: "Safety leadership training on site in southeast Wisconsin",
    text: `Lyric Performance Group delivers Frontline Safety on site for manufacturers in ${serviceArea}. Every level of your site trains together, at your plant.`,
  },
  ctaKicker: "Bring safety leadership training to your plant",
  stats: [
    { value: 3, label: "Sessions of three hours, about a week apart" },
    { value: 4, label: "Levels of the site, at mixed-level tables" },
    { value: 15, label: "Participants at most, with no minimum" },
    { value: 2, label: "Follow-ups of 90 minutes with the whole group" },
  ],
  tools: [
    "Safety Ownership Card",
    "Leader’s Shadow Check",
    "Speak-Up Response",
    "Report Up Brief",
    "Escalation Triggers",
    "Intent Down Brief",
    "Close-the-Loop Log",
    "Pre-Work Brief",
    "Leading Indicator Board",
  ],
  words: ["Own it", "Communicate it", "Sustain it"],
  sessions: [
    {
      title: "Own It: Safety Leadership at Every Level",
      tag: "Own It",
      text: "Each level sorts what it owns, decides and sends up, sees how a leader’s behavior sets the real standard, and maps who owns each part of the site’s safety conversation.",
      tools: ["Safety Ownership Card", "Leader’s Shadow Check", "Ownership Map", "Speak-Up Response"],
      field: {
        title: "Own your part",
        items: [
          "Leads confirm their Ownership Card with their manager and answer one concern: thank, ask, act, report back",
          "Managers walk the floor with a lead and ask which concerns aren’t reaching them",
          "Executives ask one open safety question on the floor and report back on what they did with the answer",
        ],
      },
    },
    {
      title: "Communicate It: Up and Down the Chain",
      tag: "Communicate It",
      text: "Raising a concern so it gets acted on, sending a decision down with the reason intact, and closing the loop with the crew.",
      tools: ["Report Up Brief", "Escalation Triggers", "Intent Down Brief", "Brief-Back", "Close-the-Loop Log"],
      field: {
        title: "Send it up, bring it back",
        items: [
          "Leads send one concern up with a Report Up Brief and track it until the crew hears back",
          "Managers take one concern to leadership and bring the answer back with an Intent Down Brief",
          "Executives explain one decision with an Intent Down Brief and ask a lead to brief it back",
        ],
      },
    },
    {
      title: "Sustain It: Run the Safety Cadence",
      tag: "Sustain It",
      text: "Build the meeting rhythm for every level, practice the pre-job briefing, the work and the after action review (brief, execute, debrief), and build the site’s own Safety Cadence Plan as the capstone.",
      tools: ["Cadence Meeting Cards", "Leading Indicator Board", "Brief Triggers", "Pre-Work Brief", "Debrief and After Action Review"],
    },
  ],
  leaves: {
    name: "Safety Cadence Plan",
    text: "Every participant gets three on-site sessions and follow-ups at Day 30 and Day 60. The group builds the site’s own Safety Cadence Plan together and briefs it to the sponsor, who agrees a start date before the session ends. Each person also leaves with a 30-Day Safety Leadership Plan: one action per pillar, with dates.",
    items: [
      "An owner, a time and an agenda for every tier",
      "Shift start and shift handoff included",
      "How concerns move up and decisions come back down",
      "The site’s own list of brief triggers",
    ],
  },
  timeline: [
    { when: "Before", title: "Kickoff and pre-work", text: "A 30-minute sponsor kickoff and about 20 minutes of pre-work on how safety moves at the site today." },
    { when: "Weeks 1–3", title: "Three sessions", text: "Every level in the room together, each session opening with a two-minute Safety Share." },
    { when: "Day 30", title: "Is the cadence running?", text: "90 minutes with the sponsor: partner reports, an After Action Review and one concern traced from end to end." },
    { when: "Day 60", title: "What’s sticking", text: "90 minutes: re-rate the baseline, review the Leading Indicator Board and set a plan with owners to keep it going." },
  ],
  quote: "Nothing is closed until the crew member who raised it hears back.",
};

export const performanceDetail: ProgramDetail = {
  program: byHref("/frontline-performance"),
  image: "/images/programs/performance-floor.jpg",
  imageAlt: "A lead and a manager reviewing the shift’s numbers at a board on the plant floor",
  intro:
    "KPI training for supervisors, leads and managers, built on leading with the data the plant already has. They learn to read their board, see problems coming, act on what it shows and talk about the production metrics without blame.",
  audience: "Plant teams: a manager or supervisor with the leads who report to them, in one cohort.",
  topic: "KPI training",
  sessionsIntro:
    "Three hours each, mostly practice. Between sessions, everyone takes the work back to the floor and tries it.",
  area: {
    title: "KPI training for supervisors at Wisconsin manufacturers",
    text: `Lyric Performance Group delivers Frontline Performance on site for manufacturers in ${serviceArea}. Sessions run on your team’s own boards and data.`,
  },
  ctaKicker: "Bring KPI training to your supervisors and leads",
  stats: [
    { value: 4, label: "Core sessions of three hours, a week apart" },
    { value: 65, after: "%", label: "Of the time is practice, on the team’s own boards" },
    { value: 3, label: "Tiers, each including the one before" },
    { value: 6, label: "Habits in each leader’s Board Playbook" },
  ],
  tools: [
    "Data Health Check",
    "Run Chart",
    "“What Happens Before?”",
    "Present and Qualified",
    "Pareto and 5 Whys",
    "Tier Meetings",
    "Performance Conversation",
    "Live Board Review",
    "Board Playbook",
  ],
  words: ["Read the numbers", "See it coming", "Act on it", "Lead the conversation"],
  sessions: [
    {
      title: "Read the Numbers",
      tag: "Core",
      text: "What the board really says. Separate signal from noise with a run chart, and stop reacting to every bad hour.",
      tools: ["Data Health Check", "Signal or Noise: the Run Chart", "Trends, Targets and the Bad Hour", "Read Your Own Board"],
      field: {
        title: "Plot it, don’t chase it",
        items: ["Plot one measure every shift and react only to signals", "Note one time you would have overreacted", "Ask your team what the board tells them"],
      },
    },
    {
      title: "See It Coming",
      tag: "Core",
      text: "Move from lagging results to leading measures, and check that people are present and qualified at shift start.",
      tools: ["Lagging and Leading", "The “What Happens Before?” Method", "Present and Qualified", "Leading Indicators in Safety"],
      field: {
        title: "Track one leading indicator",
        items: ["Track a leading indicator against its result for a week", "Check present and qualified at every huddle", "Respond to safety reports as planned"],
      },
    },
    {
      title: "Act on It",
      tag: "Core",
      text: "Data people trust because it is safe to be honest, tiered meetings that end in action, problem solving at the board and handoffs that hold.",
      tools: ["Data You Can Trust", "The Tier Meeting That Ends in Action", "Pareto and 5 Whys", "Handoffs That Hold"],
      field: {
        title: "End in owners and dates",
        items: ["Run your tier meeting for a week, ending each with owners and dates", "Managers attend at least two Tier 1 huddles", "Fix one data problem and track one handoff"],
      },
    },
    {
      title: "Lead the Flow",
      tag: "Plus",
      text: "Why every cell can be green while the plant is red, and how to manage the handoffs between cells that feed each other.",
      tools: ["Green Cells, Red Plant", "Internal Customer Measures", "Buffers and Handoff Indicators", "Cross-Cell Tier 2"],
      field: {
        title: "Watch the handoff",
        items: ["Each pair tracks its handoff indicator for a week", "Bring one problem to a cross-cell Tier 2 review"],
      },
    },
    {
      title: "Lead the Conversation",
      tag: "Core capstone",
      text: "Talk about the numbers without blame, recognize the leading behavior and coach from the board. It ends in a Live Board Review: each lead runs a huddle from their own board while peers score it.",
      tools: ["The Performance Conversation", "Recognize the Leading Behavior", "Coach the Board", "Live Board Review", "Board Playbook"],
    },
  ],
  leaves: {
    name: "Board Playbook",
    text: "Every Core participant gets four on-site sessions, a Board Playbook and a Day 30 follow-up. Plus and Premium add a Day 60 follow-up. The Board Playbook is one page per leader on how they lead from their own board, built across the sessions and put to work in the Live Board Review. Leads write it for their cell, managers for their area.",
    items: ["What is on my board and how I read it", "When we review it", "How we act on it", "How I lead the handoffs", "How I lead the conversation"],
  },
  timeline: [
    { when: "Before", title: "Pre-work", text: "About an hour: a Data Health Check, bring your board, and the four handoffs in your area." },
    { when: "Weekly", title: "The sessions", text: "Four in Core, five in Plus, on the team’s own boards and data." },
    { when: "Day 30", title: "Follow-up", text: "90 minutes: the trend on each leading indicator, an After Action Review of the playbook and next-30-day commitments." },
    { when: "Day 60", title: "Plus and Premium", text: "A second follow-up. Premium adds a written results report against the baseline." },
    { when: "Day 90", title: "Premium", text: "A one-hour review with the sponsor and the managers." },
  ],
  quote: "Every cell can be green while the plant is red.",
};

export const programDetails = [leaderDetail, managerDetail, safetyDetail, performanceDetail];
