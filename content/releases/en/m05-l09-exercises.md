# M05-L09 Exercises: String and slice APIs, encoding and boundaries

## Exercise 1: Predict

Predict byte length, scalar count and scalar start offsets of "a中é". Compare length and equality of "é" and "e\u{301}".

## Exercise 2: Implement

Implement `fn pair(input: &str) -> Option<(&str, &str)>` splitting trimmed text at its first colon. Test "a:b:c", ":", "" and "abc".

## Exercise 3: Boundaries

Check get(6..6), get(7..7), get(2..4) and get(4..1) on "a中é". Compare from_utf8, String::from_utf8 and from_utf8_lossy on invalid UTF-8; explain when losing original bytes is acceptable.

## Reference answers

"a中é" has six bytes and three scalars starting at 0, 1 and 4. Precomposed é has two bytes and one scalar; the combining form has three bytes and two scalars, and they are not automatically equal. pair can return input.trim().split_once(':'): Some(("a","b:c")), Some(("","")), None, None. The empty range at the end is valid; the other three ranges are not. Strict UTF-8 validation fails and lossy conversion uses replacement characters.

## Self-check list

- Distinguish borrowed returns from owned allocation.
- Keep separate assertions for range and encoding failures.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m05_utf8.rs)
