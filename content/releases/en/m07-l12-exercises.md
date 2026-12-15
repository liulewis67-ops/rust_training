# M07-L12 Exercises: Object lifetimes and higher-ranked trait bounds

## Exercise 1: Predict

Expand default bounds of &'a dyn Text, Box<dyn Text> and &'a Box<dyn Text>.

## Exercise 2: Implement

Return a boxed borrowed view and use for<'a> to inspect local input.

## Exercise 3: Boundaries

Omit the object bound or replace HRTB with an ordinary outer lifetime; record diagnostics.

## Reference answers

A direct reference generally supplies 'a; Box defaults to 'static in type positions, even inside an outer reference. HRTBs hold for every bound lifetime.

## Self-check list

- Record successful behavior and expected compiler failures separately.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07_dispatch.rs)
