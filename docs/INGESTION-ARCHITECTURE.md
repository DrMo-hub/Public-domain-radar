# ChronoCulture Atlas — automated ingestion and ML architecture

## Why ingestion is separate from the browser
The current app is a static Vite site. Browser-side federated search is useful for discovery, but it is not a durable crawler: browsers close, providers rate-limit, CORS varies, and a front-end must not contain secret API credentials. A reliable global catalogue needs a server-side ingestion service and a persistent evidence store.

## Recommended implementation stack
- **TypeScript / Node.js** for API adapters, normalization, scheduled jobs and shared data contracts.
- **PostgreSQL** for canonical works, creators, manifestations, rights assertions and source provenance.
- **OpenSearch** (or PostgreSQL full-text initially) for Arabic, Cyrillic, Latin and multilingual search.
- **Object storage** for permitted metadata snapshots and provenance evidence, not unlicensed media copies.
- **Queue + scheduler** for rate-limited, retryable provider ingestion.
- **Python ML service only where it adds value** (entity resolution, language identification, duplicate detection); keep deterministic rights logic in a separately versioned rules engine.

## Ingestion stages
1. **Connector registry:** each provider adapter declares its API endpoint, licence/terms, rate limit, language support, pagination method and allowed fields.
2. **Fetch:** query documented APIs and permitted open datasets. Do not bypass logins, paywalls, CAPTCHAs, robots controls or access restrictions.
3. **Normalize:** preserve original titles alongside normalized forms; retain script, language, creator identifiers, publication/creation/death dates, media type and source record IDs.
4. **Resolve entities:** link manifestations and editions to the underlying work without collapsing translations, performances, recordings, photographs or restorations into one rights object.
5. **Rights evidence:** store source statements verbatim with retrieval date, URL, territory, rights layer, confidence and reviewer status. Never infer public-domain status from a download being available.
6. **Candidate calculation:** apply a versioned country rule only when the required facts exist. Missing facts or unsupported jurisdictions return Needs verification.
7. **Human review:** queue conflicting dates, anonymous works, joint authors, wartime extensions, restored foreign works, unpublished works and unclear asset licences.
8. **Publish:** export a static search index with source citations, timestamps and explicit uncertainty.

## ML boundaries
ML can help with:
- Arabic / Russian / Latin script and language detection;
- transliteration variants and spelling normalization;
- creator-name disambiguation;
- fuzzy duplicate detection across catalogues;
- category classification and relevance ranking.

ML must not independently make a legal determination. Every rights result needs a reproducible statutory rule, supporting facts, territory and source evidence. A model's confidence score is not legal confidence.

## Initial providers already connected in the app
- Project Gutenberg / Gutendex
- Open Library
- Internet Archive Advanced Search
- Library of Congress API
- Wikimedia Commons API
- Wikidata API

## Operational and legal safeguards
- Respect each API's terms, rate limits, attribution requirements and deletion/correction requests.
- Keep public source links visible; do not conceal provenance.
- Do not use hidden-service / onion sources as rights evidence. Identity, authenticity, malware and chain-of-custody cannot be reliably established for this use case.
- Avoid storing or redistributing media unless the exact asset licence permits it.
- Keep separate rights records for the composition/work, edition/translation, performance, recording, scan/photo and restoration.
- Log every automated update and allow rollback to a previous index.