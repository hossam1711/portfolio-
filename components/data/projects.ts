import { IconType } from "react-icons";
import { 

  FaFilm, 

  FaHospitalAlt, 

  FaGraduationCap, 

} from "react-icons/fa";

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  github: string;
  demo: string;
  icon: IconType;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Learnix - Online Learning Platform",
    description: "Comprehensive e-learning platform with React.js, Redux Toolkit, Firebase Auth, and Firestore. Features include protected routes, role-based access control, and bilingual UI (EN/AR).",
    image: "",
    tags: ["React.js", "Redux", "Firebase", "Tailwind CSS"],
    github: "https://github.com/hossam1711/e-learning",
    demo: "https://github.com/hossam1711/e-learning",
    icon: FaGraduationCap,
  },
  {
    id: 2,
    title: "Movie Discovery Platform",
    description: "Responsive React application with Redux state management and TMDB API integration. Features include user authentication, infinite scroll, advanced filtering, and favorites system with bilingual UI (EN/AR).",
    image: "",
    tags: ["React.js", "Redux", "TMDB API", "Bilingual UI"],
    github: "https://github.com/hossam1711/Movi-App",
    demo: "https://github.com/hossam1711/Movi-App",
    icon: FaFilm,
  },
  {
    id: 3,
    title: "Avante Dental Solutions Platform",
    description: "Full-Stack Dental Laboratory Management System built with Next.js 16, React, TypeScript, and TanStack Query. Features include client/order management, real-time status updates, invoice generation, and material tracking with server-side rendering and optimized caching.",
    image: "",
    tags: ["Next.js", "TypeScript", "TanStack Query", "Full-Stack"],
    github: "#",
    demo: "#",
    icon: FaHospitalAlt,
  },
];