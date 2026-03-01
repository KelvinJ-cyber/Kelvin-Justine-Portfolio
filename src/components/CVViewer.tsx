import { X, Mail, Phone, MapPin, Globe, Github, Download, Printer, FileDown } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect } from 'react';
// @ts-ignore - html2pdf doesn't have official types in some environments
import html2pdf from 'html2pdf.js';

interface CVViewerProps {
  isOpen: boolean;
  onClose: () => void;
  autoDownload?: boolean;
}

export default function CVViewer({ isOpen, onClose, autoDownload }: CVViewerProps) {
  if (!isOpen) return null;

  useEffect(() => {
    if (autoDownload) {
      // Small delay to ensure DOM is ready
      const timer = setTimeout(() => {
        handleDownloadPDF();
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [autoDownload]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    const element = document.getElementById('cv-content');
    if (!element) return;

    const opt = {
      margin: [10, 10, 10, 10] as [number, number, number, number],
      filename: 'Kelvin_Justine_CV.pdf',
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: { 
        scale: 3, // Increased scale for better quality
        useCORS: true, 
        letterRendering: true,
        scrollX: 0,
        scrollY: 0,
        windowWidth: 800, // Fixed width for consistent rendering
        logging: false
      },
      jsPDF: { unit: 'mm' as const, format: 'a4', orientation: 'portrait' as const },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-4xl max-h-[90vh] bg-white text-slate-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Header / Controls */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-slate-50 print:hidden">
          <div className="flex items-center gap-2 md:gap-4">
            <button 
              onClick={handleDownloadPDF}
              className="flex items-center gap-2 px-3 md:px-4 py-2 bg-violet-600 text-white rounded-lg text-xs md:text-sm font-bold hover:bg-violet-700 transition-colors"
            >
              <FileDown size={18} />
              Download PDF
            </button>
            <button 
              onClick={handlePrint}
              className="flex items-center gap-2 px-3 md:px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-xs md:text-sm font-bold hover:bg-slate-100 transition-colors"
            >
              <Printer size={18} />
              Print
            </button>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-500"
          >
            <X size={24} />
          </button>
        </div>

        {/* CV Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-12 bg-[#f8fafc] print:p-0 print:overflow-visible">
          <div 
            id="cv-content" 
            className="max-w-3xl mx-auto bg-[#ffffff] text-[#0f172a] p-10 shadow-lg print:shadow-none"
            style={{ 
              fontFamily: "'Inter', sans-serif",
              lineHeight: '1.5',
              fontSize: '11pt'
            }}
          >
            {/* Header */}
            <header className="text-center mb-8 border-b-2 border-[#7c3aed] pb-6">
              <h1 className="text-4xl font-bold text-[#0f172a] mb-2 tracking-tight">Kelvin Justine</h1>
              <p className="text-lg text-[#7c3aed] font-semibold mb-4 uppercase tracking-widest">Backend-Focused Full Stack Developer</p>
              
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-[#475569]">
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-[#7c3aed]" /> Abuja, Nigeria
                </span>
                <span className="flex items-center gap-1.5">
                  <Mail size={14} className="text-[#7c3aed]" /> justineikechi6@gmail.com
                </span>
                <span className="flex items-center gap-1.5">
                  <Phone size={14} className="text-[#7c3aed]" /> 07065576084
                </span>
              </div>
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-[#475569] mt-2">
                <span className="flex items-center gap-1.5">
                  <Globe size={14} className="text-[#7c3aed]" /> Portfolio: Kelvin Justine
                </span>
                <span className="flex items-center gap-1.5">
                  <Github size={14} className="text-[#7c3aed]" /> GitHub: Kelvin Justine
                </span>
              </div>
            </header>

            {/* Professional Summary */}
            <section className="mb-8" style={{ pageBreakInside: 'avoid' }}>
              <h2 className="text-base font-bold text-[#0f172a] uppercase tracking-wider bg-[#f1f5f9] px-3 py-1 mb-3 border-l-4 border-[#7c3aed]">Professional Summary</h2>
              <p className="text-[#334155] text-sm leading-relaxed px-1">
                Passionate and detail-oriented Full Stack Developer specializing in backend engineering and scalable web systems. Experienced in building secure APIs, managing databases, and integrating responsive frontends for dynamic applications. Skilled in translating business needs into efficient software solutions using modern frameworks and technologies. Dedicated to writing clean, maintainable code and continuously learning to adopt best practices in software design and cloud deployment.
              </p>
            </section>

            {/* Technical Skills */}
            <section className="mb-8" style={{ pageBreakInside: 'avoid' }}>
              <h2 className="text-base font-bold text-[#0f172a] uppercase tracking-wider bg-[#f1f5f9] px-3 py-1 mb-3 border-l-4 border-[#7c3aed]">Technical Skills</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 px-1">
                <div style={{ pageBreakInside: 'avoid' }}>
                  <h3 className="font-bold text-[#1e293b] text-xs uppercase mb-1">Programming Languages</h3>
                  <p className="text-[#334155] text-sm">Python, Java, JavaScript, TypeScript, SQL</p>
                </div>
                <div style={{ pageBreakInside: 'avoid' }}>
                  <h3 className="font-bold text-[#1e293b] text-xs uppercase mb-1">Frameworks & Backend</h3>
                  <p className="text-[#334155] text-sm">Spring Boot, Django, Shadcn, Node.js (Express), Flask, RESTful APIs, JWT Authentication</p>
                </div>
                <div style={{ pageBreakInside: 'avoid' }}>
                  <h3 className="font-bold text-[#1e293b] text-xs uppercase mb-1">Frontend</h3>
                  <p className="text-[#334155] text-sm">React.js, HTML5, CSS3, Tailwind CSS, Figma (UI Collaboration)</p>
                </div>
                <div style={{ pageBreakInside: 'avoid' }}>
                  <h3 className="font-bold text-[#1e293b] text-xs uppercase mb-1">Databases</h3>
                  <p className="text-[#334155] text-sm">MySQL, PostgreSQL, SQLite, MongoDB</p>
                </div>
                <div style={{ pageBreakInside: 'avoid' }}>
                  <h3 className="font-bold text-[#1e293b] text-xs uppercase mb-1">DevOps / Tools</h3>
                  <p className="text-[#334155] text-sm">Git & GitHub, Docker (Basic), Postman, IntelliJ IDEA, VS Code</p>
                </div>
                <div style={{ pageBreakInside: 'avoid' }}>
                  <h3 className="font-bold text-[#1e293b] text-xs uppercase mb-1">Cloud / Deployment</h3>
                  <p className="text-[#334155] text-sm">AWS (EC2, S3), Render, Vercel, Netlify</p>
                </div>
              </div>
            </section>

            {/* Recent Projects */}
            <section className="mb-8">
              <h2 className="text-base font-bold text-[#0f172a] uppercase tracking-wider bg-[#f1f5f9] px-3 py-1 mb-3 border-l-4 border-[#7c3aed]">Recent Projects</h2>
              
              <div className="mb-5 px-1" style={{ pageBreakInside: 'avoid' }}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-[#1e293b] text-base">School Result Management System</h3>
                </div>
                <p className="text-xs font-semibold text-[#7c3aed] mb-2 uppercase tracking-wide">Spring Boot, React.js, MySQL</p>
                <ul className="list-disc list-outside ml-4 text-[#334155] text-sm space-y-1">
                  <li>Developed an admin dashboard for managing students, courses, and grades.</li>
                  <li>Implemented secure authentication and CRUD operations via REST APIs.</li>
                  <li>Designed a student portal for viewing uploaded courses and grades.</li>
                  <li>Achieved responsive UI for both student and admin roles.</li>
                </ul>
              </div>

              <div className="mb-5 px-1" style={{ pageBreakInside: 'avoid' }}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-[#1e293b] text-base">Visa Application Platform</h3>
                </div>
                <p className="text-xs font-semibold text-[#7c3aed] mb-2 uppercase tracking-wide">Spring Boot, React.js, PostgreSQL</p>
                <ul className="list-disc list-outside ml-4 text-[#334155] text-sm space-y-1">
                  <li>Built separate pages for Sign In, Sign Up, Agent Login, and Dashboards, each with dynamic background visuals.</li>
                  <li>Integrated backend form validation and authentication with Spring Boot.</li>
                  <li>Designed scalable database models for applicants and agents.</li>
                </ul>
              </div>
            </section>

            {/* Experience */}
            <section className="mb-8">
              <h2 className="text-base font-bold text-[#0f172a] uppercase tracking-wider bg-[#f1f5f9] px-3 py-1 mb-3 border-l-4 border-[#7c3aed]">Experience</h2>
              
              <div className="mb-5 px-1" style={{ pageBreakInside: 'avoid' }}>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-[#1e293b] text-base">Personal Career Development</h3>
                  <span className="text-xs font-bold text-[#64748b] bg-[#f8fafc] px-2 py-1 rounded">Oct 2025 – Present</span>
                </div>
                <p className="text-xs font-semibold text-[#7c3aed] mb-2 uppercase tracking-wide">Self-Directed Learning</p>
                <ul className="list-disc list-outside ml-4 text-[#334155] text-sm space-y-1">
                  <li>Deepening knowledge in System Design and Distributed Systems architecture.</li>
                  <li>Building a microservices-based project using Spring Cloud and Docker.</li>
                  <li>Contributing to open-source backend libraries to improve code quality and documentation.</li>
                  <li>Exploring advanced cloud deployment strategies using AWS and Kubernetes.</li>
                </ul>
              </div>

              <div className="mb-5 px-1" style={{ pageBreakInside: 'avoid' }}>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-[#1e293b] text-base">Backend Developer Intern</h3>
                  <span className="text-xs font-bold text-[#64748b] bg-[#f8fafc] px-2 py-1 rounded">Jul 2025 – Oct 2025</span>
                </div>
                <p className="text-xs font-semibold text-[#7c3aed] mb-2 uppercase tracking-wide">Durean Technologies</p>
                <ul className="list-disc list-outside ml-4 text-[#334155] text-sm space-y-1">
                  <li>Built and maintained RESTful APIs for the internal web platform using Spring Boot.</li>
                  <li>Designed database schemas in PostgreSQL and optimized queries, reducing response time by 30%.</li>
                  <li>Implemented authentication and authorization (JWT/session-based) for secure user access.</li>
                  <li>Collaborated with the frontend team to integrate backend endpoints into production features.</li>
                  <li>Fixed bugs and wrote documentation and tested endpoints using Postman.</li>
                </ul>
              </div>

              <div className="px-1" style={{ pageBreakInside: 'avoid' }}>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-[#1e293b] text-base">Junior Web Developer</h3>
                  <span className="text-xs font-bold text-[#64748b] bg-[#f8fafc] px-2 py-1 rounded">Jan 2025 – Jun 2025</span>
                </div>
                <p className="text-xs font-semibold text-[#7c3aed] mb-2 uppercase tracking-wide">Freelance / Personal Projects</p>
                <ul className="list-disc list-outside ml-4 text-[#334155] text-sm space-y-1">
                  <li>Developed several full-stack applications using React and Node.js.</li>
                  <li>Mastered relational database design and normalization principles.</li>
                  <li>Implemented responsive UI/UX designs using Tailwind CSS.</li>
                  <li>Focused on writing clean, modular, and reusable code components.</li>
                </ul>
              </div>
            </section>

            {/* Education */}
            <section className="mb-8" style={{ pageBreakInside: 'avoid' }}>
              <h2 className="text-base font-bold text-[#0f172a] uppercase tracking-wider bg-[#f1f5f9] px-3 py-1 mb-3 border-l-4 border-[#7c3aed]">Education</h2>
              <div className="px-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-[#1e293b] text-base">B.Sc. Software Engineering</h3>
                  <span className="text-xs font-bold text-[#64748b] bg-[#f8fafc] px-2 py-1 rounded">Expected 2028</span>
                </div>
                <p className="text-sm text-[#475569]">Veritas University, Abuja</p>
              </div>
            </section>

            {/* Soft Skills & Availability */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-1">
              <section style={{ pageBreakInside: 'avoid' }}>
                <h2 className="text-base font-bold text-[#0f172a] uppercase tracking-wider bg-[#f1f5f9] px-3 py-1 mb-3 border-l-4 border-[#7c3aed]">Soft Skills</h2>
                <ul className="list-disc list-outside ml-4 text-[#334155] text-sm space-y-1">
                  <li>Strong problem-solving & debugging ability</li>
                  <li>Attention to detail and clean code practices</li>
                  <li>Good communication and teamwork</li>
                  <li>Time management & adaptability</li>
                  <li>Continuous learning mindset</li>
                </ul>
              </section>
              <section style={{ pageBreakInside: 'avoid' }}>
                <h2 className="text-base font-bold text-[#0f172a] uppercase tracking-wider bg-[#f1f5f9] px-3 py-1 mb-3 border-l-4 border-[#7c3aed]">Availability</h2>
                <p className="text-[#334155] text-sm leading-relaxed">
                  Open to remote or hybrid backend/full-stack roles. Available immediately for internship, contract, or full-time positions.
                </p>
                <p className="text-[#7c3aed] font-bold mt-4 text-center text-sm">Let's build something impactful together!</p>
              </section>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
