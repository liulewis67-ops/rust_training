# M07-L09 Exercises: Trait implementations, coherence and orphan rules

## Exercise 1: Predict

Classify local trait/foreign type, foreign trait/local type and foreign trait/foreign type relationships.

## Exercise 2: Implement

Define a local trait with Display as supertrait and a default method; implement it for a local wrapper.

## Exercise 3: Boundaries

Add a blanket impl and overlapping u32 impl; record E0119 and explain uncovered parameters in E0210.

## Reference answers

The first two are usually allowed, the third usually rejected; also check overlap and full orphan rules. Defaults do not generate supertrait implementations; source order does not resolve overlap.

## Self-check list

- Record successful behavior and expected compilation failures separately.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07.rs)
