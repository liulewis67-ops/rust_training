# M05-L08 Exercises: Disjoint borrowing, slice splitting and pattern ownership

## Exercise 1: Predict

Compare borrowing two fields and two indices; explain split_at_mut at 0 and len.

## Exercise 2: Implement

Modify both halves through split_at_mut and extract a String using replace.

## Exercise 3: Boundaries

Check empty slices, out-of-range checked splitting and field usability after a mixed move/ref pattern.

## Reference answers

Fields can be proven disjoint; ordinary indexing does not generally prove this. Checked splitting returns None on invalid bounds. Replace preserves initialization; a partially moved whole is unusable.

## Self-check list

- Predict first; retain behavioral assertions and expected compiler failures separately.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m05.rs)
