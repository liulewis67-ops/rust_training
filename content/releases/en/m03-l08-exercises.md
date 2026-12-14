# M03-L08 Exercises: Pattern matching control flow, guards and exhaustiveness

## Exercise 1: Predict

Predict a failed guard, broad arm priority and let-chain short circuiting.

## Exercise 2: Implement

Use if let, let-else and while let chains on Option<i32>; assert zero, positive, negative and None cases.

## Exercise 3: Boundaries

Omit the unguarded coverage arm to observe E0004, then restore coverage.

## Reference answers

The first matching arm with a successful guard runs. Let-else failure must diverge; a failed let-chain operand prevents later evaluation.

## Self-check list

- Predict first and retain both positive assertions and compiler diagnostics.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m03.rs)
