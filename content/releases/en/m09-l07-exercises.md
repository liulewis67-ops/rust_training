# M09-L07 Exercises: Option and Result composition

## Exercise 1: Predict

Predict transpose for None, Some(Ok(5)) and Some(Err("bad")).

## Exercise 2: Implement

Parse optional numeric text into Result<Option<u32>, ParseIntError>, retaining malformed-input causes.

## Exercise 3: Boundaries

Count fallback construction with Cell, comparing unwrap_or and unwrap_or_else; then preserve String ownership with as_ref.

## Reference answers

The results are Ok(None), Ok(Some(5)) and Err("bad"). Use raw.map(str::parse::<u32>).transpose(). The unwrap_or argument is always evaluated; unwrap_or_else runs its closure body only on None. as_ref produces Option<&String> without consuming the owner.

## Self-check list

- Distinguish absence, failure, information loss and recovery.

## Sources

- [Option](https://doc.rust-lang.org/std/option/enum.Option.html)
- [Result](https://doc.rust-lang.org/std/result/enum.Result.html)
- [Executable contracts](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m09_composition.rs)
