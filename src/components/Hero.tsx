import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import {
  AndroidMark,
  GitHubIcon,
  KotlinMark,
  PythonMark,
  YouTubeIcon,
} from './Icons';

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/80 ide-grid-backdrop"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-72 w-72 rounded-full bg-[#7F52FF]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#3776AB]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-[#3DDC84]/35 bg-[#1E293B]/90 px-4 py-1.5 text-sm font-medium text-[#F8FAFC]">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-[#3DDC84]"
              />
              <span>{PROFILE.greeting}</span>
            </div>

            <h1 className="text-balance text-[clamp(2.25rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#F8FAFC]">
              Aspiring Data Scientist &amp;{' '}
              <span className="kotlin-gradient-text">
                Kotlin Software Developer
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              {PROFILE.subheadline}
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="kotlin-btn-gradient inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F88909]"
              >
                <GitHubIcon className="h-4.5 w-4.5" />
                <span>Explore GitHub (@{PROFILE.handle})</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-slate-700 bg-[#1E293B]/70 px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#3DDC84] hover:text-[#3DDC84] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3DDC84]"
              >
                <YouTubeIcon className="h-4.5 w-4.5 text-[#FF4E45]" />
                <span>Watch Flavio Code on YouTube</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-700/75 bg-[#131C31]">
              <div className="flex items-center justify-between border-b border-slate-800 bg-[#1E293B]/80 px-4 py-3">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                </div>
                <span className="font-mono text-xs text-[#94A3B8]">
                  workspace.overview
                </span>
                <span className="font-mono text-xs text-[#3DDC84]">
                  KMP · PY
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC]">
                      <PythonMark className="h-4.5 w-4.5" />
                      <span>Data Science Pipeline</span>
                    </div>
                    <span className="font-mono text-xs text-[#FFD43B]">
                      Python · SQL
                    </span>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-[#0F172A] p-4">
                    <svg
                      viewBox="0 0 360 124"
                      className="h-28 w-full"
                      role="img"
                      aria-label="Abstract data modeling trend visualization in Python blue and yellow"
                    >
                      <defs>
                        <linearGradient id="pyArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3776AB" stopOpacity="0.45" />
                          <stop offset="100%" stopColor="#3776AB" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <g stroke="#1E293B" strokeWidth="1">
                        <line x1="0" y1="24" x2="360" y2="24" />
                        <line x1="0" y1="58" x2="360" y2="58" />
                        <line x1="0" y1="92" x2="360" y2="92" />
                      </g>
                      <path
                        d="M 10 98 C 60 92, 85 66, 130 70 C 175 74, 200 38, 250 42 C 295 45, 320 18, 350 16 L 350 116 L 10 116 Z"
                        fill="url(#pyArea)"
                      />
                      <path
                        d="M 10 98 C 60 92, 85 66, 130 70 C 175 74, 200 38, 250 42 C 295 45, 320 18, 350 16"
                        fill="none"
                        stroke="#3776AB"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 10 104 C 65 94, 115 86, 175 64 C 235 42, 290 36, 350 28"
                        fill="none"
                        stroke="#FFD43B"
                        strokeWidth="2"
                        strokeDasharray="5 5"
                        strokeLinecap="round"
                      />
                      <circle cx="130" cy="70" r="4" fill="#0F172A" stroke="#3776AB" strokeWidth="2" />
                      <circle cx="250" cy="42" r="4" fill="#0F172A" stroke="#3776AB" strokeWidth="2" />
                      <circle cx="350" cy="16" r="4.5" fill="#FFD43B" />
                    </svg>
                    <div className="mt-2 flex items-center justify-between font-mono text-xs text-[#94A3B8]">
                      <span>Extract · Analyze</span>
                      <span className="text-[#FFD43B]">Model · Insight</span>
                    </div>
                  </div>
                </div>

                <div className="my-5 h-px w-full bg-slate-800" />

                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC]">
                      <KotlinMark className="h-4 w-4" />
                      <span>Kotlin Multiplatform Targets</span>
                    </div>
                    <AndroidMark className="h-4.5 w-4.5" />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
                    {[
                      { label: 'Android', scope: 'Mobile Apps', color: 'text-[#3DDC84]' },
                      { label: 'Desktop', scope: 'JVM / Compose', color: 'text-[#A78BFA]' },
                      { label: 'Web', scope: 'JS / Wasm', color: 'text-[#F88909]' },
                      { label: 'Backend', scope: 'APIs & Logic', color: 'text-[#38BDF8]' },
                    ].map((target) => (
                      <div
                        key={target.label}
                        className="rounded-lg border border-slate-800 bg-[#0F172A] px-3 py-2.5"
                      >
                        <div className={`font-semibold ${target.color}`}>
                          {target.label}
                        </div>
                        <div className="mt-0.5 text-[#94A3B8]">
                          {target.scope}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
