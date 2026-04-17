import React from 'react';
import { FaGithub, FaReact, FaCss3Alt, FaHtml5, FaJs, FaNodeJs, FaYoutube } from 'react-icons/fa';
import { SiVite, SiTailwindcss, SiFramer, SiTypescript, SiNextdotjs, SiVercel, SiHtml5, SiJavascript, SiReact, SiNodedotjs, SiCplusplus, SiGit, SiGithub } from 'react-icons/si';
import { FiCode, FiLayers, FiServer, FiCpu } from 'react-icons/fi';
import { BsLightbulb } from 'react-icons/bs';

export const projectsData = [
  {
    id: 1,
    title: 'Project Clone 1',
    tagline: 'A fully responsive clone showcasing modern web development techniques with pixel-perfect design.',
    desc: 'This project demonstrates responsive web design principles with fluid layouts, media queries, and modern CSS techniques. Built from scratch to replicate a production-level website.',
    highlights: [
      'Fully responsive layout adapting to all screen sizes',
      'Modern CSS Grid and Flexbox implementations',
      'Smooth scroll animations and transitions'
    ],
    tech: ['React', 'CSS', 'Framer Motion', 'Vite'],
    url: 'https://cheery-strudel-fa2291.netlify.app/website1/',
    github: 'https://github.com/Purnansh29',
    youtube: 'https://www.youtube.com/watch?v=Kxofg9cLtRg',
    img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
    gradient: 'from-red-900/80 via-red-800/60 to-black/90'
  },
  {
    id: 2,
    title: 'Project Clone 2',
    tagline: 'Clean UI and intuitive user experience implemented from scratch with attention to detail.',
    desc: 'A meticulously crafted frontend clone focusing on clean user interfaces and intuitive navigation patterns. Every interaction is designed to feel natural and responsive.',
    highlights: [
      'Intuitive navigation with smooth page transitions',
      'Clean, minimalist design language throughout',
      'Custom interactive components and hover effects'
    ],
    tech: ['HTML5', 'JS', 'CSS3', 'Tailwind CSS'],
    url: 'https://cheery-strudel-fa2291.netlify.app/website2/',
    github: 'https://github.com/Purnansh29',
    youtube: 'https://www.youtube.com/watch?v=ddyYQZm5_Mk',
    img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
    gradient: 'from-purple-900/80 via-purple-800/60 to-black/90'
  },
  {
    id: 3,
    title: 'Project Clone 3',
    tagline: 'Focus on typography, spacing, and animations for a premium, smooth workflow experience.',
    desc: 'Typography-first approach to web design, showcasing the power of proper font pairing, whitespace management, and micro-animations that enhance the reading experience.',
    highlights: [
      'Professional typography with custom font pairings',
      'Carefully tuned spacing and whitespace management',
      'Micro-animations that enhance content readability'
    ],
    tech: ['React', 'CSS', 'Framer Motion'],
    url: 'https://cheery-strudel-fa2291.netlify.app/website3/',
    github: 'https://github.com/Purnansh29',
    youtube: 'https://www.youtube.com/watch?v=xf9Cbu3KbK0',
    img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800',
    gradient: 'from-emerald-900/80 via-emerald-800/60 to-black/90'
  },
  {
    id: 4,
    title: 'Project Clone 4',
    tagline: 'Optimized performance and load times with scalable, production-ready structure.',
    desc: 'Performance-oriented development focusing on optimal load times, code splitting, and scalable architecture. Built with modern tooling for production deployment.',
    highlights: [
      'Optimized bundle size with code splitting',
      'Lightning-fast page loads and transitions',
      'Scalable component architecture for maintainability'
    ],
    tech: ['Vite', 'React', 'TypeScript', 'Tailwind CSS'],
    url: 'https://cheery-strudel-fa2291.netlify.app/website4/',
    github: 'https://github.com/Purnansh29',
    youtube: 'https://www.youtube.com/watch?v=JqmYS3FwxjY',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    gradient: 'from-blue-900/80 via-blue-800/60 to-black/90'
  },
  {
    id: 5,
    title: 'Project Clone 5',
    tagline: 'Sleek design featuring dark mode configurations and glassmorphism effects.',
    desc: 'A visually stunning clone leveraging dark mode aesthetics and glassmorphism design patterns. Features dynamic theming and modern visual effects throughout.',
    highlights: [
      'Dynamic dark mode with glassmorphism effects',
      'Backdrop blur and transparency layers',
      'Smooth color transitions and gradient effects'
    ],
    tech: ['React', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    url: 'https://cheery-strudel-fa2291.netlify.app/website5/',
    github: 'https://github.com/Purnansh29',
    youtube: 'https://www.youtube.com/watch?v=WJ_RtgnlgqU',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    gradient: 'from-orange-900/80 via-orange-800/60 to-black/90'
  },
  {
    id: 6,
    title: 'Project Clone 6',
    tagline: 'End-to-end frontend execution with minimal dependencies and maximum impact.',
    desc: 'A lightweight yet visually rich clone demonstrating that great design doesn\'t require heavy frameworks. Built with minimal dependencies for maximum performance.',
    highlights: [
      'Minimal dependency footprint for fast loading',
      'Semantic HTML structure for accessibility',
      'CSS-only animations and interactive elements'
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    url: 'https://cheery-strudel-fa2291.netlify.app/website6/',
    github: 'https://github.com/Purnansh29',
    youtube: 'https://www.youtube.com/watch?v=p9NK0ObMYHA',
    img: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&q=80&w=800',
    gradient: 'from-pink-900/80 via-pink-800/60 to-black/90'
  }
];

export const skillsData = [
  {
    category: 'Frontend',
    icon: <FiLayers size={22} />,
    accent: '#38bdf8',
    glow: 'rgba(56,189,248,0.15)',
    border: 'rgba(56,189,248,0.3)',
    skills: [
      { name: 'HTML5', icon: <SiHtml5 />, color: '#E34F26' },
      { name: 'CSS3', icon: <FiCode />, color: '#1572B6' },
      { name: 'JavaScript (ES6+)', icon: <SiJavascript />, color: '#F7DF1E' },
      { name: 'React.js', icon: <SiReact />, color: '#61DAFB' },
      { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#06B6D4' },
      { name: 'Responsive Design', icon: <FiCode />, color: '#a78bfa' },
      { name: 'UI/UX Basics', icon: <BsLightbulb />, color: '#f472b6' },
    ],
  },
  {
    category: 'Backend',
    icon: <FiServer size={22} />,
    accent: '#4ade80',
    glow: 'rgba(74,222,128,0.15)',
    border: 'rgba(74,222,128,0.3)',
    skills: [
      { name: 'Node.js', icon: <SiNodedotjs />, color: '#339933' },
      { name: 'Express.js', icon: <FiServer />, color: '#aaaaaa' },
      { name: 'REST API', icon: <FiServer />, color: '#fb923c' },
      { name: 'CRUD Operations', icon: <FiCode />, color: '#a3e635' },
      { name: 'JSON Handling', icon: <FiCode />, color: '#facc15' },
      { name: 'Authentication', icon: <FiCode />, color: '#c084fc' },
    ],
  },
  {
    category: 'Problem Solving',
    icon: <FiCpu size={22} />,
    accent: '#f87171',
    glow: 'rgba(248,113,113,0.15)',
    border: 'rgba(248,113,113,0.3)',
    skills: [
      { name: 'C++', icon: <SiCplusplus />, color: '#00599C' },
      { name: 'Data Structures', icon: <FiCpu />, color: '#f87171' },
      { name: 'Algorithms', icon: <FiCode />, color: '#fb923c' },
      { name: 'Git', icon: <SiGit />, color: '#F05032' },
      { name: 'GitHub', icon: <SiGithub />, color: '#ffffff' },
      { name: 'LeetCode', icon: <FiCode />, color: '#FFA116' },
    ],
  },
];

export const experienceData = [
  {
    year: "2024 - Present",
    title: "Started B.Tech in CS",
    description: "Began my deeper formalized education in Computer Science, focusing on algorithms, data structures, and modern software engineering practices."
  },
  {
    year: "2024",
    title: "Dived into React & Tailwind",
    description: "Expanded my frontend capabilities by learning React.js and Tailwind CSS, building responsive and fast web applications."
  },
  {
    year: "2023",
    title: "Started Web Development",
    description: "Focused heavily on active learning by building actual clones and functional web applications to solidify my programming basics with HTML, CSS, and JS."
  }
];
