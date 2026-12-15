# M08-L11 Exercises: Iterator Adapter Composition, Short-circuiting and Fallible Iteration

## Exercise 1: Predict

After take_while on [1, 2, 0, 3], read upstream again and explain why it yields 3 rather than 0.

## Exercise 2: Implement

Implement filter_map ignoring malformed text and Result collect returning the first parse error; record visits.

## Exercise 3: Boundaries

Use try_fold for checked summation of nonnegative i32 values. Test empty input, negative values and overflow; read the remaining items after failure.

## Reference answers

take_while already read its failing item. Result collect stops at the first Err without undoing side effects. try_fold consumes the failing item and returns a successful initial value on empty input. checked_add explicitly maps overflow to failure.

## Self-check list

- Distinguish failure, absence, discarding and remaining state.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m08_adapters.rs)
