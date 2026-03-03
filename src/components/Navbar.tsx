import { useState } from 'react';
import { Download, Menu, X, Github, Linkedin, Twitter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Expertise', href: '#expertise' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <motion.a 
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-bold tracking-tighter hover:opacity-80 transition-opacity"
        >
          KELVIN <span className="text-violet-500">JUSTINE</span>
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-zinc-400 hover:text-violet-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          
          <div className="h-6 w-px bg-white/10" />
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 mr-2">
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
                  className="p-2 text-zinc-400 hover:text-violet-400 transition-colors"
                >
                  <social.Icon size={18} />
                </a>
              ))}
            </div>
            <a href="#contact" className="hidden md:block">
              <button className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-full text-sm font-bold hover:scale-105 transition-all shadow-lg shadow-violet-500/20" >
                Hire me!
              </button>
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-zinc-400"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0d041b] border-b border-white/5"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-medium text-zinc-400"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex items-center justify-center gap-6 py-4 border-t border-white/5">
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
                    className="p-2 text-zinc-400 hover:text-violet-400 transition-colors"
                  >
                    <social.Icon size={24} />
                  </a>
                ))}
              </div>
              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-full text-sm font-bold">
                Hire me!
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
