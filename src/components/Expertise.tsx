import { motion } from 'motion/react';
import { Server, Layout, Database, Cloud } from 'lucide-react';

export default function Expertise() {
  const skills = [
    {
      title: 'Backend Engineering',
      icon: <Server className="text-violet-500" size={28} />,
      description: 'Spring Boot, Django, Express, Flask, REST APIs, JWT',
    },
    {
      title: 'Frontend Integration',
      icon: <Layout className="text-blue-500" size={28} />,
      description: 'React, HTML5, CSS3, Tailwind',
    },
    {
      title: 'Databases',
      icon: <Database className="text-amber-500" size={28} />,
      description: 'PostgreSQL, MySQL, MongoDB, SQLite',
    },
    {
      title: 'DevOps and Cloud',
      icon: <Cloud className="text-purple-500" size={28} />,
      description: 'Docker, Git, AWS EC2, AWS S3, Render, Vercel',
    },
  ];

  return (
    <section id="expertise" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-violet-500 mb-4">Expertise</h2>
          <h3 className="text-4xl font-bold tracking-tight">Core Technical Competencies</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-[#0d041b] border border-white/5 hover:border-violet-500/50 transition-all group"
            >
              <div className="mb-6 p-3 rounded-xl bg-white/5 w-fit shadow-sm group-hover:scale-110 transition-transform">
                {skill.icon}
              </div>
              <h4 className="text-xl font-bold mb-3">{skill.title}</h4>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {skill.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
