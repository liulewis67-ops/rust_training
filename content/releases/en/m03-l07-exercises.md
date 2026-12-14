# M03-L07 Exercises: Pattern syntax, destructuring and bindings

## Exercise 1: Predict

Classify tuple, Some and first/last slice patterns by refutability.

## Exercise 2: Implement

Destructure named fields and remaining array elements; use n @ 0..=9 and alternatives with identical bindings.

## Exercise 3: Boundaries

Try ordinary let Some and Edition 2024 let [ref name] = &values; record rejection reasons.

## Reference answers

Pair destructuring is irrefutable; Some and the first/last slice pattern are refutable. Ordinary let fails with E0005; use let [name] = &values after implicit reference matching.

## Self-check list

- Predict first and retain both positive assertions and compiler diagnostics.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m03.rs)
