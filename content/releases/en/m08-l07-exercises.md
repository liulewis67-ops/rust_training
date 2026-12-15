# M08-L07 Exercises: Sequence Collections: Vec Capacity, Ownership and VecDeque

## Exercise 1: Predict

Why does with_capacity(10) not permit indexing at 0? When can swap_remove replace remove?

## Exercise 2: Implement

Verify reserve's additional-capacity contract, clear's capacity behavior and logical deque order.

## Exercise 3: Boundaries

Test empty sequences, capacity overflow, borrowing conflicts even without reallocation, and order preservation during deletion.

## Reference answers

Capacity is not length; reserve targets len + additional and clear does not shrink automatically. remove preserves order and swap_remove does not. Borrow conflicts arise from permissions, not whether reallocation occurs. VecDeque logical order can span two physical slices.

## Self-check list

- Check ownership, order and failure separately; never assert implementation-dependent capacity or hash traversal order.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m08_collection_contracts.rs)
