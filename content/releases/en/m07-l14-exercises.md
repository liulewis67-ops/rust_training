# M07-L14 Exercises: Deref, DerefMut, Coercion and Method Lookup

## Exercise 1: Predict

Derive the types of `let x = &s` and `let x: &str = &s` for a String s; explain selection between same-named wrapper and target methods.

## Exercise 2: Implement

Implement a wrapper with Target = [u8], first providing Deref and then DerefMut, and test mutation.

## Exercise 3: Boundaries

Remove DerefMut and record rejection of writing through *; pass a Deref-only wrapper to an AsRef bound.

## Reference answers

Deref selects one transparent target; DerefMut provides exclusive target access. The * operator, coercion and method lookup are separate mechanisms; none changes source ownership or automatically implements other traits. A typed binding provides a coercion site; the wrapper method can match first. Mutability of a binding alone does not supply DerefMut.

## Self-check list

- Predict before running; preserve both behavior assertions and expected compile failures.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07_borrow_traits.rs)
