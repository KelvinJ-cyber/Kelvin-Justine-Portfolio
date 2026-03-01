import { motion } from 'motion/react';

export default function Experience() {
  const experiences = [
    {
      role: 'Personal Career Development',
      company: 'Self-Directed Learning',
      period: 'Oct 2025 – Present',
      points: [
        'Deepening knowledge in System Design and Distributed Systems architecture.',
        'Building a microservices-based project using Spring Cloud and Docker.',
        'Contributing to open-source backend libraries to improve code quality and documentation.',
        'Exploring advanced cloud deployment strategies using AWS and Kubernetes.',
      ],
    },
    {
      role: 'Backend Developer Intern',
      company: 'Durean Technologies',
      period: 'Jul 2025 – Oct 2025',
      points: [
        'Built REST APIs using Spring Boot',
        'Optimized PostgreSQL queries reducing response time by 30 percent',
        'Implemented JWT authentication',
        'Integrated backend services with frontend',
      ],
    },
    {
      role: 'Junior Web Developer',
      company: 'Freelance / Personal Projects',
      period: 'Jan 2025 – Jun 2025',
      points: [
        'Developed several full-stack applications using React and Node.js.',
        'Mastered relational database design and normalization principles.',
        'Implemented responsive UI/UX designs using Tailwind CSS.',
        'Focused on writing clean, modular, and reusable code components.',
      ],
    },
  ];

  return (
    <section id="experience" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-violet-500 mb-4">Experience</h2>
          <h3 className="text-4xl font-bold tracking-tight">Professional Journey</h3>
        </div>

        <div className="max-w-4xl">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 pb-12 border-l-2 border-white/5 last:pb-0"
            >
              {/* Timeline Dot */}
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-violet-500 border-4 border-[#0d041b] shadow-sm" />
              
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-2">
                <div>
                  <h4 className="text-2xl font-bold">{exp.role}</h4>
                  <p className="text-violet-400 font-semibold">{exp.company}</p>
                </div>
                <span className="px-4 py-1 bg-white/5 text-zinc-400 text-sm font-medium rounded-full border border-white/5">
                  {exp.period}
                </span>
              </div>

              <ul className="space-y-4">
                {exp.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-4 text-zinc-400">
                    <div className="mt-2 w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0" />
                    <p className="leading-relaxed">{point}</p>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
