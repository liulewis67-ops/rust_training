# M07-L16 Exercises: Owning Conversions: ToOwned, Clone and Cow

## Exercise 1: Predict

How do Self and return types differ between `Clone::clone(&view)` and `ToOwned::to_owned(view)`?

## Exercise 2: Implement

Implement a function producing Owned only when ASCII spaces occur; test the borrowed path and to_mut/into_owned.

## Exercise 3: Boundaries

Verify empty text, Unicode and escaping local borrows; explain why outer ownership does not make internal references 'static.

## Reference answers

Clone with Self = &str returns &str; ToOwned with Self = str returns String. to_mut converts to Owned if needed; into_owned moves Owned or converts Borrowed.

## Self-check list

- Verify the stated relations and boundaries rather than only successful compilation.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07_value_traits.rs)
