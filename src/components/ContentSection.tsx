import { ArrowUpRight, Database, FolderGit2, Play } from 'lucide-react';
import { FEATURED_REPOS, PROFILE, type RepoCardItem } from '../data/profile';
import { KotlinMark, PythonMark, YouTubeIcon } from './Icons';

function RepoAccentIcon({ accent }: { accent: RepoCardItem['accent'] }) {
  if (accent === 'python') {
    return (
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#3776AB]/15">
        <PythonMark className="h-5 w-5" />
      </div>
    );
  }
  if (accent === 'kotlin') {
    return (
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#7F52FF]/15">
        <KotlinMark className="h-5 w-5" />
      </div>
    );
  }
  return (
    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#38BDF8]/15 text-[#38BDF8]">
      <Database className="h-5 w-5" />
    </div>
  );
}

const REPO_BORDER_HOVER: Record<RepoCardItem['accent'], string> = {
  python: 'hover:border-[#FFD43B]/60',
  kotlin: 'hover:border-[#3DDC84]/60',
  sql: 'hover:border-[#38BDF8]/60',
};

const REPO_TRACK_TEXT: Record<RepoCardItem['accent'], string> = {
  python: 'text-[#FFD43B]',
  kotlin: 'text-[#3DDC84]',
  sql: 'text-[#38BDF8]',
};

export function ContentSection() {
  return (
    <section
      id="content"
      className="border-b border-slate-800/80 bg-[#0B1222] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold text-[#F88909]">
            Learning in Public
          </p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Content &amp; featured work
          </h2>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-700/80 bg-[#1E293B]">
          <div className="grid items-stretch gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#FCA5A5]">
                <YouTubeIcon className="h-5 w-5 text-[#FF4E45]" />
                <span>YouTube Channel Spotlight</span>
              </div>

              <h3 className="mt-3 text-balance text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
                {PROFILE.youtubeChannel}
              </h3>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#CBD5E1]">
                I enjoy sharing my learning process openly through coding
                tutorials, data science concepts, SQL walkthroughs, and software
                development notes—documenting every step from fundamentals to
                real projects.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-[#94A3B8]">
                <span>Coding Tutorials</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span>Data Science Concepts</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span>Kotlin &amp; Software Dev</span>
              </div>

              <div className="mt-8">
                <a
                  href={PROFILE.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#FF4E45] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#E63F36] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4E45]"
                >
                  <YouTubeIcon className="h-4.5 w-4.5" />
                  <span>Visit @FlavioCode</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="flex items-center lg:col-span-5">
              <a
                href={PROFILE.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Watch Flavio Code on YouTube"
                className="group relative flex w-full flex-col overflow-hidden rounded-xl border border-slate-700/80 bg-[#0F172A] transition-colors hover:border-[#FF4E45]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4E45]"
              >
                <div className="relative flex aspect-video w-full flex-col items-center justify-center bg-gradient-to-br from-[#131C31] via-[#1E1B4B] to-[#0F172A] p-6">
                  <div
                    aria-hidden="true"
                    className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-[#FF4E45] text-white shadow-lg transition-transform duration-200 group-hover:scale-105"
                  >
                    <Play className="ml-1 h-7 w-7 fill-current" />
                  </div>
                  <span className="font-mono text-sm font-semibold text-[#F8FAFC]">
                    Flavio Code
                  </span>
                  <span className="mt-1 font-mono text-xs text-[#94A3B8]">
                    youtube.com/@FlavioCode
                  </span>
                </div>

                <div className="flex items-center justify-between border-t border-slate-800 px-4 py-3 text-xs text-[#94A3B8]">
                  <span className="font-mono">Python · Kotlin · SQL</span>
                  <span className="font-medium text-[#F8FAFC] group-hover:text-[#3DDC84]">
                    Open channel
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-xl font-bold text-[#F8FAFC]">
                GitHub Repository Collections
              </h3>
              <p className="mt-1 text-sm text-[#94A3B8]">
                Browse my coding repositories and learning materials directly on{' '}
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[#A78BFA] hover:underline"
                >
                  github.com/{PROFILE.handle}
                </a>
                .
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {FEATURED_REPOS.map((repo) => (
              <article
                key={repo.id}
                className={`group flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#1E293B]/75 p-6 transition-colors duration-200 ${REPO_BORDER_HOVER[repo.accent]}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <RepoAccentIcon accent={repo.accent} />
                    <FolderGit2
                      className="h-4.5 w-4.5 text-slate-500 transition-colors group-hover:text-[#F8FAFC]"
                      aria-hidden="true"
                    />
                  </div>

                  <p
                    className={`mt-5 font-mono text-xs font-medium ${REPO_TRACK_TEXT[repo.accent]}`}
                  >
                    {repo.track}
                  </p>
                  <h4 className="mt-1.5 text-lg font-bold text-[#F8FAFC]">
                    {repo.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                    {repo.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-700/70 pt-4">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#CBD5E1]">
                    {repo.stack.map((item, idx) => (
                      <span key={item} className="inline-flex items-center gap-2.5">
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-slate-600">
                            ·
                          </span>
                        )}
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>

                  <a
                    href={repo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:text-[#3DDC84] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3DDC84] rounded-xs"
                  >
                    <span>{repo.actionLabel}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
