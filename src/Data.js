import mtnCaseStudy from "./assets/mtn-case-study.png";
import movieApp from "./assets/work1.png";

// This is the only file you need to edit when your experience, projects, or links change.
export const portfolioData = {
  person: {
    name: "Prashant Singh",
    role: "Senior Software Developer",
    email: "prashantsingh7978@gmail.com",
    resumeUrl: "/Prashant-Singh-Resume.pdf",
    linkedinUrl: "https://www.linkedin.com/in/prashantsingh7978/",
  },

  navigation: [
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Expertise", href: "#expertise" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    eyebrow: "Senior frontend engineering · Enterprise products · Telecom CRM",
    title: "Building complex products into clear digital experiences.",
    summary:
      "I engineer scalable React applications for enterprise products, with current work focused on CRM journeys for the telecom domain—from dynamic workflows and API integrations to production stability and release delivery.",
  },

  principles: [
    "Enterprise-scale frontend",
    "Reusable product systems",
    "Production ownership",
  ],

  projects: [
    {
      id: "mtn-telecom-crm",
      name: "MTN Telecom CRM Platform",
      type: "Featured · Enterprise telecom",
      context: "Tecnotree Flex · Jan 2024 — Present",
      description:
        "A large-scale CRM and DCLM platform supporting customer management, subscription handling, order processing, and service configuration across telecom journeys.",
      contribution:
        "I build reusable React components, dynamic Formik workflows, validation-driven screens, and API-led customer journeys while supporting production releases and issue resolution.",
      impact:
        "Reusable modules and stronger validation flows reduced recurring frontend issues by approximately 30%.",
      technologies: ["React", "TypeScript", "Redux Toolkit", "Formik", "REST APIs"],
      image: mtnCaseStudy,
      imageAlt: "MTN telecom portal presented inside a dark browser-frame case study cover",
      note: "Client work · Public product link unavailable",
      featured: true,
    },
    {
      id: "blueverse",
      name: "Blueverse",
      type: "Client product",
      context: "Nickelfox Technologies",
      description:
        "Frontend product work delivered with designers, backend engineers, QA, and product stakeholders in an Agile environment.",
      contribution:
        "Contributed reusable UI components, responsive implementation, REST API integration, debugging, code review, and production-ready feature delivery.",
      technologies: ["React", "JavaScript", "REST APIs", "Responsive UI"],
      note: "Private client work",
      visualTone: "blue",
      monogram: "BV",
    },
    {
      id: "hiring-portal",
      name: "Hiring Portal",
      type: "Business platform",
      context: "Nickelfox Technologies",
      description:
        "A workflow-oriented hiring product designed to organize recruitment-related interactions through clear, maintainable interfaces.",
      contribution:
        "Worked on frontend flows, shared UI patterns, responsive behavior, API integration, and cross-functional feature delivery.",
      technologies: ["React", "JavaScript", "Forms", "API integration"],
      note: "Private client work",
      visualTone: "violet",
      monogram: "HP",
    },
    {
      id: "movie-discovery",
      name: "Movie Discovery App",
      type: "Early work · Internship project",
      context: "The project that started my frontend journey",
      description:
        "An early responsive discovery interface for browsing entertainment content. It remains here as a marker of where the journey began—not as the headline work.",
      contribution:
        "Built the interface, responsive behavior, and content-driven browsing experience during my internship stage.",
      technologies: ["React", "JavaScript", "Responsive UI"],
      image: movieApp,
      imageAlt: "Movie discovery application interface",
      liveUrl: "https://timely-fenglisu-4eee6d.netlify.app/",
    },
  ],

  experience: [
    {
      id: "tecnotree-flex",
      period: "Jan 2024 — Present",
      role: "Senior Software Developer",
      company: "Tecnotree Flex · Bengaluru, India",
      summary:
        "Engineering enterprise telecom CRM experiences and supporting features through implementation, review, release, and production.",
      highlights: [
        "Build scalable React components, reusable form modules, and API-driven UI flows.",
        "Work across customer management, subscriptions, orders, and service configuration journeys.",
        "Resolve production issues, participate in code reviews, and support release deployments.",
      ],
    },
    {
      id: "nickelfox",
      period: "Jan 2022 — Jan 2024",
      role: "Software Developer",
      company: "Nickelfox Technologies · Noida, India",
      summary:
        "Delivered client-facing frontend features across Blueverse and a hiring platform in a collaborative Agile team.",
      highlights: [
        "Created reusable UI components and integrated REST APIs across product workflows.",
        "Partnered with designers and backend engineers to deliver responsive, production-ready features.",
        "Participated in code review, release management, deployments, and production support.",
      ],
    },
  ],

  expertise: [
    {
      title: "Frontend architecture",
      description:
        "Scalable component systems and predictable application state for complex enterprise workflows.",
      skills: ["React", "TypeScript", "JavaScript", "Redux Toolkit"],
    },
    {
      title: "Product interfaces",
      description:
        "Dynamic forms, validation-heavy journeys, and responsive experiences that make complex tasks understandable.",
      skills: ["Formik", "Material UI", "Tailwind CSS", "Responsive design"],
    },
    {
      title: "Production delivery",
      description:
        "API integration, debugging, performance work, releases, and cross-functional ownership beyond the component layer.",
      skills: ["REST APIs", "Git / GitLab", "Docker", "Jira", "Agile delivery"],
    },
  ],

  about: {
    heading: "I work where product complexity meets interface clarity.",
    paragraphs: [
      "I’m a senior frontend-focused software developer building enterprise web applications with React, TypeScript, Redux Toolkit, and REST APIs. My current focus is telecom CRM, where workflows need to remain reliable across complex customer and service journeys.",
      "I care about more than shipping a screen. I think about reusable architecture, validation, production behavior, release confidence, and how effectively a team can extend the product after a feature is delivered.",
    ],
  },
};
