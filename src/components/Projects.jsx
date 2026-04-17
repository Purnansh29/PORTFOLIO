import React, { useState } from 'react';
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

const Projects = () => {
  const { isDark } = useTheme();
  const [projectsData, setProjectsData] = useState([]);

  React.useEffect(() => {
    import('../api').then(({ fetchProjects }) => {
      fetchProjects().then(setProjectsData);
    });
  }, []);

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
