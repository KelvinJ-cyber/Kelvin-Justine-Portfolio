import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      name: 'School Result Management System',
      description: 'A comprehensive system for managing academic records, student results, and performance tracking with secure administrative controls.',
      tech: ['Spring Boot', 'React', 'MySQL'],
      live: 'https://school-result-management-1.onrender.com',
      github: 'https://github.com/KelvinJ-cyber/school-result-management',
    },
    {
      name: 'Visa Application Platform',
      description: 'End-to-end visa processing platform featuring document management, status tracking, and automated notification systems.',
      tech: ['Spring Boot', 'React', 'PostgreSQL'],
      live: 'https://visa-application-frontend.vercel.app/',
      github: 'https://github.com/KelvinJ-cyber/visa-application-frontend',
    },
    {
      name: 'Real Estate Landing Page',
      description: 'High-performance, responsive landing page for property listings with optimized asset loading and modern UI components.',
      tech: ['HTML', 'CSS'],
      live: 'https://real-estate-landing-page-five-zeta.vercel.app/',
      github: 'https://github.com/KelvinJ-cyber/Real-Estate-Landing-Page',
    },
  ];

  return (
    <section id="projects" className="py-24 bg-[#0d041b]/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-violet-500 mb-4">Portfolio</h2>
            <h3 className="text-4xl font-bold tracking-tight">Selected Engineering Work</h3>
          </div>
          <p className="text-zinc-400 max-w-md">
            A collection of systems focused on performance, security, and scalable architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col bg-[#0d041b] rounded-2xl border border-white/5 overflow-hidden group hover:shadow-2xl hover:shadow-violet-500/5 transition-all"
            >
              <div className="p-8 flex-1">
                <h4 className="text-2xl font-bold mb-4 group-hover:text-violet-500 transition-colors">{project.name}</h4>
                <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t) => (
                    <span key={t} className="px-3 py-1 bg-white/5 text-zinc-400 text-[10px] font-bold uppercase tracking-wider rounded-full border border-white/5">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="p-6 border-t border-white/5 flex gap-4">
                <a 
                  href={project.live} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-zinc-100 text-zinc-900 rounded-xl text-sm font-bold hover:bg-zinc-200 transition-all"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </a>
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-white/5 text-zinc-100 rounded-xl hover:bg-white/10 transition-all"
                  aria-label="GitHub Repository"
                >
                  <Github size={20} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <a 
            href="https://github.com/KelvinJ-cyber?tab=repositories" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 rounded-2xl font-bold hover:bg-white/10 hover:border-violet-500/50 transition-all group shadow-xl"
          >
            <Github size={20} className="group-hover:text-violet-500 transition-colors" />
            <span>View more on GitHub</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
