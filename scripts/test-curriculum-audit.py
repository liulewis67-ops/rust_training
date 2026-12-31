#!/usr/bin/env python3
"""Positive and negative curriculum audit checks."""
import copy
import importlib.util
from pathlib import Path
import unittest

spec = importlib.util.spec_from_file_location("curriculum_audit", Path(__file__).with_name("curriculum-audit.py"))
audit = importlib.util.module_from_spec(spec)
spec.loader.exec_module(audit)

DIRECT = ("m01-l01: 3 Rust fences verified in both languages\n"
          "Verified 2 compiling/executing examples and 1 intentional rustc failures; 1 runtime panics; 0 failed assertions.\n")
CONTEXTUAL = ("M09 panic=unwind: verified hook, Drop, capture and exit boundary\n"
              "M09 panic=abort: verified hook, Drop, capture and exit boundary\n"
              "m01-l02: no inline Rust fence; linked project/other syntax reviewed separately\n"
              "m01-l03: 2 bilingual Rust fences checked\n"
              "Remaining 2 lessons audited; 2 inline Rust fences: 1 compiling/running, 0 intentionally rejected or unfinished, 1 vacuous student test; 1 lessons without inline Rust.\n")
DRILLS = ("test result: ok. 2 passed; 0 failed; 1 ignored; 0 measured; 0 filtered out; finished in 0.00s\n"
          "Verified expected E0308 in example.rs\n")


class AuditTests(unittest.TestCase):
    def test_inventory(self):
        data = audit.inventory()
        self.assertEqual(data["kind"], "inventory")
        self.assertNotIn("runtime", data)
        self.assertEqual(data["counts"]["published"], len(data["lessons"]))
        self.assertGreater(data["counts"]["indexedTopics"], 0)

    def test_parse(self):
        self.assertEqual(audit.parse_result("drills", DRILLS)["cargoIgnored"], 1)
        self.assertEqual(audit.parse_result("direct", DIRECT)["expectedRuntimePanics"], 1)
        self.assertEqual(audit.parse_result("contextual", CONTEXTUAL)["vacuousPlaceholders"], 1)

    def test_bad_output(self):
        for kind, output in (
            ("drills", DRILLS.replace("0 failed", "1 failed")),
            ("direct", DIRECT.replace("3 Rust", "4 Rust")),
            ("direct", DIRECT + DIRECT),
            ("contextual", CONTEXTUAL.replace("panic=abort", "panic=other")),
            ("contextual", CONTEXTUAL.replace("2 lessons audited", "3 lessons audited")),
            ("contextual", CONTEXTUAL.replace("1 vacuous", "0 vacuous")),
        ):
            with self.subTest(kind=kind, output=output), self.assertRaises(ValueError):
                audit.parse_result(kind, output)

    def test_receipt_partition(self):
        data = {"commit": "abc", "counts": {}, "lessons": [
            {"lessonId": key} for key in ("M01-L01", "M01-L02", "M01-L03")]}
        reports = {kind: {"schemaVersion": 1, "commit": "abc", "verifier": kind, "status": "passed",
                          "metrics": audit.parse_result(kind, output)}
                   for kind, output in (("drills", DRILLS), ("direct", DIRECT), ("contextual", CONTEXTUAL))}
        self.assertEqual(audit.combine(copy.deepcopy(data), reports)["counts"]["inlineRustFences"], 5)
        for mutation in ("stale", "failed", "overlap", "missing"):
            broken = copy.deepcopy(reports)
            if mutation == "stale":
                broken["drills"]["commit"] = "old"
            elif mutation == "failed":
                broken["drills"]["status"] = "failed"
            elif mutation == "overlap":
                broken["contextual"]["metrics"]["lessons"]["M01-L01"] = 3
            else:
                del broken["contextual"]["metrics"]["lessons"]["M01-L02"]
            with self.subTest(mutation=mutation), self.assertRaises(ValueError):
                audit.combine(copy.deepcopy(data), broken)


if __name__ == "__main__":
    unittest.main()
