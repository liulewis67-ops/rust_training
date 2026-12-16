#!/usr/bin/env python3
"""Negative and positive checks for inventory and same-run evidence."""
import importlib.util
from pathlib import Path
import tempfile
import unittest

spec = importlib.util.spec_from_file_location("evidence", Path(__file__).with_name("curriculum-evidence.py"))
ev = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ev)


class EvidenceTests(unittest.TestCase):
    def test_inventory(self):
        data = ev.inventory()
        self.assertEqual(len(data["lessons"]), data["counts"]["lessons"])
        self.assertGreater(data["counts"]["topics"], 0)
        self.assertEqual(data["counts"]["theory"] + data["counts"]["practice"], data["counts"]["lessons"])

    def test_both_fence_styles_and_hidden_headings(self):
        headings, rust = ev.scan_markdown("## Real\n~~~rust\nlet a = 1;\n~~~\n```text\n## Hidden\n```\n```rust\nlet b = 2;\n```")
        self.assertEqual(headings, ["Real"])
        self.assertEqual(rust, ["let a = 1;", "let b = 2;"])
        with self.assertRaises(ValueError):
            ev.scan_markdown("~~~rust\nlet a = 1;")

    def test_stale_failed_or_missing_records_rejected(self):
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp)
            ident = {"commit": "abc", "run_id": "1", "run_attempt": "1"}
            for check, cmd in ev.COMMANDS.items():
                ev.write_json(path / "checks" / (check + ".json"),
                              {"identity": ident, "check": check, "command": cmd, "exitCode": 0})
                (path / "checks" / (check + ".log")).write_text("observed", encoding="utf-8")
            self.assertEqual(len(ev.validate_records(path, ident)[0]), len(ev.COMMANDS))
            with self.assertRaises(ValueError):
                ev.validate_records(path, {**ident, "run_attempt": "2"})
            first = next(iter(ev.COMMANDS))
            record = path / "checks" / (first + ".json")
            payload = ev.load(record)
            ev.write_json(record, {**payload, "exitCode": 1})
            with self.assertRaises(ValueError):
                ev.validate_records(path, ident)
            record.unlink()
            with self.assertRaises(FileNotFoundError):
                ev.validate_records(path, ident)

    def test_metrics_and_unverified_fences(self):
        logs = {
            "frontend": " Test Files  2 passed (2)\n Tests  8 passed (8)\n",
            "drills": "test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out;\nVerified expected E0277 in a.rs\n",
            "direct-fences": "m09-l01: 2 Rust fences verified in both languages\nVerified 1 compiling/executing examples and 1 intentional rustc failures; 0 runtime panics; 0 failed assertions.\n",
            "context-fences": "m09-l05: 1 bilingual Rust fences checked\nm01-l02: no inline Rust fence; linked project/other syntax reviewed separately\nM09 panic=unwind: verified hook, Drop, capture and exit boundary\nM09 panic=abort: verified hook, Drop, capture and exit boundary\nRemaining 2 lessons audited; 1 inline Rust fences: 1 compiling/running, 0 intentionally rejected or unfinished, 0 vacuous student test; 1 lessons without inline Rust.\n",
            "mutation-score": "**Selected mutation score: 2/2 (100.0%).**\n",
        }
        mutation = {"schema_version": 3, "killed": 2, "selected": 2, "score_percent": 100.0}
        rows = [{"lessonId": "M09-L01", "rustFences": 2}, {"lessonId": "M09-L05", "rustFences": 1}, {"lessonId": "M01-L02", "rustFences": 0}]
        self.assertEqual(ev.collect_metrics(logs, rows, mutation)["frontend"]["testsPassed"], 8)
        rows[0]["rustFences"] = 3
        with self.assertRaises(ValueError):
            ev.collect_metrics(logs, rows, mutation)
        rows[0]["rustFences"] = 2
        with self.assertRaises(ValueError):
            ev.collect_metrics(logs, rows, {**mutation, "killed": 1, "score_percent": 50.0})


if __name__ == "__main__":
    unittest.main()
