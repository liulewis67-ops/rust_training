# M07-L08 Exercises: Associated types, constants and generic associated types

## Exercise 1: Predict

Compare implementation relationships for Convert<T> and a trait with associated Output.

## Exercise 2: Implement

Define an associated constant and type; implement a GAT returning a borrowed view.

## Exercise 3: Boundaries

Omit the required Self: 'a bound or keep the first lend borrow active across a second call.

## Reference answers

Generic trait arguments participate in implementation selection; associated types are selected by the full implementation. Each lending view follows its borrow, excluding overlapping exclusive accesses.

## Self-check list

- Record passing behavior and expected compilation failures separately.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07.rs)
