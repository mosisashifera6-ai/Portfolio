import { Github, Linkedin, Mail, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#eefcf3] dark:bg-[#101612] border-t border-[#0f572a]/14 dark:border-[#86efac]/14 py-12">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-3xl font-extrabold uppercase tracking-[0.05em] text-[#0f572a] dark:text-[#86efac]">
              {portfolioData.personal.name}
            </p>
            <p className="mt-1 text-xs text-[#485b4f] dark:text-[#c2d6c9]">
              Full-Stack Developer · Computer Science Student at {portfolioData.personal.university}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-xs font-bold uppercase tracking-[0.08em] text-[#485b4f] dark:text-[#c2d6c9]"
          >
            {portfolioData.navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="hover:text-[#0f572a] dark:hover:text-[#00e755] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={portfolioData.personal.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#0f572a]/16 dark:border-[#86efac]/16 text-[#485b4f] dark:text-[#c2d6c9] hover:border-[#00e755] hover:text-[#0f572a] dark:hover:text-[#00e755] transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={portfolioData.personal.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#0f572a]/16 dark:border-[#86efac]/16 text-[#485b4f] dark:text-[#c2d6c9] hover:border-[#00e755] hover:text-[#0f572a] dark:hover:text-[#00e755] transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={portfolioData.personal.socials.email}
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#0f572a]/16 dark:border-[#86efac]/16 text-[#485b4f] dark:text-[#c2d6c9] hover:border-[#00e755] hover:text-[#0f572a] dark:hover:text-[#00e755] transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={portfolioData.personal.socials.telegram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#0f572a]/16 dark:border-[#86efac]/16 text-[#485b4f] dark:text-[#c2d6c9] hover:border-[#00e755] hover:text-[#0f572a] dark:hover:text-[#00e755] transition-colors"
            >
              <Send className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[#0f572a]/12 dark:border-[#86efac]/12 pt-6 text-xs text-[#485b4f] dark:text-[#c2d6c9] sm:flex-row sm:items-center sm:justify-between">
          <p>{portfolioData.footer.tagline}</p>
          <p className="tabular-nums">
            © {currentYear} {portfolioData.personal.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
