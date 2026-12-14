# Public Domain Radar

A jurisdiction-aware discovery app for creative works that are in the public domain, approaching copyright expiry, or require further rights research.

## Features
- Discover curated literature, music, film and visual-art records.
- Select United States, United Kingdom, European Union or Tunisia to view separate rights assessments.
- Search titles, creators and subjects; filter by category and status.
- Save works in the browser.
- View source links, confidence labels, explanations and upcoming transition dates.
- Distinguish the underlying work from a particular translation, edition, recording, restoration, photograph or scan.
- Responsive design; no API key, database or backend configuration required.

## Run locally
Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```
Vite writes the deployable static site to `dist/`. It can be hosted on any static host.

## Import into Google AI Studio
1. Open [Google AI Studio](https://aistudio.google.com/) and switch to **Build** mode.
2. In the prompt composer, select **Add files (+)**, then **Import from GitHub**.
3. Select `DrMo-hub/Public-domain-radar`.
4. Let AI Studio import the repository and initialize its preview. This is a static Vite application and does not need a Gemini API key.
5. Review the preview and Code tab. Continue editing here or sync with GitHub.
6. Use **Publish** when ready. Cloud Run/Google Cloud requirements and charges may apply depending on usage.

Official guide: https://ai.google.dev/gemini-api/docs/aistudio-build-mode

## Legal and data safeguards
Copyright status is territorial and fact-specific. It can depend on authorship, death dates, first publication, renewal/formalities, restoration rules, term extensions and exceptions. The app never treats age alone as proof of universal public-domain status.

A composition is not the same as a recording. A novel is not the same as a modern translation, annotated edition or audiobook. A historic film is not the same as a new restoration or soundtrack. Archive availability does not itself grant permission to reuse a digital file.

The catalogue is a curated starter set, not a comprehensive global rights database. Confidence labels are editorial indicators, not legal probabilities. The U.S. 2027 entries are expected transitions for eligible 1931 publications whose copyrights were renewed; check the exact publication and renewal record before relying on the date.

Tunisia generally applies a life-plus-50 economic-rights term under Law No. 94-36, as amended. Cinematographic/audiovisual works and photographs have special rules. The app's Tunisia labels are indicative and do not replace checking the current law and the specific asset.

## Sources
- [Duke Center for the Study of the Public Domain](https://web.law.duke.edu/cspd/publicdomainday/)
- [U.S. Copyright Office](https://www.copyright.gov/)
- [WIPO Lex — Tunisia](https://www.wipo.int/wipolex/en/legislation/details/21148)
- [Project Gutenberg](https://www.gutenberg.org/)
- [Wikimedia Commons](https://commons.wikimedia.org/)
- [Europeana](https://www.europeana.eu/)
- [Library of Congress](https://www.loc.gov/)
- [Internet Archive](https://archive.org/)
- [IMSLP](https://imslp.org/)

## License
MIT for the application code. This does not apply to third-party media, catalogue records, photographs, scans or recordings. Each linked asset has its own rights statement.
