//! M09-L07: composition contracts, not only successful parsing.

#[test]
fn transpose_preserves_three_states() {
    let absent: Option<&str> = None;
    let valid = Some("42");
    let invalid = Some("bad");

    let parse = |raw: Option<&str>| raw.map(str::parse::<u32>).transpose();
    assert_eq!(parse(absent), Ok(None));
    assert_eq!(parse(valid), Ok(Some(42)));
    assert!(parse(invalid).is_err());

    let result: Result<Option<u32>, &str> = Err("failed");
    assert_eq!(result.transpose(), Some(Err("failed")));
    assert_eq!(Err::<u32, _>("bad").ok(), None);
}

#[test]
fn fallback_evaluation_and_flat_mapping() {
    use std::cell::Cell;
    let calls = Cell::new(0);
    let fallback = || {
        calls.set(calls.get() + 1);
        7
    };
    assert_eq!(Some(3).unwrap_or(fallback()), 3);
    assert_eq!(calls.get(), 1);
    assert_eq!(Some(3).unwrap_or_else(fallback), 3);
    assert_eq!(calls.get(), 1);
    assert_eq!(None.unwrap_or_else(fallback), 7);
    assert_eq!(calls.get(), 2);

    assert_eq!(Some(3).map(|n| Some(n + 1)), Some(Some(4)));
    assert_eq!(Some(3_u32).and_then(|n| n.checked_add(1_u32)), Some(4));
    let failure: Result<u32, &str> = Err("bad");
    assert_eq!(failure.map(|n| n + 1), Err("bad"));
    assert_eq!(failure.or_else(|_| Ok::<_, &str>(9)), Ok(9));
}

#[test]
fn borrow_and_collect_preserve_contracts() {
    let input = Some(String::from("rust"));
    let length = input.as_ref().map(String::len);
    assert_eq!(length, Some(4));
    assert_eq!(input.as_deref(), Some("rust"));

    let values = [Some(1), None, Some(3)];
    let all: Option<Vec<_>> = values.into_iter().collect();
    assert_eq!(all, None);
    let kept: Vec<_> = values.into_iter().flatten().collect();
    assert_eq!(kept, vec![1, 3]);
}
