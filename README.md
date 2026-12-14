# Public Domain Radar

A rights-aware discovery interface for creative works that are already in the public domain, approaching public-domain status, or need jurisdiction-specific verification.

## Features in this starter
- Responsive discovery UI for literature, music, film and visual art
- Search, category, region and rights-status filters
- Work detail modal with source link and rights caveat
- Upcoming public-domain transition spotlight
- Explicit distinction between a composition/work and its recording, edition, scan, restoration or adaptation

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Build
```bash
npm run build
npm run preview
```

## Important legal/data model principles
Copyright status is territorial and depends on work type, publication history, authorship, death dates, publication formalities, restoration rules and other facts. Never label an item universally "free" based only on its age or creator's death date.

A composition and a particular sound recording are separate subject matter. Likewise, a text and a modern translation, annotated edition or scan may have separate rights. Treat the rights status of each digital asset separately from the underlying work.

The current sample data is illustrative, not legal advice. In particular, "Check required" means the app intentionally does not claim a definitive status. Before production use, each record needs a jurisdiction, legal basis, source URL, checked date and reviewer/confidence state.

## Suggested production roadmap
1. Replace sample records with normalized database entities: Work, Manifestation/Edition, DigitalAsset, Creator, Jurisdiction, RightsAssessment and Source.
2. Add a country-by-country rules engine with effective dates and versioned legal rules.
3. Ingest trusted open catalogues (Wikidata for entity resolution; Project Gutenberg, Wikimedia Commons, Europeana, Library of Congress and Internet Archive for discovery links).
4. Store provenance and per-asset license/rights statements; do not infer that archive availability equals permission to reuse.
5. Add annual transition jobs and review queues for uncertain cases.
6. Add tests for edge cases: joint authorship, anonymous works, corporate works, posthumous publication, sound recordings, photographs, government works and restored films.

## Data source notes
- Project Gutenberg: https://www.gutenberg.org/
- Wikimedia Commons: https://commons.wikimedia.org/
- Europeana: https://www.europeana.eu/
- Internet Archive: https://archive.org/
- Library of Congress: https://www.loc.gov/
- Duke Center for the Study of the Public Domain: https://web.law.duke.edu/cspd/publicdomainday/

## License
MIT for this starter code. This license does not apply to third-party images, archive records or media linked from the app. Their respective rights statements govern.
