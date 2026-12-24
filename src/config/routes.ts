export const pageRoutes = {
  home: "/",
  about: "/about",
  projects: "/projects",
  status: "/status",
  support: "/support",
  contribute: "/contribute",
  licensing: "/licensing",
  download: "/download",
} as const satisfies Readonly<Record<string, `/${string}`>>;

export type PageRoute = (typeof pageRoutes)[keyof typeof pageRoutes];

export const projectLinks = {
  core: `${pageRoutes.projects}#core`,
  tools: `${pageRoutes.projects}#tools`,
  installer: `${pageRoutes.projects}#installer`,
  windows: `${pageRoutes.projects}#windows`,
  dock: `${pageRoutes.projects}#dock`,
  input: `${pageRoutes.projects}#input`,
} as const satisfies Record<string, `${typeof pageRoutes.projects}#${string}`>;

export const routes = {
  ...pageRoutes,
  apps: "/projects#apps",
  bass: "/projects#bass",
  lineout: "/projects#lineout",
  proposeApp: "/projects#propose-app",
  donate: "/support#donate",
  behindBlissOS: "/support#behind-bliss-os",
  docsTesting: "/contribute#docs-testing",
} as const satisfies Readonly<Record<string, `/${string}`>>;
export type InternalRoute = (typeof routes)[keyof typeof routes];

type ContactEmails = Readonly<Record<"general" | "licensing", `${string}@${string}`>>;

export const contactEmails = {
  general: "contact@blissos.org",
  licensing: "social@blissos.org",
} as const satisfies ContactEmails;

export const externalRoutes = {
  androidGeneric: "https://android-generic.github.io",
  bass: "https://bassos.navotpala.tech/",
  blissLabs: "https://blisslabs.org",
  boringDroid: "https://boringdroid.github.io/",
  smartDock: "https://f-droid.org/packages/cu.axel.smartdock/",
  anandaRepository: "https://github.com/Ananda-Aropa",
  bassSubmix: "https://github.com/Bliss-Bass/bass-submix",
  bassLineage: "https://github.com/Bliss-Bass/lineage_bass_android",
  bootScripts: "https://github.com/BlissOS/bootable_aaropa",
  bugs: "https://github.com/BlissOS/bug_reports",
  manifest: "https://github.com/BlissOS/platform_manifest",
  x86: "https://github.com/BlissRoms-x86",
  lineageTV: "https://github.com/LineageOS-TV-x86",
  mapperRepository: "https://github.com/Xtr126/XtMapper",
  androidGenericRepository: "https://github.com/android-generic",
  dockRepository: "https://github.com/axel358/smartdock",
  boringDroidRepository: "https://github.com/boringdroid",
  losTV: "https://github.com/los-tv-x86",
  mesa: "https://github.com/los-tv-x86/external_mesa",
  navotpala: "https://navotpala.tech/",
  collective: "https://opencollective.com/bliss-os",
  gerrit: "https://review.blissroms.com",
  mapperDocs: "https://xtr126.github.io/XtMapper-docs",
  archive: "https://sourceforge.net/projects/blissos-x86/files/Official/",

  docs: "https://blissos.github.io/Documentation/",
  github: "https://github.com/BlissOS",
  matrix: "https://matrix.to/#/#blissos:matrix.org",
  discord: "https://discord.com/invite/F9n5gbdNy2",
  telegram: "https://t.me/androidgenericpc",
  communityTelegram: "https://t.me/blissx86",
  reddit: "https://www.reddit.com/r/BlissOS",
  x: "https://x.com/blissos_org",
  sponsors: "https://github.com/sponsors/BlissRoms-x86",
} as const satisfies Readonly<Record<string, `https://${string}`>>;

export type NavigationLink = Readonly<{
  href: InternalRoute | typeof externalRoutes.docs;
  label: string;
}>;

export const navigationLinks: readonly NavigationLink[] = [
  { label: "About", href: routes.about },
  { label: "Projects", href: routes.projects },
  { label: "Status", href: routes.status },
  { label: "Support", href: routes.support },
  { label: "Docs", href: externalRoutes.docs },
];

type FooterLink = Readonly<{
  label: string;
  href: InternalRoute | `https://${string}` | `/brand/${string}`;
}>;

export const footerLinks = {
  "Bliss OS": [
    { label: "About", href: routes.about },
    { label: "Development status", href: routes.status },
    { label: "Archives", href: routes.download },
    { label: "Licensing", href: routes.licensing },
    { label: "Brand guide", href: "/brand/visual-guide.pdf" },
  ],
  Development: [
    { label: "GitHub", href: externalRoutes.github },
    { label: "Projects", href: routes.projects },
    { label: "Documentation", href: externalRoutes.docs },
    { label: "Contribute", href: routes.contribute },
    { label: "Bass OS", href: externalRoutes.bass },
  ],
  Community: [
    { label: "Matrix", href: externalRoutes.matrix },
    { label: "Dev Telegram", href: externalRoutes.telegram },
    { label: "Telegram", href: externalRoutes.communityTelegram },
    { label: "Discord", href: externalRoutes.discord },
    { label: "Reddit", href: externalRoutes.reddit },
    { label: "X / Twitter", href: externalRoutes.x },
  ],
  Support: [
    { label: "Infrastructure", href: routes.support },
    { label: "Donate", href: routes.donate },
    { label: "Open Collective", href: externalRoutes.collective },
    { label: "BlissLabs", href: externalRoutes.blissLabs },
  ],
} as const satisfies Readonly<Record<string, readonly FooterLink[]>>;
