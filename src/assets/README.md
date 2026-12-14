# Portfolio assets

Keep approved project media in `projects/<project-slug>/`. Import it from
`src/content/projects.js` so Vite fingerprints the file and resolves its URL
under the hosting base. Use `cover` for a homepage image and `media` on a
case-study section for a figure. Record the source, intrinsic dimensions,
caption, and descriptive alt text with each figure.

## Project media

- `projects/toronto-food-safety-inspection-analytics/` contains byte-for-byte
  downloads of three genuine published Power BI screenshots at source commit
  `18658331171dce10a3d58c02786584eee5cff1c4`:
  [Inspection Activity Overview](https://github.com/AbidsTent/toronto-food-safety-inspection-analytics/blob/18658331171dce10a3d58c02786584eee5cff1c4/images/inspection-activity-overview.png)
  (2062 × 1154),
  [Food Safety Findings](https://github.com/AbidsTent/toronto-food-safety-inspection-analytics/blob/18658331171dce10a3d58c02786584eee5cff1c4/images/food-safety-findings.png)
  (2059 × 1159), and
  [Establishment Patterns & Data Quality](https://github.com/AbidsTent/toronto-food-safety-inspection-analytics/blob/18658331171dce10a3d58c02786584eee5cff1c4/images/establishment-patterns-data-quality.png)
  (2062 × 1110). No additional crop, resampling or generated replacement is used.
  The overview is the card cover; each image also appears in its report-page
  section with meaningful alt text, dimensions, caption and commit-pinned source.
  All show the unfiltered historical default state. The PNG hashes are checked
  in `tests/toronto-food-safety.test.js` against the published files.
  Contains information licensed under the
  [Open Government Licence – Toronto](https://open.toronto.ca/open-data-licence/).
  These data-derived images retain their source attribution; the portfolio's
  software licence does not relicense the third-party information. No City
  endorsement, current safety assessment or complete historical coverage is implied.
- `projects/finmate/` contains three lossless WebP crops from the private,
  owner-supplied Finmate recording. `new-account-dashboard.webp` is from
  02:43.500 (1010 × 598), and `expense-entry.webp` (500 × 372) and
  `investment-entry.webp` (612 × 458) are from the right and left application
  windows at 01:40.000. The final crops were visually checked for private data.
  They show an empty new-account dashboard and blank entry forms. Browser chrome,
  account names, existing financial records, and developer panels are excluded.
  Only cropping and lossless encoding were applied. Image metadata contains no
  EXIF or XMP. The original video and review captures stay in ignored
  `/review-assets/`; they are not website assets. Captions identify each timestamp,
  and figure source links point to the corresponding implementation files.
- `projects/ecommerce-power-bi-analytics/olist-executive-overview.png` is a
  byte-for-byte copy of the [upstream Executive Overview screenshot](https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/screenshots/executive_overview.png).
- `projects/sql-server-data-warehouse/warehouse-architecture.svg` comes from
  the [upstream draw.io export](https://github.com/AbidsTent/DWH-Project/blob/e47ee27631ea8b90b074e42e1932c58c9213a8d8/docs/Architecture%20diagram.svg).
  The export references three diagrams.net icons. The local copy embeds the
  original folder, file, and gear icons as data URLs. The project follows the
  Data With Baraa warehouse guide. [Project README](https://github.com/AbidsTent/DWH-Project/blob/e47ee27631ea8b90b074e42e1932c58c9213a8d8/README.md)
- `projects/urban-mobility-data-platform/proposed-architecture.svg` renders
  the original [P0 Mermaid flowchart](https://github.com/AbidsTent/urban-mobility-data-platform/blob/811af309b917548f25b5b6a59c2bc812beec2327/docs/architecture.md)
  with native SVG text. The one-time export used Mermaid CLI 11.4.2 with
  Mermaid 11.17.2. The figure depicts the planned architecture.

## Profile and branding

The About section uses `profile/abid-sharier.jpg`, a resized copy of the supplied
photo with its original framing. Vite copies `public/resume/Abid_Sharier.pdf`
byte for byte into the build. Review the résumé's contact details before making
the file public. The hero uses Vite's `import.meta.env.BASE_URL` for the PDF link
so it works under the GitHub Pages repository path.

Use `public/branding/` for a favicon or social preview image. Public files
keep their filenames. Use an absolute public URL for social preview metadata.

## Local typography

The V2 recovery uses Inter when installed on the visitor's device, with a system
sans-serif fallback. The Inter font binary is absent from this checkout.
`fonts/OFL.txt` preserves the SIL Open Font License for a future local import.
