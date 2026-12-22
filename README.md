<p align="center">
  <a href="https://blissos.org"><img src="public/brand/icons/bliss-os.svg" width="88" height="88" alt="Bliss OS" /></a>
</p>

<h1 align="center">Bliss OS</h1>
<p align="center"><em>Android, meet your PC.</em></p>

<p align="center">
  <a href="https://blissos.org/status"><strong>Release status</strong></a> ·
  <a href="https://blissos.org/download"><strong>Downloads</strong></a> ·
  <a href="https://blissos.github.io/Documentation/">Installation guides</a> ·
  <a href="https://blissos.github.io/Documentation/knowledgebase/">Knowledgebase</a>
</p>

This repository powers [blissos.org](https://blissos.org), the official website for Bliss OS. You’ll find the Android source in [BlissOS](https://github.com/BlissOS) and [BlissRoms-x86](https://github.com/BlissRoms-x86).

- **Development** — Explore the [projects](https://blissos.org/projects) or pick an [open task](https://blissos.org/contribute).
- **Support** — Offer a [build machine](https://blissos.org/support) or [donate](https://blissos.org/donate).
- **Devices** — Read the [licensing information](https://blissos.org/licensing) if you plan to ship hardware with Bliss OS.

## Run the website

Use [Node.js](https://nodejs.org/) 26.13.0 and [pnpm](https://pnpm.io/installation) 12.30.1, as pinned in [`.nvmrc`](.nvmrc) and [`package.json`](package.json). Run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3001](http://localhost:3001). You can edit the site without credentials. Analytics and ads stay off during local development.

## Make a change

The [editing guide](ARCHITECTURE.md) shows where each page gets its content. The [launch checklist](TODO.md) tracks outstanding work for the domain switch. For Worker previews, deployment, analytics, ads and rollback, see the [build guide](BUILD.md).

Before you contribute, read the [contribution guide](CONTRIBUTING.md), [Code of Conduct](CODE_OF_CONDUCT.md) and [CLA](CLA.md). Run `pnpm check` before opening a pull request. In the description, list the affected URLs and explain how you tested them.

Report broken pages in [GitHub Issues](https://github.com/BlissRoms-x86/website/issues). Please [report security concerns privately](SECURITY.md).

## License

The website source is licensed under the [GNU General Public License v3](LICENSE).
