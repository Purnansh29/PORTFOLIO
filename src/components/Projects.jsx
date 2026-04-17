import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight, Sparkles } from 'lucide-react';
import { FaGithub, FaReact, FaCss3Alt, FaHtml5, FaJs, FaNodeJs, FaYoutube } from 'react-icons/fa';
import { SiVite, SiTailwindcss, SiFramer, SiTypescript, SiNextdotjs, SiVercel } from 'react-icons/si';
import { useTheme } from '../context/ThemeContext';

const techIcons = {
  'React': { icon: <FaReact size={14} />, color: '#61DAFB' },
  'CSS': { icon: <FaCss3Alt size={14} />, color: '#2965F1' },
  'CSS3': { icon: <FaCss3Alt size={14} />, color: '#2965F1' },
  'HTML5': { icon: <FaHtml5 size={14} />, color: '#E34F26' },
  'JS': { icon: <FaJs size={14} />, color: '#F7DF1E' },
  'JavaScript': { icon: <FaJs size={14} />, color: '#F7DF1E' },
  'Vite': { icon: <SiVite size={14} />, color: '#646CFF' },
  'Tailwind CSS': { icon: <SiTailwindcss size={14} />, color: '#38BDF8' },
  'Framer Motion': { icon: <SiFramer size={14} />, color: '#BB4EFF' },
  'TypeScript': { icon: <SiTypescript size={14} />, color: '#3178C6' },
  'Next.js': { icon: <SiNextdotjs size={14} />, color: '#ffffff' },
  'Node.js': { icon: <FaNodeJs size={14} />, color: '#8CC84B' },
  'Vercel': { icon: <SiVercel size={14} />, color: '#ffffff' },
};

const projectsData = [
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

const Projects = () => {
  const { isDark } = useTheme();

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-outfit font-bold mb-4">
            Featured <span className="bg-gradient-to-r from-[#724B48] to-brand-purple bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#724B48] to-brand-purple rounded-full mx-auto"></div>
        </motion.div>

        <div className="flex flex-col gap-20">
          {projectsData.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`relative rounded-3xl overflow-hidden ${isDark ? 'bg-gradient-to-br ' + project.gradient + ' border border-white/5' : 'bg-white shadow-xl border border-gray-100'}`}
            >
              {/* Top tagline bar */}
              <div className="px-6 md:px-10 pt-6 md:pt-8">
                <div className="flex items-start justify-between gap-4">
                  <p className={`text-sm md:text-base max-w-xl leading-relaxed ${isDark ? 'text-gray-200/80' : 'text-slate-600'}`}>
                    {project.tagline}
                  </p>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`shrink-0 p-2.5 rounded-full border transition-colors group ${isDark ? 'border-white/10 bg-white/5 hover:bg-white/10' : 'border-gray-200 bg-gray-50 hover:bg-gray-100'}`}
                  >
                    <ArrowRight size={18} className={`transition-transform group-hover:translate-x-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`} />
                  </a>
                </div>
              </div>

              {/* Main content: image left, details right */}
              <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 p-6 md:p-10">
                
                {/* Left: Animated mockup images */}
                <div className="lg:w-[55%] relative group/img">
                  <div className="relative min-h-[250px] md:min-h-[320px]">
                    {/* Main screenshot - always visible */}
                    <div className={`rounded-xl overflow-hidden border shadow-2xl relative z-10 transition-all duration-500 group-hover/img:translate-x-[-3%] group-hover/img:translate-y-[-2%] ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
                      <img
                        src={project.img}
                        alt={project.title}
                        className="w-full h-auto object-cover aspect-[16/10]"
                      />
                    </div>

                    {/* Floating secondary screenshot - hidden by default, slides in on hover */}
                    <div 
                      className={`absolute top-[12%] left-[30%] w-[75%] rounded-xl overflow-hidden border shadow-2xl z-[5] transition-all duration-700 ease-out opacity-0 translate-y-8 scale-95 group-hover/img:opacity-100 group-hover/img:translate-y-0 group-hover/img:scale-100 ${isDark ? 'border-white/10' : 'border-gray-200'}`}
                      style={{ transform: 'perspective(800px) rotateY(-5deg)' }}
                    >
                      <img
                        src={project.img}
                        alt={`${project.title} detail`}
                        className="w-full h-auto object-cover aspect-[16/10] brightness-90"
                      />
                    </div>

                    {/* Spinning "VISIT PROJECT" circular badge - appears on hover */}
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`absolute top-[40%] left-[55%] -translate-x-1/2 -translate-y-1/2 z-20 w-20 h-20 md:w-24 md:h-24 rounded-full backdrop-blur-md border flex items-center justify-center opacity-0 scale-75 group-hover/img:opacity-100 group-hover/img:scale-100 transition-all duration-500 ${isDark ? 'bg-black/80 border-white/20 hover:bg-black/95' : 'bg-white/90 border-gray-200 hover:bg-white'}`}
                    >
                      {/* Spinning text ring */}
                      <svg className="absolute inset-0 w-full h-full animate-spin" style={{ animationDuration: '8s' }} viewBox="0 0 100 100">
                        <defs>
                          <path id={`circlePath-${project.id}`} d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" />
                        </defs>
                        <text fontSize="9.5" fill={isDark ? "white" : "black"} fontWeight="600" letterSpacing="3">
                          <textPath href={`#circlePath-${project.id}`}>
                            VISIT PROJECT • VISIT PROJECT •
                          </textPath>
                        </text>
                      </svg>
                      {/* Center icon */}
                      <ExternalLink size={22} className={isDark ? "text-white" : "text-slate-900"} />
                    </a>
                  </div>
                </div>

                {/* Right: Project details */}
                <div className="lg:w-[45%] flex flex-col justify-center pt-4 lg:pt-0">
                  {/* Title with accent line */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-[3px] rounded-full bg-red-500"></div>
                    <h3 className={`text-2xl md:text-3xl font-outfit font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {project.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className={`text-sm md:text-[15px] leading-relaxed mb-6 ${isDark ? 'text-gray-300/80' : 'text-slate-600'}`}>
                    {project.desc}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-3 mb-8">
                    {project.highlights.map((hl, i) => (
                      <li key={i} className={`flex items-start gap-3 text-sm ${isDark ? 'text-gray-300/90' : 'text-slate-700'}`}>
                        <Sparkles size={14} className="text-red-400 mt-0.5 shrink-0" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-2.5 mb-6">
                    {project.tech.map(t => {
                      const ti = techIcons[t];
                      return (
                        <span
                          key={t}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium ${isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-gray-100 border-gray-200 text-slate-800'}`}
                        >
                          {ti && <span style={{ color: ti.color }}>{ti.icon}</span>}
                          {t}
                        </span>
                      );
                    })}
                  </div>

                  {/* Action Links */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${isDark ? 'bg-white text-black hover:bg-gray-200' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
                    >
                      Live Demo <ExternalLink size={14} />
                    </a>

                    {project.youtube && (
                      <a
                        href={project.youtube}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-medium transition-all hover:-translate-y-0.5 border-red-500/30 text-red-500 hover:bg-red-500/10 hover:border-red-500/50"
                      >
                        <FaYoutube size={18} /> Demo Video
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
