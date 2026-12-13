# M02-L07 Exercises: Operators, numeric computation and overflow

## Exercise 1: Predict

Predict the four explicit outcomes of adding one to 255u8; explain the check configuration.

## Exercise 2: Implement

Implement checked and saturating addition and assert 0, 254 and 255.

## Exercise 3: Boundaries

Distinguish checked_shl(8) from lost high bits and verify division by zero and NaN.

## Reference answers

None, 255, 0, (0, true); ordinary arithmetic depends on checks. checked_shl checks the count, and use is_nan for NaN.

## Self-check list

- Predict before execution and record independent success and failure assertions.

## Sources

- [Verified executable evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m02_bindings.rs)
