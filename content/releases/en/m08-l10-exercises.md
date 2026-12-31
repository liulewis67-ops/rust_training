# Practice: Iterator Implementations, State Progression and Exhaustion

## Practice 1: Predict

Can next return Some after None? How does size_hint differ from len?

## Practice 2: Implement

Implement a countdown from 3 to 1; verify remaining state with next, by_ref, take and collect.

## Practice 3: Boundaries

Test zero items, nonfused iteration, alternating ends and E0382 after consumption.

## Reference answers

A general iterator may resume Some; fuse guarantees continued None. size_hint gives bounds; ExactSizeIterator::len gives the exact remaining length. by_ref retains the underlying iterator without resetting its state.

## Self-check list

- Explain the receiver, lifetime and observable behavior; distinguish compilation from runtime assertions.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m08_protocols.rs)
