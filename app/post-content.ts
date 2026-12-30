/*
 * The blog posts, in the client's own words from their current site.
 * Generated once from the live posts; edit freely from here on.
 * Paragraphs and list items may use **bold** and [link text](/path).
 */

export type PostBlock =
  | { k: "p" | "h2" | "h3"; text: string }
  /** `marked` items carry their own **bold**, so no label is picked out for them */
  | { k: "ul"; items: string[]; marked?: true }
  | { k: "ol"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  /** the full search-result title, where it differs from the headline */
  metaTitle?: string;
  /** the search-result description, where the excerpt is too long or too general for one */
  metaDescription?: string;
  /** the main search keyword */
  keyword?: string;
  /** publish date as YYYY-MM-DD */
  date: string;
  /** a line or two for cards and search results */
  excerpt: string;
  topic: string;
  /** the post's own header image, where it has one */
  image: string | null;
  imageAlt: string | null;
  minutes: number;
  body: PostBlock[];
};

const allPostBodies: Post[] = [
  {
    slug: "after-action-review",
    title: "What Is an After Action Review? How to Run One in Ten Minutes",
    metaTitle: "What Is an After Action Review? A Guide for Supervisors",
    keyword: "after action review",
    date: "2026-12-30",
    excerpt:
      "An after action review asks four questions so your crew learns from every shift. See how a supervisor can run one in ten minutes.",
    topic: "Deckplate leadership",
    image: null,
    imageAlt: null,
    minutes: 5,
    body: [
      {
        k: "p",
        text: "The changeover took ninety minutes. It was planned for forty-five. By the time the line was running again, everyone was too busy catching up to talk about why. Next month the same crew will do the same changeover, and there’s a good chance it will take ninety minutes again.",
      },
      {
        k: "p",
        text: "Most plants are full of lessons like that. They get learned by one or two people, muttered about at lunch, and lost by Friday. An after action review catches them while they’re fresh. It takes ten minutes, needs no software, and any supervisor can lead one.",
      },
      {
        k: "p",
        text: "Here’s what an after action review is, the four questions that drive it, how to keep it from turning into a blame session, and how to make sure something changes afterward.",
      },
      {
        k: "h2",
        text: "What is an after action review?",
      },
      {
        k: "p",
        text: "An after action review, or AAR, is a short, structured conversation held right after a piece of work. The people who did the work compare what they planned with what happened, work out why the two were different, and agree on what to do next time.",
      },
      {
        k: "p",
        text: "The method came out of the U.S. Army in the 1970s and has spread well beyond the military since. It works on a plant floor for the same reason it works in the field. The people closest to the job know the most about how it went, and they rarely get asked.",
      },
      {
        k: "p",
        text: "It helps to be clear about what it isn’t. It isn’t a performance review, because nobody is being rated. It isn’t a formal root cause investigation either. If a serious incident happens, your site’s investigation process takes over. The after action review is for ordinary work, the kind that goes a little right and a little wrong every day.",
      },
      {
        k: "h2",
        text: "What are the four questions in an after action review?",
      },
      {
        k: "p",
        text: "Every after action review runs on the same four questions, asked in the same order.",
      },
      {
        k: "ol",
        items: [
          "**What did we plan to do?** Start with the target. How long, how many, to what standard? If the crew gives three different answers, you’ve already found your first lesson.",
          "**What happened?** Facts only. Times, counts, and events, in the order they occurred. Save the opinions for the next question.",
          "**Why was there a difference?** This is where the learning is. Ask it about the things that went well, too. A job that finished early deserves the same curiosity as one that ran late.",
          "**What will we do next time?** Pick one or two changes. Put a name and a date on each.",
        ],
      },
      {
        k: "p",
        text: "Order matters here. Crews naturally jump from question one to question four, and they end up fixing a problem they haven’t described yet.",
      },
      {
        k: "h2",
        text: "When should you hold one?",
      },
      {
        k: "p",
        text: "Right after the work, while people still remember the details. Waiting until the weekly meeting costs you half the information.",
      },
      {
        k: "p",
        text: "You don’t need one for everything. Good moments include:",
      },
      {
        k: "ul",
        marked: true,
        items: [
          "A changeover, start-up, or shutdown",
          "The end of a rough shift, or an unusually good one",
          "The first run of a new product or a new fixture",
          "A job that involved two departments or a contractor",
          "A near miss, once your site’s own reporting steps are done",
        ],
      },
      {
        k: "p",
        text: "Start with one a week. A supervisor who runs a short, useful review every Thursday will build a stronger habit than one who tries to hold them daily and gives up by the second week.",
      },
      {
        k: "h2",
        text: "How do you run an after action review in ten minutes?",
      },
      {
        k: "p",
        text: "Keep it tight. The time limit is a feature, because people will show up for something that ends when you said it would.",
      },
      {
        k: "h3",
        text: "Set it up in one minute",
      },
      {
        k: "p",
        text: "Gather the people who did the work, at the place they did it. Standing is fine. Say what you’re reviewing and why: “We’re looking at this morning’s changeover so the next one goes better. Nobody’s in trouble.”",
      },
      {
        k: "h3",
        text: "Spend three minutes on plan versus actual",
      },
      {
        k: "p",
        text: "Get the target and the facts on a whiteboard or a sheet of paper. Writing it down stops people from arguing about what the number was.",
      },
      {
        k: "h3",
        text: "Spend four minutes on why",
      },
      {
        k: "p",
        text: "This is the supervisor’s real job. Ask, then be quiet. Call on the person who hasn’t spoken. If someone says “maintenance was late,” ask what maintenance knew and when they knew it. You’re looking for the gap in the process, not the person standing next to it.",
      },
      {
        k: "h3",
        text: "Close in two minutes",
      },
      {
        k: "p",
        text: "Choose the one or two changes worth making. Read them back with names and dates. Then thank people for something specific they said, so they’ll say it again next time.",
      },
      {
        k: "h2",
        text: "How do you keep an after action review from turning into blame?",
      },
      {
        k: "p",
        text: "The leader goes first. If a supervisor opens with “I gave you the wrong setup sheet, and that cost us fifteen minutes,” the rest of the crew learns that honesty is safe here. If the supervisor opens with “so who forgot the tooling?”, the review is over, whatever the clock says.",
      },
      {
        k: "p",
        text: "Three ground rules help:",
      },
      {
        k: "ul",
        marked: true,
        items: [
          "**Talk about the work, not the worker.** “The tooling wasn’t staged” is useful. “Mike didn’t stage the tooling” makes Mike defend himself.",
          "**Rank stays outside the circle.** The newest operator’s view counts as much as the lead’s.",
          "**What’s said gets used to improve the job, not to discipline people.** Break this rule once and you won’t get a second honest review.",
        ],
      },
      {
        k: "p",
        text: "Trust like that takes practice. It draws on the same habits we covered in [What Are Supervisory Skills?](/post/supervisory-skills): keeping your word, asking good questions, and giving feedback that’s specific.",
      },
      {
        k: "h2",
        text: "Why do after action reviews fade out?",
      },
      {
        k: "p",
        text: "Because nothing changes. A crew will answer four questions honestly about three times. If the same tooling is missing on the fourth changeover, they’ll stop talking, and they’ll be right to.",
      },
      {
        k: "p",
        text: "So the follow-through matters more than the meeting. Post the agreed change where the crew can see it. Open the next review by reporting on the last one: here’s what we said we’d do, and here’s what got done. If something couldn’t be done, say why.",
      },
      {
        k: "p",
        text: "It also pays to pass lessons across shifts. What first shift worked out at noon is worth a line in the pass-down at three. Our guide to [shift handover](/post/shift-handover) shows where that fits.",
      },
      {
        k: "h2",
        text: "Can supervisors learn to lead one?",
      },
      {
        k: "p",
        text: "Yes, and faster than most leadership skills. The format is easy to remember. The hard part is staying quiet, staying curious, and admitting your own mistakes in front of your crew, and those get easier with repetition.",
      },
      {
        k: "p",
        text: "That’s why it’s one of the tools in [The Deckplate Leader](/deckplate-leader), our on-site supervisor and team lead training. Participants use it during the program, then again at the Day 30 follow-up, where the group reviews its own first month of leading differently.",
      },
      {
        k: "h2",
        text: "Start with your next changeover",
      },
      {
        k: "p",
        text: "You don’t need a rollout plan. Pick one job this week that didn’t go the way you expected, good or bad, and ask the four questions before people walk away.",
      },
      {
        k: "ul",
        marked: true,
        items: [
          "Hold it right after the work, with the people who did it.",
          "Go in order: plan, actual, why, next time.",
          "Leave with one or two changes that have names and dates, and report back on them.",
        ],
      },
      {
        k: "p",
        text: "An after action review won’t fix a plant in a day. It will stop you from paying for the same lesson twice. If you want your supervisors leading reviews like this on their own shifts, [request a consultation](/contact) and tell us about your team.",
      },
    ],
  },
  {
    slug: "pre-job-briefing",
    title: "What Is a Pre-Job Briefing? Seven Questions to Ask Before Work Starts",
    metaTitle: "What Is a Pre-Job Briefing? Seven Questions to Ask",
    keyword: "pre-job briefing",
    date: "2026-12-30",
    excerpt:
      "A pre-job briefing puts the whole crew on one plan. See seven questions to ask and how better safety communication gets answers.",
    topic: "Safety",
    image: null,
    imageAlt: null,
    minutes: 5,
    body: [
      {
        k: "p",
        text: "Nobody holds a meeting about the job they do every day, and they don’t need to. The trouble starts with the other jobs. The pump that gets pulled once a year. The rush order on a machine nobody has run since spring. The contractor working above an active aisle.",
      },
      {
        k: "p",
        text: "Those jobs feel almost normal, and that’s what makes them risky. Each person has a slightly different picture of what’s about to happen, and nobody finds out until the work is underway. A pre-job briefing puts everyone in the same picture first.",
      },
      {
        k: "p",
        text: "This article explains what a pre-job briefing is, which jobs need one, seven questions that make it useful, and how to get a quiet crew to speak up. It’s about how leaders communicate. The technical controls for any job come from your own procedures and safety professionals.",
      },
      {
        k: "h2",
        text: "What is a pre-job briefing?",
      },
      {
        k: "p",
        text: "A pre-job briefing is a short conversation held just before a task starts, with everyone who will take part in it. The crew agrees on what’s being done, who’s doing which part, what could go wrong, and what would make them stop.",
      },
      {
        k: "p",
        text: "You may hear it called a pre-work brief, a job brief, or a tailgate talk. The name doesn’t matter much. The timing does. It happens at the job, minutes before the work, because that’s when people can still see the conditions they’re talking about.",
      },
      {
        k: "p",
        text: "It’s different from the start-of-shift huddle. The huddle covers the whole shift for the whole crew. A pre-job briefing covers one task, for the people doing it.",
      },
      {
        k: "h2",
        text: "Which jobs need a pre-job briefing?",
      },
      {
        k: "p",
        text: "Not every job. If you brief everything, the briefings turn into background noise within a month. The better approach is to agree on triggers ahead of time, so nobody has to decide on the spot whether today counts.",
      },
      {
        k: "p",
        text: "Common triggers include:",
      },
      {
        k: "ul",
        marked: true,
        items: [
          "Work the crew does rarely, or has never done together",
          "A change to the usual plan, crew, equipment, or materials",
          "More than one group in the same area, including contractors",
          "Restarting after a long stop or a repair",
          "Anything where one person’s action could put another at risk",
          "Anyone on the crew saying, “Can we talk this through first?”",
        ],
      },
      {
        k: "p",
        text: "That last one belongs on every list. Write your site’s triggers on one card and post it where work gets assigned. When a job matches, the briefing happens. No debate.",
      },
      {
        k: "h2",
        text: "What questions should a pre-job briefing answer?",
      },
      {
        k: "p",
        text: "Seven will cover most work. Ask them out loud, and get the answers from the crew instead of giving them.",
      },
      {
        k: "h3",
        text: "1. What are we doing, and what does done look like?",
      },
      {
        k: "p",
        text: "One or two sentences. If the crew can’t describe the finished job, they aren’t ready to begin it.",
      },
      {
        k: "h3",
        text: "2. Who’s doing what?",
      },
      {
        k: "p",
        text: "Name the person for each part. “Somebody will watch the aisle” means nobody will.",
      },
      {
        k: "h3",
        text: "3. What’s different today?",
      },
      {
        k: "p",
        text: "New person, wet floor, borrowed tool, short crew. Familiar jobs go wrong because of the one thing that changed.",
      },
      {
        k: "h3",
        text: "4. Which steps can’t we take back?",
      },
      {
        k: "p",
        text: "Every job has a point where a mistake becomes hard to undo. Find it before you reach it, and decide who confirms that you’re ready.",
      },
      {
        k: "h3",
        text: "5. What could hurt someone, and what’s in place to prevent it?",
      },
      {
        k: "p",
        text: "Walk through the hazards and the controls your procedure calls for. Check that they’re really there, not only listed.",
      },
      {
        k: "h3",
        text: "6. What would make us stop?",
      },
      {
        k: "p",
        text: "Agree on it now. A crew that has already said “if the pressure moves, we stop” will stop. A crew that hasn’t will talk itself into five more minutes.",
      },
      {
        k: "h3",
        text: "7. Who do we call, and how?",
      },
      {
        k: "p",
        text: "Know who makes the decision if the plan falls apart, and make sure that person can be reached.",
      },
      {
        k: "h2",
        text: "How long should it take?",
      },
      {
        k: "p",
        text: "Five minutes for most jobs, and up to fifteen for a complicated one. If a pre-job briefing runs longer than that, the plan isn’t finished, and planning should happen somewhere else with fewer people standing around.",
      },
      {
        k: "p",
        text: "The time also depends on where you hold it. Stand close enough to see the job, but far enough from the noise that nobody has to shout. If people can’t hear each other, they’ll nod along to words they missed.",
      },
      {
        k: "p",
        text: "Shorter than two minutes is a warning sign too. It usually means the supervisor talked and everyone else nodded.",
      },
      {
        k: "h2",
        text: "How do you get the crew to talk?",
      },
      {
        k: "p",
        text: "This is where most briefings fail. The supervisor reads a sheet, asks “any questions?”, hears nothing, and says “all right, let’s go.” Silence gets mistaken for agreement.",
      },
      {
        k: "p",
        text: "Try these changes instead:",
      },
      {
        k: "ul",
        marked: true,
        items: [
          "**Ask questions that can’t be answered with yes.** “What’s the first thing that could go wrong here?” gets a better answer than “everybody good?”",
          "**Start with the newest person.** They’ll notice what the veterans stopped seeing, and they won’t be repeating what the lead already said.",
          "**Have someone brief it back.** Ask one person to describe the plan in their own words. If it doesn’t match yours, you just saved yourself a problem.",
          "**Thank the person who slows you down.** The first time somebody raises a concern and gets an eye roll, you’ve taught the whole crew to stay quiet.",
        ],
      },
      {
        k: "p",
        text: "On a Navy ship, no evolution happens without a brief. It isn’t paperwork. It’s how a group of people with different jobs starts at the same moment with the same plan.",
      },
      {
        k: "h2",
        text: "What happens after the job?",
      },
      {
        k: "p",
        text: "Go back to the brief for two minutes. What did we expect, what happened, and what should we do differently next time? Those answers make the next pre-job briefing sharper, and they cost almost nothing while the crew is still standing there.",
      },
      {
        k: "p",
        text: "If a concern came up that the crew couldn’t settle, it needs an owner and an answer. A short daily meeting between levels is the usual route, and we explained how that works in [What Are Tier Meetings?](/post/tier-meetings) It’s also worth counting how many briefings happened when a trigger said they should. That’s a useful early signal, and there are others in our guide to [leading indicators](/post/leading-indicators).",
      },
      {
        k: "h2",
        text: "How do you build the habit across a plant?",
      },
      {
        k: "p",
        text: "Slowly, and from the top. If a manager walks past a job that met a trigger and doesn’t ask about the briefing, the crew notices. If the manager stops and listens to one, they notice that as well.",
      },
      {
        k: "p",
        text: "In [Deckplate Safety](/deckplate-safety), leads, managers, safety staff, and executives work on this together. The group practices the pre-job briefing, the work, and the review afterward, then writes the site’s own list of brief triggers as part of its Safety Cadence Plan. People follow a list more readily when they helped write it.",
      },
      {
        k: "h2",
        text: "Put it to work this week",
      },
      {
        k: "p",
        text: "Choose one upcoming job that isn’t routine. Before it starts, gather the crew at the site and ask the seven questions. Let them do most of the talking.",
      },
      {
        k: "ul",
        marked: true,
        items: [
          "Brief the unusual jobs, using triggers everyone knows in advance.",
          "Ask what’s different today and what would make us stop.",
          "Finish with one person describing the plan back to you.",
        ],
      },
      {
        k: "p",
        text: "A good pre-job briefing costs five minutes, and it pays for itself the first time somebody says, “Hold on, that’s not how I understood it.” If you’d like leaders at every level of your plant to run them well, [talk to Steven about on-site training](/contact).",
      },
    ],
  },
  {
    slug: "succession-planning",
    title: "What Is Succession Planning? A Practical Guide for the Plant Floor",
    metaTitle: "What Is Succession Planning? A Guide for Manufacturers",
    keyword: "succession planning",
    date: "2026-12-30",
    excerpt:
      "Succession planning on the plant floor starts with routines. Learn to find gaps, use cross-training and prepare the next leads.",
    topic: "Employee development",
    image: null,
    imageAlt: null,
    minutes: 5,
    body: [
      {
        k: "p",
        text: "Ask a plant manager who would replace the CEO and you’ll often get a name. Ask who would run line changeovers if the second-shift lead gave notice tomorrow, and you’ll get a long pause.",
      },
      {
        k: "p",
        text: "That pause is the problem. Succession planning tends to live in a binder about executives, while the jobs that stop production when someone leaves are three levels down. One retirement, one injury, or one good offer from the shop across town, and a routine that ran quietly for ten years is suddenly nobody’s.",
      },
      {
        k: "p",
        text: "This guide covers what succession planning means on a plant floor, how to find the routines that depend on one person, how to prepare the people who’ll take them over, and what to do when a strong candidate doesn’t want the job.",
      },
      {
        k: "h2",
        text: "What is succession planning?",
      },
      {
        k: "p",
        text: "Succession planning is the work of preparing people to take over important roles before those roles are empty. It answers three questions. Which jobs can’t we afford to leave uncovered? Who could step in? And what do they still need to learn?",
      },
      {
        k: "p",
        text: "It isn’t the same as replacement hiring. Hiring starts when somebody leaves. Succession planning starts long before that, while the person who knows the job is still there to teach it.",
      },
      {
        k: "p",
        text: "It isn’t a promise, either. Preparing someone for a role doesn’t guarantee they’ll get it. Say so early, and you’ll avoid a hard conversation later.",
      },
      {
        k: "h2",
        text: "Why does it matter below the executive level?",
      },
      {
        k: "p",
        text: "Because that’s where the knowledge is thinnest on paper and thickest in people’s heads. A lead who has run the same area for fifteen years knows which supplier’s material runs hot, which machine needs an extra minute, and who to call at 2:00 a.m. Very little of that is written down.",
      },
      {
        k: "p",
        text: "Smaller manufacturers feel this most. In a plant of sixty people, there may be exactly one person who can schedule overtime, one who can train new hires, and one who can set up the older press. Nobody planned it that way. It just happened, one good employee at a time.",
      },
      {
        k: "p",
        text: "There’s a cost for the good employee, too. A person who can’t be replaced can’t be promoted, and can’t take a real vacation. Many of them know it.",
      },
      {
        k: "h2",
        text: "Where should succession planning start?",
      },
      {
        k: "p",
        text: "Start with routines, not job titles. “Supervisor” is too big to plan around. “Runs the shift start-up” is something you can teach, watch, and check off.",
      },
      {
        k: "p",
        text: "List the ten or fifteen routines that would hurt most if they stopped. Then rate the best backup for each one, using a scale like this:",
      },
      {
        k: "ul",
        marked: true,
        items: [
          "**0:** Nobody else can do it.",
          "**1:** Someone has seen it done, or could do parts of it with help.",
          "**2:** Someone can do it alone.",
          "**3:** Someone can do it fully and could teach it to another person.",
        ],
      },
      {
        k: "p",
        text: "Any routine with no backup at 2 or higher is a gap. Most plants find more of them than they expected, and usually a few that surprise them.",
      },
      {
        k: "p",
        text: "We call this a Bench Map. It fits on one page, and it turns succession planning from a yearly discussion into something a manager can work on this month.",
      },
      {
        k: "h2",
        text: "How do you choose who to develop?",
      },
      {
        k: "p",
        text: "Technical skill is the obvious filter, and it’s only half of it. The best operator isn’t always the best future lead. Look for people who already do small pieces of the job without being asked:",
      },
      {
        k: "ul",
        marked: true,
        items: [
          "They explain things to new hires patiently.",
          "Coworkers go to them with questions.",
          "They bring up problems along with an idea for fixing them.",
          "They keep their word on small things.",
        ],
      },
      {
        k: "p",
        text: "Then ask them. This step gets skipped all the time. A manager decides that Dana is next in line, never mentions it, and is shocked when Dana takes another job or says no thanks. A ten-minute career conversation tells you what someone wants, what worries them about the role, and whether the timing is right.",
      },
      {
        k: "h2",
        text: "How do you prepare someone to take over?",
      },
      {
        k: "p",
        text: "Not by sending them to a class and hoping. People learn a routine by doing it with support, and then doing it without.",
      },
      {
        k: "h3",
        text: "Teach one routine at a time",
      },
      {
        k: "p",
        text: "Pick a gap from your map and give it to one person. Shift start-up is a common first choice, because it happens every day and the results show quickly.",
      },
      {
        k: "h3",
        text: "Hand over the outcome, not only the task",
      },
      {
        k: "p",
        text: "“Print the schedule” is an errand. “Make sure every station is covered by a qualified person at 6:00” is a responsibility. The second one makes people think, and it tells you whether they’re ready for more.",
      },
      {
        k: "h3",
        text: "Agree on the checkpoints",
      },
      {
        k: "p",
        text: "Decide when you’ll check in and what decisions they can make alone. Then leave the work with them. Taking it back at the first wobble teaches them that you never meant it.",
      },
      {
        k: "h3",
        text: "Let them run it while you’re there",
      },
      {
        k: "p",
        text: "Have the backup lead the routine for a week while the usual owner watches. The questions that come up are the ones nobody would have thought to write down.",
      },
      {
        k: "h2",
        text: "What if a strong candidate doesn’t want to lead?",
      },
      {
        k: "p",
        text: "Respect it, and find out why. Sometimes the answer is final. Plenty of excellent people want to stay excellent at the job they have, and they can still teach it, which makes them valuable to your bench.",
      },
      {
        k: "p",
        text: "Sometimes it’s a fixable worry. They’ve watched supervisors get blamed from both directions, or they’ve never been shown how to have a difficult conversation. The most common worry is leading former coworkers. Training helps with that, and so does an honest talk about what the first few months are like. Our article on [supervisory skills](/post/supervisory-skills) is a good thing to hand someone who’s on the fence.",
      },
      {
        k: "h2",
        text: "How do you keep succession planning alive?",
      },
      {
        k: "p",
        text: "The usual failure is a neat plan that nobody opens again. Three habits prevent that.",
      },
      {
        k: "ol",
        items: [
          "**Give every manager one bench action at a time.** One routine, one person, one date. When it’s done, pick the next.",
          "**Review the map monthly.** Ask what moved from a 1 to a 2. If nothing did, ask why.",
          "**Test it.** When the owner takes a week off, let the backup run the routine for real. That’s the only proof that counts.",
        ],
      },
      {
        k: "p",
        text: "It should also be part of how managers are judged. If a manager’s results depend entirely on being present, those results are fragile, however good they look this quarter.",
      },
      {
        k: "p",
        text: "That idea runs through [The Deckplate Manager](/deckplate-manager), our on-site manager training for manufacturers. In the Navy, every petty officer trains their relief, and the program brings that expectation to the plant. Managers build a Bench Map for their own area, hold the career conversations, and leave with a 90-Day Plan that includes at least one bench action. For the wider case for growing your own people, see [Employee Development in Manufacturing](/post/investing-in-employee-development-for-manufacturing-success).",
      },
      {
        k: "h2",
        text: "Your first step",
      },
      {
        k: "p",
        text: "Succession planning on a plant floor doesn’t need a thick binder. It needs an honest list and steady follow-up.",
      },
      {
        k: "ul",
        marked: true,
        items: [
          "Map routines, not titles, and rate the best backup for each.",
          "Talk to the people you’re counting on before you count on them.",
          "Close one gap at a time, and test it while the expert is still around.",
        ],
      },
      {
        k: "p",
        text: "Take fifteen minutes today and write down the routines only one person can do. If the list is longer than you’d like, [request a consultation](/contact) and we’ll talk about building your bench.",
      },
    ],
  },
  {
    slug: "fractional-coo",
    title: "What Is a Fractional COO? A Guide for Small Manufacturers",
    metaTitle: "What Is a Fractional COO? A Guide for Manufacturers",
    keyword: "fractional COO",
    date: "2026-12-30",
    excerpt:
      "A fractional COO is a part-time operations leader. See what one does in a small plant, when it fits and what to ask first.",
    topic: "Fractional leadership",
    image: null,
    imageAlt: null,
    minutes: 5,
    body: [
      {
        k: "p",
        text: "Many small manufacturers reach a point where the owner is also the head of operations, and neither job is getting done well. Mornings go to expediting. Afternoons go to customers. The plan to fix the scheduling problem has been on the whiteboard since last winter.",
      },
      {
        k: "p",
        text: "Hiring a full-time operations executive would help, but a company with fifty employees may not have a full-time executive’s worth of work or budget. A fractional COO sits in the space between those two choices.",
      },
      {
        k: "p",
        text: "This guide explains what a fractional COO does, how the role differs from a consultant or an interim leader, the signs that it fits, the signs that it doesn’t, and what to ask before you bring one in.",
      },
      {
        k: "h2",
        text: "What is a fractional COO?",
      },
      {
        k: "p",
        text: "A fractional COO is an experienced operations leader who works for your company part time, on an ongoing basis. You get senior judgment for a share of the week or month, instead of a full-time salary and a permanent seat.",
      },
      {
        k: "p",
        text: "COO stands for chief operating officer, though smaller manufacturers often use other titles for the same work. You’ll see fractional operations executive, fractional director of operations, or part-time operations leader. What matters is the responsibility. This person helps lead the operation. They don’t only comment on it.",
      },
      {
        k: "p",
        text: "“Ongoing” is the other key word. A fractional leader attends the same meetings every week, learns your people’s names, and is still there in month four when the first plan needs changing.",
      },
      {
        k: "h2",
        text: "What does a fractional COO do in a plant?",
      },
      {
        k: "p",
        text: "The work depends on what the business needs, but it tends to fall into three areas.",
      },
      {
        k: "h3",
        text: "Guide strategy",
      },
      {
        k: "p",
        text: "Owners usually know where they want to go. What’s missing is the link between that goal and Tuesday’s production schedule. A fractional leader helps the team choose a few priorities, say no to the rest, and turn the plan into work a shift can carry out.",
      },
      {
        k: "h3",
        text: "Stabilize operations",
      },
      {
        k: "p",
        text: "This means finding where the plant loses time, safety, or money, then putting a standard and a steady meeting rhythm in place to hold the gains. It’s rarely dramatic. A lot of it is making sure problems raised on Monday have an owner by Tuesday.",
      },
      {
        k: "h3",
        text: "Strengthen the leadership team",
      },
      {
        k: "p",
        text: "A good fractional COO makes the leaders you already have better at their jobs. They coach the plant manager through a tough decision, sit in on a supervisor’s huddle, and leave more capability behind than they found.",
      },
      {
        k: "h2",
        text: "How is a fractional COO different from a consultant or an interim COO?",
      },
      {
        k: "p",
        text: "The three get mixed up often, and the differences affect what you’re paying for.",
      },
      {
        k: "ul",
        marked: true,
        items: [
          "**A consultant** studies a problem and recommends a solution. The engagement usually has a defined project and an end date. Your team does most of the carrying out.",
          "**An interim COO** fills an empty chair, normally full time, until you hire a permanent leader.",
          "**A fractional COO** shares responsibility for running the operation, part time, for as long as it’s useful.",
        ],
      },
      {
        k: "p",
        text: "A quick test: if you need an answer, look for a consultant. If you’ve lost a leader, look for an interim. If you’ve never had enough senior operations leadership and can’t justify a full-time hire, fractional is worth a look.",
      },
      {
        k: "h2",
        text: "When does a small manufacturer need one?",
      },
      {
        k: "p",
        text: "There’s no revenue figure that settles it. Look at how the place runs. These are common signs:",
      },
      {
        k: "ul",
        marked: true,
        items: [
          "The owner is the only person who can settle a dispute between production, quality, and shipping.",
          "The company has grown, but the way it plans and schedules hasn’t.",
          "Good supervisors keep bringing the same problems to the same meeting.",
          "Improvement projects start well and stall after six weeks.",
          "A strong plant manager is ready for more and has nobody to learn it from.",
        ],
      },
      {
        k: "p",
        text: "One of these is a bad month. Three or four, for most of a year, is a leadership gap.",
      },
      {
        k: "h2",
        text: "When is it the wrong choice?",
      },
      {
        k: "p",
        text: "It’s fair to ask, because a fractional COO isn’t the answer to everything.",
      },
      {
        k: "p",
        text: "If the plant is in a crisis that needs someone on site every day, part time won’t be enough. If the real issue is one weak supervisor, train the supervisor. And if the owner isn’t ready to share decisions, no outside leader will change much. They’ll make good suggestions, the suggestions will wait for approval, and everyone will be frustrated by spring.",
      },
      {
        k: "p",
        text: "There’s also a point where you outgrow the arrangement. When the work fills most of a week, every week, it’s time to consider a full-time hire. A good fractional leader will tell you so.",
      },
      {
        k: "h2",
        text: "What should you ask before hiring a fractional COO?",
      },
      {
        k: "p",
        text: "Titles are easy to print on a business card. These questions get past them.",
      },
      {
        k: "ol",
        items: [
          "**What plants have you run, and what did you own there?** You want someone who has carried the result, not only advised on it.",
          "**How will you spend your first thirty days?** Listen for time on the floor and conversations with supervisors, not only reports.",
          "**What decisions will you make, and which stay with me?** Put the answer in writing before the work begins.",
          "**How will we know it’s working?** Agree on two or three measures you already track.",
          "**What will my team be able to do when you leave that they can’t do now?** This may be the most revealing question on the list.",
        ],
      },
      {
        k: "p",
        text: "Ask about availability as well. Part time should still mean someone answers the phone when a shift is in trouble.",
      },
      {
        k: "h2",
        text: "How do you get the most from the arrangement?",
      },
      {
        k: "p",
        text: "Start by telling your team who this person is and what they’re allowed to decide. A leader who arrives without an introduction spends the first month explaining themselves.",
      },
      {
        k: "p",
        text: "Then keep the list short. Two or three priorities at a time is plenty for someone who isn’t there every day. Hold a fixed weekly check-in with the owner, and use a daily routine that carries on when they’re not in the building. A set of short [tier meetings](/post/tier-meetings) is one of the best ways to do that, because issues keep moving up and answers keep coming down whoever is on site.",
      },
      {
        k: "p",
        text: "Finally, don’t leave the deckplate out. Priorities set by a senior leader still have to be carried out by supervisors, shift after shift. Lyric’s [Fractional Executive Services](/fractional-executive-services) can run alongside [The Deckplate System](/deckplate-system), our leadership development program for manufacturers, so the habits supervisors learn in training are backed up by the person leading operations.",
      },
      {
        k: "h2",
        text: "Is a fractional COO right for your plant?",
      },
      {
        k: "p",
        text: "If your operation depends on the owner solving every problem, part-time leadership can give you senior help without a full-time commitment. Before you decide, be clear on three things:",
      },
      {
        k: "ul",
        marked: true,
        items: [
          "What you need led, not only what you need fixed",
          "Which decisions you’re willing to hand over",
          "What your own team should be able to do by the end",
        ],
      },
      {
        k: "p",
        text: "Steven Wieske has worked as a Plant Manager and Director of Operations, with more than 20 years in operations leadership. If you’re weighing up a part-time operations leader for a plant in southeast Wisconsin, [talk to Steven](/contact) about what you’re trying to solve.",
      },
    ],
  },
  {
    slug: "supervisory-skills",
    title: "What Are Supervisory Skills? Seven Every New Supervisor Needs",
    metaTitle: "What Are Supervisory Skills? A Guide for Manufacturers",
    keyword: "supervisory skills",
    date: "2026-12-23",
    excerpt:
      "Supervisory skills explained: the seven skills new supervisors need on the plant floor, and how supervisor training builds them.",
    topic: "Deckplate leadership",
    image: null,
    imageAlt: null,
    minutes: 6,
    body: [
      {
        k: "p",
        text: "Your best operator just became a supervisor. On Friday she ran the fastest changeovers in the building. On Monday she’s responsible for eleven people, a production schedule, and a second-shift problem nobody warned her about. Nothing about Friday prepared her for Monday.",
      },
      {
        k: "p",
        text: "That gap is where supervisory skills come in. Most plants promote for technical ability and then hope the leadership part shows up by itself. Sometimes it does. More often, the new supervisor keeps doing the work instead of leading it, the crew gets mixed signals, and a strong operator turns into a frustrated boss.",
      },
      {
        k: "p",
        text: "This guide covers what supervisory skills are, why capable people struggle without them, the seven that matter most on a plant floor, and how to build them in the people you’ve already promoted.",
      },
      {
        k: "h2",
        text: "What are supervisory skills?",
      },
      {
        k: "p",
        text: "Supervisory skills are the abilities a person needs to get work done through other people. That’s the whole shift in one sentence. An operator is measured on what they produce. A supervisor is measured on what the crew produces, how safely they do it, and whether the next shift can pick up where they left off.",
      },
      {
        k: "p",
        text: "They aren’t the same as technical skills, and they aren’t personality traits. Nobody is born knowing how to give a clear directive or hold a hard conversation. These are learned behaviors. That’s good news, because anything learned can be taught.",
      },
      {
        k: "p",
        text: "In manufacturing, supervisory skills fall into three groups: leading yourself, leading people, and leading the mission. Each group rests on the one before it. A supervisor who can’t keep their own word won’t get far asking the crew to keep theirs.",
      },
      {
        k: "h2",
        text: "Why do good operators struggle as new supervisors?",
      },
      {
        k: "p",
        text: "Because the job changed and nobody told them how. The habits that made them the best operator on the line are the same habits that hold them back as a leader. Three patterns show up again and again:",
      },
      {
        k: "ul",
        marked: true,
        items: [
          "**They keep doing the work.** When the line backs up, they jump on a machine. It feels productive. Meanwhile nobody is watching the other ten people, and the crew learns that the boss will bail them out.",
          "**They avoid the hard conversation.** Yesterday’s lunch-table friends are today’s direct reports. Correcting a friend is uncomfortable, so the late arrivals and skipped checks slide for weeks.",
          "**They lead by reaction.** Without a plan for the shift, every hour is a new fire. They go home exhausted and can’t say what the crew accomplished.",
        ],
      },
      {
        k: "p",
        text: "None of this is a character flaw. It’s missing training. We covered the wider problem in [Who Is Training the Deckplate Leader?](/post/who-is-training-the-deckplate-leader), and the short version is that most companies invest in executives and leave supervisors to learn by trial and error.",
      },
      {
        k: "h2",
        text: "Which supervisory skills matter most on the plant floor?",
      },
      {
        k: "p",
        text: "There are long lists of leadership competencies out there. A supervisor running a shift doesn’t need forty. These seven supervisory skills cover what the job demands every day.",
      },
      {
        k: "h3",
        text: "1. Moving from doing to leading",
      },
      {
        k: "p",
        text: "This is the first skill because every other one depends on it. A new supervisor has to see that their output is now the crew’s output. One practical test: keep a log for three shifts of time spent doing work versus leading it. Most people are surprised by the split, and one changed habit is enough to start.",
      },
      {
        k: "h3",
        text: "2. Earning trust by keeping your word",
      },
      {
        k: "p",
        text: "Crews don’t follow titles. They follow people who do what they said they’d do. The fastest way to build that trust is small and visible. Make one promise in front of the team, like getting an answer on the broken fixture by Thursday, and then deliver it on Thursday.",
      },
      {
        k: "h3",
        text: "3. Giving direction people can act on",
      },
      {
        k: "p",
        text: "“Keep an eye on line three” is not a directive. A good one covers the task, the reason, the standard, and the deadline. Then comes the step most people skip: ask the person to say the plan back in their own words. If what you hear doesn’t match what you meant, you found out in thirty seconds instead of at the end of the shift.",
      },
      {
        k: "h3",
        text: "4. Giving feedback that’s specific",
      },
      {
        k: "p",
        text: "“Good job today” and “you need to step it up” teach nothing. Useful feedback names the behavior, explains its impact, and agrees on the next step. It works the same way for praise and for correction, and a supervisor should be giving both every week.",
      },
      {
        k: "h3",
        text: "5. Having the conversation you’ve been avoiding",
      },
      {
        k: "p",
        text: "Every supervisor has one. The longer it waits, the worse it gets, and the rest of the crew is watching to see whether the standard is real. The skill is in the preparation: know the facts, open plainly, listen to the answer, and close with a clear agreement.",
      },
      {
        k: "h3",
        text: "6. Running the shift",
      },
      {
        k: "p",
        text: "A supervisor needs a rhythm that doesn’t depend on memory. That starts with a ten-minute huddle covering safety, results, the plan, problems, and recognition. Add a scoreboard with three priorities the crew can see, and people know whether they’re winning before the supervisor has to say a word.",
      },
      {
        k: "h3",
        text: "7. Handing off cleanly",
      },
      {
        k: "p",
        text: "The shift isn’t finished when the clock runs out. It’s finished when the next leader knows the status, the open issues, and the risks, and has confirmed it. A weak handoff makes the incoming supervisor start blind, and a good one protects everything the crew did that day.",
      },
      {
        k: "h2",
        text: "Can supervisory skills be taught?",
      },
      {
        k: "p",
        text: "Yes. But not in a single classroom day, and not with a slide deck.",
      },
      {
        k: "p",
        text: "Supervisory skills are behaviors, and behaviors change through practice. A supervisor has to use the skill on their own shift, with their own crew, and then come back and talk about what happened. That’s why the best supervisor training is spaced out. A session, a week on the floor, another session.",
      },
      {
        k: "p",
        text: "That’s how we built [The Deckplate Leader](/deckplate-leader), our supervisor and team lead training for manufacturers. It runs as three three-hour sessions about a week apart, with field work on the participant’s own shift in between and follow-ups at Day 30 and Day 60. The follow-ups matter as much as the sessions. Anyone can use a new skill for a week. The question is whether it’s still there two months later.",
      },
      {
        k: "h2",
        text: "How do you build supervisory skills across your plant?",
      },
      {
        k: "p",
        text: "You don’t need a corporate university. You need a plan that fits around production. Here’s a practical way to start.",
      },
      {
        k: "ol",
        items: [
          "**Start with the people you promoted most recently.** They’re still forming habits, so the training lands before the bad ones set.",
          "**Work on one skill at a time.** A supervisor who practices clear directives for a week gets more out of it than one who hears about ten topics in a day.",
          "**Bring their manager into it.** If the plant manager never asks about the training, the supervisor learns it doesn’t matter. A five-minute check-in each week changes that.",
          "**Measure something on the floor.** Pick one thing the crew can see, such as on-time huddles or handoffs confirmed, and track it.",
          "**Come back at 30 and 60 days.** Review what stuck, what didn’t, and what the supervisor will work on next.",
        ],
      },
      {
        k: "p",
        text: "Supervisors are also only one level of the plant. When managers, safety leads, and supervisors all use the same language, the skills hold. That’s the idea behind [The Deckplate System](/deckplate-system), which connects supervisor training with programs for managers, safety, and performance.",
      },
      {
        k: "h2",
        text: "The takeaway on supervisory skills",
      },
      {
        k: "p",
        text: "Three points are worth keeping.",
      },
      {
        k: "ul",
        marked: true,
        items: [
          "Supervisory skills are learned. Your best operators can become strong leaders, but only if someone teaches them how the job changed.",
          "Seven skills carry most of the load: leading instead of doing, keeping your word, clear direction, specific feedback, hard conversations, running the shift, and clean handoffs.",
          "Practice on the floor beats time in a classroom. Space the training out and follow up.",
        ],
      },
      {
        k: "p",
        text: "The supervisors you promoted this year will run your shifts for the next ten. Give them the supervisory skills to do it well. If you’d like help building those skills at your plant in Waukesha County or the Milwaukee area, [request a consultation](/contact) and tell us about your team.",
      },
    ],
  },
  {
    slug: "shift-handover",
    title: "What Is a Shift Handover? Why So Many Break Down and How to Fix Yours",
    metaTitle: "What Is a Shift Handover? Why They Fail and How to Fix It",
    keyword: "shift handover",
    date: "2026-12-23",
    excerpt:
      "What a shift handover is, why it breaks down, and the six items a good shift handoff covers before the next crew takes over.",
    topic: "Deckplate leadership",
    image: null,
    imageAlt: null,
    minutes: 5,
    body: [
      {
        k: "p",
        text: "Second shift walks in at 2:45. First shift is already at the time clock. The outgoing supervisor shouts “line four’s been acting up” over his shoulder, and that’s the briefing. Two hours later line four goes down, and nobody on the floor knows what was already checked.",
      },
      {
        k: "p",
        text: "That’s a shift handover. It just isn’t a good one.",
      },
      {
        k: "p",
        text: "Every plant that runs more than one shift does this exchange hundreds of times a year. When it works, the incoming crew starts at full speed. When it doesn’t, they spend the first hour rediscovering what the last crew already knew. This article explains what a shift handover is, why so many of them fail, what a strong one covers, and how to make the habit stick on your floor.",
      },
      {
        k: "h2",
        text: "What is a shift handover?",
      },
      {
        k: "p",
        text: "A shift handover is the transfer of responsibility for an operation from one crew to the next. You’ll also hear it called a shift handoff, a pass-down, or a shift change briefing. The names differ from plant to plant. The job is the same.",
      },
      {
        k: "p",
        text: "Notice the word responsibility. It isn’t only a transfer of information. The outgoing leader is accountable for the area until the incoming leader understands its condition and accepts it. Until that moment, nobody has really taken over.",
      },
      {
        k: "p",
        text: "A complete handover answers three questions for the person coming on. What’s the status right now? What’s still open? And what could go wrong in the next eight hours?",
      },
      {
        k: "h2",
        text: "Why do shift handovers break down?",
      },
      {
        k: "p",
        text: "Rarely because people don’t care. They break down because the process leaves too much to chance. Four causes account for most of the trouble.",
      },
      {
        k: "h3",
        text: "It’s verbal, and only verbal",
      },
      {
        k: "p",
        text: "A spoken update on a loud floor at the end of a long shift loses detail quickly. What the incoming supervisor remembers an hour later is a fraction of what was said. If the only record is somebody’s memory, the information is gone by first break.",
      },
      {
        k: "h3",
        text: "Everyone is in a hurry",
      },
      {
        k: "p",
        text: "The outgoing crew wants to go home. The incoming crew wants to get running. With no time set aside, the handoff gets squeezed into a sentence in the parking lot.",
      },
      {
        k: "h3",
        text: "There’s no standard",
      },
      {
        k: "p",
        text: "One supervisor gives a thorough briefing. Another says “nothing to report” every single day. When the content depends on who’s working, the incoming shift never knows what they didn’t hear.",
      },
      {
        k: "h3",
        text: "Nobody confirms",
      },
      {
        k: "p",
        text: "This is the big one. The outgoing leader talks, the incoming leader nods, and both assume the message landed. Often it didn’t. Without a check, a misunderstanding stays hidden until it turns into scrap or downtime.",
      },
      {
        k: "p",
        text: "Poor handoffs are also a safety issue, not only a production one. A hazard noticed at 1:00 that isn’t passed along at 3:00 is still a hazard. We wrote about the wider picture in [Boost Safety Standards in Industrial Manufacturing Today](/post/boost-safety-standards-in-industrial-manufacturing-today).",
      },
      {
        k: "h2",
        text: "What should a shift handover cover?",
      },
      {
        k: "p",
        text: "A good shift handover is short, but it’s complete. The incoming leader should hear about six things, in the same order every day.",
      },
      {
        k: "ul",
        marked: true,
        items: [
          "**Safety.** Any incident, near miss, or new hazard. Any guard, lockout, or temporary fix still in place.",
          "**Equipment status.** What’s running, what’s down, and what’s running but not right.",
          "**Open issues.** Problems that aren’t resolved, what has been done so far, and who owns the next step.",
          "**Quality.** Holds, rework, and anything the customer is waiting on.",
          "**People.** Who’s out, who’s covering, and who’s new on a job.",
          "**What’s next.** The plan for the coming shift and the risks most likely to disrupt it.",
        ],
      },
      {
        k: "p",
        text: "Keep the order fixed. When the format never changes, a missing item stands out, and a tired supervisor doesn’t have to remember what to say.",
      },
      {
        k: "h2",
        text: "How does the Navy handle a watch turnover?",
      },
      {
        k: "p",
        text: "On a Navy ship, the watch never stops. Someone is always responsible for the engine room, the bridge, and the radar. So the Navy treats the change of watch as one of the highest-risk moments of the day, and it has a strict routine for it.",
      },
      {
        k: "p",
        text: "The outgoing watchstander briefs the status, the open issues, and the risks. The person coming on asks questions until they understand the situation. Then they say, out loud, that they have the watch. Only at that point is the first person relieved.",
      },
      {
        k: "p",
        text: "That last step is what most plants are missing. Responsibility doesn’t transfer because the clock says so. It transfers when the incoming leader confirms they understand what they’re taking on.",
      },
      {
        k: "p",
        text: "A plant-floor handover can work the same way. In our [Deckplate Leader](/deckplate-leader) program, supervisors practice a shift handoff adapted from the Navy watch turnover: a structured pass-down of status, open issues, and risks that the next leader confirms before taking the floor.",
      },
      {
        k: "h2",
        text: "How long should a shift handover take?",
      },
      {
        k: "p",
        text: "Ten minutes is enough for most areas. Five is possible on a quiet day. If it regularly runs past fifteen, the handover has turned into a problem-solving meeting, and those belong somewhere else.",
      },
      {
        k: "p",
        text: "The time has to be protected, though. That usually means a short overlap between shifts. Plants that say they can’t afford ten minutes of overlap are already paying for it, in the first hour of every shift, while the new crew works out what happened before they arrived.",
      },
      {
        k: "h2",
        text: "How do you make a shift handover stick?",
      },
      {
        k: "p",
        text: "Writing a procedure is the easy part. Getting forty supervisors to follow it on a bad day is harder. These five practices make the difference.",
      },
      {
        k: "ol",
        items: [
          "**Use a written pass-down log.** One page, the same six sections, filled in by the outgoing leader before the handoff starts. It backs up the conversation and it’s there at 3:00 a.m. when a question comes up.",
          "**Do it at the workplace.** Walk the area together when you can. Pointing at the machine beats describing it.",
          "**Leader to leader, face to face.** Operators can hand over their own stations, but the two supervisors need to talk to each other directly.",
          "**Require the confirm-back.** The incoming leader repeats the open issues and the top risk in their own words. If it doesn’t match, fix it before anyone leaves.",
          "**Check one handover a week.** A manager who listens in on one handover every week sends a clear message that it matters.",
        ],
      },
      {
        k: "p",
        text: "Safety deserves its own attention here. In [Deckplate Safety](/deckplate-safety), the safety part of every huddle and handoff gets a defined owner, so a concern raised on one shift reaches the person who can act on it and the answer comes back to the crew.",
      },
      {
        k: "h2",
        text: "The takeaway on shift handovers",
      },
      {
        k: "p",
        text: "A shift handover is a transfer of responsibility, and it’s one of the cheapest places in the plant to stop losing time. Three points to remember:",
      },
      {
        k: "ul",
        marked: true,
        items: [
          "Most handovers fail because they’re verbal, rushed, inconsistent, and unconfirmed. Fix those four things and most of the problem goes away.",
          "Cover the same six items in the same order every day: safety, equipment, open issues, quality, people, and what’s next.",
          "The handover isn’t finished until the incoming leader says back what they heard and accepts the floor.",
        ],
      },
      {
        k: "p",
        text: "Start with one area and one pair of shifts. Run the new routine for two weeks and count how many surprises show up in the first hour. That number tells you whether it’s working.",
      },
      {
        k: "p",
        text: "If you’d like your supervisors and team leads to learn this alongside the other skills of running a shift, [talk to Steven about on-site training](/contact) for your plant.",
      },
    ],
  },
  {
    slug: "leading-indicators",
    title: "What Are Leading Indicators? A Plant Supervisor’s Guide to Seeing Problems Early",
    metaTitle: "What Are Leading Indicators? A Plant Supervisor’s Guide",
    keyword: "leading indicators",
    date: "2026-12-23",
    excerpt:
      "Leading indicators show problems before results slip. See how they differ from lagging indicators and which to check each shift.",
    topic: "Efficiency",
    image: null,
    imageAlt: null,
    minutes: 6,
    body: [
      {
        k: "p",
        text: "Walk up to the board in almost any plant and you’ll see yesterday. Yesterday’s output. Last week’s scrap. Last month’s recordable injuries. All of it accurate, and all of it too late to change.",
      },
      {
        k: "p",
        text: "That’s the limit of running a shift on results alone. By the time a number turns red, the thing that caused it happened hours or days ago. Leading indicators fix that. They show you what’s about to happen while there’s still time to do something about it.",
      },
      {
        k: "p",
        text: "This guide explains what leading indicators are, how they differ from lagging ones, which ones a supervisor can watch during a shift, and how to find the right ones for your own area. It also covers the mistake that makes them useless.",
      },
      {
        k: "h2",
        text: "What are leading indicators?",
      },
      {
        k: "p",
        text: "Leading indicators are measures that change before your results change. They track the conditions and activities that produce an outcome, not the outcome itself.",
      },
      {
        k: "p",
        text: "Think about a car. The fuel gauge is a leading indicator. Running out of gas on the highway is the result. One gives you a chance to act. The other only tells you that you didn’t.",
      },
      {
        k: "p",
        text: "On a plant floor, a result might be units shipped, scrap rate, or injuries. What comes first is different: whether the right people showed up qualified for their jobs, whether start-up checks were done, whether a small stop keeps repeating on the same machine. Each one can be seen during the shift, by the supervisor, at the workplace.",
      },
      {
        k: "p",
        text: "A useful one has three features. It’s connected to a result you care about. It can be checked often, ideally every shift. And the team can do something about it today.",
      },
      {
        k: "h2",
        text: "What’s the difference between leading and lagging indicators?",
      },
      {
        k: "p",
        text: "Lagging indicators look backward. They measure what already happened. Leading indicators look forward and measure what makes the result likely.",
      },
      {
        k: "p",
        text: "Here are a few pairs to make it concrete.",
      },
      {
        k: "ul",
        marked: true,
        items: [
          "**Lagging:** on-time delivery for the week. **Leading:** jobs started on schedule each shift.",
          "**Lagging:** scrap rate for the month. **Leading:** first-piece checks completed at every changeover.",
          "**Lagging:** injuries recorded. **Leading:** concerns raised by the crew, and how many got an answer.",
          "**Lagging:** overtime hours. **Leading:** positions covered by a qualified person at shift start.",
        ],
      },
      {
        k: "p",
        text: "You need both. Lagging indicators tell you whether you’re winning. Leading indicators tell you whether you’re about to. A plant that tracks only results is driving by the rear-view mirror, and a plant that tracks only activity never learns whether the activity worked.",
      },
      {
        k: "h2",
        text: "Why do most plant boards show only lagging results?",
      },
      {
        k: "p",
        text: "Because results are easy to count. The business system already produces them. Output, scrap, and downtime come out of a report every morning, so they go on the board.",
      },
      {
        k: "p",
        text: "Forward-looking measures take more thought. Somebody has to decide what actually predicts the result in this area, and then somebody has to check it every shift. That somebody is usually the supervisor, and most supervisors were never taught how.",
      },
      {
        k: "p",
        text: "So the board fills up with history. The morning meeting turns into a review of what went wrong yesterday, and the conversation is about explaining the miss instead of preventing the next one. For more ways to tighten day-to-day operations, see [Enhancing Efficiency in Manufacturing Operations: Top Strategies](/post/enhancing-efficiency-in-manufacturing-operations-top-strategies).",
      },
      {
        k: "h2",
        text: "Which leading indicators should a supervisor watch?",
      },
      {
        k: "p",
        text: "The right list depends on your process, but a few apply in nearly every plant. Start with two or three. A board with fifteen measures gets ignored.",
      },
      {
        k: "h3",
        text: "Present and qualified at shift start",
      },
      {
        k: "p",
        text: "Is every position filled, and is each person trained for the job they’re standing at today? This one predicts more bad shifts than anything else. A line running with an unqualified fill-in will show it in quality and output a few hours later.",
      },
      {
        k: "h3",
        text: "Start-up and changeover checks completed",
      },
      {
        k: "p",
        text: "Were the first-piece checks, settings, and material verifications done before the run started? A skipped check is invisible at 7:00 and expensive at 11:00.",
      },
      {
        k: "h3",
        text: "Repeating small stops",
      },
      {
        k: "p",
        text: "A jam that clears in thirty seconds doesn’t make the downtime report. Five of them in an hour on the same station is a warning. Counting them takes a tally sheet and a pencil.",
      },
      {
        k: "h3",
        text: "Concerns raised and answered",
      },
      {
        k: "p",
        text: "How many problems or hazards did the crew bring up this week, and how many got a reply? When the number raised drops to zero, it rarely means there are no problems. It usually means people stopped believing anyone would act.",
      },
      {
        k: "h3",
        text: "Handoff quality",
      },
      {
        k: "p",
        text: "Did the last shift pass down the open issues, and did this shift confirm them? A missed handoff is one of the most reliable predictors of a rough first hour.",
      },
      {
        k: "h2",
        text: "How do you find leading indicators for your own area?",
      },
      {
        k: "p",
        text: "Ask one question, and keep asking it: what happens before?",
      },
      {
        k: "p",
        text: "Take a result you want to improve. Say it’s late orders. What happens before an order ships late? The job started late. What happens before a job starts late? Material wasn’t staged. What happens before that? The pick list was printed after the shift began.",
      },
      {
        k: "p",
        text: "Now you have something to measure. “Pick lists ready before shift start” is a measure a supervisor can check in one minute, every day, and fix on the spot.",
      },
      {
        k: "p",
        text: "This is the method we teach in [Deckplate Data](/deckplate-data), our KPI training for supervisors, leads, and managers. Teams bring their own boards, work backward from one result that matters, and track a leading indicator against that result for a week to see whether it really predicts anything. Some don’t. Finding that out is part of the work.",
      },
      {
        k: "h2",
        text: "How should you react when a leading indicator moves?",
      },
      {
        k: "p",
        text: "Carefully. Not every dip is a signal.",
      },
      {
        k: "p",
        text: "Every measure bounces around a little from shift to shift for no particular reason. A supervisor who reacts to each bad hour will wear out the crew chasing noise, and miss the trend that matters. The tool for telling the difference is a run chart: plot the measure every shift, mark its usual range, and react when a point falls outside that range or when several points drift the same way.",
      },
      {
        k: "p",
        text: "That discipline takes practice. It’s also what separates a leader who uses the board from one who’s ruled by it.",
      },
      {
        k: "h2",
        text: "What makes leading indicators fail?",
      },
      {
        k: "p",
        text: "Blame. Nothing else comes close.",
      },
      {
        k: "p",
        text: "These measures depend on honest data, and people stop being honest the moment a bad number gets them in trouble. If a supervisor reports two unqualified fill-ins and gets yelled at, next week the report will say zero. The board looks better. The plant is worse off, because now nobody can see the problem coming.",
      },
      {
        k: "p",
        text: "The fix is leadership, not measurement. A manager has to respond to a bad number with “thanks, what do you need?” before anything else. The same goes for safety concerns. In [Deckplate Safety](/deckplate-safety), every concern gets an owner, a date, and a reply, because people keep reporting only when reporting leads somewhere.",
      },
      {
        k: "h2",
        text: "The takeaway on leading indicators",
      },
      {
        k: "p",
        text: "Results tell you what happened. Leading indicators tell you what’s coming, while you can still act. Three things to remember:",
      },
      {
        k: "ul",
        marked: true,
        items: [
          "Pick two or three leading indicators tied to a result you care about, and check them every shift.",
          "Find them by asking “what happens before?” until you reach something the team can fix today.",
          "Protect honest numbers. The first time bad news is punished is the last time you’ll hear it.",
        ],
      },
      {
        k: "p",
        text: "Most plants already have the data. What’s usually missing is a supervisor who knows how to stand at the board and lead from it. If you’d like to build that in your team, [request a consultation](/contact) and we’ll talk through what your boards are telling you.",
      },
    ],
  },
  {
    slug: "tier-meetings",
    title: "What Are Tier Meetings? How to Run One That Ends in Action",
    metaTitle: "What Are Tier Meetings? How to Run One That Ends in Action",
    keyword: "tier meetings",
    date: "2026-12-23",
    excerpt:
      "Tier meetings move problems from the floor to plant leaders. See what each tier covers and how a daily huddle ends in action.",
    topic: "Deckplate leadership",
    image: null,
    imageAlt: null,
    minutes: 6,
    body: [
      {
        k: "p",
        text: "A forklift mast has been leaking since Tuesday. The operator told his lead. The lead mentioned it to the supervisor. The supervisor meant to bring it up, but Wednesday was busy. It’s now Friday, the plant manager has never heard about it, and the operator has decided there’s no point reporting things.",
      },
      {
        k: "p",
        text: "Nobody in that story did anything wrong on purpose. The plant just has no reliable path for a problem to travel from the floor to someone who can fix it. Tier meetings are that path.",
      },
      {
        k: "p",
        text: "Done well, they take about ten minutes a level and move an issue from the line to plant leadership in a single morning. Done badly, they’re three more meetings where people read numbers off a board. This article covers what tier meetings are, what each tier is for, why so many of them stall, and how to run one that ends with something getting done.",
      },
      {
        k: "h2",
        text: "What are tier meetings?",
      },
      {
        k: "p",
        text: "Tier meetings are short, daily stand-up meetings held at each level of a plant, in sequence, so that information moves up and help moves down. You’ll also hear them called tiered meetings, daily huddles, or daily management meetings.",
      },
      {
        k: "p",
        text: "The structure is what makes them work. Each meeting feeds the next one. The crew meets first. Their supervisor carries what couldn’t be solved to the next level. That group carries what it can’t solve to plant leadership. Decisions and answers then travel back the same way.",
      },
      {
        k: "p",
        text: "Three things set tier meetings apart from a regular production meeting. They’re brief, usually ten to fifteen minutes. They happen standing, at a board, in the work area. And they follow the same agenda every day, so nobody has to prepare a presentation.",
      },
      {
        k: "h2",
        text: "What does each tier cover?",
      },
      {
        k: "p",
        text: "Most plants run three levels. Larger sites add a fourth. The names vary, but the purpose of each level is consistent.",
      },
      {
        k: "h3",
        text: "Tier 1: the crew at the start of the shift",
      },
      {
        k: "p",
        text: "This is the supervisor or team lead with the people who do the work. It covers safety, yesterday’s results, today’s plan, and anything standing in the way. Problems the crew can fix get fixed. Anything that needs outside help gets written down and carried up.",
      },
      {
        k: "h3",
        text: "Tier 2: supervisors with their manager",
      },
      {
        k: "p",
        text: "Here the supervisors and leads from an area meet with the area manager and support functions such as maintenance, quality, and scheduling. The focus is on problems that cross shift or department lines, and on getting resources to the teams that asked for them.",
      },
      {
        k: "h3",
        text: "Tier 3: plant leadership",
      },
      {
        k: "p",
        text: "The plant manager and staff look at the whole site. They deal with issues that need a decision, a budget, or a priority call, and they explain those decisions so the reasons travel back down with the answer.",
      },
      {
        k: "p",
        text: "The timing matters. If Tier 1 runs at 6:15, Tier 2 at 8:00, and Tier 3 at 9:30, a problem raised at shift start reaches the plant manager before mid-morning. Compare that with the forklift.",
      },
      {
        k: "h2",
        text: "Why do tier meetings turn into status reports?",
      },
      {
        k: "p",
        text: "It’s the most common failure, and you can spot it in a minute. Somebody reads the numbers. Heads nod. Everyone leaves. Nothing was decided, and tomorrow the same numbers get read again.",
      },
      {
        k: "p",
        text: "There are four usual reasons.",
      },
      {
        k: "ul",
        marked: true,
        items: [
          "**The board shows results only.** If every measure is yesterday’s output, there’s nothing to act on today. A board needs at least one leading indicator the team can influence this shift.",
          "**Problems are named but not owned.** “Line two is short on totes again” is an observation. Without a name and a date next to it, it’s also tomorrow’s observation.",
          "**Bad news gets punished.** When a red number earns a lecture, people learn to explain it away or stop reporting it.",
          "**Nothing comes back down.** A crew that escalates three issues and never hears an answer won’t escalate a fourth.",
        ],
      },
      {
        k: "p",
        text: "The underlying cause is nearly always the same. The plant built the meeting structure and skipped the leadership skill. We described that gap in [The Leadership Gap Starts at the Point of Execution](/post/the-leadership-gap-starts-at-the-point-of-execution): the point of execution is where a team decides whether a problem gets raised, and it deserves more attention than it usually gets.",
      },
      {
        k: "h2",
        text: "What should a Tier 1 meeting agenda look like?",
      },
      {
        k: "p",
        text: "Five steps, in the same order, every shift. Ten minutes total.",
      },
      {
        k: "ol",
        items: [
          "**Safety.** Any incident, near miss, or new hazard since the last shift. One concern from the crew.",
          "**Results.** How did the last shift do against its three priorities? Numbers only, no stories.",
          "**Plan.** What’s running today, who’s where, and what changed.",
          "**Problems.** What’s in the way? What can we fix ourselves, and what needs to go up?",
          "**Recognition.** One specific thing someone did well, by name.",
        ],
      },
      {
        k: "p",
        text: "Recognition isn’t a nice extra. It’s how a crew learns which behaviors the supervisor wants more of, and it takes thirty seconds.",
      },
      {
        k: "p",
        text: "Keep the meeting at the board, on your feet, and on the clock. A Tier 1 that drifts to twenty-five minutes will be cancelled the first time the schedule gets tight. Supervisors learn this five-step huddle, and practice running it with their own crew, in our [Deckplate Leader](/deckplate-leader) program.",
      },
      {
        k: "h2",
        text: "How do you make tier meetings end in action?",
      },
      {
        k: "p",
        text: "This is where tier meetings either earn their time or waste it. Four habits make the difference.",
      },
      {
        k: "h3",
        text: "End every problem with an owner and a date",
      },
      {
        k: "p",
        text: "No exceptions. If a problem is worth saying out loud, it’s worth writing down with one person’s name and a day next to it. “Maintenance” is not a name. “Dave, by Thursday” is.",
      },
      {
        k: "h3",
        text: "Agree on what gets escalated",
      },
      {
        k: "p",
        text: "Supervisors shouldn’t have to guess. Set clear triggers: a safety concern the crew can’t resolve, a problem open more than two days, anything that will miss a customer date. When a trigger is met, it goes to the next tier that morning.",
      },
      {
        k: "h3",
        text: "Close the loop",
      },
      {
        k: "p",
        text: "Every escalated item gets an answer, even if the answer is “not this month, and here’s why.” Start each tier meeting by reporting back on what went up yesterday. This one habit does more for trust than any poster on the wall.",
      },
      {
        k: "h3",
        text: "Put managers in the Tier 1 meeting",
      },
      {
        k: "p",
        text: "Not to run it. To listen. A manager who stands at the back of two Tier 1 huddles a week learns what the board isn’t showing, and the crew sees that the meeting matters to the people upstairs.",
      },
      {
        k: "p",
        text: "All four are leadership behaviors, not meeting mechanics. That’s why [Deckplate Data](/deckplate-data) teaches tiered meetings alongside reading the numbers, solving problems at the board, and talking about results without blame. Teams run their own tier meeting for a week between sessions and end each one with owners and dates.",
      },
      {
        k: "h2",
        text: "Do small plants need tier meetings?",
      },
      {
        k: "p",
        text: "Yes, though they may only need two tiers.",
      },
      {
        k: "p",
        text: "A shop with thirty people doesn’t need a four-level structure. It does need a crew huddle at the start of the shift and a short daily meeting where the owner or plant manager hears what the floor couldn’t solve. That’s a tier system. It’s just a compact one.",
      },
      {
        k: "p",
        text: "Small plants often get more out of it, too. With fewer layers, an issue raised at 6:15 can have a decision by 7:00.",
      },
      {
        k: "h2",
        text: "The takeaway on tier meetings",
      },
      {
        k: "p",
        text: "Tier meetings are a daily routine for moving problems up and answers down. They work when the leaders running them know what to do at the board. Three things to carry with you:",
      },
      {
        k: "ul",
        marked: true,
        items: [
          "Hold them in sequence, at the same time each day, so one level feeds the next.",
          "Use a fixed agenda: safety, results, plan, problems, recognition.",
          "End every problem with an owner and a date, and report back on what was escalated.",
        ],
      },
      {
        k: "p",
        text: "Pick one area and run a Tier 1 meeting this way for two weeks. Count the actions closed, not the meetings held. If you’d like your supervisors and managers trained to lead tier meetings on your own boards, [request a consultation](/contact) and tell us how your mornings run today.",
      },
    ],
  },
  {
    slug: "the-leadership-gap-starts-at-the-point-of-execution",
    title: "The Leadership Gap Starts at the Point of Execution",
    metaTitle: "Deckplate Leadership: The Gap at the Point of Execution",
    metaDescription:
      "Deckplate leadership is where strategy becomes daily behavior. See why the gap opens with supervisors and how to close it.",
    keyword: "deckplate leadership",
    date: "2026-11-17",
    excerpt:
      "The point of execution is where strategy becomes daily behavior. It is where a team decides whether a standard will be followed, whether a problem will be raised, and whether a customer commitment will be met.",
    topic: "Deckplate leadership",
    image: null,
    imageAlt: null,
    minutes: 1,
    body: [
      {
        k: "p",
        text: "The point of execution is where strategy becomes daily behavior. It is where a team decides whether a standard will be followed, whether a problem will be raised, and whether a customer commitment will be met.",
      },
      {
        k: "h2",
        text: "Deckplate leaders carry the daily mission",
      },
      {
        k: "p",
        text: "Leads and supervisors are often the closest leaders to the work and the people doing it. They set the tone for communication, safety, quality, accountability, and improvement. Yet they may receive less formal development than senior leaders who are farther from the daily operation.",
      },
      {
        k: "p",
        text: "This creates a leadership gap. Organizations may have a clear strategy, but the message can weaken as it moves toward the floor. A deckplate leader must translate priorities into clear expectations, listen to concerns, and help the team act with purpose.",
      },
      {
        k: "h2",
        text: "From doer to leader",
      },
      {
        k: "p",
        text: "The transition is not simply a promotion. It is a change in responsibility. Success is no longer measured only by what the individual can accomplish. It is measured by what the team can accomplish through clear direction, trust, coaching, and consistent standards.",
      },
      {
        k: "p",
        text: "Practical training helps leaders make that shift. It gives them tools for setting expectations, holding people accountable without micromanaging, leading difficult conversations, and connecting daily work to the mission.",
      },
      {
        k: "p",
        text: "When deckplate leaders are developed at the point of execution, organizations strengthen the link between strategy and results.",
      },
      {
        k: "p",
        text: "See how [The Deckplate System](/deckplate-system) develops leaders at every level of a plant, or start with [the supervisory skills every new supervisor needs](/post/supervisory-skills).",
      },
    ],
  },
  {
    slug: "who-is-training-the-deckplate-leader",
    title: "Who Is Training the Deckplate Leader?",
    metaTitle: "Deckplate Leader Training: Who Trains Your Supervisors?",
    metaDescription:
      "Deckplate leader training is often left to trial and error. See why new supervisors struggle and what practical training does.",
    keyword: "deckplate leader training",
    date: "2026-11-17",
    excerpt:
      "Organizations invest heavily in executive development, but the people leading work every day are often left to learn by trial and error.",
    topic: "Deckplate leadership",
    image: null,
    imageAlt: null,
    minutes: 1,
    body: [
      {
        k: "p",
        text: "Organizations invest heavily in executive development, but the people leading work every day are often left to learn by trial and error. The deckplate leader—the lead, supervisor, or first-line team leader—translates plans into action where performance, safety, and culture are shaped.",
      },
      {
        k: "h2",
        text: "The training gap is closest to the work",
      },
      {
        k: "p",
        text: "Many new deckplate leaders are promoted because they were strong individual contributors. Technical skill may earn the promotion, but it does not automatically prepare someone to set expectations, give feedback, handle conflict, or build trust.",
      },
      {
        k: "p",
        text: "Without practical support, new leaders can remain trapped in the doer mindset: fixing every problem themselves, avoiding difficult conversations, or enforcing standards inconsistently. Their teams notice—and the operation pays the price.",
      },
      {
        k: "h2",
        text: "Training should lead to action",
      },
      {
        k: "p",
        text: "Deckplate leadership development works best when it is practical, connected to real work, and reinforced after the training ends. Leaders need opportunities to practice communication, accountability, coaching, safety leadership, and decision-making with the people they actually lead.",
      },
      {
        k: "p",
        text: "That is why Lyric Performance Group focuses on on-site development built around the point of execution. The goal is not another information event. The goal is stronger leaders who can apply what they learn on the next shift.",
      },
      {
        k: "p",
        text: "The question is not whether deckplate leaders matter. It is whether organizations are giving them the support they need to lead well.",
      },
      {
        k: "p",
        text: "[The Deckplate Leader](/deckplate-leader) is our on-site supervisor training for manufacturers. For the skills it builds, read [What Are Supervisory Skills?](/post/supervisory-skills)",
      },
    ],
  },
  {
    slug: "executive-coaching-for-the-fewpractical-leadership-support-for-the-many",
    title:
      "Executive Coaching for the Few—Practical Leadership Support for the Many",
    metaTitle: "Leadership Support for Supervisors, Not Only Executives",
    metaDescription:
      "Leadership support for supervisors is rare, while executive coaching goes to a few. See what practical support looks like.",
    keyword: "leadership support for supervisors",
    date: "2026-11-17",
    excerpt:
      "Executive coaching can be valuable, but access to high-touch leadership support is often concentrated among senior leaders. Meanwhile, thousands of deckplate leaders make decisions every day without comparable support.",
    topic: "Coaching",
    image: null,
    imageAlt: null,
    minutes: 1,
    body: [
      {
        k: "p",
        text: "Executive coaching can be valuable, but access to high-touch leadership support is often concentrated among senior leaders and selected high-potential employees. Meanwhile, thousands of deckplate leaders are making decisions every day without comparable support.",
      },
      {
        k: "h2",
        text: "The many lead where the work happens",
      },
      {
        k: "p",
        text: "A deckplate supervisor may be responsible for staffing, safety, quality, output, customer commitments, and team morale—often while learning a new leadership role for the first time. The conversations they have on a shift can shape retention, engagement, and performance.",
      },
      {
        k: "p",
        text: "These leaders do not need a smaller version of an executive program. They need support designed for their reality: practical tools, real scenarios, peer discussion, role-play, and action plans that fit the pace of operations.",
      },
      {
        k: "h2",
        text: "Leadership development should be closer to the work",
      },
      {
        k: "p",
        text: "On-site training brings development to the environment where leaders must apply it. It can address the real handoffs, standards, conversations, and risks that shape a team’s results. It also gives leaders a shared language for trust, communication, accountability, and performance.",
      },
      {
        k: "p",
        text: "The aim is not to replace executive coaching. It is to extend meaningful leadership development to the people who influence the daily experience of the largest part of the workforce.",
      },
      {
        k: "p",
        text: "If executive coaching develops a few leaders at the top, practical deckplate leadership development helps strengthen the organization from the point of execution upward.",
      },
      {
        k: "p",
        text: "[The Deckplate Manager](/deckplate-manager) and [The Deckplate Leader](/deckplate-leader) bring that support on site, to the people running each shift.",
      },
    ],
  },
  {
    slug: "investing-in-employee-development-for-manufacturing-success",
    title: "Investing in Employee Development for Manufacturing Success",
    metaTitle: "Employee Development in Manufacturing: A Practical Guide",
    metaDescription:
      "Employee development in manufacturing: why it matters, how to assess training needs, and ways to build skills on the floor.",
    keyword: "employee development in manufacturing",
    date: "2026-10-27",
    excerpt:
      "The key to sustained success in manufacturing lies not just in advanced machinery or innovative products, but in the people behind them.",
    topic: "Employee development",
    image:
      "/images/blog/investing-in-employee-development-for-manufacturing-success.jpg",
    imageAlt:
      "Eye-level view of a training session in a manufacturing facility",
    minutes: 5,
    body: [
      {
        k: "p",
        text: "In the competitive landscape of manufacturing, the key to sustained success lies not just in advanced machinery or innovative products, but in the people behind them. Investing in employee development is crucial for fostering a skilled workforce that can adapt to changing technologies and market demands. This post explores the importance of employee development in the manufacturing sector, practical strategies for implementation, and the long-term benefits that come from prioritizing workforce growth.",
      },
      {
        k: "h2",
        text: "The Importance of Employee Development",
      },
      {
        k: "p",
        text: "Employee development encompasses a range of activities aimed at improving the skills, knowledge, and competencies of workers. In manufacturing, where technology and processes are constantly evolving, continuous learning is essential. Here are several reasons why investing in employee development is vital:",
      },
      {
        k: "h3",
        text: "1. Enhanced Skills and Competencies",
      },
      {
        k: "p",
        text: "As manufacturing technologies evolve, so too must the skills of the workforce. Regular training ensures that employees are equipped with the latest knowledge and techniques. For instance, a company that invests in training for new machinery can significantly reduce errors and increase productivity.",
      },
      {
        k: "h3",
        text: "2. Increased Employee Engagement",
      },
      {
        k: "p",
        text: "Employees who feel that their employer is invested in their growth are more likely to be engaged and motivated. This engagement translates into higher productivity and lower turnover rates. A study by Gallup found that organizations with high employee engagement levels see 21% greater profitability.",
      },
      {
        k: "h3",
        text: "3. Improved Safety Standards",
      },
      {
        k: "p",
        text: "Manufacturing environments can be hazardous. Regular training on safety protocols not only protects employees but also reduces the risk of accidents and associated costs. Companies that prioritize safety training often see a decrease in workplace injuries, leading to a more stable workforce.",
      },
      {
        k: "h3",
        text: "4. Adaptability to Change",
      },
      {
        k: "p",
        text: "The manufacturing industry is subject to rapid changes due to technological advancements and market shifts. A well-trained workforce can adapt more quickly to these changes, ensuring that the company remains competitive. For example, employees trained in lean manufacturing principles can help streamline processes and reduce waste.",
      },
      {
        k: "h3",
        text: "5. Talent Retention",
      },
      {
        k: "p",
        text: "Investing in employee development can significantly enhance talent retention. Employees are more likely to stay with a company that offers opportunities for growth and advancement. This not only saves costs associated with hiring and training new employees but also preserves institutional knowledge.",
      },
      {
        k: "h2",
        text: "Strategies for Effective Employee Development",
      },
      {
        k: "p",
        text: "Implementing an effective employee development program requires a strategic approach. Here are some practical strategies that manufacturing companies can adopt:",
      },
      {
        k: "h3",
        text: "1. Assess Training Needs",
      },
      {
        k: "p",
        text: "Before implementing any training program, it is essential to assess the specific needs of the workforce. Conduct surveys, interviews, or performance reviews to identify skill gaps and areas for improvement. This targeted approach ensures that training is relevant and effective.",
      },
      {
        k: "h3",
        text: "2. Offer Diverse Learning Opportunities",
      },
      {
        k: "p",
        text: "Different employees have different learning styles. Providing a variety of training methods—such as hands-on workshops, online courses, and mentorship programs—can cater to these diverse needs. For instance, a combination of classroom training and on-the-job training can be particularly effective in manufacturing settings.",
      },
      {
        k: "h3",
        text: "3. Foster a Culture of Continuous Learning",
      },
      {
        k: "p",
        text: "Encouraging a culture of continuous learning within the organization can motivate employees to pursue personal and professional growth. This can be achieved by recognizing and rewarding employees who take the initiative to learn new skills or share knowledge with their peers.",
      },
      {
        k: "h3",
        text: "4. Collaborate with Educational Institutions",
      },
      {
        k: "p",
        text: "Partnering with local colleges or vocational schools can provide access to specialized training programs. These partnerships can also create internship opportunities, allowing students to gain practical experience while providing companies with a pipeline of potential future employees.",
      },
      {
        k: "h3",
        text: "5. Evaluate and Adapt Training Programs",
      },
      {
        k: "p",
        text: "Regularly evaluating the effectiveness of training programs is crucial. Gather feedback from participants and assess performance improvements to determine what works and what doesn’t. This ongoing evaluation allows for adjustments that can enhance the training experience.",
      },
      {
        k: "h2",
        text: "Case Studies of Successful Employee Development",
      },
      {
        k: "p",
        text: "To illustrate the impact of employee development, let’s look at a few examples of manufacturing companies that have successfully implemented training programs.",
      },
      {
        k: "h3",
        text: "Case Study 1: Toyota",
      },
      {
        k: "p",
        text: "Toyota is renowned for its commitment to employee development through its Toyota Production System (TPS). The company emphasizes continuous improvement and provides extensive training to its employees. This approach has led to increased efficiency, reduced waste, and a strong culture of teamwork. As a result, Toyota consistently ranks among the top manufacturers in the world.",
      },
      {
        k: "h3",
        text: "Case Study 2: General Electric (GE)",
      },
      {
        k: "p",
        text: "General Electric has invested heavily in employee development through its GE Crotonville leadership training center. This facility offers programs focused on leadership, innovation, and technical skills. By fostering a culture of learning, GE has been able to adapt to market changes and maintain its competitive edge.",
      },
      {
        k: "h3",
        text: "Case Study 3: 3M",
      },
      {
        k: "p",
        text: "3M is another example of a company that prioritizes employee development. The company encourages employees to spend 15% of their time on projects of their choice, fostering innovation and creativity. This investment in employee autonomy and development has led to numerous successful products and a strong reputation in the manufacturing sector.",
      },
      {
        k: "h2",
        text: "The Long-Term Benefits of Employee Development",
      },
      {
        k: "p",
        text: "Investing in employee development yields numerous long-term benefits for manufacturing companies. Here are some key advantages:",
      },
      {
        k: "h3",
        text: "1. Increased Productivity",
      },
      {
        k: "p",
        text: "A well-trained workforce is generally more productive. Employees who are confident in their skills can work more efficiently, leading to higher output and better quality products.",
      },
      {
        k: "h3",
        text: "2. Enhanced Innovation",
      },
      {
        k: "p",
        text: "When employees are encouraged to learn and grow, they are more likely to contribute innovative ideas. This creativity can lead to new products, improved processes, and a competitive advantage in the market.",
      },
      {
        k: "h3",
        text: "3. Stronger Company Reputation",
      },
      {
        k: "p",
        text: "Companies that invest in their employees often develop a positive reputation in the industry. This can attract top talent and foster customer loyalty, as consumers are increasingly drawn to businesses that prioritize their workforce.",
      },
      {
        k: "h3",
        text: "4. Better Financial Performance",
      },
      {
        k: "p",
        text: "Ultimately, the combination of increased productivity, innovation, and a strong reputation leads to improved financial performance. Companies that prioritize employee development often see higher profits and a better return on investment.",
      },
      {
        k: "h2",
        text: "Conclusion",
      },
      {
        k: "p",
        text: "Investing in employee development is not just a trend; it is a necessity for manufacturing success. By enhancing skills, increasing engagement, and fostering a culture of continuous learning, companies can build a strong workforce capable of navigating the challenges of the industry. The long-term benefits—ranging from increased productivity to better financial performance—make it clear that prioritizing employee development is a strategic move that pays off.",
      },
      {
        k: "p",
        text: "As the manufacturing landscape continues to evolve, companies must take proactive steps to invest in their most valuable asset: their employees. By doing so, they can ensure not only their own success but also the growth and development of their workforce.",
      },
      {
        k: "p",
        text: "Now is the time to take action. Evaluate your current employee development strategies and consider how you can enhance them to foster a more skilled and engaged workforce. The future of your manufacturing success depends on it.",
      },
      {
        k: "p",
        text: "Developing the people who lead each shift is a good place to start. See [The Deckplate System](/deckplate-system), our leadership development program for manufacturers, and [What Are Supervisory Skills?](/post/supervisory-skills)",
      },
    ],
  },
  {
    slug: "boost-safety-standards-in-industrial-manufacturing-today",
    title: "Boost Safety Standards in Industrial Manufacturing Today",
    metaTitle: "How to Improve Manufacturing Safety Standards on the Floor",
    metaDescription:
      "Manufacturing safety depends on daily habits. See practical ways to raise standards, from training to safety communication.",
    keyword: "manufacturing safety",
    date: "2026-10-27",
    excerpt:
      "With more complex operations and new technology on the floor, the need for robust safety standards has never been more critical.",
    topic: "Safety",
    image:
      "/images/blog/boost-safety-standards-in-industrial-manufacturing-today.jpg",
    imageAlt: "Eye-level view of a safety helmet on a factory floor",
    minutes: 4,
    body: [
      {
        k: "p",
        text: "In the fast-paced world of industrial manufacturing, safety is not just a priority; it is a necessity. With the increasing complexity of operations and the introduction of advanced technologies, the need for robust safety standards has never been more critical. In this blog post, we will explore effective strategies to enhance safety standards in industrial manufacturing, ensuring a safer working environment for all employees.",
      },
      {
        k: "h2",
        text: "Understanding the Importance of Safety Standards",
      },
      {
        k: "p",
        text: "Safety standards in industrial manufacturing serve as guidelines that help organizations minimize risks and protect their workforce. These standards are essential for several reasons:",
      },
      {
        k: "ul",
        items: [
          "Employee Well-being: A safe workplace reduces the likelihood of accidents and injuries, fostering a healthier workforce.",
          "Regulatory Compliance: Adhering to safety standards ensures compliance with local and national regulations, avoiding legal repercussions.",
          "Operational Efficiency: A safe environment leads to fewer disruptions, enhancing productivity and efficiency.",
          "Reputation Management: Companies known for prioritizing safety attract better talent and maintain a positive public image.",
        ],
      },
      {
        k: "h2",
        text: "Key Components of Effective Safety Standards",
      },
      {
        k: "p",
        text: "To boost safety standards in industrial manufacturing, organizations should focus on several key components:",
      },
      {
        k: "h3",
        text: "Risk Assessment and Management",
      },
      {
        k: "p",
        text: "Conducting thorough risk assessments is the first step in identifying potential hazards. This involves:",
      },
      {
        k: "ul",
        items: [
          "Identifying Hazards: Regularly inspect the workplace to identify physical, chemical, and ergonomic hazards.",
          "Evaluating Risks: Assess the likelihood and severity of each identified hazard.",
          "Implementing Controls: Develop strategies to mitigate risks, such as engineering controls, administrative controls, and personal protective equipment (PPE).",
        ],
      },
      {
        k: "h3",
        text: "Training and Education",
      },
      {
        k: "p",
        text: "Training employees on safety protocols is crucial for fostering a culture of safety. Effective training programs should include:",
      },
      {
        k: "ul",
        items: [
          "Orientation Programs: New employees should receive comprehensive safety training upon hiring.",
          "Ongoing Training: Regular refresher courses ensure that all employees stay updated on safety practices.",
          "Emergency Response Training: Employees should be trained on how to respond in case of emergencies, including evacuation procedures and first aid.",
        ],
      },
      {
        k: "h3",
        text: "Safety Equipment and Technology",
      },
      {
        k: "p",
        text: "Investing in the right safety equipment and technology can significantly enhance workplace safety. Consider the following:",
      },
      {
        k: "ul",
        items: [
          "Personal Protective Equipment (PPE): Ensure that employees have access to appropriate PPE, such as helmets, gloves, and goggles.",
          "Safety Sensors and Alarms: Implement technology that detects hazards and alerts employees to potential dangers.",
          "Automated Systems: Use automation to reduce human error in high-risk tasks, such as machine operation.",
        ],
      },
      {
        k: "h2",
        text: "Creating a Safety Culture",
      },
      {
        k: "p",
        text: "A strong safety culture is essential for the successful implementation of safety standards. Here are some strategies to cultivate this culture:",
      },
      {
        k: "h3",
        text: "Leadership Commitment",
      },
      {
        k: "p",
        text: "Leadership plays a vital role in promoting safety. Leaders should:",
      },
      {
        k: "ul",
        items: [
          "Lead by Example: Demonstrate a commitment to safety by adhering to safety protocols and encouraging others to do the same.",
          "Communicate Openly: Foster an environment where employees feel comfortable reporting safety concerns without fear of retaliation.",
        ],
      },
      {
        k: "h3",
        text: "Employee Involvement",
      },
      {
        k: "p",
        text: "Engaging employees in safety initiatives can enhance their commitment to safety. Consider these approaches:",
      },
      {
        k: "ul",
        items: [
          "Safety Committees: Establish committees that include employees from various departments to discuss safety issues and propose solutions.",
          "Feedback Mechanisms: Create channels for employees to provide feedback on safety practices and suggest improvements.",
        ],
      },
      {
        k: "h3",
        text: "Recognition and Rewards",
      },
      {
        k: "p",
        text: "Recognizing and rewarding safe behavior can motivate employees to prioritize safety. Implement a recognition program that:",
      },
      {
        k: "ul",
        items: [
          "Acknowledges Safe Practices: Highlight employees who consistently follow safety protocols.",
          "Offers Incentives: Provide rewards for teams that achieve safety milestones, such as zero accidents over a specific period.",
        ],
      },
      {
        k: "h2",
        text: "Monitoring and Continuous Improvement",
      },
      {
        k: "p",
        text: "To ensure that safety standards remain effective, organizations must continuously monitor and improve their safety practices. This involves:",
      },
      {
        k: "h3",
        text: "Regular Audits and Inspections",
      },
      {
        k: "p",
        text: "Conducting regular safety audits and inspections helps identify areas for improvement. Key steps include:",
      },
      {
        k: "ul",
        items: [
          "Scheduled Inspections: Perform routine inspections to ensure compliance with safety standards.",
          "Incident Investigations: Analyze accidents and near-misses to identify root causes and implement corrective actions.",
        ],
      },
      {
        k: "h3",
        text: "Data Analysis",
      },
      {
        k: "p",
        text: "Utilizing data to track safety performance can provide valuable insights. Organizations should:",
      },
      {
        k: "ul",
        items: [
          "Collect Data: Gather data on incidents, near-misses, and safety training participation.",
          "Analyze Trends: Identify patterns and trends to inform safety initiatives and allocate resources effectively.",
        ],
      },
      {
        k: "h3",
        text: "Adapting to Change",
      },
      {
        k: "p",
        text: "As industries evolve, so do safety standards. Organizations should stay informed about changes in regulations and best practices. This can be achieved by:",
      },
      {
        k: "ul",
        items: [
          "Participating in Industry Groups: Join industry associations that focus on safety to stay updated on the latest trends and regulations.",
          "Investing in Research: Support research initiatives that explore new safety technologies and practices.",
        ],
      },
      {
        k: "h2",
        text: "Case Studies: Successful Implementation of Safety Standards",
      },
      {
        k: "h3",
        text: "Case Study 1: Manufacturing Plant A",
      },
      {
        k: "p",
        text: "Manufacturing Plant A implemented a comprehensive safety program that included regular training sessions and the introduction of advanced safety technology. As a result, the plant saw a 30% reduction in workplace accidents within the first year. Employees reported feeling more confident in their ability to identify and mitigate hazards.",
      },
      {
        k: "h3",
        text: "Case Study 2: Manufacturing Plant B",
      },
      {
        k: "p",
        text: "Manufacturing Plant B focused on creating a safety culture by involving employees in safety committees and recognizing safe practices. This initiative led to a 50% decrease in near-miss incidents over two years, demonstrating the effectiveness of employee engagement in enhancing safety standards.",
      },
      {
        k: "h2",
        text: "Conclusion",
      },
      {
        k: "p",
        text: "Boosting safety standards in industrial manufacturing is not just about compliance; it is about creating a culture that prioritizes the well-being of employees. By implementing effective risk management strategies, investing in training and technology, and fostering a strong safety culture, organizations can significantly reduce accidents and enhance productivity.",
      },
      {
        k: "p",
        text: "As we move forward, it is essential for all stakeholders in the manufacturing industry to commit to continuous improvement in safety practices. The safety of employees should always come first, and by taking proactive steps today, we can ensure a safer tomorrow for everyone involved in industrial manufacturing.",
      },
      {
        k: "p",
        text: "Now is the time to assess your current safety standards and make the necessary changes to protect your workforce. What steps will you take today to enhance safety in your organization?",
      },
      {
        k: "p",
        text: "Safety holds when leaders talk about it every shift. See [Deckplate Safety](/deckplate-safety), our safety leadership training, and read about [leading indicators](/post/leading-indicators) and [shift handover](/post/shift-handover).",
      },
    ],
  },
  {
    slug: "enhancing-efficiency-in-manufacturing-operations-top-strategies",
    title: "Enhancing Efficiency in Manufacturing Operations: Top Strategies",
    metaTitle: "Manufacturing Efficiency: Practical Strategies for Plants",
    metaDescription:
      "Manufacturing efficiency improves when problems surface early. See practical strategies to cut waste and run a better plant.",
    keyword: "manufacturing efficiency",
    date: "2026-10-27",
    excerpt:
      "Manufacturing operations often face challenges that hold back productivity. Practical strategies, with examples, to help a plant run better.",
    topic: "Efficiency",
    image:
      "/images/blog/enhancing-efficiency-in-manufacturing-operations-top-strategies.jpg",
    imageAlt: "High angle view of a modern manufacturing facility",
    minutes: 4,
    body: [
      {
        k: "p",
        text: "Manufacturing operations are the backbone of many economies, yet they often face challenges that hinder productivity and efficiency. In a competitive landscape, manufacturers must continuously seek ways to enhance their operations. This blog post explores effective strategies to improve efficiency in manufacturing, providing practical insights and examples to help organizations thrive.",
      },
      {
        k: "h2",
        text: "Understanding the Importance of Efficiency in Manufacturing",
      },
      {
        k: "p",
        text: "Efficiency in manufacturing is not just about reducing costs; it encompasses the entire production process, from raw material procurement to product delivery. High efficiency leads to:",
      },
      {
        k: "ul",
        items: [
          "Increased productivity: More output with the same resources.",
          "Cost savings: Lower operational costs through waste reduction.",
          "Improved quality: Consistent product quality enhances customer satisfaction.",
          "Faster time-to-market: Quicker production cycles allow for rapid response to market demands.",
        ],
      },
      {
        k: "p",
        text: "By focusing on efficiency, manufacturers can achieve a competitive edge and ensure long-term sustainability.",
      },
      {
        k: "h2",
        text: "Streamlining Processes with Lean Manufacturing",
      },
      {
        k: "p",
        text: "Lean manufacturing is a methodology aimed at minimizing waste without sacrificing productivity. It emphasizes value creation for the customer while eliminating non-value-added activities. Here are key principles of lean manufacturing:",
      },
      {
        k: "h3",
        text: "1. Identify Value",
      },
      {
        k: "p",
        text: "Understanding what constitutes value from the customer's perspective is crucial. This involves analyzing customer needs and aligning production processes to meet those needs effectively.",
      },
      {
        k: "h3",
        text: "2. Map the Value Stream",
      },
      {
        k: "p",
        text: "Creating a value stream map helps visualize the flow of materials and information throughout the production process. This mapping identifies areas of waste and opportunities for improvement.",
      },
      {
        k: "h3",
        text: "3. Create Flow",
      },
      {
        k: "p",
        text: "Ensuring a smooth flow of materials and information reduces delays and bottlenecks. This can involve reorganizing workstations or implementing just-in-time (JIT) inventory systems.",
      },
      {
        k: "h3",
        text: "4. Establish Pull Systems",
      },
      {
        k: "p",
        text: "Instead of pushing products through the production line, pull systems allow production to be driven by customer demand. This reduces excess inventory and enhances responsiveness.",
      },
      {
        k: "h3",
        text: "5. Pursue Perfection",
      },
      {
        k: "p",
        text: "Continuous improvement is at the heart of lean manufacturing. Regularly reviewing processes and seeking feedback from employees can lead to ongoing enhancements.",
      },
      {
        k: "h2",
        text: "Implementing Automation and Technology",
      },
      {
        k: "p",
        text: "Incorporating automation and technology into manufacturing processes can significantly boost efficiency. Here are some ways to leverage technology:",
      },
      {
        k: "h3",
        text: "1. Robotics",
      },
      {
        k: "p",
        text: "Robots can perform repetitive tasks with precision and speed, reducing human error and increasing output. For example, automotive manufacturers use robotic arms for assembly, improving consistency and reducing labor costs.",
      },
      {
        k: "h3",
        text: "2. Internet of Things (IoT)",
      },
      {
        k: "p",
        text: "IoT devices can monitor equipment performance in real-time, allowing for predictive maintenance. This minimizes downtime and extends the lifespan of machinery.",
      },
      {
        k: "h3",
        text: "3. Advanced Analytics",
      },
      {
        k: "p",
        text: "Data analytics can provide insights into production processes, helping identify inefficiencies and areas for improvement. By analyzing data, manufacturers can make informed decisions that enhance productivity.",
      },
      {
        k: "h3",
        text: "4. Cloud Computing",
      },
      {
        k: "p",
        text: "Cloud-based solutions facilitate collaboration and data sharing across departments. This improves communication and ensures that all stakeholders have access to the latest information.",
      },
      {
        k: "h2",
        text: "Fostering a Culture of Continuous Improvement",
      },
      {
        k: "p",
        text: "Creating a culture that encourages continuous improvement is essential for long-term success. Here are strategies to foster such a culture:",
      },
      {
        k: "h3",
        text: "1. Employee Involvement",
      },
      {
        k: "p",
        text: "Engaging employees in decision-making processes empowers them to contribute ideas for improvement. Regular brainstorming sessions and feedback mechanisms can facilitate this involvement.",
      },
      {
        k: "h3",
        text: "2. Training and Development",
      },
      {
        k: "p",
        text: "Investing in employee training ensures that the workforce is equipped with the latest skills and knowledge. Continuous learning opportunities can lead to innovative solutions and improved efficiency.",
      },
      {
        k: "h3",
        text: "3. Recognition and Rewards",
      },
      {
        k: "p",
        text: "Acknowledging and rewarding employees for their contributions to efficiency improvements can motivate others to participate actively. Implementing recognition programs can enhance morale and productivity.",
      },
      {
        k: "h2",
        text: "Optimizing Supply Chain Management",
      },
      {
        k: "p",
        text: "An efficient supply chain is critical for manufacturing success. Here are strategies to optimize supply chain management:",
      },
      {
        k: "h3",
        text: "1. Supplier Relationships",
      },
      {
        k: "p",
        text: "Building strong relationships with suppliers can lead to better communication and collaboration. This can result in improved quality, reduced lead times, and cost savings.",
      },
      {
        k: "h3",
        text: "2. Inventory Management",
      },
      {
        k: "p",
        text: "Implementing effective inventory management practices, such as JIT inventory, can reduce holding costs and minimize waste. Regularly reviewing inventory levels ensures that materials are available when needed without excess.",
      },
      {
        k: "h3",
        text: "3. Logistics Optimization",
      },
      {
        k: "p",
        text: "Streamlining logistics processes can enhance delivery times and reduce transportation costs. Utilizing technology for route optimization and real-time tracking can improve overall efficiency.",
      },
      {
        k: "h2",
        text: "Embracing Sustainability Practices",
      },
      {
        k: "p",
        text: "Sustainability is becoming increasingly important in manufacturing. Implementing eco-friendly practices can enhance efficiency while benefiting the environment. Here are some strategies:",
      },
      {
        k: "h3",
        text: "1. Energy Efficiency",
      },
      {
        k: "p",
        text: "Investing in energy-efficient machinery and practices can reduce operational costs. For example, using LED lighting and optimizing heating and cooling systems can lead to significant energy savings.",
      },
      {
        k: "h3",
        text: "2. Waste Reduction",
      },
      {
        k: "p",
        text: "Implementing recycling programs and reducing material waste can lower costs and improve sustainability. Manufacturers can explore ways to repurpose waste materials or collaborate with partners for recycling initiatives.",
      },
      {
        k: "h3",
        text: "3. Sustainable Sourcing",
      },
      {
        k: "p",
        text: "Choosing sustainable materials and suppliers can enhance brand reputation and appeal to environmentally conscious consumers. This can also lead to cost savings in the long run.",
      },
      {
        k: "h2",
        text: "Measuring and Analyzing Performance",
      },
      {
        k: "p",
        text: "To enhance efficiency, manufacturers must measure and analyze performance regularly. Key performance indicators (KPIs) can provide valuable insights into operational effectiveness. Here are some important KPIs to consider:",
      },
      {
        k: "h3",
        text: "1. Overall Equipment Effectiveness (OEE)",
      },
      {
        k: "p",
        text: "OEE measures the efficiency of manufacturing equipment by considering availability, performance, and quality. This metric helps identify areas for improvement.",
      },
      {
        k: "h3",
        text: "2. Cycle Time",
      },
      {
        k: "p",
        text: "Monitoring cycle time—the time it takes to complete a production cycle—can help identify bottlenecks and streamline processes.",
      },
      {
        k: "h3",
        text: "3. First Pass Yield (FPY)",
      },
      {
        k: "p",
        text: "FPY measures the percentage of products manufactured correctly without rework. A high FPY indicates efficient processes and quality control.",
      },
      {
        k: "h3",
        text: "4. Inventory Turnover",
      },
      {
        k: "p",
        text: "This metric measures how often inventory is sold and replaced over a specific period. A high inventory turnover rate indicates efficient inventory management.",
      },
      {
        k: "h2",
        text: "Conclusion",
      },
      {
        k: "p",
        text: "Enhancing efficiency in manufacturing operations is a multifaceted endeavor that requires a strategic approach. By implementing lean manufacturing principles, embracing technology, fostering a culture of continuous improvement, optimizing supply chains, and measuring performance, manufacturers can achieve significant gains in productivity and cost savings.",
      },
      {
        k: "p",
        text: "The journey toward efficiency is ongoing, and organizations must remain adaptable to changing market demands and technological advancements. By prioritizing efficiency, manufacturers can not only survive but thrive in an increasingly competitive landscape.",
      },
      {
        k: "p",
        text: "As you consider these strategies, think about how you can apply them in your own operations. Start small, measure your progress, and continuously seek ways to improve. The path to enhanced efficiency is a journey worth taking.",
      },
      {
        k: "p",
        text: "Efficiency gains last when leads and managers can act on the numbers. See [Deckplate Data](/deckplate-data), our KPI training for supervisors, and read about [tier meetings](/post/tier-meetings) and [leading indicators](/post/leading-indicators).",
      },
    ],
  },
];

/** Every post, newest first. Posts with the same date keep the order above. */
export const postBodies = [...allPostBodies].sort((a, b) => b.date.localeCompare(a.date));

export const postHref = (slug: string) => `/post/${slug}`;

/** "2026-11-17" → "Nov 17, 2026" */
export function formatDate(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
