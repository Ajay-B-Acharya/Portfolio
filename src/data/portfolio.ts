export const portfolio = {
  name: "Ajay B. Acharya",
  role: "Developer. Engineer. Problem Solver.",
  projectName: "Floating Interface",
  tagline: "Electronics | Software | Innovation",

  about: {
    title: "About",
    description: [
      "Electronics and Communication Engineering student.",
      "Developer interested in software engineering, embedded systems and AI.",
    ],
    expanded: {
      introduction:
        "I'm an Electronics and Communication Engineering student with a passion for building innovative software solutions that bridge hardware and software.",
      education:
        "Electronics and Communication Engineering student.",
      interests: [
        "Full-stack web development",
        "Embedded systems programming",
        "Artificial Intelligence & Machine Learning",
        "IoT and sensor networks",
        "3D graphics and interactive experiences",
      ],
    },
  },

  skills: {
    title: "Skills",
    categories: [
      {
        name: "Languages",
        items: ["C++", "Java", "JavaScript", "TypeScript", "Python", "Embedded C"],
      },
      {
        name: "Technologies",
        items: ["React", "Three.js", "FastAPI", "PostgreSQL"],
      },
    ],
    expanded: {
      categories: [
        {
          name: "Programming Languages",
          items: ["C++", "Java", "JavaScript", "TypeScript", "Python", "Embedded C"],
        },
        {
          name: "Frontend Frameworks",
          items: ["React", "Three.js", "React Three Fiber", "Tailwind CSS", "Framer Motion"],
        },
        {
          name: "Backend Technologies",
          items: ["FastAPI", "Node.js", "PostgreSQL", "MongoDB", "REST APIs"],
        },
        {
          name: "Embedded & IoT",
          items: ["Arduino", "ESP32", "Raspberry Pi", "MQTT", "Sensor Integration"],
        },
        {
          name: "Development Tools",
          items: ["Git", "Docker", "VS Code", "Linux", "CI/CD"],
        },
      ],
    },
  },

  projects: {
    title: "Projects",
    items: [
      {
        name: "SpiceCraft",
        description: "E-commerce platform for spices",
      },
      {
        name: "IoT Honeypot Monitor",
        description: "Security monitoring system",
      },
      {
        name: "Collaborative IDE",
        description: "Real-time code collaboration tool",
      },
      {
        name: "Harmoniq Music Player",
        description: "Modern music player interface",
      },
    ],
    expanded: [
      {
        name: "SpiceCraft",
        description:
          "E-commerce platform for spices.",
        tech: [] as string[],
        image: "",
        github: "",
        demo: "",
        category: "Full Stack Web App",
      },
      {
        name: "IoT Honeypot Monitor",
        description:
          "Security monitoring system.",
        tech: [] as string[],
        image: "",
        github: "",
        demo: "",
        category: "Embedded & Security",
      },
      {
        name: "Collaborative IDE",
        description:
          "Real-time code collaboration tool.",
        tech: [] as string[],
        image: "",
        github: "",
        demo: "",
        category: "Real-time Collaboration",
      },
      {
        name: "Harmoniq Music Player",
        description:
          "Modern music player interface.",
        tech: [] as string[],
        image: "",
        github: "",
        demo: "",
        category: "Audio & Web App",
      },
    ],
  },

  experience: {
    title: "Experience",
    items: [
      "Education",
      "Internships",
      "Technical development experience",
    ],
    expanded: [
      {
        type: "Education",
        title: "Electronics and Communication Engineering",
        description:
          "Electronics and Communication Engineering student.",
      },
      {
        type: "Internship",
        title: "Technical Internship",
        description:
          "Internship details have not been provided.",
      },
      {
        type: "Development",
        title: "Technical Development Experience",
        description:
          "Explore the Projects section for the available technical work.",
      },
    ],
  },

  achievements: {
    title: "Achievements",
    items: [
      "Athernex 2026",
      "Technical hackathons",
      "Engineering projects",
    ],
    expanded: [
      {
        title: "Athernex 2026",
        description: "Further event details have not been provided.",
      },
      {
        title: "Technical Hackathons",
        description:
          "Hackathon details have not been provided.",
      },
      {
        title: "Engineering Projects",
        description:
          "Explore the Projects section for available project summaries.",
      },
    ],
  },

  contact: {
    title: "Contact",
    links: [
      { label: "GitHub", url: "" },
      { label: "LinkedIn", url: "" },
      { label: "Email", url: "" },
      { label: "Resume", url: "" },
    ],
  },
} as const;
