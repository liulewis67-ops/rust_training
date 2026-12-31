# Repository contribution instructions

## Course authoring

Read [the knowledge-first curriculum contract](docs/knowledge-first-curriculum.md) before changing any lesson. Published M01–M09 pages are a technical book: parts, chapters, and sections, not a course of modules and lessons. Knowledge is the main thread; examples support understanding, exercises verify mastery, and chapter-end practice integrates skills. Do not invent artifact-to-artifact continuity or enforce fixed lesson counts. Check the [knowledge graph](content/curriculum/knowledge-map.json) and explicitly identify necessary previews. Preserve published IDs, bilingual code parity, exercise and lab contracts, original sample archives, and verification evidence. Do not mark a chapter migrated until both languages are substantively rewritten and tested.

## Validation

Run the existing Quality workflow commands when editing published lessons, including pnpm format:check, pnpm lint, pnpm typecheck, pnpm test, pnpm content:validate-public, pnpm build, and the Rust fence and lesson-drill verifiers. Do not remove behavioral tests to make a prose migration pass. Replace obsolete editorial gates only for explicitly migrated lessons and add meaningful knowledge-oriented checks. Never mark unpublished drafts as released without the manifest and assets.

Maintain the [curriculum governance contract](docs/curriculum-governance.md): synchronize the evidence index with the manifest and graph, preserve stable topic IDs and bilingual section references, and distinguish inventory from observed verification.
