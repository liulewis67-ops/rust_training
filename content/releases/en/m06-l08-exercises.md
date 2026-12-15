# M06-L08 Exercises: Lifetime subtyping and variance

## Exercise 1: Predict

Classify &'a T and &'a mut T by variance in lifetime and T.

## Exercise 2: Implement

Define a shared view and use a longer source for a shorter requirement.

## Exercise 3: Boundaries

Try storing a local reference in a static slot, record E0597, then use String.

## Reference answers

Both reference kinds are covariant in their outer lifetime. Shared references are covariant in T; exclusive references are invariant in T. Owned String carries no borrow of local text.

## Self-check list

- Record successful behavior and expected compiler failures separately.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m06.rs)
