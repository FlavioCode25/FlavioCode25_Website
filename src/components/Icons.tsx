interface IconProps {
  className?: string;
}

export function GitHubIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.97 10.97 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.26 2.36 4.26 5.44v6.3ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function YouTubeIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
    </svg>
  );
}

export function KotlinMark({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="kotlinLogoGrad" x1="0" y1="24" x2="24" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7F52FF" />
          <stop offset="52%" stopColor="#C711E1" />
          <stop offset="100%" stopColor="#F88909" />
        </linearGradient>
      </defs>
      <path d="M22 22H2V2h20L12 12l10 10Z" fill="url(#kotlinLogoGrad)" />
    </svg>
  );
}

export function PythonMark({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M11.9 2C7.8 2 8 3.8 8 3.8v1.9h4.1v.6H6.3S3.5 6 3.5 10.1c0 4.1 2.4 3.9 2.4 3.9h1.4v-1.9s-.1-2.4 2.4-2.4h4.1s2.3 0 2.3-2.2V4.1S16.5 2 11.9 2Zm-2.3 1.4a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z"
        fill="#3776AB"
      />
      <path
        d="M12.1 22c4.1 0 3.9-1.8 3.9-1.8v-1.9h-4.1v-.6h5.8s2.8.3 2.8-3.8c0-4.1-2.4-3.9-2.4-3.9h-1.4v1.9s.1 2.4-2.4 2.4H10.2s-2.3 0-2.3 2.2v3.4S7.5 22 12.1 22Zm2.3-1.4a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
        fill="#FFD43B"
      />
    </svg>
  );
}

export function AndroidMark({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="#3DDC84" aria-hidden="true" className={className}>
      <path d="M17.523 15.341a.78.78 0 1 1 0-1.56.78.78 0 0 1 0 1.56Zm-11.046 0a.78.78 0 1 1 0-1.56.78.78 0 0 1 0 1.56Zm11.345-4.78 1.556-2.695a.34.34 0 0 0-.124-.465.34.34 0 0 0-.465.125l-1.576 2.73a9.645 9.645 0 0 0-4.213-.955c-1.51 0-2.941.34-4.213.955L7.211 7.526a.34.34 0 0 0-.465-.125.34.34 0 0 0-.124.465l1.556 2.695C5.48 12.01 3.636 14.702 3.3 17.88h17.4c-.336-3.178-2.18-5.87-3.878-7.319Z" />
    </svg>
  );
}
