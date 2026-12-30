import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/profile';
import { GitHubIcon, LinkedInIcon, YouTubeIcon } from './Icons';

function SocialBrandIcon({ id }: { id: string }) {
  if (id === 'github') {
    return (
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#7F52FF]/15 text-[#F8FAFC]">
        <GitHubIcon className="h-6 w-6" />
      </div>
    );
  }
  if (id === 'linkedin') {
    return (
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#3776AB]/20 text-[#38BDF8]">
        <LinkedInIcon className="h-5.5 w-5.5" />
      </div>
    );
  }
  return (
    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF4E45]/15 text-[#FF4E45]">
      <YouTubeIcon className="h-6 w-6" />
    </div>
  );
}

const ACCENT_HOVER: Record<'kotlin' | 'python' | 'android', string> = {
  kotlin: 'hover:border-[#7F52FF]/70',
  python: 'hover:border-[#38BDF8]/70',
  android: 'hover:border-[#3DDC84]/70',
};

export function ConnectFooter() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyUrl = async (id: string, url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    }
  };

  return (
    <>
      <section
        id="connect"
        className="bg-[#0F172A] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="text-sm font-semibold text-[#3DDC84]">
              Connect With Me
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Let&apos;s learn and build together
            </h2>
            <p className="mt-3 text-base text-[#94A3B8]">
              Find my projects, connect on LinkedIn, or follow new tutorials on
              YouTube.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {SOCIAL_LINKS.map((item) => {
              const isCopied = copiedId === item.id;
              return (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#1E293B]/75 p-7 transition-colors duration-200 ${ACCENT_HOVER[item.accent]}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <SocialBrandIcon id={item.id} />
                      <button
                        type="button"
                        onClick={() => handleCopyUrl(item.id, item.href)}
                        aria-label={`Copy ${item.label} URL`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-[#0F172A] text-[#94A3B8] transition-colors hover:border-slate-500 hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3DDC84]"
                      >
                        {isCopied ? (
                          <Check className="h-4 w-4 text-[#3DDC84]" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-[#F8FAFC]">
                      {item.label}
                    </h3>
                    <p className="mt-1 font-mono text-sm text-[#3DDC84]">
                      {item.handle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                      {item.description}
                    </p>
                  </div>

                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:text-[#3DDC84] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3DDC84] rounded-xs"
                  >
                    <span>Open {item.label}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800/80 bg-[#0B1222] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-[#94A3B8] sm:flex-row lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:justify-start">
            <span className="font-mono font-medium text-[#F8FAFC]">
              © {new Date().getFullYear()} {PROFILE.name} (@{PROFILE.handle})
            </span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>Built with code, data, and curiosity.</span>
          </div>

          <a
            href="#top"
            className="text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#3DDC84] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3DDC84] rounded-xs"
          >
            Back to top
          </a>
        </div>
      </footer>
    </>
  );
}
