import { Database, Smartphone } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { AndroidMark, KotlinMark, PythonMark } from './Icons';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-slate-800/80 bg-[#0F172A] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold text-[#3DDC84]">About Me</p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Bridging data science with versatile Kotlin software
          </h2>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-center rounded-2xl border border-slate-800 bg-[#1E293B]/65 p-7 sm:p-9 lg:col-span-6">
            <p className="text-base leading-[1.78] text-[#CBD5E1] sm:text-[1.0625rem]">
              {PROFILE.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-700/70 pt-6 text-sm text-[#94A3B8]">
              <span className="font-medium text-[#F8FAFC]">Learning focus</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Python &amp; SQL</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Machine Learning &amp; AI</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Kotlin Multiplatform</span>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-6">
            <article className="flex flex-1 flex-col justify-between rounded-2xl border border-[#3776AB]/35 bg-[#1E293B] p-7 transition-colors duration-200 hover:border-[#FFD43B]/55">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#3776AB]/15 text-[#FFD43B]">
                    <Database className="h-5 w-5" />
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#94A3B8]">
                    <PythonMark className="h-4 w-4" />
                    <span className="font-mono text-[#FFD43B]">Track 01</span>
                  </div>
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#F8FAFC]">
                  Data Science &amp; Analytics
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                  Transforming raw information into actionable insight through
                  strong statistical foundations, relational databases, and
                  intelligent modeling workflows.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-[#93C5FD]">
                <span>Data Analysis</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span>Data Science</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span>Data Engineering</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-[#FFD43B]">Statistics</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span>Databases</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-[#FFD43B]">ML &amp; AI</span>
              </div>
            </article>

            <article className="flex flex-1 flex-col justify-between rounded-2xl border border-[#7F52FF]/35 bg-[#1E293B] p-7 transition-colors duration-200 hover:border-[#3DDC84]/60">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#7F52FF]/15 text-[#3DDC84]">
                    <Smartphone className="h-5 w-5" />
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#94A3B8]">
                    <KotlinMark className="h-3.5 w-3.5" />
                    <AndroidMark className="h-4 w-4" />
                    <span className="font-mono text-[#3DDC84]">Track 02</span>
                  </div>
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#F8FAFC]">
                  Software &amp; Mobile Dev
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                  Specializing in Kotlin to craft modern Android experiences and
                  explore every target of Kotlin Multiplatform across the full
                  software stack.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-[#C4B5FD]">
                <span className="text-[#3DDC84]">Android Development</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span>Kotlin Multiplatform</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-[#FDBA74]">Mobile, Web, Desktop &amp; Backend</span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
