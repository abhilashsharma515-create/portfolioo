import {useState} from 'react';
import {SKILL_CATEGORIES, type SkillCategory} from '../data/portfolioData';

type FilterKey = 'all' | SkillCategory['id'];

const FILTER_OPTIONS: {key: FilterKey; label: string}[] = [
  {key: 'all', label: 'All Categories'},
  {key: 'languages', label: 'Languages'},
  {key: 'frameworks', label: 'Frameworks & Web'},
  {key: 'tools', label: 'Tools & Cloud'},
];

interface SkillsSectionProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
}

export function SkillsSection({selectedSkill, onSelectSkill}: SkillsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section id="skills" className="no-print border-b border-slate-800/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-indigo-400">Engineering Stack</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Technical Skills
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-400">
              Select a category to focus or click any skill tile to highlight matching projects below.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#1E293B] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.key)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] ${
                    isActive
                      ? 'bg-[#6366F1] text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`mt-10 grid grid-cols-1 gap-6 ${
            visibleCategories.length === 1 ? 'md:grid-cols-1' : 'md:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="rounded-xl border border-slate-800 bg-[#1E293B] p-6"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-slate-50">
                  {category.title}
                </h3>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {category.items.length} skills
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{category.summary}</p>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-2">
                {category.items.map((skill) => {
                  const isSelected = selectedSkill === skill;
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => onSelectSkill(isSelected ? null : skill)}
                      aria-pressed={isSelected}
                      className={`flex min-h-[42px] items-center justify-between rounded-md border px-3.5 py-2 text-left text-sm font-medium transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1] ${
                        isSelected
                          ? 'border-[#6366F1] bg-[#6366F1]/15 text-white'
                          : 'border-slate-700/80 bg-[#0F172A]/70 text-slate-200 hover:border-slate-600 hover:bg-[#0F172A] hover:text-white'
                      }`}
                    >
                      <span className="truncate">{skill}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {selectedSkill && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-indigo-500/30 bg-[#1E293B] px-4 py-3 text-sm">
            <p className="text-slate-200">
              Highlighting projects built with{' '}
              <span className="font-semibold text-indigo-300">{selectedSkill}</span>.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#projects"
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 whitespace-nowrap"
              >
                Jump to Projects
              </a>
              <button
                type="button"
                onClick={() => onSelectSkill(null)}
                className="text-xs font-medium text-slate-400 hover:text-slate-200 whitespace-nowrap cursor-pointer"
              >
                Clear filter
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
