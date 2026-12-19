// All the words on the site live here. Edit this file to change copy.

export const person = {
  name: "Prashant Singh",
  short: "PS",
  role: "Lead Frontend Engineer",
  email: "prashantsingh7978@gmail.com",
  resumeUrl: "/Prashant-Singh-Resume.pdf",
  linkedinUrl: "https://www.linkedin.com/in/prashantsingh7978/",
  githubUrl: "https://github.com/Prashant-Singh79",
};

export const hero = {
  title: "I build interfaces,",
  title2: "lead teams & ship React.",
  sub: "Lead Frontend Engineer at Tecnotree Convergence, still hands-on.",
  note: ["Prashant Singh,", "5 years in Frontend Development"],
  tokens: [
    { t: ".tsx", x: -36, y: -8 },
    { t: "useMemo()", x: -30, y: 30 },
    { t: "200 OK", x: 34, y: -24 },
    { t: "<Form />", x: 30, y: -6 },
    { t: "p95 < 1s", x: 36, y: 22 },
    { t: "git push", x: 20, y: 38 },
    { t: "−30% bugs", x: 26, y: 8, strong: true },
    { t: "Redux", x: -24, y: 42 },
    { t: "props", x: -42, y: 14 },
    { t: "npm run build", x: -6, y: 50 },
  ],
};

export const statement = {
  lead: [
    { text: "I lead frontend at " },
    { chip: "Tecnotree", kind: "logo" },
    { text: ", previously " },
    { chip: "Nickelfox", kind: "logo" },
    { text: "." },
  ],
  big: [
    { text: "I " },
    { chip: "design", kind: "blue" },
    { text: " clean UI, " },
    { chip: "build", kind: "pink" },
    { text: " it in React, and " },
    { chip: "ship", kind: "lime" },
    { text: " the part of the product " },
    { chip: "the world sees", kind: "outline" },
    { text: "." },
  ],
};

// The pinned "five steps" timeline: one sprint, start to finish. Sample data.
export const steps = [
  { id: "think", name: "Think", icon: "?", badge: "10 new requests", caption: ["Think.", "Ten requests land in one sprint. I keep the five that change how people use the product."] },
  { id: "lead", name: "Lead", icon: "◎", badge: "3 people · 5 tasks", caption: ["Lead.", "Split the work so every developer owns a piece. Pair on the hard parts, unblock fast."] },
  { id: "ai", name: "AI", icon: "✦", badge: "AI drafts · I decide", caption: ["AI.", "AI writes the first draft of tests, docs and boilerplate. I review every line before it ships."] },
  { id: "ship", name: "Ship", icon: "↑", badge: "shipped ✓", caption: ["Ship.", "Reviewed, tested, merged. Every request comes back as a result people can feel."] },
];

export const requests = [
  { from: "Product", text: "The new feature needs a form. By Friday.", keep: true, result: "forms from config", owner: 1 },
  { from: "Sales", text: "Can we add a big dashboard? By Monday." },
  { from: "QA", text: "Checkout breaks on small screens.", keep: true, result: "works on every screen", owner: 2 },
  { from: "Marketing", text: "Make the logo bigger. Everywhere." },
  { from: "Users", text: "We want to find anything in 2 clicks.", keep: true, result: "search in 2 clicks", owner: 0 },
  { from: "Backend", text: "The API returns 40 fields. Show all of them?" },
  { from: "Design", text: "Three tables, three styles. Make it one.", keep: true, result: "one table component", owner: 0 },
  { from: "Exec", text: "Rewrite it in a new framework first?" },
  { from: "Support", text: "The same bug comes back every release.", keep: true, result: "−30% recurring UI bugs", owner: 2 },
  { from: "Ops", text: "Just one more field in onboarding. Only one." },
];

export const team = [
  { short: "PS", name: "Prashant", role: "lead · reviews" },
  { short: "D1", name: "Developer", role: "forms" },
  { short: "D2", name: "Developer", role: "responsive & QA" },
];

export const ways = [
  { no: "01", title: "Components first", text: "A shared library, so every screen looks and behaves the same and new screens are fast.", art: "blocks" },
  { no: "02", title: "Forms from config", text: "Dynamic forms driven by JSON, so a new plan type is a config change, not a sprint.", art: "form" },
  { no: "03", title: "Review every line", text: "Code review, tests and a real-device check before anything merges.", art: "review" },
  { no: "04", title: "Lead by shipping", text: "I lead 2–3 frontend developers and still ship features myself every week.", art: "team" },
];

export const career = [
  {
    years: "2024 — now",
    company: "Tecnotree Convergence",
    role: "Senior Developer → Lead Developer",
    text: "Enterprise telecom CRM used by large operators: customers, subscriptions, orders and service setup. Promoted to Lead in 2026.",
    tags: ["TypeScript", "Redux Toolkit", "Formik", "Dynamic forms", "Leading people"],
    color: "blue",
  },
  {
    years: "2022 — 2024",
    company: "Nickelfox Technologies",
    role: "Junior Software Developer → SDE 2",
    text: "Joined as a Junior Software Developer, promoted to SDE 2. Client products like Blueverse and a hiring portal: reusable UI, responsive screens, API integration.",
    tags: ["React", "JavaScript", "REST APIs", "Responsive UI", "Agile"],
    color: "pink",
  },
];

export const work = [
  { name: "Telecom CRM / DCLM", tag: "Enterprise · Tecnotree", text: "Customer, subscription and order management for a large telecom operator.", stack: ["React", "TypeScript", "Redux Toolkit"], art: "crm" },
  { name: "CartTracker", tag: "Mobile · Own product", text: "Billing and profit app for food carts, with Bluetooth receipt printing.", stack: ["React Native", "Expo", "Bluetooth"], art: "phone" },
];

export const skills = [
  "React", "TypeScript", "JavaScript", "Next.js", "Redux Toolkit", "Formik", "Material UI", "Tailwind CSS",
  "Framer Motion", "React Native", "Expo", "Jest", "Vite", "Docker", "Git", "REST APIs", "Figma", "Jira",
];
