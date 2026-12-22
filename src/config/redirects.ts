import { type InternalRoute, externalRoutes, routes } from "./routes.ts";
import { site } from "./site.ts";

type Redirect = Readonly<{
  source: `/${string}`;
  destination: InternalRoute | `https://${string}`;
}>;

export const redirects: readonly Redirect[] = [
  { source: "/downloads", destination: routes.download },
  { source: "/donate", destination: routes.donate },
  { source: "/discord", destination: externalRoutes.discord },
  { source: "/matrix", destination: externalRoutes.matrix },
  { source: "/telegram", destination: externalRoutes.communityTelegram },
  { source: "/telegram-dev", destination: externalRoutes.telegram },
  { source: "/reddit", destination: externalRoutes.reddit },
  { source: "/x", destination: externalRoutes.x },
  { source: "/docs", destination: externalRoutes.docs },
  { source: "/archive", destination: externalRoutes.archive },
  { source: "/github", destination: site.repository },
  { source: "/source", destination: externalRoutes.github },
  { source: "/bugs", destination: externalRoutes.bugs },
  { source: "/gerrit", destination: externalRoutes.gerrit },
  { source: "/sponsors", destination: externalRoutes.sponsors },
  { source: "/collective", destination: externalRoutes.collective },
  { source: "/blisslabs", destination: externalRoutes.blissLabs },
];

const paths = new Map<string, string>(
  redirects
    .filter(({ destination }) => destination.startsWith("https://"))
    .map(({ source, destination }) => [destination, source]),
);

export function shortcutFor(href: string) {
  return paths.get(href);
}
