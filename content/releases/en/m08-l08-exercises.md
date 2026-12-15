# M08-L08 Exercises: Maps and Sets: Borrowed Lookup, Entry and Ordered Access

## Exercise 1: Predict

Compare ownership in get, insert and remove_entry; why are or_insert and or_insert_with not equivalent?

## Exercise 2: Implement

Implement borrowed lookup and Entry initialization, testing duplicate/missing keys and delayed initialization. Then perform a closed-range BTreeMap query.

## Exercise 3: Boundaries

Check conflict between a live get borrow and insert, duplicate set members, empty sets and ordered intersection; never depend on HashMap iteration order.

## Reference answers

get borrows key and map, returning a borrow from the map; insert takes owned key/value and returns old value; remove_entry transfers stored key/value. or_insert_with initializes only vacant entries. BTreeMap/BTreeSet are ordered; HashMap/HashSet do not guarantee traversal order.

## Self-check list

- Check ownership, order and failure separately; never assert implementation-dependent capacity or hash traversal order.

## Sources

- [Verified evidence](https://github.com/liulewis67-ops/rust_training/blob/main/content/samples/verified-lesson-drills/src/m08_collection_contracts.rs)
