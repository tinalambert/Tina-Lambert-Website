export const site = {
  name: "Tina Lambert",
  role: "Full Stack Software Developer",
  clearance: "T3 Security Clearance",
  location: "San Diego Metropolitan Area",
  email: "tinalambert.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/tina-lambert-full-stack-dev",
  github: "https://github.com/tinalambert",
  availability: "Open to software developer and engineer roles",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/journey", label: "Journey" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/twin", label: "Twin" },
] as const;

export const twinPrompts = [
  "Walk me through your career path.",
  "What did you do at Nakupuna Companies?",
  "How did film production prepare you for software?",
  "What are you looking for in your next role?",
] as const;

export const skills = {
  engineering: [
    "Full-stack development",
    "Front-end design",
    "JavaScript",
    "React",
    "SQL",
    "HTML & CSS",
  ],
  delivery: [
    "Business requirements",
    "S&OP implementation",
    "Software implementation",
    "Cross-functional collaboration",
  ],
  trust: [
    "T3 Security Clearance",
    "Secure environments",
    "Sensitive project work",
    "Stakeholder communication",
  ],
} as const;

export const certifications = [
  {
    name: "Software Development Fundamentals",
    issuer: "Kingsland University",
    year: "2022",
  },
  {
    name: "Quick Start Guide to SQL",
    issuer: "LinkedIn Learning",
    year: "2022",
  },
] as const;

export const education = [
  {
    school: "DevLeague / Kingsland University",
    credential: "Computer Software Engineering",
    detail: "Certificate of Undergraduate Studies, Software Development",
    years: "2021 — 2022",
    location: "Honolulu, Hawaii",
  },
  {
    school: "Grossmont College",
    credential: "Associate of Arts, Communications",
    detail: "Communication, General",
    years: "2008 — 2012",
    location: "San Diego County, California",
  },
] as const;

export type JourneyChapter = "software" | "production" | "operations";

export const journey = [
  {
    id: "nakupuna",
    chapter: "software" as JourneyChapter,
    role: "Software Developer",
    org: "Nakupuna Companies",
    dates: "October 2022 — June 2025",
    duration: "2 years 9 months",
    location: "San Diego County, California",
    summary:
      "Contributed to software projects through front-end design, business requirements, and implementation. Worked in a cleared environment where precision, discretion, and collaboration with cross-functional teams were part of the daily standard.",
    highlights: [
      "Front-end design and software implementation",
      "Business requirements and delivery support",
      "T3-cleared work on sensitive projects",
    ],
  },
  {
    id: "etched",
    chapter: "production" as JourneyChapter,
    role: "Production Assistant / Actress",
    org: "Etched Motion Productions, LLC",
    dates: "June 2014 — May 2025",
    duration: "11 years",
    location: "San Diego County, California",
    summary:
      "Supported productions from location scouting and scheduling through set operations, continuity, and wrap. Performed as a principal character in ORiGiN: BEYOND THE iMPACT.",
    highlights: [
      "Pre-production planning, casting support, and set design",
      "On-set coordination, continuity, and production logistics",
      "Principal performance in ORiGiN: BEYOND THE iMPACT",
    ],
  },
  {
    id: "kingsland",
    chapter: "software" as JourneyChapter,
    role: "Full Stack Software Developer Student",
    org: "Kingsland University",
    dates: "October 2021 — June 2022",
    duration: "9 months",
    location: "Honolulu County, Hawaii",
    summary:
      "Completed more than 800 hours in an immersive full-stack bootcamp, including two module exams and three projects. Graduated with certification in June 2022.",
    highlights: [
      "800+ hours of immersive full-stack training",
      "FEED ME, North Shore Booch, and Wishing Well",
      "Software Development Fundamentals certification",
    ],
  },
  {
    id: "lemrx",
    chapter: "operations" as JourneyChapter,
    role: "Executive Assistant",
    org: "LemRx Realty Advisors",
    dates: "August 2021 — January 2022",
    duration: "6 months",
    location: "Honolulu, Hawaii",
    summary:
      "Supported real estate operations through marketing production, neighborhood research, property search, and lead outreach.",
    highlights: [
      "Print marketing and direct-mail design",
      "Farming lists and property research",
      "Lead outreach for residential and commercial transactions",
    ],
  },
  {
    id: "coldwell",
    chapter: "operations" as JourneyChapter,
    role: "Executive Assistant to John Peterson",
    org: "Coldwell Banker Pacific Properties",
    dates: "September 2019 — September 2021",
    duration: "2 years 1 month",
    location: "Hawaii",
    summary:
      "Managed social media, SEO, listing presentations, client outreach, and transaction tracking while serving as the liaison between the agent, vendors, and contractors.",
    highlights: [
      "Social media, SEO, and promotional content",
      "Listing presentations and client outreach",
      "Transaction tracking, scheduling, and vendor coordination",
    ],
  },
  {
    id: "remax-care",
    chapter: "operations" as JourneyChapter,
    role: "Client Care Coordinator",
    org: "RE/MAX",
    dates: "June 2018 — September 2019",
    duration: "1 year 4 months",
    location: "Hawaii",
    summary:
      "Supported the broker owner and associates through client care, brand promotion, marketing materials, and association communication.",
    highlights: [
      "Social media and brand promotion within budget",
      "Marketing material production",
      "Liaison for owners, tenants, and the brokerage",
    ],
  },
  {
    id: "remax-agent",
    chapter: "operations" as JourneyChapter,
    role: "Real Estate Agent",
    org: "RE/MAX Platinum",
    dates: "June 2018 — September 2019",
    duration: "1 year 4 months",
    location: "Hawaii",
    summary:
      "Practiced as a licensed real estate agent, building client communication and transaction fluency alongside brokerage operations.",
    highlights: [
      "Client representation and market communication",
      "Transaction awareness and follow-through",
    ],
  },
  {
    id: "duchateau",
    chapter: "operations" as JourneyChapter,
    role: "Administrative Receptionist / Assistant",
    org: "DuChâteau",
    dates: "May 2015 — November 2016",
    duration: "1 year 7 months",
    location: "Showroom operations",
    summary:
      "Ran front-of-house and executive support for leadership, including scheduling, travel, office systems, and guest experience.",
    highlights: [
      "Executive support for the President, CEO, and VPs",
      "Travel coordination for the national sales team",
      "Office systems, guest reception, and social media support",
    ],
  },
  {
    id: "cheesecake",
    chapter: "operations" as JourneyChapter,
    role: "Server",
    org: "The Cheesecake Factory",
    dates: "December 2013 — May 2015",
    duration: "1 year 6 months",
    location: "San Diego, California",
    summary:
      "Delivered precise, high-volume guest service in a fast-paced environment, with close attention to detail and timing.",
    highlights: [
      "High-end, high-volume customer service",
      "Multitasking under pressure",
    ],
  },
] as const;

export const recommendations = [
  {
    quote:
      "It has been an absolute pleasure working with Tina. From day one, she demonstrated exceptional technical expertise, consistently rising to meet every challenge placed before her. Her ability to quickly grasp complex systems, provide elegant solutions, and deliver high-quality results has had a significant impact on our team's success.",
    name: "Daren Carlstrom",
    title: "Solutions Architect",
  },
  {
    quote:
      "I had the pleasure of managing and working alongside Tina Lambert as her team lead, and I can confidently say she was an absolute joy to have on the team. From day one, she brought a remarkable eagerness to learn, a can-do attitude, and a genuine enthusiasm for both the work and the people around her.",
    name: "Fahmida Hafeez",
    title: "Team Lead",
  },
] as const;

export const foundationProjects = [
  {
    name: "North Shore Booch",
    year: "2022",
    type: "Full-stack e-commerce",
    summary:
      "A web application for a North Shore Hawaii company that pairs kombucha commerce with a community garden and local events. Built with Express, Handlebars, MongoDB, and Passport authentication.",
    href: "https://github.com/tinalambert/NorthShoreBooch",
    hrefLabel: "View repository",
  },
  {
    name: "Feed Me",
    year: "2022",
    type: "Front-end product",
    summary:
      "A recipe maker that generates meals from ingredients already on hand. Designed as a focused front-end experience with a clear, useful interaction.",
    href: "https://github.com/tinalambert/Feed_Me",
    hrefLabel: "View repository",
  },
  {
    name: "Google Gemini Clone",
    year: "2025",
    type: "Generative AI interface",
    summary:
      "A generative AI web app built with React, custom CSS, and the Google Gemini API. A recent study in conversational interface design and API integration.",
    href: "https://github.com/tinalambert",
    hrefLabel: "View GitHub",
  },
  {
    name: "Wishing Well",
    year: "2022",
    type: "Interactive mood wall",
    summary:
      "A bootcamp project exploring a shared mood wall. Deployment is reserved for a future release.",
    href: "/portfolio",
    hrefLabel: "Portfolio forthcoming",
  },
] as const;

export const reservedWork = [
  {
    index: "01",
    title: "Case study reserved",
    note: "Enterprise delivery",
  },
  {
    index: "02",
    title: "Case study reserved",
    note: "Product interface",
  },
  {
    index: "03",
    title: "Case study reserved",
    note: "Systems and implementation",
  },
] as const;
