import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Download, Github, Linkedin, Twitter, Eye } from 'lucide-react';
import { useState } from 'react';
import CVViewer from './CVViewer'
import me from '@/src/assets/mee.jpg'; 
// @ts-ignore
import html2pdf from 'html2pdf.js';

export default function Hero() {
  const [isCVOpen, setIsCVOpen] = useState(false);
  const [shouldAutoDownload, setShouldAutoDownload] = useState(false);

  const stats = [
    { label: 'Years of Experience', value: '1+' },
    { label: 'Project Completed', value: '10+' },
    { label: 'Happy Clients', value: '5+' },
    { label: 'Optimization Rate', value: '30%' },
  ];

  const handleDownloadCV = async () => {
    setShouldAutoDownload(true);
    setIsCVOpen(true);
  };

  const handleViewCV = () => {
    setShouldAutoDownload(false);
    setIsCVOpen(true);
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 opacity-10 dark:opacity-30 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-violet-500 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-500 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-xl font-bold mb-4 text-zinc-300"
            >
              I am Kelvin
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]"
            >
              Backend Developer <br />
              <span className="text-violet-400">+ Full Stack Engineer</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-zinc-400 mb-10 max-w-xl leading-relaxed"
            >
              I break down complex business requirements to create secure, scalable backend solutions that power seamless user experiences.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4"
            >
              <button 
                onClick={handleViewCV}
                className="group flex items-center gap-2 px-8 py-3.5 bg-violet-600 text-white rounded-full font-bold hover:bg-violet-700 transition-all shadow-lg shadow-violet-500/20"
              >
                View CV
                <Eye size={18} />
              </button>

              <button 
                onClick={handleDownloadCV}
                className="group flex items-center gap-2 px-8 py-3.5 border-2 border-violet-500 text-violet-400 rounded-full font-bold hover:bg-violet-500 hover:text-white transition-all"
              >
                Download CV
                <Download size={18} />
              </button>
              
              <div className="flex items-center gap-4 ml-2">
                {[
                  { Icon: Github, href: 'https://github.com/KelvinJ-cyber' },
                  { Icon: Linkedin, href: 'https://www.linkedin.com/in/kelvin-justine-3764a9356/' },
                  { Icon: Twitter, href: 'https://x.com/KelvinAPIs' }
                ].map((social, i) => (
                  <a 
                    key={i} 
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full border border-white/5 text-zinc-400 hover:border-violet-500 hover:text-violet-500 transition-all"
                  >
                    <social.Icon size={20} />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative z-10 w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl group">
              <img 
                src={me}
                alt="Kelvin Justine" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d041b] via-transparent to-transparent opacity-40" />
            </div>
            
            {/* Decorative Rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-violet-500/20 rounded-full -z-10 animate-[spin_20s_linear_infinite]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-indigo-500/10 rounded-full -z-10 animate-[spin_30s_linear_infinite_reverse]" />
            
            {/* Floating Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 z-20 p-4 glass rounded-2xl border border-white/10 shadow-xl hidden md:block"
            >
              <div className="text-violet-400 font-bold text-sm">Available for Hire</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 pt-12 border-t border-white/5">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4"
            >
              <span className="text-4xl md:text-5xl font-bold text-zinc-100">{stat.value}</span>
              <p className="text-xs md:text-sm text-zinc-400 font-medium leading-tight max-w-[80px]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isCVOpen && (
          <CVViewer 
            isOpen={isCVOpen} 
            onClose={() => setIsCVOpen(false)} 
            autoDownload={shouldAutoDownload}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
