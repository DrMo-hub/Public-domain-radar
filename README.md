# Public Domain Radar

A responsive, jurisdiction-aware discovery app for creative works that are in the public domain, approaching copyright expiry, or require further rights research.

## Product features
- **19 curated records** across literature, music, film and visual art, with territory-specific notes for the United States, United Kingdom, European Union and Tunisia.
- **Jurisdiction-aware catalogue** with title / creator search, category and status filters, saved works and detailed rights notes.
- **Rights-term estimator** for common life-plus-term and publication-term scenarios. It asks for publication, creation, death and U.S. renewal facts, and flags cases that need further research rather than pretending missing facts are known.
- **Live Wikimedia Commons finder** for images, audio and video files whose file pages explicitly state Public Domain or CC0. It displays the file-level source page and, when available, previews the media.
- **Open Library search** for book metadata, author names, cover thumbnails and first catalogue year. These records are deliberately labelled “rights not verified”.
- **Personal collection tools**: save works, export saved records as CSV, download a JSON backup and restore a backup.
- **Upcoming transition tracker** that updates the year display and adjusts the 1931 U.S. sample records after the January 2027 transition.
- Responsive dark editorial design; no API key, database or backend configuration required.

## Run locally
Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## Tests and production build

```bash
npm test
npm run build
npm run preview
```

The Node test suite checks that the main features and catalogue records exist and that the inline application JavaScript parses. GitHub Actions runs the tests and production build on pushes and pull requests. Vite writes the deployable static site to `dist/`; it can be hosted on any static web host.

## Import into Google AI Studio
1. Open [Google AI Studio Build](https://aistudio.google.com/apps).
2. In the prompt composer, select **Add files (+)**, then **Import from GitHub**.
3. Select `DrMo-hub/Public-domain-radar`.
4. Let AI Studio import the repository and initialize its preview. This static Vite application does not need a Gemini API key.
5. Review the preview and Code tab. Continue editing in AI Studio or sync changes with GitHub.
6. Use **Publish** when ready. Cloud Run / Google Cloud requirements and charges may apply depending on usage.

Official guide: https://ai.google.dev/gemini-api/docs/aistudio-build-mode

## Legal and data safeguards
Copyright status is territorial and fact-specific. It can depend on authorship, death dates, first publication, renewal/formalities, restoration rules, term extensions, special categories and exceptions. The catalogue is a curated discovery set, not a comprehensive global rights database. Editorial confidence labels are not legal probabilities.

A composition is not a recording. A novel is not a modern translation, annotated edition or audiobook. A historic painting is not the same thing as a museum photograph or scan. A film may have separately protected restoration, soundtrack or colourisation contributions. Archive availability does not itself grant permission to reuse a digital file.

The rights estimator is an educational screening tool only. It does not search renewal records, determine foreign restoration, resolve joint authorship, evaluate contracts, moral rights, exceptions, or establish the rights in a particular digital object. Its simplified rules are not suitable for every category or every historical period. Always inspect the legal source and the exact item before relying on an estimate.

The live Wikimedia Commons finder only filters for an explicit Public Domain or CC0 metadata label. Contributor metadata can be incomplete or wrong. CC0 is a waiver, not the same legal mechanism as copyright expiry. Open Library provides bibliographic metadata, not reuse permissions.

Tunisia generally provides a life-plus-50 economic-rights term for ordinary identified-author works. The amended law includes specific terms for audiovisual works and photographs. The calculator separates those categories and still requires the legally relevant date. See WIPO Lex for the law and amendments.

## Primary references
- [U.S. Copyright Office — duration FAQ](https://www.copyright.gov/help/faq/faq-duration.html)
- [U.S. Copyright Act — 17 U.S.C. § 302](https://www.copyright.gov/title17/92chap3.html)
- [EU Copyright Term Directive 2006/116/EC](https://eur-lex.europa.eu/eli/dir/2006/116/oj)
- [WIPO Lex — Tunisia, Law No. 94-36 as amended](https://www.wipo.int/wipolex/en/legislation/details/21148)
- [Duke Center for the Study of the Public Domain](https://web.law.duke.edu/cspd/publicdomainday/)
- [Wikimedia Commons](https://commons.wikimedia.org/)
- [Open Library Search API](https://openlibrary.org/developers/api)
- [Project Gutenberg](https://www.gutenberg.org/)
- [Internet Archive](https://archive.org/)
- [IMSLP](https://imslp.org/)

## License
MIT for the application code. This does not apply to third-party media, catalogue records, photographs, scans or recordings. Each linked asset has its own rights statement.
