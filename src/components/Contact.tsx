import { useState, FormEvent, useRef } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Github, MapPin, Send, CheckCircle, User } from 'lucide-react';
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
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-violet-400 group-hover:scale-110 transition-transform shadow-sm">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Phone</p>
                  <p className="text-lg font-semibold">+234 706 557 6084</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-violet-400 group-hover:scale-110 transition-transform shadow-sm">
                  <Github size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">GitHub</p>
                  <a href="https://github.com/KelvinJ-cyber" target="_blank" rel="noopener noreferrer" className="text-lg font-semibold hover:text-violet-400 transition-colors">KelvinJ-cyber</a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-violet-400 group-hover:scale-110 transition-transform shadow-sm">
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
            className="p-10 rounded-3xl bg-white/5 border border-white/5 shadow-2xl backdrop-blur-sm ring-1 ring-white/5"
          >
            <form ref={formRef} className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-400" />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder=" "
                    className="peer w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/5 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all"
                  />
                  <label htmlFor="name" className="absolute left-12 top-3 text-sm text-zinc-400 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-zinc-400 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-violet-400 transition-all">
                    Name
                  </label>
                </div>

                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-400" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder=" "
                    className="peer w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/5 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all"
                  />
                  <label htmlFor="email" className="absolute left-12 top-3 text-sm text-zinc-400 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-zinc-400 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-violet-400 transition-all">
                    Email
                  </label>
                </div>
              </div>

              <div className="relative">
                <Mail className="absolute left-4 top-4 text-violet-400 rotate-90" />
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder=" "
                  className="peer w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/5 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 outline-none transition-all resize-none"
                />
                <label htmlFor="message" className="absolute left-12 top-3 text-sm text-zinc-400 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-zinc-400 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-violet-400 transition-all">
                  Message
                </label>
              </div>

              <div className="text-sm text-zinc-400">I'll reply within 48 hours — or sooner.</div>

              <button
                type="submit"
                disabled={isSent}
                className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all shadow-lg transform active:scale-95 ${
                  isSent
                    ? 'bg-violet-500 text-white cursor-default' 
                    : 'bg-gradient-to-r from-violet-600 to-violet-500 hover:from-violet-700 hover:to-violet-600 text-white shadow-[0_10px_30px_rgba(124,58,237,0.12)]'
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
