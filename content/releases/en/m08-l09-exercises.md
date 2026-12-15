# M08-L09 Exercises:Closure Capture Precision, Return Values and Callback Representations

## Exercise 1: Predict

How does move capture of &str differ from String? Are distinct same-signature closures the same type?

## Exercise 2: Implement

Implement a noncapturing function pointer, a borrowed returned impl Fn and borrowed dyn Fn callbacks; verify behavior.

## Exercise 3: Boundaries

Check disjoint field capture, E0373 escaping local borrows and E0308 different anonymous types.

## Reference answers

Precise capture leaves unused fields usable. A moved reference retains its borrow lifetime. Function pointers accept compatible noncapturing closures; distinct anonymous types require an appropriate common representation.

## Self-check list

- Explain the receiver, lifetime and observable behavior; distinguish compilation from runtime assertions.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m08_protocols.rs)
