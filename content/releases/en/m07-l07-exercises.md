# M07-L07 Exercises: Generic parameters, const generics and Sized

## Exercise 1: Predict

Determine whether Buffer<u8, 3> and Buffer<u8, 4> are the same type; explain ?Sized.

## Exercise 2: Implement

Implement a const-length container with conditional copied access; test N=0 and String.

## Exercise 3: Boundaries

Pass a mismatched array length and try generic N+1; record stable Rust diagnostics.

## Reference answers

The lengths define different types. ?Sized relaxes the default, not excludes Sized. Empty first returns None; generic type-level arithmetic is restricted.

## Self-check list

- Record passing behavior and expected compilation failures separately.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07_generics.rs)
