import { useState, FormEvent, useRef } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Github, MapPin, Send, CheckCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [isSent, setIsSent] = useState(false);

  const formRef = useRef<HTMLFormElement | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    try {
      // Replace the placeholders below with your EmailJS values
      const SERVICE_ID = 'service_61janzb';
      const TEMPLATE_ID = 'template_5x9oawc';
      const PUBLIC_KEY = 'bU_L-5XoCzxhxDETp';

      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY);
      setIsSent(true);
      formRef.current.reset();
      setTimeout(() => setIsSent(false), 3000);
    } catch (err) {
      console.error('Email send error:', err);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#0d041b]/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-violet-500 mb-4">Contact</h2>
            <h3 className="text-4xl font-bold tracking-tight mb-8">Let's build something scalable.</h3>
            <p className="text-zinc-400 text-lg mb-12 leading-relaxed">
              I'm always open to discussing backend architecture, system design, or new full-stack opportunities.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-violet-500 group-hover:scale-110 transition-transform shadow-sm">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Email</p>
                  <a href="mailto:ikechijustine6@email.com" className="text-lg font-semibold hover:text-violet-400 transition-colors">ikechijustine6@email.com</a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-blue-500 group-hover:scale-110 transition-transform shadow-sm">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Phone</p>
                  <p className="text-lg font-semibold">+234 706 557 6084</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-zinc-100 group-hover:scale-110 transition-transform shadow-sm">
                  <Github size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">GitHub</p>
                  <a href="https://github.com/KelvinJ-cyber" target="_blank" rel="noopener noreferrer" className="text-lg font-semibold hover:text-violet-400 transition-colors">KelvinJ-cyber</a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-red-500 group-hover:scale-110 transition-transform shadow-sm">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Location</p>
                  <p className="text-lg font-semibold">Abuja, Nigeria</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-10 rounded-3xl bg-white/5 border border-white/5 shadow-2xl"
          >
            <form ref={formRef} className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-bold text-zinc-300">Name</label>
                  <input 
                    id="name"
                    name="name"
                    type="text" 
                    required
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-bold text-zinc-300">Email</label>
                  <input 
                    id="email"
                    name="email"
                    type="email" 
                    required
                    placeholder="kelvin@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-bold text-zinc-300">Message</label>
                <textarea 
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all resize-none"
                />
              </div>
              <button 
                type="submit"
                disabled={isSent}
                className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all shadow-lg ${
                  isSent 
                    ? 'bg-violet-500 text-white cursor-default' 
                    : 'bg-violet-600 hover:bg-violet-700 text-white shadow-violet-600/20'
                }`}
              >
                {isSent ? (
                  <>
                    <CheckCircle size={18} />
                    Message Sent
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
