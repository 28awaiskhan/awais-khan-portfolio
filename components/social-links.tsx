export const socials = [
  {
    name: "GitHub",
    href: "https://github.com/28awaiskhan",
    icon: (
      <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.23c-3.22.7-3.9-1.37-3.9-1.37-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.29-5.27-5.72 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.04 11.04 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.44-2.7 5.42-5.28 5.71.42.36.79 1.06.79 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/awais-khan-wd/",
    icon: (
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.55V9h3.57v11.45Z" />
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/mr_awais_khan_28/",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1.2" />
      </>
    ),
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@developerawaiskhan",
    icon: (
      <path d="M16.64 5.82A5.74 5.74 0 0 1 15.5 2.5V2h-3.36v13.05a2.86 2.86 0 1 1-2.86-2.86c.3 0 .58.05.85.13V8.9a6.3 6.3 0 0 0-.85-.06 6.25 6.25 0 1 0 6.25 6.25V8.64a9.1 9.1 0 0 0 4.75 1.35V6.63a5.7 5.7 0 0 1-3.64-.81Z" />
    ),
  },
];

export function SocialLinks() {
  return (
    <ul className="social-links" aria-label="Connect With Me">
      {socials.map((social) => (
        <li key={social.name}>
          <a
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${social.name} (opens in a new tab)`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
              {social.icon}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
