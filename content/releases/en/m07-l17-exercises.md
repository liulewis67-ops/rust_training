# M07-L17 Exercises: Common Trait Contracts: Default, Debug, Display and ToString

## Exercise 1: Predict

Decide whether a nonzero identifier should have Default; why does Debug not imply Display?

## Exercise 2: Implement

Implement Default for a generic empty slot without unnecessary bounds, and define Display with an explicit text contract.

## Exercise 3: Boundaries

Test elements without Default, the enum default variant, redaction, and E0277 when a Debug-only type uses {}.

## Reference answers

Do not invent a default without a valid domain meaning. A manual generic Default can construct None without T: Default. Implement Display to obtain ToString; Debug alone is insufficient. Verify redaction by testing presence of a marker and absence of secrets, not exact derived Debug formatting.

## Self-check list

- Distinguish type checking, domain validity and formatting behavior.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m07_formatting.rs)
