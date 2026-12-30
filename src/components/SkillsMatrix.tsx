import { useState } from 'react';
import { Code2, Cpu, Layers } from 'lucide-react';
import { SKILL_GROUPS, type SkillCategoryKey } from '../data/profile';

const FILTER_OPTIONS: Array<{ key: SkillCategoryKey; label: string }> = [
  { key: 'all', label: 'All Tracks' },
  { key: 'languages', label: 'Core Languages' },
  { key: 'data', label: 'Data & AI' },
  { key: 'mobile', label: 'Mobile & Multiplatform' },
];

const TONE_CLASSES: Record<
  'python' | 'kotlin' | 'android' | 'sql',
  { pill: string; dot: string }
> = {
  python: {
    pill: 'border-[#3776AB]/45 bg-[#3776AB]/12 text-[#E0F2FE] hover:border-[#FFD43B]/65',
    dot: 'bg-[#FFD43B]',
  },
  kotlin: {
    pill: 'border-[#7F52FF]/45 bg-[#7F52FF]/12 text-[#EDE9FE] hover:border-[#F88909]/65',
    dot: 'bg-[#A78BFA]',
  },
  android: {
    pill: 'border-[#3DDC84]/40 bg-[#3DDC84]/10 text-[#DCFCE7] hover:border-[#3DDC84]/80',
    dot: 'bg-[#3DDC84]',
  },
  sql: {
    pill: 'border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#E0F2FE] hover:border-[#38BDF8]/75',
    dot: 'bg-[#38BDF8]',
  },
};

function GroupIcon({ id }: { id: 'languages' | 'data' | 'mobile' }) {
  if (id === 'languages') {
    return <Code2 className="h-5 w-5 text-[#F88909]" />;
  }
  if (id === 'data') {
    return <Cpu className="h-5 w-5 text-[#FFD43B]" />;
  }
  return <Layers className="h-5 w-5 text-[#3DDC84]" />;
}

export function SkillsMatrix() {
  const [activeFilter, setActiveFilter] = useState<SkillCategoryKey>('all');

  const visibleGroups =
    activeFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === activeFilter);

  return (
    <section
      id="skills"
      className="border-b border-slate-800/80 bg-[#0B1222] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#FFD43B]">
              Tech Stack &amp; Skills
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Languages, data foundations, and platforms
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-800 bg-[#131C31] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.key;
              return (
                <button
                  key={option.key}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.key)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3DDC84] ${
                    isActive
                      ? 'bg-[#1E293B] text-[#F8FAFC] shadow-sm'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`grid gap-6 ${
            visibleGroups.length === 1 ? 'grid-cols-1' : 'lg:grid-cols-3'
          }`}
        >
          {visibleGroups.map((group) => (
            <article
              key={group.id}
              className="flex flex-col rounded-2xl border border-slate-800 bg-[#1E293B]/75 p-7"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F172A] border border-slate-800">
                  <GroupIcon id={group.id} />
                </div>
                <h3 className="text-lg font-bold text-[#F8FAFC]">
                  {group.title}
                </h3>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                {group.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {group.skills.map((skill) => {
                  const tone = TONE_CLASSES[skill.tone];
                  return (
                    <span
                      key={skill.name}
                      title={skill.detail}
                      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${tone.pill}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${tone.dot}`}
                      />
                      <span>{skill.name}</span>
                    </span>
                  );
                })}
              </div>

              {activeFilter !== 'all' && (
                <div className="mt-7 grid gap-3 border-t border-slate-700/70 pt-6 sm:grid-cols-2">
                  {group.skills.map((skill) => (
                    <div
                      key={`${skill.name}-detail`}
                      className="rounded-xl bg-[#0F172A]/80 px-4 py-3"
                    >
                      <div className="text-sm font-semibold text-[#F8FAFC]">
                        {skill.name}
                      </div>
                      <div className="mt-1 text-xs text-[#94A3B8]">
                        {skill.detail}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
