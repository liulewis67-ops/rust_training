# Curriculum governance / 教材治理

The published manifest determines membership and order. The knowledge map determines theory nodes, prerequisites, practice and previews. The evidence-index.json file in content/curriculum is the single companion-source mapping consumed by both the frontend test and the audit. Original L05/L06 independent test filters remain checked separately.

The topic-index.json file adds stable topic IDs, exact bilingual section headings, and editorial depth (foundation, mechanism, boundary, advanced). The first slice is M09; other modules remain explicitly lesson-level inventory. An indexed heading does not create a new URL or imply independent per-topic tests.

## Reproduce

```sh
python3 scripts/test-curriculum-audit.py
python3 scripts/curriculum-audit.py inventory
python3 scripts/curriculum-audit.py drills
python3 scripts/curriculum-audit.py direct
python3 scripts/curriculum-audit.py contextual
python3 scripts/curriculum-audit.py report
```

The first two commands require Python and a Git checkout. The three verifiers execute the existing tools unchanged; successful runs emit commit-bound receipts derived from their observed output. The report rejects stale, failed, missing and overlapping audit receipts and validates the fence partition against the manifest. JSON and Markdown reports are available in the Quality curriculum-coverage-evidence artifact. No current counts are maintained by hand here.

Runtime panics and failed assertions are expected outcomes within the direct compiled count, not additional fences. Zero fences, placeholders and signature-only samples are not successful runnable programs. Inventory is not CI success or learner mastery. ZIP, frontend and mutation test totals remain in their separate Quality checks; this first report does not aggregate them.

## Maintenance

Update manifest, graph and evidence index together. Index topics only after checking both primary teaching headings; keep stable IDs and existing lesson URLs/progress keys. Depth is editorial classification, not a keyword-based score.
