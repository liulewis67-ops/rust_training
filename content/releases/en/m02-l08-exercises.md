# M02-L08 Exercises: Numeric conversions, casts and text parsing

## Exercise 1: Predict

Predict 300u16 as u8, u8::try_from(300u16) and negative conversions.

## Exercise 2: Implement

Write a checked u8-range conversion retaining failures.

## Exercise 3: Boundaries

Test malformed and out-of-range text, NaN, infinity and f32 precision loss.

## Reference answers

as yields 44; TryFrom returns Err. Negative-to-unsigned conversion needs an explicit contract. Preserve syntax and range error distinctions.

## Self-check list

- Predict before execution and record independent success and failure assertions.

## Sources

- [Verified executable evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m02_bindings.rs)
