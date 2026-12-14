# M02-L09 Exercises: Function signatures, parameters, returns and calls

## Exercise 1: Predict

Explain the return-type difference between `fn f() { 1; }` and `fn f() -> i32 { 1 }`. Does a nested block tail mean the function exits early?

## Exercise 2: Implement

Write `checked_total(price: u32, quantity: u32) -> Option<u32>` using an early return for zero quantity and checked_mul otherwise. Assert zero, 250×3 and u32::MAX×2.

## Exercise 3: Boundaries

Assign a function to an explicitly typed `fn(i32) -> i32` pointer and observe E0308 for a wrong argument type. Explain why recursion cannot rely on tail-call optimization.

## Reference answers

The first function returns (), the second i32. A nested block tail can be part of an outer expression without exiting the function. Exercise 2 yields Some(0), Some(750) and None: use checked_mul rather than as or default wrapping. Match parameter and pointer signatures; recursion requires a terminating condition and depth bounds.

## Self-check list

- Predict before execution and verify type errors separately from numeric behavior.
- Do not substitute successful compilation for boundary assertions.

## Sources

- [Verified executable evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m02.rs)
