export const siteConfig = {
  name: "Pritam Prakash Mishra",
  shortName: "Pritam",
  initials: "PPM",
  title: "Software Engineer · Full-Stack (MERN)",
  taglines: [
    "Software Engineer",
    "MERN Stack Developer",
    "Full-Stack Developer",
  ],
  description:
    "Building scalable full-stack applications with modern web technologies.",
  longDescription:
    "Computer Science undergraduate and full-stack developer specializing in React, Node.js, Express.js, and MongoDB.",
  url: "https://pritamprakashmishra.vercel.app",
  email: "pritamprakash690@gmail.com",
  phone: "+91 7205029714",
  location: "Bhubaneswar, Odisha, India",
  resumeUrl: "/resume.pdf",
  links: {
    github: "https://github.com/genos069",
    linkedin: "https://www.linkedin.com/in/pritam-prakash-mishra-450127353/",
    email: "mailto:pritamprakash690@gmail.com",
  },
};

export type Technology = { name: string; icon: string };
export const technologies: Technology[] = [
  { name: "JavaScript", icon: "javascript" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Java", icon: "java" },
  { name: "React.js", icon: "react" },
  { name: "Next.js", icon: "nextjs" },
  { name: "HTML5", icon: "html5" },
  { name: "CSS3", icon: "css3" },
  { name: "Tailwind CSS", icon: "tailwind" },
  { name: "Node.js", icon: "nodejs" },
  { name: "Express.js", icon: "express" },
  { name: "Spring Boot", icon: "springboot" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "github" },
  { name: "Postman", icon: "postman" },
  { name: "Vite", icon: "vite" },
  { name: "VS Code", icon: "vscode" },
  { name: "IntelliJ IDEA", icon: "intellij" },
];

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const education = {
  institution: "Parala Maharaja Engineering College",
  degree: "B.Tech in Computer Science and Engineering",
  cgpa: "7.96",
  duration: "2023 – 2027",
  location: "Berhampur",
};

export type SkillGroup = {
  category: string;
  description: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    description: "Interfaces that feel fast and stay maintainable.",
    skills: ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    category: "Backend",
    description: "APIs and services that hold up under real traffic.",
    skills: ["Node.js", "Express.js", "REST APIs","springboot",],
  },
  {
    category: "Database",
    description: "Schema design and querying at the data layer.",
    skills: ["MongoDB","SQL"],
  },
  {
    category: "Authentication",
    description: "Access control done the way it should be.",
    skills: ["JWT", "Protected Routes", "bcrypt", "SHA-256"],
  },
  {
    category: "Tools",
    description: "The daily workflow, end to end.",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Figma"],
  },
  {
    category: "Languages",
    description: "Programming languages I use to build software.",
    skills: ["JavaScript", "TypeScript", "Java", "C", "Python"],
  },
];

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  stack: string[];
  repo: string;
  demo: string;
  size: "large" | "medium";
  accentLabel: string;
  media?: string;
};

export const projects: Project[] = [
  {
    slug: "smart-waste-collection",
    name: "Smart Waste Collection System",
    tagline: "Location-aware waste pickup and routing",
    description:
      "A waste collection platform that simulates bin fill levels, identifies bins ready for pickup, and guides drivers to nearby bins using live location and map routes.",
    features: [
      "Simulated bin fill-level monitoring",
      "Pickup tasks for bins at 70% capacity",
      "Nearest-bin selection and driving routes",
      "Live driver location tracking",
      "Interactive bin and route maps",
      "Admin and driver dashboards",
      "JWT authentication and role-based access",
    ],
    stack: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "Tailwind CSS",
      "React Leaflet",
      "OpenStreetMap",
      "OSRM",
      "GeoJSON",
      "JWT",
    ],
    repo: "https://github.com/genos069/Smart-Waste-Collection-System",
    demo: "https://smart-waste-collection-systems.vercel.app",
    size: "medium",
    media: "https://raw.githubusercontent.com/genos069/Smart-Waste-Collection-System/main/client/public/demo.png",
    accentLabel: "Civic Infrastructure",
  },
  {
    slug: "codegear",
    name: "CodeGear",
    tagline: "Real-time collaborative coding interviews",
    description:
      "A technical interview platform where candidates and interviewers collaborate in live coding rooms, while candidates can practice problems and receive AI-generated mock interview feedback.",
    features: [
      "Live collaborative code editor",
      "Video interviews and screen sharing",
      "Interview chat and shared whiteboard",
      "Multi-language code execution",
      "AI mock interviews and feedback",
      "Candidate and interviewer dashboards",
      "JWT-based authentication",
    ],
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Monaco Editor",
      "Spring Boot",
      "MongoDB",
      "WebSocket",
      "WebRTC",
      "Google Gemini",
      "JWT",
    ],
    repo: "https://github.com/genos069/Real-Time-Interview-Collaborative-Coding-Platform",
    demo: "https://codegear-alpha.vercel.app",
    size: "medium",
    media: "https://raw.githubusercontent.com/genos069/Real-Time-Interview-Collaborative-Coding-Platform/main/Client/public/demo.png",
    accentLabel: "Interview Platform",
  },

];

export const about = {

  heading: "I build full-stack applications that solve practical problems.",
  paragraphs: [
    "I am a Computer Science undergraduate and aspiring Full-Stack Software Engineer with hands-on experience in JavaScript, TypeScript, React.js, Next.js, Node.js, Express.js, Java, and MongoDB. I enjoy building scalable applications and solving real-world problems through technology.",
    "Through my internship at THYO India and projects like CodeGear and Smart Waste Collection System, I have gained experience in backend development, REST APIs, real-time communication, and AI integration. I am passionate about learning new technologies and continuously improving my software development skills." 
  ],
  pillars: [
    {
      title: "Full-stack, end to end",
      body: "React and TypeScript interfaces backed by Node.js, Express.js or Spring Boot APIs and MongoDB — I enjoy connecting each layer cleanly.",
    },
    {
      title: "Industry internship experience",
      body: "At THYO India I shipped dashboards for candidate and interviewer roles, wired them to REST APIs and built reusable Tailwind CSS components.",
    },
    {
      title: "Practical over flashy",
      body: "I aim for software that works reliably: clear data flow, sensible error handling, and interfaces that stay consistent as features grow.",
    },
  ],
};

export type Stat = {
  label: string;
  value: string;
  suffix?: string;
};

export const stats: Stat[] = [
  { label: "Full-stack apps shipped", value: "10", suffix: "+" },
  { label: "Auth systems built from scratch", value: "17", suffix: "+" },
  { label: "REST endpoints designed", value: "120", suffix: "+" },
  { label: "Payment gateways integrated", value: "2" },
];

export type Experience = {
  company: string;
  role: string;
  type?: string;
  startDate: string;
  /** Omit for a current position. */
  endDate?: string;
  location?: string;
  responsibilities: string[];
  technologies: string[];
};

export const experience: Experience[] = [
  {
    company: "THYO India Consultancy Services Private Limited",
    role: "Frontend Development Intern",
    type: "Internship",
    startDate: "2026-06-05",
    endDate: "2026-07-05",
    responsibilities: [
      "Built React.js and TypeScript dashboards for candidate and interviewer roles.",
      "Integrated REST APIs for starter code, test cases and execution output.",
      "Developed reusable Tailwind CSS components.",
      "Improved consistency across interview management and coding practice screens.",
    ],
    technologies: ["React.js", "TypeScript", "Tailwind CSS", "REST APIs"],
  },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export function formatMonthYear(iso: string) {
  const [y, m] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

export function formatDateLong(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}
