# M07-L13 Exercises: Borrowed Conversion Contracts: AsRef, AsMut, Borrow and BorrowMut

## Exercise 1: Predict

Why does `AsRef<str>` not guarantee `Borrow<str>`? Who owns a String after passing it by value?

## Exercise 2: Implement

Implement generic text byte counting and first-byte clearing.

## Exercise 3: Boundaries

Test empty arrays, Unicode, missing Borrow implementations and escaping local references. Explain why a case-insensitive key cannot use raw str.

## Reference answers

AsRef/AsMut express views; Borrow/BorrowMut additionally express equivalence. Parameter shape determines moves, and borrowing cannot extend source lifetimes. Test empty input and UTF-8 byte lengths; do not add Borrow unless the identity semantics agree.

## Self-check list

- Predict before running; preserve both behavior assertions and expected compile failures.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07_borrow_traits.rs)
