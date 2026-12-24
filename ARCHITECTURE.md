# Editing the Bliss OS website

To trace a page from its URL to the text on screen, start in [`src/app`](src/app). Each route sets the page metadata and renders a feature. Open the corresponding `index.tsx` in [`src/features`](src/features) to see the sections in reading order.

## Release updates

The status summary and timeline both use [`milestones.tsx`](src/features/status/data/milestones.tsx). For example, when the installation guides are ready, change their entry from `working` to `done` and revise the description. The filters depend on the existing state names.

Check the totals and try every filter at `/status#milestones`. Once the team confirms an update, revise the date, release messaging and download action in [`release.ts`](src/config/release.ts).

If ISO availability changes, review the [homepage](src/features/home/components), [downloads](src/features/downloads/components), [upgrade notes](src/features/status/components/upgrade-notes.tsx) and [About page](src/features/about/components) together. When public builds resume, confirm the official download URL, verification steps, supported hardware and clean-install requirements with the release team. Label archived builds clearly and follow each download link to check its destination.

Keep the Bliss OS 15 screenshots until the team approves replacements. Update the [gallery](src/features/home/data/screenshots.ts), captions, image dimensions and [social preview](src/config/site.ts) together.

## Download catalog

The [release history](src/features/downloads/components/release-history.tsx) receives [the committed catalog](src/data/releases.json) from the server-rendered downloads page. [Sync the catalog](BUILD.md#sync-the-release-catalog) after publishing or correcting files. A sync leaves the release announcement, support status and recommended download in [release.ts](src/config/release.ts) unchanged.

1. [Discovery](scripts/discover-releases.ts) walks the public SourceForge directories. The [parser](scripts/sourceforge.ts) checks directory totals and pairs packages with changelogs and checksum files. Inspect unmatched files in the local inventory when a build lacks metadata.
2. [Generation](scripts/generate-releases.ts) checks the inventory and groups builds by category, series and version using the [release schemas](src/services/downloads/schemas.ts). The full file path distinguishes builds that share a version. Fix parsing or grouping in the scripts and regenerate the JSON.
3. [Download filters](src/features/downloads/components/release-filters.tsx) read the `category`, `edition` and `target` query parameters and filter the catalog locally. Filter links use the History API for ordinary clicks so navigation, counts and visible builds update without another route request. Direct visits, shared links and browser history keep the same filters. ISO images appear by default.

Package links go directly to SourceForge. [Release details](src/features/downloads/components/release-details.tsx) request individual files from [the preview route](src/app/api/releases/file/route.ts) when a visitor opens a preview or copies a checksum. The [query hooks](src/features/downloads/hooks/useReleaseFile.ts) share a cache key for each file, so copying a previewed checksum can reuse the same result. The [download client](src/services/downloads/client.ts) passes the cancellation signal and response schema to `fetchJson`. The [reader](src/services/downloads/release-file.server.ts) accepts only cataloged companion files and limits each preview to 128 KiB. Visitors can download the original file if the preview fails.

## Release API

`GET /api/releases` returns the deployed catalog as JSON. It requires no credentials and supports cross-origin reads. The [route](src/app/api/releases/route.ts) and website share the same [validated data](src/services/downloads/catalog.server.ts). Listing releases makes no requests to SourceForge.

| Request                             | Contents                           |
| ----------------------------------- | ---------------------------------- |
| `GET /api/releases`                 | All release groups                 |
| `GET /api/releases?category=iso`    | ISO installation images            |
| `GET /api/releases?category=ota`    | OTA packages                       |
| `GET /api/releases?category=legacy` | Historical and experimental builds |

Use a single lowercase category or omit the parameter. Empty, unknown or repeated categories return HTTP 400 with a JSON `error` message. The website’s edition and device filters apply in the UI. API clients can filter the returned assets by `edition` and `target`.

The response contains a `releases` array. Each group has an `id`, `category`, `series`, nullable `version` and an `assets` array. Use the full asset `path` to distinguish builds of the same version. The first entry in the catalog carries no guarantee of support or stability.

Each asset retains its [catalog fields](src/services/downloads/schemas.ts) and adds three SourceForge links or link collections.

- `downloadUrl` downloads the package.
- `changelogUrl` downloads the original changelog or is `null` when unavailable.
- `checksumUrls` lists checksum file URLs in the same order as `checksums`. It is empty when no files are available.

For example, list the download URLs for generic FOSS images with [jq](https://jqlang.org/).

```sh
curl -fsS 'https://blissos.org/api/releases?category=iso' |
  jq -r '.releases[].assets[] | select(.edition == "FOSS" and .target == "Generic") | .downloadUrl'
```

### Release caching

The two release routes use the [Workers Cache API](https://developers.cloudflare.com/workers/runtime-apis/cache/) through a [shared helper](src/services/downloads/cache.server.ts). Each Cloudflare data center fills its own cache on demand. A local Node preview skips this layer. Only successful responses are stored.

| Request              | Cache key within the site         | Browser  | Cloudflare |
| -------------------- | --------------------------------- | -------- | ---------- |
| `/api/releases`      | Full catalog or selected category | 1 minute | 5 minutes  |
| `/api/releases/file` | Exact companion file path         | 1 hour   | 24 hours   |

After a [catalog sync](BUILD.md#sync-the-release-catalog), deploy the new commit. The website reads the deployed catalog directly, while an API client can briefly see the previous version. The Worker checks file membership before looking up a cached preview. If a changelog or checksum is replaced at the same path, its cached content can persist until expiry. Prefer a new filename for a revised build.

## Projects and contributor tasks

**Adding a task** — In [`tasks.tsx`](src/features/contribute/data/tasks.tsx), choose a track from `taskLabels` and describe the first step someone can take. Give each link a `label` and an `href`. If another page points to the task, use a stable ID. Try the track filter and open the direct link in a new tab.

**Updating a core project** — Match the ID in [the project list](src/features/projects/data/projects.ts) to the one in [the interactive illustration](src/features/projects/data/project-artwork.ts). Use the keyboard to select the project from both the artwork and the accordion.

## Page layout

Secondary pages use `GuidePage`. The shared components handle the rest of the layout.

| Component                 | Purpose                                                                                                                  |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `PageShell`               | Sets the content width.                                                                                                  |
| `Section`                 | Adds vertical spacing. Use `layout="split"` for two columns or `contained={false}` when a parent already sets the width. |
| `SectionHeading`          | Renders the heading, emphasis and optional description.                                                                  |
| `ImageSection`            | Pairs an image and optional caption with adjacent content.                                                               |
| `ActionLink`              | Takes the visitor to another destination.                                                                                |
| `Button` and `IconButton` | Trigger actions. Give each icon button an accessible name.                                                               |

Use `DescriptionList` for rows of terms and descriptions or pass `layout="grid"` for columns. Use `SectionNav` for in-page links. Its `useActiveSection` hook tracks all section IDs with one observer. Add `data-reveal=""` to an element to animate it when it scrolls into view.

The [segmented control](src/components/ui/segmented-control.tsx) selects a screenshot in the gallery. Status and Contribute use underlined radio filters. Wrap `Filters` and the list in `group/filter`. Give each filter a unique name and a descriptive legend. Keep the visibility classes with the feature and use the option keys to type the class map. The `all` value is reserved for clearing the filter.

Prefer Tailwind utilities and use `cn` for conditional classes. Keep browser state in the component that handles the interaction. Before submitting, check narrow screens, both themes and reduced motion.

## Navigation

Use the full destination from [the route list](src/config/routes.ts) in components. [ActionLink](src/components/ui/action-link.tsx) turns exact outbound matches in [the redirect list](src/config/redirects.ts) into local links. The same list supplies permanent internal redirects and temporary outbound redirects in [the routing configuration](next.config.ts). A link to a specific file or subpage keeps its full URL.

- `/downloads` opens `/download` and `/donate` opens `/support#donate`.
- Community links include `/discord`, `/matrix`, `/telegram`, `/telegram-dev`, `/reddit` and `/x`.
- Use `/github` for the website repository and `/source` for the BlissOS organization. Other development links include `/gerrit`, `/bugs`, `/archive` and `/docs`.
- Use `/sponsors`, `/collective` and `/blisslabs` for funding and organization links.

Shared links live in [`routes.ts`](src/config/routes.ts). When adding a public page, register it in `pageRoutes` and create the matching route. The sitemap uses that list.

When moving a page, update the desktop navigation, [mobile menu](src/components/layout/mobile-nav.tsx), footer and documentation. Verify that links to individual sections land on the correct heading.

## Gallery and contact form

The homepage uses [ImageCarousel](src/components/ui/image-carousel.tsx) with native scroll snapping. [LightboxGallery](src/components/ui/lightbox.tsx) uses a plain viewer by default. Pass `framed` for desktop screenshots to show the same [DeviceFrame](src/components/ui/device-frame.tsx) as the homepage, without the tilt. Selecting an image opens it in a Ramka lightbox. The desktop controls, scroll position and expanded carousel share the selected screenshot ID, so every entry in [`screenshots.ts`](src/features/home/data/screenshots.ts) needs a unique image path (`src`).

The [licensing form](src/features/licensing/components/contact-form.tsx) uses React Hook Form and a [Zod schema](src/features/licensing/lib/contact-schema.ts) to validate each field when it loses focus. Submitting opens a draft for the licensing team. Visitors send it from their own email app. Keep the direct email link available for anyone without a configured mail handler.

Use [Input](src/components/ui/input.tsx), [Textarea](src/components/ui/textarea.tsx), [Label](src/components/ui/label.tsx) and the [form helpers](src/components/ui/form.tsx) with React Hook Form. Pass the same field ID and message to `fieldAttributes` and `FieldError` so the input points to its error text.

## Networking

Mounting the [query provider](src/components/providers/query-provider.tsx) makes no requests. The browser shares one query client and each server render gets a fresh one. Query Devtools appear only in development.

For a feature that needs JSON, pass the URL, a Zod schema and the query signal to [fetchJson](src/lib/api/client.ts). React Query owns retries. The default cache stays fresh for one minute. Keep endpoint-specific code with its feature until other features need it.

**Ship each API call with the UI states it needs.** Show a skeleton or progress indicator while loading, an empty state when there are no results, and an accessible inline error with a retry action when retrying is safe. Keep existing content visible during background refreshes. For actions, prevent duplicate submissions and use Sonner for brief feedback. Keep actionable errors on the page even after a toast disappears.

## Branding and link previews

- Keep optimized SVG marks and the [visual guide](public/brand/visual-guide.pdf) in [`public/brand`](public/brand). Bliss OS uses the five-petal mark. The wider lotus identifies BlissLabs, the publisher.
- Store WebP screenshots in [`public/images/screenshots`](public/images/screenshots) and illustrations in [`public/images/projects`](public/images/projects). Use `cwebp` on the source files and update gallery and social metadata together.
- [Site settings](src/config/site.ts) supply the production origin and sharing image. The [SEO helpers](src/lib/seo.ts) use each page's title and description to build canonical URLs and preview metadata. Preview hosts must keep the production origin.
- The SVG favicon has a four-size ICO fallback. The Apple touch icon and both manifest icons show the white lotus on Bliss blue. Update the [manifest](src/app/manifest.ts) and icon metadata together when the branding changes.
