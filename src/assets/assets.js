import {
  FaLightbulb,
  FaPaintBrush,
  FaCode,
  FaReact,
  FaServer,
  FaMobileAlt,
  FaTools,
  FaNodeJs,
  FaStripe,
  FaVuejs,
  FaFire,
  FaDatabase,
  FaCloud,
  FaRobot,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaExchangeAlt,
  FaEnvelope
} from "react-icons/fa";
import { SiC } from "react-icons/si";
import { FaJava, FaDesktop } from "react-icons/fa";
import { SiMysql } from "react-icons/si";
import { FaUtensils } from "react-icons/fa";
import { SiAxios, SiTailwindcss } from "react-icons/si";

// import profileImg from '../assets/profile.avif';
import profileImg from "../assets/profileImg.jpg";
// import projectImg1 from "../assets/project1.avif";
import projectImg2 from "../assets/project2.avif";
import projectImg3 from "../assets/project3.avif";
import projectImg4 from "../assets/project4.avif";
import projectImg5 from "../assets/project5.avif";
import projectImg6 from "../assets/project6.avif";
import currency from "../assets/currency1.jpg";
import tictactoe from "../assets/tictactoe.jpg";
import bitebook from "../assets/bitebook.jpg";
import airline from "../assets/airline.jpg";
import college from "../assets/college.jpg";
import about from "../assets/about.mp4";

export const assets = {
  profileImg,
  about,
};

export const aboutInfo = [
  {
    icon: FaLightbulb,
    title: "Innovative",
    description:
      "I love creating unique solutions to complex problems with cutting-edge technologies.",
    color: "text-purple",
  },
  {
    icon: FaPaintBrush,
    title: "Design Oriented",
    description:
      "Beautiful design and user experience are at the heart of everything I create.",
    color: "text-pink",
  },
  {
    icon: FaCode,
    title: "Clean Code",
    description:
      "I write maintainable, efficient code following best practices and modern patterns.",
    color: "text-blue",
  },
];

export const skills = [
  {
    title: "Frontend Development",
    icon: FaReact,
    description:
      "Building responsive and interactive user interfaces with modern frameworks.",
    tags: ["React", "Vue.js", "Angular", "TypeScript"],
  },
  {
    title: "Backend Development",
    icon: FaServer,
    description: "Creating robust server-side applications and RESTful APIs.",
    tags: ["Node.js", "Express", "Django", "Laravel"],
  },
  {
    title: "Database Management",
    icon: FaDatabase,
    description:
      "Designing and optimizing databases for performance and scalability.",
    tags: ["MongoDB", "PostgreSQL", "MySQL", "Firebase"],
  },
  {
    title: "Core Language Expertise",
    icon: FaMobileAlt,
    description:
      "Strong foundation in core programming languages used for software development, system programming, and backend solutions.",
    tags: ["Java", "Python", "C", "C++"],
  },
  {
    title: "Cloud & DevOps",
    icon: FaCloud,
    description: "Deploying and managing applications in cloud environments.",
    tags: ["AWS", "Docker", "Kubernetes", "CI/CD"],
  },
  {
    title: "Tools & Technologies",
    icon: FaTools,
    description:
      "Essential tools and technologies I use in my development workflow.",
    tags: ["Git & GitHub", "Webpack", "Figma", "Jest"],
  },
];

export const projects = [
  {
    title: "Exchange Pro",
    description:
      "A fast and accurate currency converter using live APIs, designed with a fully responsive modern UI for seamless global usage.",
    image: currency,
    tech: ["React", "REST API", "Tailwind CSS", "Axios"],
    icons: [FaReact, FaExchangeAlt, SiTailwindcss, SiAxios],
    demo: "https://currency-converter-v1-by-sk.netlify.app/",
    code: "https://github.com/SumitKumar-2004/Currency-Convertor",
  },
  {
    title: "TicTac Master",
    description:
      "A classic Tic-Tac-Toe game built with modern responsive UI and smooth gameplay using pure HTML, CSS, and JavaScript.",
    image: tictactoe,
    tech: ["HTML", "CSS", "JavaScript"],
    icons: [FaHtml5, FaCss3Alt, FaJs],
    demo: "https://tic-tac-toe-by-skumar.netlify.app/",
    code: "https://github.com/SumitKumar-2004/JavaScript-Projects/tree/main/Tic_Tac_Toe%20Game",
  },
  {
    title: "BiteBook",
    description:
      "A modern recipe discovery app built with React that fetches real-time meal data using API integration. Fully responsive with an intuitive UI for quick recipe search and cooking inspiration.",
    image: bitebook,
    tech: ["React", "REST API", "CSS", "Axios"],
    icons: [FaReact, FaUtensils, FaCss3Alt, SiAxios],
    demo: "https://bitebook4you.netlify.app/",
    code: "https://github.com/SumitKumar-2004/BiteBook",
  },

  {
    title: "College Management System",
    description:
      "A desktop-based Java application developed using OOP principles, Swing UI, and MySQL to manage student data, academics, fee status, and admin functions efficiently.",
    tech: ["Java", "Swing", "MySQL", "OOP"],
    icons: [FaJava, SiMysql, FaDesktop, FaDatabase],
    image: college,
    code: "https://github.com/SumitKumar-2004/College-Management-System",
    demo: "#",
  },
  {
    title: "Airline Management System",
    description:
      "A file-handling-based airline ticket management system built in C language with features like flight records, ticket booking & passenger database.",
    image: airline,
    tech: ["C Language", "File Handling"],
    icons: [SiC, FaDatabase],
    demo: "#", // (Add when ready)
    code: "https://github.com/SumitKumar-2004/Airline-C-Project",
  },
  {
    title: "Portfolio Website",
    description:
      "A fully responsive personal portfolio built with React and Tailwind CSS, showcasing my skills, projects, and experience. Includes smooth animations, theme styling, and a modern UI designed to deliver a great user experience across all devices.",
    image: projectImg6, // Change if you have a different screenshot
    tech: ["React", "Tailwind CSS", "Framer Motion", "EmailJS"],
    icons: [FaReact, FaCss3Alt, FaEnvelope],
    demo: "https://jaatportfolio.netlify.app/", // Add live deployed link (Netlify / Vercel)
    code: "https://github.com/SumitKumar-2004/Personal-Portfolio", // Add GitHub repo link
  },
];

export const educationData = [
  {
    role: "Master of Computer Applications (Gen AI)",
    company: "SRM University, Kattankulathur (Main Campus)",
    duration: "2025 - 2027",
    description:
      "Pursuing MCA specializing in Generative AI to build strong expertise in advanced technologies and software development.",
    color: "purple",
  },
  {
    role: "Bachelor of Computer Applications (BCA)",
    company: "University of Rajasthan, Jaipur",
    duration: "2022 - 2025",
    description:
      "Completed graduation in Computer Applications with a 7.8 CGPA, developing core skills in programming and software engineering.",
    color: "pink",
  },
  {
    role: "Senior Secondary (12th - PCM)",
    company: "TPS, Jaipur — CBSE",
    duration: "2021 - 2022",
    description:
      "Studied Physics, Chemistry & Mathematics and scored 76%, building a strong foundation in technical subjects.",
    color: "blue",
  },
  {
    role: "Secondary (10th)",
    company: "TPS, Jaipur — CBSE",
    duration: "2019 - 2020",
    description:
      "Completed secondary education with 70%, gaining fundamental knowledge and discipline in academics.",
    color: "green",
  },
];
