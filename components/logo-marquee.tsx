const techLogos = [
  { label: "React", Icon: ReactLogo },
  { label: "Tailwind CSS", Icon: TailwindLogo },
  { label: "Next.js", Icon: NextLogo },
  { label: "TypeScript", Icon: TypeScriptLogo },
  { label: "Node.js", Icon: NodeLogo },
  { label: "PostgreSQL", Icon: PostgresLogo },
  { label: "Prisma", Icon: PrismaLogo },
  { label: "OpenAPI", Icon: OpenApiLogo },
];

export function LogoMarquee() {
  const items = [...techLogos, ...techLogos];

  return (
    <section className="brand-logo-carousel relative overflow-hidden border-y border-white/10 bg-white/[0.025] py-9">
      <div className="brand-logo-track flex w-max items-center gap-6">
        {items.map(({ label, Icon }, index) => (
          <div key={`${label}-${index}`} className="brand-logo-card" aria-label={label} role="img">
            <Icon />
          </div>
        ))}
      </div>
    </section>
  );
}

function ReactLogo() {
  return (
    <svg className="brand-logo-svg" viewBox="-12 -10 24 20" aria-hidden="true">
      <circle r="2.05" fill="#61dafb" />
      <g fill="none" stroke="#61dafb" strokeWidth="1">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  );
}

function TailwindLogo() {
  return (
    <svg className="brand-logo-svg" viewBox="0 0 54 33" aria-hidden="true">
      <path
        fill="#38bdf8"
        d="M27 0C19.8 0 15.3 3.6 13.5 10.8c2.7-3.6 5.85-4.95 9.45-4.05 2.05.51 3.52 1.99 5.15 3.64 2.66 2.68 5.75 5.8 12.4 5.8 7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.05-.51-3.52-1.99-5.15-3.64C36.74 3.12 33.65 0 27 0ZM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.05.51 3.52 1.99 5.15 3.64 2.66 2.68 5.75 5.8 12.4 5.8 7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.05-.51-3.52-1.99-5.15-3.64-2.66-2.68-5.75-5.8-12.4-5.8Z"
      />
    </svg>
  );
}

function NextLogo() {
  return (
    <svg className="brand-logo-svg" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#f8fafc" />
      <path d="M21 18h6.1l18 27.8V18H51v28H45L27 18.2V46h-6V18Z" fill="#020617" />
      <path d="M44.8 45.8 27.2 22.5v8.8l11 14.5h6.6Z" fill="#020617" opacity="0.72" />
    </svg>
  );
}

function TypeScriptLogo() {
  return (
    <svg className="brand-logo-svg" viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="10" fill="#3178c6" />
      <path d="M13 27.6h27v5.1h-10.3V56h-6.4V32.7H13v-5.1ZM43.1 55.4v-6.2c1 .8 2.2 1.5 3.6 2s2.8.8 4.1.8c1.6 0 2.8-.3 3.6-.9.8-.6 1.2-1.4 1.2-2.4 0-.7-.2-1.2-.7-1.7-.4-.5-1-.9-1.7-1.3-.7-.4-1.7-.8-3.1-1.3-2.4-.9-4.1-1.9-5.2-3-1.1-1.2-1.6-2.7-1.6-4.5 0-2.6 1-4.6 3-6.1 2-1.5 4.7-2.2 7.9-2.2 3.1 0 5.5.4 7.1 1.2v5.8c-.9-.6-2-1.1-3.2-1.5-1.2-.4-2.5-.6-3.7-.6-1.4 0-2.5.3-3.3.8-.8.5-1.2 1.3-1.2 2.2 0 .9.4 1.6 1.3 2.2.9.6 2.3 1.2 4.2 1.9 2.6.9 4.4 2 5.5 3.2 1.1 1.2 1.7 2.8 1.7 4.8 0 2.7-1 4.8-3 6.2-2 1.4-4.8 2.1-8.4 2.1-1.6 0-3.2-.2-4.8-.5-1.5-.3-2.8-.8-3.3-1Z" fill="#fff" />
    </svg>
  );
}

function NodeLogo() {
  return (
    <svg className="brand-logo-svg" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 4 56 18v28L32 60 8 46V18L32 4Z" fill="#7cc327" />
      <path d="M23 43V22h5.3l10.4 12.8V22H44v21h-5.2L28.3 30.2V43H23Z" fill="#10200d" />
    </svg>
  );
}

function PostgresLogo() {
  return (
    <svg className="brand-logo-svg" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M46.5 40.7c8.3-1.7 9.4-8.5 7.7-15.2C51.9 16.2 43.1 9 32.3 9 20.5 9 10 17.7 10 31.3c0 8.4 4.9 15.2 12.4 18.1l1.2-7.9c-3.8-2.2-6.1-5.9-6.1-10.4 0-8.2 6.4-14.5 14.7-14.5 8.1 0 14.7 6.4 14.7 14.4 0 3.7-1.3 6.3-4.3 7.5l3.9 2.2Z" fill="#336791" />
      <path d="M24.2 53.8c2.1 1 4.8 1.6 7.9 1.6 3.6 0 6.8-.8 9.3-2.2l-2.8-9.7c-1.5.6-3.6.9-6.3.7l-1.5-5.4 9.8 2.2c1.8.4 3.6-.7 4.1-2.5.5-1.9-.6-3.8-2.5-4.2l-13.5-3.1c-1.2-.3-2.4.5-2.6 1.7l-2 20.9Z" fill="#f8fafc" />
      <circle cx="39" cy="27" r="2.1" fill="#f8fafc" />
    </svg>
  );
}

function PrismaLogo() {
  return (
    <svg className="brand-logo-svg" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M12 50.5 29.6 6.8c1-2.5 4.4-2.8 5.9-.5L53 33.7c1 1.6.4 3.7-1.3 4.5L16.2 55.4c-2.6 1.2-5.3-2.2-4.2-4.9Z" fill="#c4b5fd" />
      <path d="M32.8 14.3 18.4 50l28.5-13.8-14.1-21.9Z" fill="#0f172a" opacity="0.72" />
    </svg>
  );
}

function OpenApiLogo() {
  return (
    <svg className="brand-logo-svg" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 5a27 27 0 1 0 0 54 27 27 0 0 0 0-54Zm0 8a19 19 0 1 1 0 38 19 19 0 0 1 0-38Z" fill="#6ee7b7" />
      <path d="M33 16 20 36h10l-3 12 17-22H33l3-10h-3Z" fill="#0f172a" />
    </svg>
  );
}
