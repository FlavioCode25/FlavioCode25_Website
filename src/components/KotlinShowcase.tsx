import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Play,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import { KOTLIN_RAW_CODE, PROFILE } from '../data/profile';
import { KotlinMark } from './Icons';

interface CodeUrlProps {
  url: string;
  label: string;
}

function CodeUrl({ url, label }: CodeUrlProps) {
  return (
    <span className="inline-flex items-center gap-1.5 align-baseline">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#3DDC84] underline decoration-[#3DDC84]/40 underline-offset-4 transition-colors hover:text-[#6EE7B7] hover:decoration-[#6EE7B7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3DDC84] rounded-xs"
        aria-label={`Open ${label}`}
      >
        &quot;{url}&quot;
      </a>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Launch ${label} in new tab`}
        className="inline-flex items-center text-[#94A3B8] transition-colors hover:text-[#3DDC84]"
      >
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
    </span>
  );
}

const TOTAL_LINES = 27;

export function KotlinShowcase() {
  const [copied, setCopied] = useState(false);
  const [outputState, setOutputState] = useState<'idle' | 'running' | 'done'>(
    'idle',
  );
  const [runCount, setRunCount] = useState(0);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(KOTLIN_RAW_CODE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = KOTLIN_RAW_CODE;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleRun = () => {
    setOutputState('running');
    window.setTimeout(() => {
      setOutputState('done');
      setRunCount((c) => c + 1);
    }, 180);
  };

  const handleReset = () => {
    setOutputState('idle');
  };

  return (
    <section
      id="code-profile"
      className="border-b border-slate-800/80 bg-[#0F172A] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#A78BFA]">
              Code Profile
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              About me in Kotlin
            </h2>
            <p className="mt-3 text-base text-[#94A3B8]">
              An interactive <span className="font-mono text-[#F8FAFC]">Developer.kt</span>{' '}
              snapshot. Copy the snippet, click any URL to launch, or press Run
              to execute <span className="font-mono text-[#FFD43B]">main()</span>.
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-700/80 bg-[#131C31]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#1E293B] px-4 py-2.5 sm:px-5">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-[#EF4444]/85" />
                <span className="h-3 w-3 rounded-full bg-[#F59E0B]/85" />
                <span className="h-3 w-3 rounded-full bg-[#22C55E]/85" />
              </div>

              <div className="flex items-center gap-2 rounded-t-md border-b-2 border-[#7F52FF] bg-[#131C31] px-3.5 py-1.5 font-mono text-xs font-medium text-[#F8FAFC]">
                <KotlinMark className="h-3.5 w-3.5" />
                <span>Developer.kt</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-600/80 bg-[#0F172A] px-3 py-1.5 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-slate-500 hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A78BFA]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#3DDC84]" />
                    <span className="text-[#3DDC84]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleRun}
                disabled={outputState === 'running'}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#3DDC84] px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] transition-all hover:bg-[#52E896] disabled:opacity-70 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3DDC84]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>
                  {outputState === 'running' ? 'Running...' : 'Run main()'}
                </span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <div className="flex min-w-[680px] p-5 font-mono text-[13px] leading-[1.72] sm:p-6 sm:text-sm">
              <div
                aria-hidden="true"
                className="select-none pr-5 text-right tabular-nums text-slate-600"
              >
                {Array.from({ length: TOTAL_LINES }, (_, i) => (
                  <div key={i + 1}>{i + 1}</div>
                ))}
              </div>

              <pre className="flex-1 text-[#E2E8F0]">
                <code>
                  <div>
                    <span className="text-[#C084FC]">data class</span>{' '}
                    <span className="text-[#38BDF8]">Developer</span>(
                  </div>
                  <div>
                    {'    '}
                    <span className="text-[#C084FC]">val</span>{' '}
                    <span className="text-[#F8FAFC]">name</span>:{' '}
                    <span className="text-[#FFD43B]">String</span>,
                  </div>
                  <div>
                    {'    '}
                    <span className="text-[#C084FC]">val</span>{' '}
                    <span className="text-[#F8FAFC]">programmingLanguages</span>:{' '}
                    <span className="text-[#FFD43B]">List</span>&lt;
                    <span className="text-[#FFD43B]">String</span>&gt;,
                  </div>
                  <div>
                    {'    '}
                    <span className="text-[#C084FC]">val</span>{' '}
                    <span className="text-[#F8FAFC]">areasOfExpertise</span>:{' '}
                    <span className="text-[#FFD43B]">List</span>&lt;
                    <span className="text-[#FFD43B]">String</span>&gt;,
                  </div>
                  <div>
                    {'    '}
                    <span className="text-[#C084FC]">val</span>{' '}
                    <span className="text-[#F8FAFC]">linkedIn</span>:{' '}
                    <span className="text-[#FFD43B]">String</span>,
                  </div>
                  <div>
                    {'    '}
                    <span className="text-[#C084FC]">val</span>{' '}
                    <span className="text-[#F8FAFC]">youtube</span>:{' '}
                    <span className="text-[#FFD43B]">String</span>,
                  </div>
                  <div>
                    {'    '}
                    <span className="text-[#C084FC]">val</span>{' '}
                    <span className="text-[#F8FAFC]">github</span>:{' '}
                    <span className="text-[#FFD43B]">String</span>
                  </div>
                  <div>)</div>
                  <div className="h-[1.72em]" aria-hidden="true" />
                  <div>
                    <span className="text-[#C084FC]">fun</span>{' '}
                    <span className="text-[#F88909]">main</span>() {'{'}
                  </div>
                  <div>
                    {'    '}
                    <span className="text-[#C084FC]">val</span>{' '}
                    <span className="text-[#F8FAFC]">flavioCode25</span> ={' '}
                    <span className="text-[#38BDF8]">Developer</span>(
                  </div>
                  <div>
                    {'        '}
                    <span className="text-[#94A3B8]">name</span> ={' '}
                    <span className="text-[#3DDC84]">&quot;Flavio&quot;</span>,
                  </div>
                  <div>
                    {'        '}
                    <span className="text-[#94A3B8]">programmingLanguages</span> ={' '}
                    <span className="text-[#38BDF8]">listOf</span>(
                    <span className="text-[#3DDC84]">&quot;Python&quot;</span>,{' '}
                    <span className="text-[#3DDC84]">&quot;Kotlin&quot;</span>,{' '}
                    <span className="text-[#3DDC84]">&quot;SQL&quot;</span>),
                  </div>
                  <div>
                    {'        '}
                    <span className="text-[#94A3B8]">areasOfExpertise</span> ={' '}
                    <span className="text-[#38BDF8]">listOf</span>(
                  </div>
                  <div>
                    {'            '}
                    <span className="text-[#3DDC84]">&quot;Data Analysis&quot;</span>,
                  </div>
                  <div>
                    {'            '}
                    <span className="text-[#3DDC84]">&quot;Data Science&quot;</span>,
                  </div>
                  <div>
                    {'            '}
                    <span className="text-[#3DDC84]">&quot;Data Engineering&quot;</span>,
                  </div>
                  <div>
                    {'            '}
                    <span className="text-[#3DDC84]">&quot;Android Development&quot;</span>,
                  </div>
                  <div>
                    {'            '}
                    <span className="text-[#3DDC84]">&quot;Kotlin Multiplatform&quot;</span>
                  </div>
                  <div>{'        '}),</div>
                  <div>
                    {'        '}
                    <span className="text-[#94A3B8]">linkedIn</span> ={' '}
                    <CodeUrl url={PROFILE.linkedinCodeUrl} label="LinkedIn profile" />,
                  </div>
                  <div>
                    {'        '}
                    <span className="text-[#94A3B8]">youtube</span> ={' '}
                    <CodeUrl url={PROFILE.youtubeUrl} label="Flavio Code on YouTube" />,
                  </div>
                  <div>
                    {'        '}
                    <span className="text-[#94A3B8]">github</span> ={' '}
                    <CodeUrl url={PROFILE.githubUrl} label="FlavioCode25 on GitHub" />
                  </div>
                  <div>{'    '})</div>
                  <div className="h-[1.72em]" aria-hidden="true" />
                  <div>
                    {'    '}
                    <span className="text-[#38BDF8]">println</span>(
                    <span className="text-[#3DDC84]">
                      &quot;Welcome to{' '}
                      <span className="text-[#F88909]">
                        ${'{'}flavioCode25.name{'}'}
                      </span>
                      &apos;s GitHub Profile!&quot;
                    </span>
                    )
                  </div>
                  <div>{'}'}</div>
                </code>
              </pre>
            </div>
          </div>

          <div
            aria-live="polite"
            className="border-t border-slate-800 bg-[#0F172A] px-5 py-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-xs font-medium text-[#94A3B8]">
                <Terminal className="h-3.5 w-3.5 text-[#3DDC84]" />
                <span>Console Output</span>
              </div>

              {outputState === 'done' && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            {outputState === 'idle' && (
              <p className="mt-2.5 font-mono text-xs text-slate-500">
                Click &quot;Run main()&quot; above to execute Developer.kt and
                print the profile greeting.
              </p>
            )}

            {outputState === 'running' && (
              <p className="mt-2.5 font-mono text-sm text-[#FFD43B]">
                Executing main()...
              </p>
            )}

            {outputState === 'done' && (
              <div
                key={runCount}
                className="mt-3 flex flex-col gap-3 rounded-xl border border-[#3DDC84]/30 bg-[#131C31] px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="font-mono text-sm font-medium text-[#3DDC84]">
                  &gt; Welcome to Flavio&apos;s GitHub Profile!
                </div>
                <div className="flex items-center gap-4 text-xs font-medium">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#A78BFA] hover:underline"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#93C5FD] hover:underline"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={PROFILE.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#FCA5A5] hover:underline"
                  >
                    <span>YouTube</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
