import {PORTFOLIO_PROFILE} from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="no-print border-t border-slate-800/90 bg-[#0F172A] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <p>© 2026 {PORTFOLIO_PROFILE.name}. All rights reserved.</p>

        <div className="flex flex-wrap items-center gap-6">
          <a href="#education" className="transition-colors hover:text-slate-200">
            Education
          </a>
          <a href="#skills" className="transition-colors hover:text-slate-200">
            Skills
          </a>
          <a href="#projects" className="transition-colors hover:text-slate-200">
            Projects
          </a>
          <a
            href={PORTFOLIO_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-slate-200"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
