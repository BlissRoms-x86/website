# Building and deploying the Bliss OS website

The site runs on Cloudflare Workers. [`cloudflare.config.ts`](cloudflare.config.ts) defines the `bliss-os-web` Worker and enables its `workers.dev` address. Cloudflare manages the production domain separately. Editing the URL in [site metadata](src/config/site.ts) leaves traffic routing unchanged.

## Local development

Use the Node.js and pnpm versions in the [README](README.md). Install dependencies from the repository root.

```sh
pnpm install --frozen-lockfile
```

Choose the server that fits the change. Both listen on port 3001, so stop the running server before switching.

| Command               | Use it for                                                         |
| --------------------- | ------------------------------------------------------------------ |
| `pnpm dev`            | Everyday editing with vinext on Node.js                            |
| `pnpm dev:cloudflare` | Checking the Worker runtime, asset delivery and image optimization |

## Sync the release catalog

Wait until the build, changelog and checksum files are publicly visible on SourceForge. The [sync workflow](.github/workflows/sync-releases.yml) runs only on request. It has no schedule and ignores ordinary pushes.

- **From GitHub**, open **Actions → Sync release catalog → Run workflow**, select the default branch and run it. Runs started on other branches are skipped.
- **From the release pipeline**, send the `blissos-release-published` event after the upload finishes. The workflow reads the public file tree, so the sender only needs to supply the event name.

### Connect a publishing pipeline

Install the workflow on the website repository’s default branch first. In the publishing job, set `GH_TOKEN` to a GitHub App installation token or a fine-grained token with **Contents → Read and write** on the website repository. Store credentials in the publishing system’s secrets. A different repository’s built-in token cannot write to this one.

Run this command with the [GitHub CLI](https://cli.github.com/) in the publishing job. Change the repository name if deploying a fork.

```sh
gh api --method POST repos/BlissRoms-x86/website/dispatches \
  -f event_type=blissos-release-published
```

A successful [dispatch request](https://docs.github.com/en/rest/repos/repos#create-a-repository-dispatch-event) means GitHub accepted the event. Check **Actions → Sync release catalog** for the result. The website job uses its own `GITHUB_TOKEN` to push only [the generated catalog](src/data/releases.json). No changes means no commit. The repository must allow the workflow to write to the default branch. If branch rules require a pull request, use the local steps below and submit the catalog for review.

### Run locally

```sh
pnpm releases:sync
git diff -- src/data/releases.json
```

`pnpm releases:discover` inventories the public directories in `out/releases.json`. On incomplete discovery, inspect `out/releases.partial.json` and the command output. The sync stops before generation. Once the source is available, rerun the full sync. Use `pnpm releases:catalog` alone only when you intend to reuse the last successful inventory.

Check that new builds appear under the right version on `/download#releases`. Try an edition and device filter, expand a changelog and compare a copied checksum with the file on SourceForge. Check `/download?category=ota#releases` for updates and `/download?category=legacy#releases` for older packages.

### Publish the update

Workers Builds picks up the catalog commit when Git integration watches the default branch as its production branch and includes `src/data/releases.json`. Confirm that the deployment succeeded and check the new entry on the live site. For manual deployments, follow [Deploy](#deploy). The sync job needs no Cloudflare credentials.

If a push fails because the branch advanced during discovery, rerun the workflow against the new head. The workflow never force-pushes.

## Production preview

```sh
pnpm check
pnpm build
pnpm start
```

The check command runs linting, type generation, TypeScript, formatting and unused code checks. Review the results before deploying.

### Routes and files

| Open                                                   | What to verify                                                              |
| ------------------------------------------------------ | --------------------------------------------------------------------------- |
| `/projects#apps`                                       | The browser lands on the desktop apps section of `/projects`.               |
| `/downloads`                                           | A 308 redirect leads to `/download`.                                        |
| `/donate`                                              | A 308 redirect leads to `/support#donate`.                                  |
| `/discord`                                             | A 307 redirect leads to the configured invitation.                          |
| `/ads.txt`                                             | The response is plain text matching the [publisher record](public/ads.txt). |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | Each response contains the expected metadata.                               |
| A made-up path                                         | The server returns 404 and the page offers a link home.                     |

### Image delivery

On the Worker preview, inspect the homepage screenshots in the Network panel. The browser should request `/_next/image` with the original path, width and quality. Try a thumbnail and an expanded screenshot at different viewport widths. Verify the response dimensions and format on the Worker. Local Node development can serve the original image instead.

The [Vite configuration](vite.config.ts) connects vinext to the [Worker’s IMAGES binding](cloudflare.config.ts). The gallery and social previews use [screenshots](public/images/screenshots). The project explorer uses [illustrations](public/images/projects). The SVG marks used by CSS masks and the visual guide live in [`public/brand`](public/brand). Check that the header logo displays in both themes and the guide opens from Licensing.

### Pages and interactions

- On an Android phone and an iPhone, try the mobile menu, project artwork, screenshot gallery and licensing form. On desktop, check keyboard navigation and reduced motion.
- Switch screenshots in the homepage gallery. Open the selected image, close the viewer and check that the gallery still shows the same image.
- At `/licensing#contact`, try an incomplete email address. Then complete the form and confirm that submitting opens a draft addressed to the licensing team. Close it without sending.
- Inspect the HTML of each page for exactly one canonical URL. Open the social preview image, favicon, Apple touch icon and both manifest icons at their published paths.

## Analytics and ads

[SiteScripts](src/app/_components/site-scripts.tsx) uses `next/script` with `afterInteractive` for BlissLabs analytics and Google AdSense. After hydration, the component checks the build mode and browser origin before rendering either script. Only production builds on `https://blissos.org` and `https://www.blissos.org` should load them, once per document. Local and `workers.dev` previews should make no requests to either service. You can still inspect `/ads.txt` on a preview.

The [script configuration](src/lib/site-scripts.ts) contains the allowed origins and public account IDs. If the advertising account changes, update the publisher ID and `ads.txt` together. Confirm that the seller ID in `ads.txt` matches the publisher ID without its `ca-` prefix.

The site defines no individual ad slots and has no consent prompt. Before launch, confirm ad placement and consent handling with the account owner.

## Deploy

Record the current Worker version and domain mapping so you can restore them. Assign the production domain only after the preview passes the checks above.

**Workers Builds** — Set the deploy command to `pnpm run deploy`. It builds and publishes the site.

**Manual deployment** — An authorized operator can sign in with `pnpm exec cf auth login`. Confirm the selected Cloudflare account, then run `pnpm deploy`.

## Verify the public site

1. Disable blocking extensions and open the browser's Network panel. Load the site and follow an internal link. Each script should load only once for the document.
2. Check page views in BlissLabs analytics and seller recognition in AdSense. Successful script requests alone cannot confirm view counts or ad delivery.
3. Follow internal links and check for missing images on the live site.
4. Open a community shortcut and verify its destination. Refresh the homepage and check the favicon.

## Roll back

If navigation or downloads break, restore the previous Worker version. For the initial domain switch, use the saved mapping to return traffic to the previous host. Check the homepage, release status, downloads and donation link again.
