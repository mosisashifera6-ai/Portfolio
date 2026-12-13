import type { ProjectItem } from '../data/portfolio';

interface ProjectBlueprintProps {
  project: ProjectItem;
}

export function ProjectBlueprint({ project }: ProjectBlueprintProps) {
  return (
    <div className="relative h-44 w-full overflow-hidden border-b border-[#0f572a]/12 dark:border-[#86efac]/14 bg-[#e5f5eb] dark:bg-[#1a221d] p-4 select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-65 bg-[radial-gradient(rgba(15,87,42,0.18)_1px,transparent_1px)] dark:bg-[radial-gradient(rgba(134,239,172,0.16)_1px,transparent_1px)] [background-size:16px_16px]"
      />

      <div className="relative z-10 flex items-center justify-between border-b border-[#0f572a]/12 dark:border-[#86efac]/14 pb-2 text-[10px] font-mono-code uppercase tracking-[0.12em] text-[#485b4f] dark:text-[#c2d6c9]">
        <span>{project.category}</span>
        <span>Concept Wireframe</span>
      </div>

      <div className="relative z-10 mt-2.5 h-[calc(100%-2rem)]">
        {project.blueprintType === 'marketplace' && (
          <div className="grid h-full grid-cols-3 gap-2">
            <div className="col-span-2 flex flex-col justify-between rounded-[4px] border border-[#0f572a]/14 dark:border-[#86efac]/16 bg-[#eefcf3] dark:bg-[#101612] p-2.5">
              <div className="flex items-center justify-between text-[10px] font-semibold text-[#16301f] dark:text-[#f0fdf4]">
                <span>Student Listings</span>
                <span className="font-mono-code text-[#0f572a] dark:text-[#00e755]">
                  Next.js
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 my-1">
                <div className="rounded-[3px] border border-[#0f572a]/12 dark:border-[#86efac]/14 bg-[#e5f5eb] dark:bg-[#1a221d] p-1.5">
                  <div className="h-3.5 rounded-[2px] bg-[#00e755]/25" />
                  <div className="mt-1 h-1.5 w-3/4 rounded bg-[#0f572a]/25 dark:bg-[#86efac]/25" />
                </div>
                <div className="rounded-[3px] border border-[#0f572a]/12 dark:border-[#86efac]/14 bg-[#e5f5eb] dark:bg-[#1a221d] p-1.5">
                  <div className="h-3.5 rounded-[2px] bg-[#0f572a]/20 dark:bg-[#86efac]/20" />
                  <div className="mt-1 h-1.5 w-2/3 rounded bg-[#0f572a]/25 dark:bg-[#86efac]/25" />
                </div>
              </div>
              <div className="text-[9px] text-[#485b4f] dark:text-[#c2d6c9]">
                Campus Pickup · Verified Accounts
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-[4px] border border-[#0f572a]/14 dark:border-[#86efac]/16 bg-[#eefcf3] dark:bg-[#101612] p-2.5">
              <span className="font-mono-code text-[10px] text-[#0f572a] dark:text-[#00e755]">
                Supabase
              </span>
              <div className="space-y-1.5">
                <div className="h-1.5 w-full rounded bg-[#0f572a]/20 dark:bg-[#86efac]/20" />
                <div className="h-1.5 w-4/5 rounded bg-[#0f572a]/20 dark:bg-[#86efac]/20" />
                <div className="h-1.5 w-3/5 rounded bg-[#00e755]/45" />
              </div>
              <span className="text-[9px] text-[#485b4f] dark:text-[#c2d6c9]">
                Image Storage
              </span>
            </div>
          </div>
        )}

        {project.blueprintType === 'multilingual' && (
          <div className="flex h-full flex-col justify-between rounded-[4px] border border-[#0f572a]/14 dark:border-[#86efac]/16 bg-[#eefcf3] dark:bg-[#101612] p-2.5">
            <div className="flex items-center justify-between text-[10px] font-semibold text-[#16301f] dark:text-[#f0fdf4]">
              <span>Multilingual Curriculum</span>
              <span className="font-mono-code text-[#0f572a] dark:text-[#00e755]">
                3 Languages
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {['Afaan Oromo', 'Amharic', 'English'].map((lang) => (
                <div
                  key={lang}
                  className="rounded-[3px] border border-[#0f572a]/14 dark:border-[#86efac]/14 bg-[#e5f5eb] dark:bg-[#1a221d] px-1.5 py-2 text-center"
                >
                  <p className="text-[9px] font-semibold text-[#16301f] dark:text-[#f0fdf4] truncate">
                    {lang}
                  </p>
                  <p className="mt-0.5 text-[8px] text-[#485b4f] dark:text-[#c2d6c9]">
                    Planned
                  </p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-[9px] font-mono-code text-[#485b4f] dark:text-[#c2d6c9]">
              <span>Next.js + React</span>
              <span>FastAPI / SQLite</span>
            </div>
          </div>
        )}

        {project.blueprintType === 'exam' && (
          <div className="grid h-full grid-cols-12 gap-2">
            <div className="col-span-7 flex flex-col justify-between rounded-[4px] border border-[#0f572a]/14 dark:border-[#86efac]/16 bg-[#eefcf3] dark:bg-[#101612] p-2.5">
              <span className="text-[10px] font-semibold text-[#16301f] dark:text-[#f0fdf4]">
                Course Notes & Exams
              </span>
              <div className="space-y-1">
                <div className="flex items-center justify-between rounded-[2px] bg-[#e5f5eb] dark:bg-[#1a221d] px-2 py-1 text-[9px] text-[#485b4f] dark:text-[#c2d6c9]">
                  <span>Study Modules</span>
                  <span className="font-mono-code text-[#0f572a] dark:text-[#00e755]">
                    Prisma
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-[2px] bg-[#e5f5eb] dark:bg-[#1a221d] px-2 py-1 text-[9px] text-[#485b4f] dark:text-[#c2d6c9]">
                  <span>Access Control</span>
                  <span className="font-mono-code text-[#0f572a] dark:text-[#86efac]">
                    Express
                  </span>
                </div>
              </div>
              <span className="text-[9px] text-[#485b4f] dark:text-[#c2d6c9]">
                PostgreSQL Data Layer
              </span>
            </div>
            <div className="col-span-5 flex flex-col justify-between rounded-[4px] border border-[#0f572a]/14 dark:border-[#86efac]/16 bg-[#eefcf3] dark:bg-[#101612] p-2.5">
              <span className="font-mono-code text-[10px] text-[#0f572a] dark:text-[#00e755]">
                Telegram Bot
              </span>
              <div className="space-y-1">
                <div className="h-1.5 w-5/6 rounded bg-[#00e755]/35" />
                <div className="h-1.5 w-2/3 rounded bg-[#0f572a]/20 dark:bg-[#86efac]/20" />
              </div>
              <span className="text-[9px] text-[#485b4f] dark:text-[#c2d6c9]">
                Bot Extension
              </span>
            </div>
          </div>
        )}

        {project.blueprintType === 'academic' && (
          <div className="flex h-full flex-col justify-between rounded-[4px] border border-[#0f572a]/14 dark:border-[#86efac]/16 bg-[#eefcf3] dark:bg-[#101612] p-2.5">
            <div className="flex items-center justify-between text-[10px] font-semibold text-[#16301f] dark:text-[#f0fdf4]">
              <span>Enrollment Schema Flow</span>
              <span className="font-mono-code text-[#0f572a] dark:text-[#00e755]">
                PHP · MySQL
              </span>
            </div>
            <div className="grid grid-cols-3 items-center gap-1.5 text-center text-[9px]">
              <div className="rounded-[3px] border border-[#0f572a]/14 dark:border-[#86efac]/14 bg-[#e5f5eb] dark:bg-[#1a221d] py-2 font-semibold text-[#16301f] dark:text-[#f0fdf4]">
                Student UI
              </div>
              <div className="rounded-[3px] border border-[#0f572a]/14 dark:border-[#86efac]/14 bg-[#e5f5eb] dark:bg-[#1a221d] py-2 font-semibold text-[#16301f] dark:text-[#f0fdf4]">
                PHP Logic
              </div>
              <div className="rounded-[3px] border border-[#0f572a]/14 dark:border-[#86efac]/14 bg-[#e5f5eb] dark:bg-[#1a221d] py-2 font-semibold text-[#16301f] dark:text-[#f0fdf4]">
                MySQL DB
              </div>
            </div>
            <div className="text-[9px] text-[#485b4f] dark:text-[#c2d6c9]">
              Client-Server Architecture & Relational Course Tables
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
