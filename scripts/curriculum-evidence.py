#!/usr/bin/env python3
"""Build a source inventory and a same-run report from actual Quality executions."""
from __future__ import annotations

import json
import os
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
CURRICULUM = ROOT / "content/curriculum"
RELEASES = ROOT / "content/releases"
COMMANDS = {
  "format": [
    "pnpm",
    "format:check"
  ],
  "lint": [
    "pnpm",
    "lint"
  ],
  "typecheck": [
    "pnpm",
    "typecheck"
  ],
  "frontend": [
    "pnpm",
    "test"
  ],
  "samples": [
    "pnpm",
    "content:check-samples"
  ],
  "drills": [
    "node",
    "scripts/verify-lesson-drills.mjs"
  ],
  "direct-fences": [
    "node",
    "scripts/verify-markdown-rust-fences.mjs"
  ],
  "context-fences": [
    "python3",
    "scripts/verify-remaining-markdown-fences.py"
  ],
  "zip-integrity": [
    "python3",
    "scripts/verify-starter-zips.py"
  ],
  "lesson-mutations": [
    "python3",
    "scripts/verify-lesson-mutations.py"
  ],
  "zip-blind": [
    "python3",
    "scripts/verify-original-zip-blind-tests.py"
  ],
  "m07-labs": [
    "python3",
    "scripts/verify-m07-parser-adversarial.py"
  ],
  "m08-labs": [
    "node",
    "scripts/verify-m08-labs.mjs"
  ],
  "m09-labs": [
    "node",
    "scripts/verify-m09-labs.mjs"
  ],
  "adversarial": [
    "python3",
    "scripts/verify-m08-m09-adversarial-mutations.py"
  ],
  "triage": [
    "python3",
    "scripts/verify-equivalent-mutation-triage.py"
  ],
  "mutation-negative": [
    "python3",
    "scripts/test-adversarial-mutation-report.py"
  ],
  "mutation-score": [
    "python3",
    "scripts/report-adversarial-mutation-score.py"
  ],
  "manifest": [
    "pnpm",
    "content:validate-public"
  ],
  "build": [
    "pnpm",
    "build"
  ]
}
ANSI = re.compile(r"\x1b\[[0-?]*[ -/]*[@-~]")


def require(condition, message):
    if not condition:
        raise ValueError(message)


def load(path):
    return json.loads(path.read_text(encoding="utf-8"))


def write_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def evidence_dir():
    return Path(os.environ.get("CURRICULUM_EVIDENCE_DIR", ROOT / "artifacts/curriculum-evidence")).resolve()


def identity():
    return {
        "commit": subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=ROOT, text=True).strip(),
        "run_id": os.environ.get("GITHUB_RUN_ID", "local"),
        "run_attempt": os.environ.get("GITHUB_RUN_ATTEMPT", "local"),
    }


def scan_markdown(text):
    """Recognize headings and complete Rust fences outside all other fences."""
    opened, body, headings, rust = None, [], [], []
    for line in text.splitlines():
        fence = re.match(r"^ {0,3}(`{3,}|~{3,})(.*)$", line)
        if opened:
            if fence and fence[1][0] == opened[0] and len(fence[1]) >= opened[1] and not fence[2].strip():
                if opened[2] == "rust":
                    rust.append("\n".join(body))
                opened, body = None, []
            else:
                body.append(line)
            continue
        if fence:
            opened = (fence[1][0], len(fence[1]), fence[2].strip())
            continue
        if line.startswith("## "):
            headings.append(line[3:].strip())
    require(opened is None, "Unclosed Markdown fence")
    return headings, rust


def inventory():
    manifest = load(ROOT / "content/public-course-manifest.json")
    graph = load(CURRICULUM / "knowledge-map.json")
    evidence = load(CURRICULUM / "lesson-evidence.json")["lessons"]
    topic_data = load(CURRICULUM / "topic-index.json")
    theory = {node["lessonId"]: node for node in graph["nodes"]}
    practice = {node["lessonId"]: node for node in graph["practices"]}
    ids = manifest["markdown_lessons"]
    require(len(ids) == len(set(ids)) and set(ids) == set(theory) | set(practice), "Manifest and graph differ")
    require(not set(theory) & set(practice), "Theory/practice overlap")
    require(set(ids) == set(evidence), "Lesson evidence map differs from manifest")
    gaps = {gap["lessonId"]: gap for gap in graph["knownGaps"]}
    rows = {}
    for lesson in ids:
        slug = lesson.lower()
        zh = (RELEASES / (slug + ".md")).read_text(encoding="utf-8")
        en = (RELEASES / "en" / (slug + ".md")).read_text(encoding="utf-8")
        zh_head, zh_code = scan_markdown(zh)
        en_head, en_code = scan_markdown(en)
        require(zh_code == en_code, "Rust fence parity differs: " + lesson)
        source = evidence[lesson]
        module = source["module"]
        link = "verified-lesson-drills/src/" + module + ".rs"
        require((ROOT / "content/samples" / link).is_file() and link in zh and link in en,
                "Missing bilingual evidence link: " + lesson)
        node = theory.get(lesson) or practice[lesson]
        expected_filter = module + "::"
        if lesson in practice:
            expected_filter += "tests::" + lesson[-3:].lower() + "_"
        require(source["filter"] == expected_filter, "Incorrect evidence filter: " + lesson)
        rows[lesson] = {
            "lessonId": lesson, "titleZh": manifest["markdown_lesson_titles"][lesson],
            "titleEn": en.splitlines()[0].split(": ", 1)[-1],
            "kind": "theory" if lesson in theory else node["kind"],
            "node": node.get("id"), "prerequisites": node["prerequisites"],
            "reviewStatus": "lesson-indexed",
            "headings": {"zh": zh_head, "en": en_head},
            "rustFences": len(zh_code), "companion": source,
            "preview": gaps.get(lesson), "topicIds": [],
        }
    seen = set()
    for topic in topic_data["topics"]:
        lesson = topic["lessonId"]
        require(topic["id"] not in seen and lesson in theory, "Duplicate or invalid topic: " + topic["id"])
        seen.add(topic["id"])
        require(topic["depth"] in {"foundation", "mechanism", "boundary"}, "Unknown depth")
        for lang in ("zh", "en"):
            require(rows[lesson]["headings"][lang].count(topic["headings"][lang]) == 1,
                    "Missing/ambiguous topic heading: " + topic["id"] + "/" + lang)
            require(bool(topic[lang].strip()), "Empty topic label")
        fences = topic["fences"]
        require(len(fences) == len(set(fences)) and all(type(n) is int and 1 <= n <= rows[lesson]["rustFences"] for n in fences),
                "Invalid topic fence reference: " + topic["id"])
        require(not topic.get("processCases") or (lesson == "M09-L04" and set(topic["processCases"]) == {"unwind", "abort"}),
                "Unknown process evidence")
        rows[lesson]["topicIds"].append(topic["id"])
        rows[lesson]["reviewStatus"] = "topic-indexed"
    return {
        "schemaVersion": 1, "identity": identity(),
        "counts": {"lessons": len(ids), "theory": len(theory), "practice": len(practice),
                   "topicIndexedLessons": sum(row["reviewStatus"] == "topic-indexed" for row in rows.values()),
                   "topics": len(seen), "rustFences": sum(row["rustFences"] for row in rows.values())},
        "lessons": list(rows.values()), "topics": topic_data["topics"],
    }


def cell(value):
    return str(value).replace("|", "&#124;").replace("\n", " ")


def export_inventory(directory, data):
    write_json(directory / "inventory.json", data)
    lines = ["# Knowledge coverage / 知识覆盖矩阵", "", "Static inventory, not execution evidence.", "",
             "| Lesson | 中文标题 | English title | Main knowledge / practice | Prerequisites | Companion | Rust fences | Index status |",
             "| --- | --- | --- | --- | --- | --- | ---: | --- |"]
    for row in data["lessons"]:
        lines.append("| " + " | ".join(map(cell, [row["lessonId"], row["titleZh"], row["titleEn"],
                     row["node"] or row["kind"], ", ".join(row["prerequisites"]), row["companion"]["filter"],
                     row["rustFences"], row["reviewStatus"]])) + " |")
    lines += ["", "## Topic index (editorial pilot)", "", "| Topic | Lesson | 中文 | English | Depth | Related fences |",
              "| --- | --- | --- | --- | --- | --- |"]
    for topic in data["topics"]:
        lines.append("| " + " | ".join(map(cell, [topic["id"], topic["lessonId"], topic["zh"], topic["en"],
                     topic["depth"], ", ".join(map(str, topic["fences"])) or "not mapped"])) + " |")
    (directory / "coverage.md").write_text("\n".join(lines) + "\n", encoding="utf-8")


def run_check(directory, check):
    require(check in COMMANDS, "Unknown check: " + check)
    records = directory / "checks"
    records.mkdir(parents=True, exist_ok=True)
    record = records / (check + ".json")
    record.unlink(missing_ok=True)
    log = records / (check + ".log")
    with log.open("w", encoding="utf-8") as handle:
        process = subprocess.Popen(COMMANDS[check], cwd=ROOT, stdout=subprocess.PIPE,
                                   stderr=subprocess.STDOUT, text=True, encoding="utf-8", errors="replace")
        for line in process.stdout:
            print(line, end="", flush=True)
            handle.write(line)
        code = process.wait()
    write_json(record, {"identity": identity(), "check": check, "command": COMMANDS[check], "exitCode": code})
    return code


def unique_match(pattern, text):
    matches = re.findall(pattern, text, re.M)
    require(len(matches) == 1, "Missing or ambiguous actual metric: " + pattern)
    return matches[0]


def validate_records(directory, expected_identity):
    logs = {}
    records = []
    for check, command in COMMANDS.items():
        record = load(directory / "checks" / (check + ".json"))
        require(record == {"identity": expected_identity, "check": check, "command": command, "exitCode": 0},
                "Missing successful same-run evidence for " + check)
        logs[check] = ANSI.sub("", (directory / "checks" / (check + ".log")).read_text(encoding="utf-8"))
        records.append(record)
    return logs, records


def collect_metrics(logs, rows, mutation):
    frontend = logs["frontend"]
    frontend_files = int(unique_match(r"^\s*Test Files\s+(\d+) passed\s+\(\1\)\s*$", frontend))
    frontend_tests = int(unique_match(r"^\s*Tests\s+(\d+) passed\s+\(\1\)\s*$", frontend))
    drills = logs["drills"]
    cargo = re.findall(r"^test result: ok\. (\d+) passed; 0 failed; (\d+) ignored; \d+ measured; (\d+) filtered out;", drills, re.M)
    require(bool(cargo) and sum(int(x[0]) for x in cargo) > 0, "Missing real Cargo test results")
    rust_passed = sum(int(x[0]) for x in cargo)
    compile_fail = re.findall(r"^Verified expected (E\d+) in (\S+)$", drills, re.M)
    require(bool(compile_fail) and len({name for _, name in compile_fail}) == len(compile_fail), "Missing or duplicate compiler checks")
    direct = logs["direct-fences"]
    context = logs["context-fences"]
    direct_counts = re.findall(r"^(m\d\d-l\d\d): (\d+) Rust fences verified in both languages$", direct, re.M)
    context_counts = re.findall(r"^(m\d\d-l\d\d): (\d+) bilingual Rust fences checked$", context, re.M)
    context_counts += [(name, "0") for name in re.findall(r"^(m\d\d-l\d\d): no inline Rust fence;", context, re.M)]
    observed = {}
    for mode, counts in [("direct", direct_counts), ("contextual", context_counts)]:
        for name, count in counts:
            lesson = name.upper()
            require(lesson not in observed, "Duplicate measured fence lesson: " + lesson)
            observed[lesson] = {"mode": mode, "count": int(count)}
    require(set(observed) == {row["lessonId"] for row in rows}, "Measured lessons do not partition released inventory")
    for row in rows:
        require(observed[row["lessonId"]]["count"] == row["rustFences"],
                "Unverified or overcounted Rust fences: " + row["lessonId"])
    compiled, rejected, panics, test_fail = map(int, unique_match(
        r"^Verified (\d+) compiling/executing examples and (\d+) intentional rustc failures; (\d+) runtime panics; (\d+) failed assertions\.$", direct))
    remaining, total, contextual_ok, contextual_fail, placeholders, zero = map(int, unique_match(
        r"^Remaining (\d+) lessons audited; (\d+) inline Rust fences: (\d+) compiling/running, (\d+) intentionally rejected or unfinished, (\d+) vacuous student test; (\d+) lessons without inline Rust\.$", context))
    require(compiled + rejected == sum(int(n) for _, n in direct_counts)
            and panics + test_fail <= compiled, "Direct fence counts disagree")
    require(remaining == len(context_counts) and total == sum(int(n) for _, n in context_counts)
            and total == contextual_ok + contextual_fail + placeholders
            and zero == sum(n == "0" for _, n in context_counts), "Contextual fence counts disagree")
    process = re.findall(r"^M09 panic=(unwind|abort): verified hook, Drop, capture and exit boundary$", context, re.M)
    require(sorted(process) == ["abort", "unwind"], "Panic strategies not both observed")
    killed, selected = mutation["killed"], mutation["selected"]
    require(type(killed) is int and type(selected) is int and 0 <= killed <= selected and selected > 0,
            "Invalid mutation score")
    require(mutation["schema_version"] == 3 and mutation["score_percent"] == round(100 * killed / selected, 2),
            "Mutation summary score mismatch")
    mk, ms, percentage = unique_match(r"^\*\*Selected mutation score: (\d+)/(\d+) \(([\d.]+)%\)\.\*\*$", logs["mutation-score"])
    require((int(mk), int(ms), float(percentage)) == (killed, selected, mutation["score_percent"]),
            "Mutation summary does not match executed verifier")
    return {
        "frontend": {"filesPassed": frontend_files, "testsPassed": frontend_tests},
        "companionRust": {"testsPassed": rust_passed, "ignored": sum(int(x[1]) for x in cargo),
                          "filteredOut": sum(int(x[2]) for x in cargo), "expectedCompilerFailures": len(compile_fail)},
        "directFences": {"compiled": compiled, "compilerRejected": rejected,
                         "observedPanicsWithinCompiled": panics, "observedTestFailuresWithinCompiled": test_fail},
        "contextualFences": {"total": total, "compiledOrRun": contextual_ok, "rejectedOrUnfinished": contextual_fail,
                             "vacuousPlaceholders": placeholders, "lessonsWithoutRust": zero},
        "fencesByLesson": observed, "panicStrategies": process,
        "selectedMutations": {"killed": killed, "selected": selected, "percent": mutation["score_percent"]},
    }


def report(directory):
    data = inventory()
    export_inventory(directory, data)
    logs, records = validate_records(directory, data["identity"])
    mutation_dir = Path(os.environ.get("MUTATION_REPORT_DIR", ROOT / "artifacts/mutation-report"))
    metrics = collect_metrics(logs, data["lessons"], load(mutation_dir / "summary.json"))
    summary = {"schemaVersion": 1, "identity": data["identity"], "counts": data["counts"], "metrics": metrics,
               "checks": records}
    write_json(directory / "summary.json", summary)
    counts = data["counts"]
    direct, context = metrics["directFences"], metrics["contextualFences"]
    front, rust, mutations = metrics["frontend"], metrics["companionRust"], metrics["selectedMutations"]
    lines = ["# Curriculum evidence / 本次实际验证", "", "Commit: `" + data["identity"]["commit"] + "`", "",
             f"Released: {counts['lessons']} lessons ({counts['theory']} theory, {counts['practice']} practice).",
             f"Editorial topic index: {counts['topics']} topics in {counts['topicIndexedLessons']} lessons; other lessons indexed at lesson level.",
             "", "| Measure | Observed |", "| --- | ---: |",
             f"| Frontend tests | {front['testsPassed']} in {front['filesPassed']} files |",
             f"| Companion Rust tests | {rust['testsPassed']} passed |",
             f"| Standalone expected compiler failures | {rust['expectedCompilerFailures']} |",
             f"| Direct Rust fences compiled | {direct['compiled']} |",
             f"| Direct expected compiler rejections | {direct['compilerRejected']} |",
             f"| Direct observed panics (within compiled) | {direct['observedPanicsWithinCompiled']} |",
             f"| Direct observed failing assertions (within compiled) | {direct['observedTestFailuresWithinCompiled']} |",
             f"| Contextual fences compiled/run | {context['compiledOrRun']} |",
             f"| Contextual expected rejection/unfinished | {context['rejectedOrUnfinished']} |",
             f"| Vacuous contextual templates (not behavior proof) | {context['vacuousPlaceholders']} |",
             f"| Total measured Rust fences (both languages paired) | {counts['rustFences']} |",
             f"| Selected mutants detected | {mutations['killed']}/{mutations['selected']} |",
             "", "Panic strategies observed: unwind and abort. All required commands exited successfully.",
             "", "These categories are not additive measures of learner mastery or exhaustive Rust coverage.", ""]
    markdown = "\n".join(lines)
    (directory / "summary.md").write_text(markdown, encoding="utf-8")
    print(markdown)
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with Path(os.environ["GITHUB_STEP_SUMMARY"]).open("a", encoding="utf-8") as handle:
            handle.write("\n" + markdown)


def main():
    directory = evidence_dir()
    if sys.argv[1:] == ["inventory"]:
        export_inventory(directory, inventory())
    elif sys.argv[1:] == ["report"]:
        # Never leave an older successful summary when a new report fails.
        for filename in ("summary.json", "summary.md"):
            (directory / filename).unlink(missing_ok=True)
        report(directory)
    elif len(sys.argv) == 3 and sys.argv[1] == "run":
        sys.exit(run_check(directory, sys.argv[2]))
    else:
        sys.exit("Usage: curriculum-evidence.py inventory | run CHECK | report")


if __name__ == "__main__":
    main()
