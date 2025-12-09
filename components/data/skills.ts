export interface Skill {
  name: string;
  percentage: number;
  icon: string;
}

export interface SkillsData {
  expert: Skill[];
  familiar: Skill[];
}

export const skillsData: SkillsData = {
  expert: [
    { name: "HTML5", percentage: 95, icon: "html5" },
    { name: "CSS3", percentage: 95, icon: "css3" },
    { name: "JavaScript (ES6+)", percentage: 90, icon: "javascript" },
    { name: "React.js", percentage: 95, icon: "react" },
    { name: "Redux/Zustand", percentage: 85, icon: "redux" },
    { name: "Tailwind CSS", percentage: 90, icon: "tailwindcss" },
    { name: "Bootstrap", percentage: 90, icon: "bootstrap" },
    { name: "Firebase", percentage: 90, icon: "firebase" },
  ],
  familiar: [
    { name: "React Native", percentage: 80, icon: "react" },
    { name: "Next.js", percentage: 85, icon: "nextjs" },
    { name: "TypeScript", percentage: 80, icon: "typescript" },
    { name: "Node.js", percentage: 75, icon: "nodejs" },
    { name: "Express.js", percentage: 70, icon: "express" },
    { name: "Git & GitHub", percentage: 95, icon: "git" },
    { name: "Figma", percentage: 85, icon: "figma" },
    { name: "Vercel/Netlify", percentage: 80, icon: "vercel" },
  ]
};

// Icon mapping for skills
export const skillIconMap: Record<string, string> = {
  html5: "FaHtml5",
  css3: "FaCss3Alt",
  javascript: "FaJsSquare",
  react: "FaReact",
  nextjs: "SiNextdotjs",
  typescript: "SiTypescript",
  tailwindcss: "SiTailwindcss",
  bootstrap: "FaBootstrap",
  nodejs: "FaNode",
  express: "SiExpress",
  git: "FaGitAlt",
  figma: "FaFigma",
  firebase: "SiFirebase",
  jira: "SiJira",
  ai: "SiOpenai",
  mongodb: "SiMongodb",
  redux: "SiRedux",
  vercel: "SiVercel",
};