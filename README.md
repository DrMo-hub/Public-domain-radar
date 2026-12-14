# ChronoCulture Atlas — Public Domain Radar

A multilingual, jurisdiction-aware cultural discovery app for literature, music, film, visual art and historical media. The product name **ChronoCulture Atlas** distinguishes this project from other sites using “Public Domain Radar”.

## Current features
- Featured Arabic-language classics include *المقدمة*, *كتاب الحيوان* and *كليلة ودمنة*. Russian-language classics include *Война и мир*, *Преступление и наказание* and *Евгений Онегин*. These original-language records help demonstrate Arabic and Russian search; modern translations and editions remain separate rights layers.
- **43 featured records** across literature, music, film, audio and visual art. These are examples, not the catalogue limit.
- **Editorial work profiles for all 43 records**: a concise creator biography, why the work matters, a specific trivia fact, and a named research source. Trivia text is searchable from the main catalogue, and each card previews one fact before opening the full profile.
- **2027 Public Domain Day watchlist** with eighteen U.S. transition watchlist entries across film, literature, music and visual art, including *Dracula*, *Frankenstein*, *City Lights*, *M*, *Dr. Jekyll and Mr. Hyde*, *The Public Enemy*, *The Good Earth*, *The Glass Key*, *The Joy of Cooking* (first edition), *All of Me*, *As Time Goes By*, *Mood Indigo*, and Dalí’s *The Persistence of Memory*, plus two 1926 audio recordings: *Heebie Jeebies* and *Black Bottom Stomp*. A live countdown shows the days until January 1, 2027. On that date, the qualifying U.S. entries change from “Entering soon” to “Public domain”; the other jurisdictions remain separately assessed. The Dalí entry is flagged for extra publication-history verification; other jurisdictions remain separately assessed.
- **International territory selector** covering the 22 Arab League countries and Asian country and territory selectors, including Russia. Countries without a verified ruleset are deliberately marked **Needs verification** rather than inheriting U.S. or European assumptions.
- **Russian rights estimator** for ordinary identified-author works using the general life-plus-70 rule. It flags co-authorship, wartime extensions, rehabilitation, anonymous/pseudonymous and posthumous publication issues for manual review.
- **Federated multilingual search** across Project Gutenberg, Open Library, Google Books, Internet Archive, Library of Congress, Wikimedia Commons, Wikidata and The Metropolitan Museum of Art. Search can be entered in Arabic, Russian, English and other source-supported languages.
- **Live autocomplete** for the featured catalogue and Open Library bibliographic suggestions.
- **Rolling transition ticker** that surfaces upcoming featured-record estimates for the selected territory, alongside reminders that expiry dates and legal triggers differ.
- **Wikimedia Commons file-level media finder** for audio, video and images explicitly labelled Public Domain or CC0, with preview controls. Quick searches are provided for classical recordings and historical speeches. Media does not autoplay; users must press play.
- **Local work alerts** saved in the browser for selected works. These are not push/email notifications and require the user to revisit the site.
- **GitHub project follow link** for release updates. A true email newsletter is not connected yet: it needs a provider, verified sender domain, privacy policy and subscription endpoint.
- Save works, export CSV (including creator biographies, work context, trivia and editorial source links), download/restore JSON backup, and a conservative rights-term estimator.

## Connected catalogues and limitations
This is a **federated search across selected public APIs**, not a search engine for every website on the internet. Search results depend on each provider's API, language coverage, availability, rate limits and CORS policy. A source may be unavailable or return incomplete metadata.

The application does not crawl paywalls, bypass access controls, or use hidden-service/onion sources. Source transparency and provenance are essential for checking copyright and authenticity; hidden services cannot be treated as reliable legal-rights evidence. All source links remain visible.

The catalogue results are discovery leads, not legal determinations. The 2027 watchlist follows the Duke Center for the Study of the Public Domain’s U.S.-specific list; it does not imply that the same works enter the public domain worldwide. A catalogue record, download link, “free” label, or public-domain label on one layer does not automatically clear the underlying composition, performance, sound recording, translation, edition, scan, restoration or photograph. Check the exact asset and the law of the country where it will be used.

## Languages and territories
The search interface accepts Arabic and Russian queries, and the Wikidata adapter uses the selected search language. Some providers have much stronger metadata in English than in Arabic or Russian; multilingual results will therefore vary by source. The country selector includes Arab and Asian jurisdictions, but only the U.S., UK, EU, Tunisia and a limited Russian general rule have implemented screening logic. Other countries intentionally return “Needs verification” until their legislation and exceptions are researched and encoded.

## Automation and machine learning
The current application is a static TypeScript/Vite front end with live API adapters, basic result normalization, deduplication and source-aware ranking/display. It does **not** yet run a trained machine-learning model or a background web crawler. Claiming otherwise would be misleading.

A safe production ingestion system should be a separate server-side TypeScript service. The detailed design is in [docs/INGESTION-ARCHITECTURE.md](docs/INGESTION-ARCHITECTURE.md).
1. scheduled connectors fetch metadata only from documented APIs and permitted datasets;
2. normalize multilingual titles, creators, dates, identifiers and source links;
3. deduplicate records using identifiers and fuzzy title/creator matching;
4. retain raw source snapshots and a provenance trail;
5. calculate candidate expiry dates using versioned country rules;
6. route uncertain records to human review;
7. publish a cached search index to the static front end.

Machine learning can later assist with entity resolution, language detection, classification and duplicate detection. It should **never independently declare a work public domain**. Rights decisions must remain explainable, sourced and subject to human verification. TypeScript is retained because it is practical for browser and Node services; adding an unrelated “new language” would not make the system more adaptable.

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

GitHub Actions is configured to run the Node test suite and Vite production build on pushes and pull requests. Vite writes the deployable site to `dist/`.

## Import into Google AI Studio
1. Open [Google AI Studio Build](https://aistudio.google.com/apps).
2. Select **Add files (+)**, then **Import from GitHub**.
3. Select `DrMo-hub/Public-domain-radar`.
4. Preview and continue editing. This static app does not need a Gemini API key.
5. Publishing through Cloud Run / Google Cloud may involve billing.

## Legal references
- [U.S. Copyright Office — duration FAQ](https://www.copyright.gov/help/faq/faq-duration.html)
- [EU Copyright Term Directive 2006/116/EC](https://eur-lex.europa.eu/eli/dir/2006/116/oj)
- [WIPO Lex — Tunisia, Law No. 94-36 as amended](https://www.wipo.int/wipolex/en/legislation/details/21148)
- [Rospatent — Civil Code of the Russian Federation, Part IV](https://rospatent.gov.ru/en/documents/grazhdanskiy-kodeks-rossiyskoy-federacii-chast-chetvertaya), especially Article 1281 (term) and Article 1282 (public domain). Article 1281 includes life-plus-70, anonymous/pseudonymous and posthumous publication rules, rehabilitation provisions and a possible four-year Great Patriotic War extension.
- [WIPO Lex — Russian Federation, Civil Code Part IV](https://www.wipo.int/wipolex/en/legislation/details/17026)
- [Duke Center for the Study of the Public Domain](https://web.law.duke.edu/cspd/publicdomainday/)
- [Project Gutenberg](https://www.gutenberg.org/)
- [Open Library Search API](https://openlibrary.org/developers/api)
- [Internet Archive Advanced Search](https://archive.org/advancedsearch.php)
- [Library of Congress API](https://www.loc.gov/apis/)
- [Wikimedia Commons API](https://commons.wikimedia.org/w/api.php)
- [Wikidata API](https://www.wikidata.org/w/api.php)
- [Google Books API](https://developers.google.com/books/docs/v1/using)
- [The Metropolitan Museum of Art Collection API](https://metmuseum.github.io/)

## License
MIT for the application code only. Third-party records, media, images, scans and recordings retain their own terms.
