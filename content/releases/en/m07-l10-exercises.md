# M07-L10 Exercises: Static dispatch, impl Trait and lifetime capture

## Exercise 1: Predict

Compare fn f(a: impl Display, b: impl Display) with a shared T.

## Exercise 2: Implement

Return impl Display, then use use<> for a usize result independent of input borrowing.

## Exercise 3: Boundaries

Return two concrete types or drop input captured by default in Edition 2024; observe E0308 and E0597.

## Reference answers

The APIT parameters are independent, shared T requires one type. RPIT needs a single hidden type; use<> can exclude unnecessary capture but cannot hide a real borrow.

## Self-check list

- Record successful behavior and expected compilation failures separately.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07_dispatch.rs)
