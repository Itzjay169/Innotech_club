export type DomainId = 'web' | 'aiml' | 'design' | 'cp';

export interface TechDomain {
  id: DomainId;
  title: string;
  shortLabel: string;
  tagline: string;
  description: string;
  accentColor: string;
  badgeVariant: 'blue' | 'cyan' | 'yellow' | 'purple';
  stackTags: string[];
  weeklyActivity: string;
  starterChallenge: string;
  skillsYouBuild: string[];
}

export interface ClubEvent {
  id: string;
  category: 'upcoming' | 'past';
  day: string;
  monthYear: string;
  title: string;
  badge: string;
  venue: string;
  timeWindow: string;
  summary: string;
  highlights: string[];
  isVerified: boolean;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'keynote' | 'quiz' | 'interviews';
  categoryLabel: string;
  timestamp: string;
  location: string;
}

export const CLUB_META = {
  name: 'Innotech Club',
  shortName: 'INNOTECH',
  tagline: "Pioneering Tomorrow's Tech Today",
  department: 'Department of Computer Science & Engineering',
  university: 'GIET University, Gunupur',
  campusAddress: 'Administrative Block, GIET Rd, Gunupur, Rayagada, Odisha 765022, India',
  coordinates: '19.048121° N, 83.832107° E',
  eventBanner: 'AVYAKT 5.0 · UI Pirates — Design the Innotech Nexus',
  motto: 'Chart the Code. Craft the Interface. Claim the Crown.',
};

export const HERO_METRICS = [
  { label: 'Technical Domains', value: 4, suffix: '', note: 'Web · AI/ML · Design · CP' },
  { label: 'Verified Moments', value: 9, suffix: '+', note: 'Recruitment Session 2026' },
  { label: 'Sprint Window', value: 60, suffix: 'm', note: 'UI Pirates AVYAKT 5.0' },
  { label: 'Active Cohort', value: 2026, suffix: '', note: 'CSE · GIET University' },
];

export const CLUB_PILLARS = [
  {
    id: 'learn',
    code: '01 / LEARN',
    title: 'Explore Beyond Syllabi',
    description:
      'Interactive tech talks, guided workshops, and live Kahoot-style AI & coding quizzes that turn curiosity into practical engineering intuition.',
    badge: 'Workshops & Talks',
  },
  {
    id: 'build',
    code: '02 / BUILD',
    title: 'Ship Real Interfaces',
    description:
      'From component design systems to rapid AI-augmented prototyping sprints like UI Pirates, members build accessible, responsive web products.',
    badge: 'Projects & Sprints',
  },
  {
    id: 'collaborate',
    code: '03 / COLLABORATE',
    title: 'Peer Panel Mentorship',
    description:
      'Small-group technical conversations, senior-to-junior feedback loops, and multidisciplinary squads spanning web, AI, UI design, and algorithms.',
    badge: 'Community Driven',
  },
  {
    id: 'compete',
    code: '04 / COMPETE',
    title: 'AVYAKT 5.0 & Beyond',
    description:
      'Flagship technical events under AVYAKT 5.0 where undergraduate builders across branches prototype, solve algorithmic challenges, and pitch.',
    badge: 'Tech Showcase',
  },
];

export const TECH_DOMAINS: TechDomain[] = [
  {
    id: 'web',
    title: 'Web Development',
    shortLabel: 'WEB DEV',
    tagline: 'Accessible, responsive architectures for the modern web.',
    description:
      'Building resilient user-facing products using semantic HTML, TypeScript, React, design systems, and progressive enhancement across mobile and desktop viewports.',
    accentColor: '#2E9DDE',
    badgeVariant: 'blue',
    stackTags: ['React 19', 'TypeScript', 'Design Systems', 'WCAG AA'],
    weeklyActivity: 'Component architecture labs & responsive UI code reviews (sample club track)',
    starterChallenge:
      'Craft an accessible club showcase with keyboard-navigable tabs, live form validation, and zero horizontal overflow at 375px.',
    skillsYouBuild: [
      'Component API design & semantic landmarks',
      'Performance budgets & responsive grid systems',
      'Accessible dialogs, tabs, and state management',
    ],
  },
  {
    id: 'aiml',
    title: 'AI / ML',
    shortLabel: 'AI / ML',
    tagline: 'Models, data reasoning, and human-centered AI workflows.',
    description:
      'Exploring supervised & deep learning fundamentals, prompt engineering, and AI-assisted product workflows—featured prominently in our Recruitment 2026 ML quiz.',
    accentColor: '#38BDF8',
    badgeVariant: 'cyan',
    stackTags: ['Python', 'Supervised ML', 'Prompt Systems', 'Model Eval'],
    weeklyActivity: 'Paper walkthroughs, linear regression to LLM labs & interactive quizzes (sample club track)',
    starterChallenge:
      'Build a supervised regression model notebook and pair it with an AI-augmented evaluation rubric.',
    skillsYouBuild: [
      'Model selection (regression, classification, clustering)',
      'Structured prompt engineering & output verification',
      'Evaluating real-world failure modes and bias',
    ],
  },
  {
    id: 'design',
    title: 'Design',
    shortLabel: 'UI / UX',
    tagline: 'Visual hierarchy, motion craft, and cohesive interfaces.',
    description:
      'Turning complex technical ideas into intuitive visual systems—balancing typography, color contrast, interactive micro-animations, and responsive layouts.',
    accentColor: '#FBD50A',
    badgeVariant: 'yellow',
    stackTags: ['Figma', 'Motion UI', 'Token Systems', 'UX Research'],
    weeklyActivity: 'Wireframe critiques, color-contrast audits & rapid Figma/Framer sprints (sample club track)',
    starterChallenge:
      'Design a pirate-tech brand system with dual dark/light contrast tokens and interactive state prototypes.',
    skillsYouBuild: [
      'Visual hierarchy, spacing scales & typography pairings',
      'Reduced-motion safe animation choreography',
      'Interactive prototyping & usability testing',
    ],
  },
  {
    id: 'cp',
    title: 'Competitive Programming',
    shortLabel: 'CP / DSA',
    tagline: 'Algorithmic precision, speed, and data structure mastery.',
    description:
      'Sharpening analytical thinking through graph theory, dynamic programming, greedy optimization, and timed problem-solving contests.',
    accentColor: '#A78BFA',
    badgeVariant: 'purple',
    stackTags: ['C++ / Java', 'Graphs & DP', 'Complexity', 'Contests'],
    weeklyActivity: 'Timed virtual rounds, editorial breakdowns & complexity drills (sample club track)',
    starterChallenge:
      'Solve a 4-problem escalating DSA ladder focusing on O(N log N) time budgets and edge-case proofs.',
    skillsYouBuild: [
      'Asymptotic reasoning and memory-safe implementation',
      'Pattern recognition across trees, graphs & DP',
      'Debugging under competition time pressure',
    ],
  },
];

export const CLUB_EVENTS: ClubEvent[] = [
  {
    id: 'ui-pirates-2026',
    category: 'upcoming',
    day: '10',
    monthYear: 'Dec 2026',
    title: 'UI Pirates — Design the Innotech Nexus',
    badge: 'AVYAKT 5.0 · Official Challenge',
    venue: 'CSE Department · GIET University, Gunupur',
    timeWindow: '60-Minute Individual Sprint (00–10 Briefing · 10–45 Design · 45–60 Eval)',
    summary:
      'An individual UI/UX design and AI-augmented prototyping sprint for undergraduate students from all branches to craft an original pirate-tech landing page and technical-domain showcase for Innotech Club.',
    highlights: [
      'Deliverables: Hero & CTA, 4-Domain Showcase, Interaction/Responsive State, AI Evidence',
      'Scoring (100 pts): UI/UX 20 · AI Utilization 20 · Functionality 20 · Creativity 15 · Club Relevance 10 · Responsiveness 10 · Presentation 5',
      'Submission: Fork official repository, add username directory, and open a Pull Request before cutoff',
    ],
    isVerified: true,
  },
  {
    id: 'recruitment-2026',
    category: 'past',
    day: '07',
    monthYear: 'Oct 2026',
    title: 'Innotech Club Recruitment Session 2026',
    badge: 'Verified Past Event',
    venue: 'Administrative Block Seminar Hall, GIET University, Rayagada, Odisha',
    timeWindow: 'Wednesday, 07 Oct 2026 · 04:15 PM – 06:15 PM IST',
    summary:
      'Multi-stage recruitment drive welcoming aspiring developers, AI enthusiasts, designers, and problem solvers into Innotech Club through an interactive tech quiz, peer panel interviews, and faculty mentorship.',
    highlights: [
      '04:19 PM – 04:26 PM: Orientation address, live audience Q&A, and interactive AI/ML Kahoot quiz',
      '05:33 PM – 05:34 PM: Small-group technical & domain interviews led by student coordinators',
      '06:00 PM – 06:01 PM: Faculty keynote address in the Administrative Block seminar hall',
    ],
    isVerified: true,
  },
];

export const RECRUITMENT_PHOTOS: GalleryPhoto[] = [
  {
    id: 'p8',
    src: './assets/p8.webp',
    alt: 'Faculty mentor guiding students beside a projected interactive AI and machine learning quiz in the seminar hall',
    caption: 'Interactive AI/ML Kahoot Quiz ("Linear regression is best suited for which kind of task?")',
    category: 'quiz',
    categoryLabel: 'Quiz & Q&A',
    timestamp: '07 Oct 2026 · 04:25 PM',
    location: 'Administrative Block, GIET University',
  },
  {
    id: 'p9',
    src: './assets/p9.webp',
    alt: 'Student speaking into a microphone while participating in an audience Q&A during the recruitment orientation',
    caption: 'Student Q&A and open floor discussion during orientation',
    category: 'quiz',
    categoryLabel: 'Quiz & Q&A',
    timestamp: '07 Oct 2026 · 04:19 PM',
    location: 'Administrative Block, GIET University',
  },
  {
    id: 'p7',
    src: './assets/p7.webp',
    alt: 'Students seated in rows listening attentively in the seminar hall under the overhead projector',
    caption: 'Orientation hall session with prospective recruits across branches',
    category: 'quiz',
    categoryLabel: 'Quiz & Q&A',
    timestamp: '07 Oct 2026 · 04:26 PM',
    location: 'Administrative Block, GIET University',
  },
  {
    id: 'p6',
    src: './assets/p6.webp',
    alt: 'Three student panel coordinators with a sticker-adorned laptop interviewing a candidate across the desk',
    caption: 'Small-group technical interview & portfolio walkthrough with laptop demo',
    category: 'interviews',
    categoryLabel: 'Panel Interviews',
    timestamp: '07 Oct 2026 · 05:33 PM',
    location: 'Administrative Block, GIET University',
  },
  {
    id: 'p4',
    src: './assets/p4.webp',
    alt: 'Candidate conversing with a three-member recruitment panel seated around a desk',
    caption: 'Domain interest discussion with Innotech recruitment panel',
    category: 'interviews',
    categoryLabel: 'Panel Interviews',
    timestamp: '07 Oct 2026 · 05:34 PM',
    location: 'Administrative Block, GIET University',
  },
  {
    id: 'p5',
    src: './assets/p5.webp',
    alt: 'Student candidate presenting their technical background to three coordinators at an interview table',
    caption: 'One-on-one problem-solving & domain fit assessment',
    category: 'interviews',
    categoryLabel: 'Panel Interviews',
    timestamp: '07 Oct 2026 · 05:34 PM',
    location: 'Administrative Block, GIET University',
  },
  {
    id: 'p3',
    src: './assets/p3.webp',
    alt: 'Coordinators reviewing candidate notes and folders during the recruitment desk interview',
    caption: 'Panel coordinators reviewing candidate applications and notes',
    category: 'interviews',
    categoryLabel: 'Panel Interviews',
    timestamp: '07 Oct 2026 · 05:34 PM',
    location: 'Administrative Block, GIET University',
  },
  {
    id: 'p1',
    src: './assets/p1.webp',
    alt: 'Faculty speaker holding a microphone addressing seated students at the front of the GIET University seminar hall',
    caption: 'Faculty keynote addressing incoming recruits on CSE innovation',
    category: 'keynote',
    categoryLabel: 'Keynote & Talks',
    timestamp: '07 Oct 2026 · 06:00 PM',
    location: 'Administrative Block, GIET University',
  },
  {
    id: 'p2',
    src: './assets/p2.webp',
    alt: 'Faculty mentor speaking to students seated near the GIET University podium during the closing briefing',
    caption: 'Closing guidance on club culture, collaboration, and upcoming builds',
    category: 'keynote',
    categoryLabel: 'Keynote & Talks',
    timestamp: '07 Oct 2026 · 06:01 PM',
    location: 'Administrative Block, GIET University',
  },
];

export const RECRUITMENT_QUIZ = {
  questionNumber: 'Q12 · From Recruitment 2026 Live Quiz (Photo p8)',
  question: 'Linear regression is best suited for which kind of machine learning task?',
  options: [
    {
      id: 'a',
      label: 'Predicting the continuous price of a house',
      isCorrect: true,
      explanation:
        'Correct! Linear regression models a continuous numerical output (such as house prices) from input features.',
    },
    {
      id: 'b',
      label: 'Classifying emails as spam or not spam',
      isCorrect: false,
      explanation:
        'Not quite — binary classification tasks like spam detection are suited for logistic regression or classifiers.',
    },
    {
      id: 'c',
      label: 'Grouping unlabeled images of cats by similarity',
      isCorrect: false,
      explanation:
        'Not quite — grouping unlabeled data is an unsupervised clustering task (e.g., K-Means).',
    },
    {
      id: 'd',
      label: 'Routing packet paths in a network switch',
      isCorrect: false,
      explanation:
        'Not quite — shortest-path network routing relies on graph algorithms like Dijkstra or Bellman-Ford.',
    },
  ],
};

export const EVALUATION_RUBRIC = [
  { criterion: 'UI / UX Craft', points: 20, detail: 'Visual hierarchy, contrast, consistency, polish' },
  { criterion: 'AI Utilization', points: 20, detail: 'Prompt quality, iteration, verification' },
  { criterion: 'Functionality', points: 20, detail: 'Working navigation, filters, validation, modals' },
  { criterion: 'Creativity', points: 15, detail: 'Original pirate-tech nexus direction & motion' },
  { criterion: 'Club Relevance', points: 10, detail: 'Verified Innotech details & real assets' },
  { criterion: 'Responsiveness', points: 10, detail: 'Usable from 375px mobile to 1440px desktop' },
  { criterion: 'Presentation', points: 5, detail: 'Clarity of concept & architectural rationale' },
];
