//! M08-L11: adapter output contracts and short-circuiting.
pub fn checked_total<I: Iterator<Item = i32>>(values: &mut I) -> Result<i32, &'static str> {
    values.try_fold(0, |sum: i32, value| {
        if value < 0 {
            Err("negative")
        } else {
            sum.checked_add(value).ok_or("overflow")
        }
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn discarded_errors_and_preserved_errors_are_different_policies() {
        let input = ["12", "bad", "8"];
        let skipped: Vec<_> = input.into_iter().filter_map(|s| s.parse::<u32>().ok()).collect();
        assert_eq!(skipped, [12, 8]);
        let mut visited = Vec::new();
        let strict: Result<Vec<u32>, _> = input.into_iter().map(|s| {
            visited.push(s);
            s.parse::<u32>()
        }).collect();
        assert!(strict.is_err());
        assert_eq!(visited, ["12", "bad"]);
    }

    #[test]
    fn short_circuiting_consumes_the_deciding_item() {
        let mut values = [1, 2, 0, 3].into_iter();
        assert_eq!(values.by_ref().take_while(|n| *n > 0).collect::<Vec<_>>(), [1, 2]);
        assert_eq!(values.next(), Some(3));
        let mut values = [1, 2, 3, 4].into_iter();
        assert_eq!(values.find(|n| *n % 2 == 0), Some(2));
        assert_eq!(values.next(), Some(3));
    }

    #[test]
    fn fallible_fold_handles_empty_negative_and_overflow() {
        assert_eq!(checked_total(&mut std::iter::empty()), Ok(0));
        assert_eq!(checked_total(&mut [3, 4].into_iter()), Ok(7));
        let mut negative = [3, -1, 8].into_iter();
        assert_eq!(checked_total(&mut negative), Err("negative"));
        assert_eq!(negative.next(), Some(8));
        let mut overflow = [i32::MAX, 1, 4].into_iter();
        assert_eq!(checked_total(&mut overflow), Err("overflow"));
        assert_eq!(overflow.next(), Some(4));
    }

    #[test]
    fn adapter_cardinality_and_empty_short_circuit_contracts() {
        assert_eq!([Some(1), None, Some(3)].into_iter().flatten().collect::<Vec<_>>(), [1, 3]);
        assert_eq!([1, 2, 3].into_iter().zip([10, 20]).collect::<Vec<_>>(), [(1, 10), (2, 20)]);
        assert!(!std::iter::empty::<u32>().any(|n| n > 0));
        assert!(std::iter::empty::<u32>().all(|n| n > 0));
    }
}
