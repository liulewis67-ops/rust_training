# Practice: Comparison and Hashing Contracts: PartialEq, Eq, PartialOrd, Ord, Hash

## Practice 1: Predict

Why does f64 not satisfy Ord? Why is a hash collision not an error?

## Practice 2: Implement

Implement id-only identity and test equality, ordering and hashing. Contrast derived field-order sorting.

## Practice 3: Boundaries

Change only cmp's identity projection and detect the violated law; cover NaN, signed zeros and absent keys.

## Reference answers

Ord requires total ordering consistent with Eq/PartialOrd; NaN violates reflexivity. Equal values must hash equally, while unequal values may collide. Use consistent identity fields.

## Self-check list

- Verify the stated relations and boundaries rather than only successful compilation.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07_value_traits.rs)
