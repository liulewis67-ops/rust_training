# M06-L07 Exercises: Lifetime bounds, outlives and reborrowing

## Exercise 1: Predict

Determine the direction of 'a: 'b and whether it requires a strictly longer lifetime.

## Exercise 2: Implement

Implement a reference-shortening function and a short exclusive reborrow.

## Exercise 3: Boundaries

Remove the necessary bound and record the diagnostic; compare T: 'a with actual destruction.

## Reference answers

'a covers 'b and may be equal. T: 'a does not prevent early destruction. Derived borrows must end before conflicting access resumes.

## Self-check list

- Record successful behavior and expected compiler failures separately.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m06.rs)
