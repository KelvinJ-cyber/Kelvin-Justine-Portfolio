import { motion } from 'motion/react';
import { Code, Server, Lightbulb, Users } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: <Code className="text-violet-400" size={24} />,
      title: "Clean Code",
      description: "Writing maintainable, scalable code that stands the test of time."
    },
    {
      icon: <Server className="text-violet-400" size={24} />,
      title: "Scalable Systems",
      description: "Designing robust backend architectures for high-traffic applications."
    },
    {
      icon: <Lightbulb className="text-violet-400" size={24} />,
      title: "Problem Solver",
      description: "Turning complex business logic into elegant, simple technical solutions."
    },
    {
      icon: <Users className="text-violet-400" size={24} />,
      title: "Team Player",
      description: "Collaborating effectively with cross-functional teams to deliver results."
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#0d041b]/50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            About <span className="text-violet-500">Me</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 text-lg"
          >
            Get to know the person behind the code
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Bio */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-6 text-lg text-zinc-400 leading-relaxed">
              <p>
                I'm <span className="text-zinc-100 font-bold">Kelvin Justine</span>, a passionate <span className="text-zinc-100 font-bold">Backend-Focused Full Stack Developer</span> with a keen eye for system architecture and a love for creating secure, scalable digital foundations.
              </p>
              <p>
                With expertise in modern backend technologies like <span className="text-violet-400 font-medium">Spring Boot, Django, and PostgreSQL</span>, I bridge the gap between complex business requirements and high-performance technical implementations.
              </p>
              <p>
                When I'm not architecting databases or optimizing APIs, you can find me exploring new system design patterns, contributing to open-source projects, or sharing knowledge with the developer community.
              </p>
              <p className="font-medium text-zinc-100">
                My goal is to build production-ready systems that handle real users and real scale with absolute reliability.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Feature Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-[#0d041b] border border-white/5 hover:border-violet-500/50 transition-all group"
              >
                <div className="mb-6 p-3 rounded-xl bg-white/5 w-fit group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-bold mb-3 text-zinc-100">{feature.title}</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
