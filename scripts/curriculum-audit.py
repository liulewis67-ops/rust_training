#!/usr/bin/env python3
"""Commit-bound curriculum inventory and observed verifier outcomes."""
import argparse
import json
import os
from pathlib import Path
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
CURRICULUM = ROOT / "content/curriculum"
COMMANDS = {
    "drills": ["node", "scripts/verify-lesson-drills.mjs"],
    "direct": ["node", "scripts/verify-markdown-rust-fences.mjs"],
    "contextual": ["python3", "scripts/verify-remaining-markdown-fences.py"],
}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def read(path):
    return json.loads(path.read_text(encoding="utf8"))


def write(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf8")


def commit():
    return subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=ROOT, text=True).strip()


def inventory():
    manifest = read(ROOT / "content/public-course-manifest.json")
    graph = read(CURRICULUM / "knowledge-map.json")
    index = read(CURRICULUM / "evidence-index.json")
    topic_index = read(CURRICULUM / "topic-index.json")
    require(index["schemaVersion"] == topic_index["schemaVersion"] == 1, "unsupported schema")
    ids = manifest["markdown_lessons"]
    nodes = {n["lessonId"]: n for n in graph["nodes"]}
    practices = {p["lessonId"]: p for p in graph["practices"]}
    sources = index["sources"]
    require(len(ids) == len(set(ids)), "duplicate manifest lesson")
    require(len(nodes) == len(graph["nodes"]) and len(practices) == len(graph["practices"]), "duplicate graph lesson")
    require(not set(nodes) & set(practices) and set(nodes) | set(practices) == set(ids), "graph partition mismatch")
    require(set(sources) == set(ids), "evidence index mismatch")
    by_node = {n["id"]: n["lessonId"] for n in graph["nodes"]}
    require(len(by_node) == len(nodes), "duplicate knowledge node")
    positions = {key: i for i, key in enumerate(ids)}
    bodies, rows = {}, {}
    for lesson in ids:
        source = sources[lesson]
        require(re.fullmatch(r"[a-z0-9_]+", source), "invalid source")
        link = "verified-lesson-drills/src/" + source + ".rs"
        path = "content/samples/" + link
        require((ROOT / path).is_file(), "missing source: " + path)
        bodies[lesson] = {}
        for lang, prefix in (("zh", ""), ("en", "en/")):
            body = (ROOT / ("content/releases/" + prefix + lesson.lower() + ".md")).read_text(encoding="utf8")
            require(link in body, "missing " + lang + " evidence: " + lesson)
            bodies[lesson][lang] = body
        entry = nodes.get(lesson) or practices[lesson]
        prereqs = [by_node[key] for key in entry["prerequisites"]]
        require(len(prereqs) == len(set(prereqs)) and all(positions[key] < positions[lesson] for key in prereqs),
                "invalid prerequisites: " + lesson)
        rows[lesson] = {"lessonId": lesson, "title": manifest["markdown_lesson_titles"][lesson],
                        "kind": "theory" if lesson in nodes else entry["kind"],
                        "knowledgeNode": entry.get("id"), "prerequisites": prereqs,
                        "companionSource": path, "detailLevel": "lesson-inventory", "topics": []}
    seen, headings = set(), set()
    for topic in topic_index["topics"]:
        key, lesson = topic["id"], topic["lessonId"]
        require(key not in seen and lesson in nodes, "duplicate topic or non-theory owner: " + key)
        seen.add(key)
        require(topic["depth"] in {"foundation", "mechanism", "boundary", "advanced"}, "unknown depth")
        require(set(topic["headings"]) == {"zh", "en"}, "missing bilingual heading")
        for lang, heading in topic["headings"].items():
            marker = (lesson, lang, heading)
            require(marker not in headings, "duplicate heading: " + key)
            headings.add(marker)
            require(bodies[lesson][lang].splitlines().count("## " + heading) == 1, "missing/ambiguous heading: " + key + "/" + lang)
        rows[lesson]["topics"].append(topic)
        rows[lesson]["detailLevel"] = "topic-indexed"
    return {"schemaVersion": 1, "commit": commit(), "kind": "inventory",
            "counts": {"published": len(ids), "theory": len(nodes), "practice": len(practices),
                       "bilingualCompanionLinks": len(rows),
                       "topicIndexedLessons": sum(bool(row["topics"]) for row in rows.values()),
                       "indexedTopics": len(seen)},
            "lessons": list(rows.values()), "previews": graph["knownGaps"]}


def summary(pattern, output):
    matches = re.findall(pattern, output, re.M)
    require(len(matches) == 1, "missing or ambiguous verifier summary")
    return tuple(map(int, matches[0]))


def lesson_counts(matches):
    result = {}
    for key, count in matches:
        key = key.upper()
        require(key not in result, "duplicate audit: " + key)
        result[key] = int(count)
    return result


def parse_result(kind, output):
    if kind == "drills":
        suites = re.findall(r"^test result: ok\. (\d+) passed; (\d+) failed; (\d+) ignored;", output, re.M)
        require(suites and all(int(failed) == 0 for _, failed, _ in suites), "invalid Cargo result")
        errors = re.findall(r"^Verified expected (E\d+) in (\S+\.rs)$", output, re.M)
        require(errors and len({file for _, file in errors}) == len(errors), "invalid compile-fail inventory")
        return {"cargoPassed": sum(int(p) for p, _, _ in suites), "cargoIgnored": sum(int(i) for _, _, i in suites),
                "cargoSuites": len(suites), "expectedCompilerErrors": len(errors)}
    if kind == "direct":
        lessons = lesson_counts(re.findall(r"^(m\d\d-l\d\d): (\d+) Rust fences verified in both languages$", output, re.M))
        compiled, rejected, panics, assertions = summary(
            r"^Verified (\d+) compiling/executing examples and (\d+) intentional rustc failures; (\d+) runtime panics; (\d+) failed assertions\.$", output)
        require(sum(lessons.values()) == compiled + rejected and panics + assertions <= compiled, "direct totals disagree")
        return {"lessons": lessons, "compiled": compiled, "expectedCompileRejections": rejected,
                "expectedRuntimePanics": panics, "expectedFailedAssertions": assertions}
    require(kind == "contextual", "unknown verifier")
    matches = re.findall(r"^(m\d\d-l\d\d): (\d+) bilingual Rust fences checked$", output, re.M)
    matches += [(key, "0") for key in re.findall(
        r"^(m\d\d-l\d\d): no inline Rust fence; linked project/other syntax reviewed separately$", output, re.M)]
    lessons = lesson_counts(matches)
    count, total, compiled, failures, placeholders, zero = summary(
        r"^Remaining (\d+) lessons audited; (\d+) inline Rust fences: (\d+) compiling/running, (\d+) intentionally rejected or unfinished, (\d+) vacuous student test; (\d+) lessons without inline Rust\.$", output)
    require(len(lessons) == count and sum(lessons.values()) == total == compiled + failures + placeholders
            and sum(v == 0 for v in lessons.values()) == zero, "contextual totals disagree")
    for strategy in ("unwind", "abort"):
        require(output.count("M09 panic=" + strategy + ": verified hook, Drop, capture and exit boundary") == 1,
                "missing panic strategy: " + strategy)
    return {"lessons": lessons, "compiledOrSignature": compiled, "expectedRejectedOrUnfinished": failures,
            "vacuousPlaceholders": placeholders, "zeroFenceLessons": zero, "panicStrategies": ["unwind", "abort"]}


def run_verifier(kind, directory):
    path = directory / (kind + ".json")
    path.unlink(missing_ok=True)
    result = subprocess.run(COMMANDS[kind], cwd=ROOT, text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    print(result.stdout, end="")
    require(result.returncode == 0, "verifier failed: " + kind)
    write(path, {"schemaVersion": 1, "commit": commit(), "verifier": kind,
                 "status": "passed", "metrics": parse_result(kind, result.stdout)})


def combine(data, reports):
    for kind in COMMANDS:
        report = reports[kind]
        require(report["schemaVersion"] == 1 and report["commit"] == data["commit"]
                and report["verifier"] == kind and report["status"] == "passed", "invalid receipt: " + kind)
    direct = reports["direct"]["metrics"]["lessons"]
    contextual = reports["contextual"]["metrics"]["lessons"]
    ids = {row["lessonId"] for row in data["lessons"]}
    require(not set(direct) & set(contextual) and set(direct) | set(contextual) == ids, "actual audit partition mismatch")
    for row in data["lessons"]:
        key = row["lessonId"]
        row["fenceAudit"] = {"mode": "direct" if key in direct else "contextual",
                             "fences": (direct if key in direct else contextual)[key]}
    data["kind"] = "verified-inventory"
    data["runtime"] = {kind: report["metrics"] for kind, report in reports.items()}
    data["counts"]["inlineRustFences"] = sum(direct.values()) + sum(contextual.values())
    return data


def markdown(data):
    lines = ["# Curriculum audit / 教材审计", "", "Commit: " + data["commit"], "", "Mode: " + data["kind"],
             "", "| Metric | Count |", "| --- | ---: |"]
    lines += [f"| {key} | {value} |" for key, value in data["counts"].items()]
    if "runtime" in data:
        lines += ["", "## Observed results", "", "| Verifier | Metric | Count |", "| --- | --- | ---: |"]
        for kind, metrics in data["runtime"].items():
            for key, value in metrics.items():
                if isinstance(value, int):
                    lines.append(f"| {kind} | {key} | {value} |")
    lines += ["", "## Lesson coverage", "", "| Lesson | Kind | Detail | Source | Fence audit |", "| --- | --- | --- | --- | --- |"]
    for row in data["lessons"]:
        fence = row.get("fenceAudit")
        status = f"{fence['mode']}: {fence['fences']}" if fence else "not run"
        lines.append(f"| {row['lessonId']} | {row['kind']} | {row['detailLevel']} | {Path(row['companionSource']).name} | {status} |")
    lines += ["", "## Topic index (partial)", "", "| Topic | Lesson | Depth | Chinese heading | English heading |",
              "| --- | --- | --- | --- | --- |"]
    for row in data["lessons"]:
        for topic in row["topics"]:
            lines.append(f"| {topic['id']} | {row['lessonId']} | {topic['depth']} | {topic['headings']['zh']} | {topic['headings']['en']} |")
    lines += ["", "Inventory is not mastery. Depth is editorial. Companion links do not establish independent per-topic tests. Expected failures, placeholders, signatures and zero fences are not runnable successes.", ""]
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mode", choices=["inventory", "report", *COMMANDS])
    parser.add_argument("--directory", type=Path, default=Path(os.environ.get("CURRICULUM_REPORT_DIR", "artifacts/curriculum-report")))
    args = parser.parse_args()
    directory = args.directory
    if args.mode in COMMANDS:
        run_verifier(args.mode, directory)
        return
    data = inventory()
    if args.mode == "report":
        data = combine(data, {kind: read(directory / (kind + ".json")) for kind in COMMANDS})
    name = "coverage" if args.mode == "report" else "inventory"
    write(directory / (name + ".json"), data)
    report = markdown(data)
    (directory / (name + ".md")).write_text(report, encoding="utf8")
    print(report)
    if args.mode == "report" and os.environ.get("GITHUB_STEP_SUMMARY"):
        with Path(os.environ["GITHUB_STEP_SUMMARY"]).open("a", encoding="utf8") as file:
            file.write(report)


if __name__ == "__main__":
    main()
