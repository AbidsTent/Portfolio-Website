# Abid Sharier - Portfolio

A modern, responsive portfolio website built with React, Tailwind CSS, and Framer Motion.

## Features

- Responsive dark interface with reduced-motion support
- Project cards and directly linkable case studies
- Skills, contact information, social links, and a résumé PDF

## Tech Stack

- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js 24, as specified in `.nvmrc`
- npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/AbidsTent/Portfolio-Website.git
cd Portfolio-Website
```

2. Install dependencies:
```bash
npm ci
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

Preview the production build under the GitHub Pages repository path with
`npm run preview -- --base /Portfolio-Website/`.

## Testing

Run `npm test` after installing dependencies. The suite uses Node's built-in
test runner and Vite's React rendering support. It checks hash routes, the
homepage and case-study markup, link behavior, the résumé, and project and
branding assets. Use the production preview for browser checks such as mobile
menu keyboard behavior and responsive layout.

## Deployment

### GitHub Pages

The [GitHub Pages workflow](.github/workflows/deploy.yml) builds and uploads
`dist/` on pushes to `main` or `master` and on manual dispatch. Vite's relative
base supports hosting under the repository path. In **Settings → Pages**, use
**GitHub Actions** as the source. The `github-pages` environment currently
allows deployments from `main`; use that branch for an approved release.

The canonical and Open Graph URLs and the X card image in `index.html` use the
current [GitHub Pages address](https://abidstent.github.io/Portfolio-Website/).
If the public address changes, update those URLs before deploying. After release,
verify the live `branding/social-preview.png` URL and a shared link. Case-study
fragments use the same site-wide preview and canonical URL.

Before release, run `npm ci`, `npm test`, `npm run build`, and
`npm audit --omit=dev`. Use `npm audit` to check development and build tooling as
well.

### Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist/` folder to [Netlify](https://netlify.com)

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel --prod`

## Project Structure

See [Local Recovery](docs/LOCAL_RECOVERY.md) for the V2 entry points and recovery notes.

```
Portfolio-Website/
├── src/
│   ├── components/     # Layout, homepage, and project components
│   ├── content/        # Profile, project records, and site metadata
│   ├── data/           # Legacy project records used by the current catalog
│   ├── pages/          # Home, project details, and 404
│   ├── utils/          # Hash routing and link validation
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/resume/      # Résumé PDF served with the site
├── public/branding/    # Favicon, PNG fallback, and Open Graph image
├── tests/              # Route and rendered-page regression tests
├── dist/              # Build output
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## Customization

Edit `src/content/profile.js` for the bio and social links,
`src/content/skills.js` for skills, and `src/content/projects.js` for project
records. See the [asset guide](src/assets/README.md) for media and résumé handling.
The [maintenance guide](docs/MAINTENANCE.md) covers content updates, local checks,
and the pull request workflow in Codex Desktop.

For courses, edit the `certifications` array in `src/content/certifications.js`.
Each record contains a unique `id`, the exact `title` and `issuer`, an ISO
`completedAt` date (`YYYY-MM-DD`), a `skills` array, and the official
`credentialUrl`. Array order controls the cards; preserve the approved analytics
and data-engineering priority. Verify each credential and preserve course-completion
wording. Add the expected record in `tests/certifications.test.js`, then run the
tests, build, and preview. Keep skills in `src/content/skills.js` categorized once. Use
`skillQualifications` to mark course-based exposure or foundations, and update
those qualifications only when implementation evidence supports it. Data
Governance remains a subject in its course card. The existing workflow is in
`.github/workflows/deploy.yml`.

## Analytics and privacy

Optional GTM/GA4 analytics is consent-gated and restricted to the approved
production URL. Local development and previews never load analytics. See the
[analytics setup and release checklist](docs/ANALYTICS.md) for event definitions,
consent behavior, required GTM/GA4 settings, validation, deployment and rollback.
Complete that checklist before approving production analytics. Privacy Settings
in the footer lets visitors change or withdraw consent.

## License

MIT License - feel free to use this template for your own portfolio!

## Contact

- **GitHub**: [@AbidsTent](https://github.com/AbidsTent)
- **LinkedIn**: [Abid Sharier](https://www.linkedin.com/in/abidsharier-21301177/)
- **Email**: abidsharier29@gmail.com
