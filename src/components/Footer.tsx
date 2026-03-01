export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-zinc-500 text-sm">
          © {new Date().getFullYear()} Kelvin Justine. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <a href="https://github.com/KelvinJ-cyber" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-violet-400 transition-colors text-sm font-medium">GitHub</a>
          <a href="https://x.com/KelvinAPIs" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-violet-400 transition-colors text-sm font-medium">X (Twitter)</a>
          <a href="https://www.linkedin.com/in/kelvin-justine-3764a9356/" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-violet-400 transition-colors text-sm font-medium">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
