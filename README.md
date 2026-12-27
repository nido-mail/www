<p align="center">
  <img src="public/favicon.svg" width="96" height="96" alt="Nido logo">
</p>

<h1 align="center">Nido website</h1>

<p align="center">
  <a href="https://nido-mail.app">nido-mail.app</a>, the website of <a href="https://github.com/luiiscarlos/nido">Nido</a>, a fast, private desktop email client for Windows and Linux.
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: MPL-2.0" src="https://img.shields.io/badge/license-MPL--2.0-3d3b36?style=flat-square"></a>
  <img alt="Built with Astro 7" src="https://img.shields.io/badge/Astro-7-3d3b36?style=flat-square&logo=astro&logoColor=white">
  <img alt="Built with Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-3d3b36?style=flat-square&logo=tailwindcss&logoColor=white">
  <img alt="Languages: English and Spanish" src="https://img.shields.io/badge/languages-English%20%7C%20Spanish-3d3b36?style=flat-square">
</p>

<p align="center">
  <a href="#highlights">Highlights</a> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="#privacy">Privacy</a> ·
  <a href="#development">Development</a> ·
  <a href="#license">License</a> ·
  <a href="https://github.com/luiiscarlos/nido">The app</a>
</p>

<p align="center">
  <img src=".github/assets/home-dark.webp#gh-dark-mode-only" width="880" alt="The home page: the headline, the download button and Nido's window half unfolded, with the paper bird on top">
  <img src=".github/assets/home-light.webp#gh-light-mode-only" width="880" alt="The home page: the headline, the download button and Nido's window half unfolded, with the paper bird on top">
</p>

> [!NOTE]
> This repository holds the website only. To get Nido, go to the app's [Releases](https://github.com/luiiscarlos/nido/releases/latest) page.

## Highlights

<table>
<tr>
<td width="50%" valign="top">

**A window that unfolds**<br>
Nido's window starts folded like paper and opens as you scroll. The effects are plain CSS and a few lines of TypeScript, with no animation library.

</td>
<td width="50%" valign="top">

**Your system, your installer**<br>
The download button offers the installer for Windows or Linux. Macs and phones get the list of versions instead.

</td>
</tr>
<tr>
<td valign="top">

**English and Spanish**<br>
Each text is written in both languages side by side, so none can be left untranslated.

</td>
<td valign="top">

**For everyone**<br>
Dark and light themes, full keyboard use, no motion if your system asks for less, and every page readable without JavaScript.

</td>
</tr>
</table>

## Screenshots

<table>
<tr>
<td width="50%" align="center">
<img src=".github/assets/search-dark.webp#gh-dark-mode-only" alt="The section about speed, with a sample mail search">
<img src=".github/assets/search-light.webp#gh-light-mode-only" alt="The section about speed, with a sample mail search"><br>
<sub>A search you can try, with made-up mail</sub>
</td>
<td width="50%" align="center">
<img src=".github/assets/trip-dark.webp#gh-dark-mode-only" alt="The paper bird flying from your provider to your computer">
<img src=".github/assets/trip-light.webp#gh-light-mode-only" alt="The paper bird flying from your provider to your computer"><br>
<sub>Your mail's only trip</sub>
</td>
</tr>
<tr>
<td align="center">
<img src=".github/assets/download-dark.webp#gh-dark-mode-only" alt="The download page">
<img src=".github/assets/download-light.webp#gh-light-mode-only" alt="The download page"><br>
<sub>Download</sub>
</td>
<td align="center">
<img src=".github/assets/guide-dark.webp#gh-dark-mode-only" alt="The guide">
<img src=".github/assets/guide-light.webp#gh-light-mode-only" alt="The guide"><br>
<sub>Guide</sub>
</td>
</tr>
</table>

## Privacy

- **No cookies, analytics or ads.** Your browser only remembers the theme you choose.
- **Nothing from third parties.** Fonts, images and scripts are all served by the site itself.

## Development

You need [Node.js](https://nodejs.org) 22.23.4 or later.

```sh
npm ci
npm run dev      # local server with hot reload
npm run build    # type check, then the static site in dist/
npm run preview  # serve that build as Cloudflare does
```

Check your changes the way CI does:

```sh
npm run lint
npm test                         # unit tests and dependency licences
npx playwright install           # only the first time: Chromium, Firefox and WebKit
npm run test:e2e                 # the site in the three browsers
```

<details>
<summary><b>How it's built</b></summary>

| Part | What it does |
|---|---|
| `src/pages/[lang]/` | The pages: home, download, guide, release notes and privacy. |
| `src/components/` | The pieces they share; those of the home page are in `home/`. |
| `src/scripts/` | The menu and theme, the scroll effects, the sample search, the guide's index and the copy buttons. |
| `src/i18n.ts` | The two languages. |
| `src/site.ts` | Nido's current version and its download links. |
| `src/styles/global.css` | Colors, fonts and shared styles. |
| `tests/` | Unit tests and browser tests. |
| `wrangler.jsonc` | Cloudflare hosting. The security headers and redirects are in `public/`. |
| `public/boot.js` | Sets the theme and the system before the page is painted. |

The task queue (`docs/QUEUE.md`) and the project rules (`CLAUDE.md`) are in Spanish.

</details>

## License

The code of this website is released under the [Mozilla Public License 2.0](LICENSE). Third-party dependencies keep their own licenses.

The name "Nido" and its logo are not covered by the license: they may not be used to identify another product or a modified version.
