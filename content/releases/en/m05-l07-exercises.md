# M05-L07 Exercises: Reborrowing, passing references and two-phase borrows

## Exercise 1: Predict

Classify increment(parent), identity(parent) and identity(&mut *parent) by reference movement.

## Exercise 2: Implement

Perform consecutive reborrows, then derive shared access and mutate after its last read.

## Exercise 3: Boundaries

Create overlapping child borrows and a conflicting read after explicit &mut; capture E0499 and E0502.

## Reference answers

An explicit &mut parameter can reborrow; an inferred by-value parameter may move the reference; &mut *parent explicitly reborrows. Conflicting accesses wait until the child borrow ends.

## Self-check list

- Predict first; retain behavioral assertions and expected compiler failures separately.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m05.rs)
