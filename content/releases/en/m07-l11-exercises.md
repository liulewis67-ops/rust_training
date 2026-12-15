# M07-L11 Exercises: Trait objects, dyn compatibility and upcasting

## Exercise 1: Predict

Classify generic methods, associated constants, ordinary associated types and GATs.

## Exercise 2: Implement

Implement a base and subtrait and upcast borrowed and boxed objects.

## Exercise 3: Boundaries

Remove helper's Self: Sized restriction and record E0038.

## Reference answers

Ordinary associated types can be specified; constants and GATs are incompatible. Excluding the generic helper can preserve compatibility. Upcasting narrows interfaces.

## Self-check list

- Record successful behavior and expected compiler failures separately.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07_dispatch.rs)
