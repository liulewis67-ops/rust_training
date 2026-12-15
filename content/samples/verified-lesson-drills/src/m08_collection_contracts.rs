//! M08-L07/L08: sequence, map and set contracts.
#[cfg(test)]
mod tests {
    use std::collections::{BTreeMap, BTreeSet, HashMap, HashSet, VecDeque};

    #[test]
    fn l07_capacity_is_not_length_and_clear_preserves_capacity() {
        let mut values = Vec::with_capacity(3);
        assert!(values.capacity() >= 3);
        assert!(values.is_empty());
        values.extend([10, 20, 30]);
        values.reserve(8);
        assert!(values.capacity() >= values.len() + 8);
        let capacity = values.capacity();
        values.clear();
        assert_eq!(values.capacity(), capacity);
        assert!(values.is_empty());
        let units = vec![(); 4];
        assert_eq!(units.len(), 4);
        assert_eq!(units.capacity(), usize::MAX);
    }

    #[test]
    fn l07_removal_and_order_contracts() {
        let mut values = vec![10, 20, 30, 40];
        assert_eq!(values.remove(1), 20);
        assert_eq!(values, [10, 30, 40]);
        values.insert(1, 25);
        assert_eq!(values.swap_remove(1), 25);
        assert_eq!(values, [10, 40, 30]);
        assert_eq!(values.pop(), Some(30));
        assert_eq!(values.get(2), None);
        assert_eq!(Vec::<u32>::new().pop(), None);
    }

    #[test]
    fn l07_capacity_overflow_preserves_content() {
        let mut values = vec![1_u8, 2];
        let capacity = values.capacity();
        assert!(values.try_reserve(usize::MAX).is_err());
        assert_eq!(values, [1, 2]);
        assert_eq!(values.capacity(), capacity);
    }

    #[test]
    fn l07_deque_logical_order_across_end_operations() {
        let mut queue = VecDeque::with_capacity(4);
        queue.extend([10, 20, 30]);
        assert_eq!(queue.pop_front(), Some(10));
        queue.push_back(40);
        queue.push_front(5);
        let (a, b) = queue.as_slices();
        assert_eq!(a.len() + b.len(), 4);
        assert!(a.iter().chain(b).copied().eq([5, 20, 30, 40]));
        assert_eq!(queue.make_contiguous(), &[5, 20, 30, 40]);
        assert_eq!(queue.pop_back(), Some(40));
        assert_eq!(queue.front(), Some(&5));
    }

    #[test]
    fn l08_borrowed_lookup_and_owned_extraction() {
        let mut map = HashMap::new();
        assert_eq!(map.insert(String::from("rust"), 1), None);
        *map.get_mut("rust").unwrap() += 1;
        assert_eq!(map.insert(String::from("rust"), 5), Some(2));
        let (key, value) = map.get_key_value("rust").unwrap();
        assert_eq!((key.as_str(), *value), ("rust", 5));
        assert_eq!(map.remove_entry("rust"), Some((String::from("rust"), 5)));
        assert_eq!(map.remove("rust"), None);
        assert!(map.is_empty());
    }

    #[test]
    fn l08_entry_initializes_only_when_vacant() {
        let mut map = HashMap::from([(String::from("rust"), 1)]);
        let mut calls = 0;
        map.entry("rust".into()).or_insert_with(|| {
            calls += 1;
            99
        });
        assert_eq!(calls, 0);
        map.entry("go".into()).or_insert_with(|| {
            calls += 1;
            99
        });
        assert_eq!(calls, 1);
        map.entry("rust".into()).and_modify(|v| *v += 1).or_insert(1);
        assert_eq!(map.get("rust"), Some(&2));
        assert_eq!(map.get("go"), Some(&99));
    }

    #[test]
    fn l08_ordered_map_range_and_membership() {
        let map = BTreeMap::from([(3, "c"), (1, "a"), (2, "b")]);
        assert_eq!(map.first_key_value(), Some((&1, &"a")));
        assert_eq!(map.last_key_value(), Some((&3, &"c")));
        let mut range = map.range(2..=3);
        assert_eq!(range.next(), Some((&2, &"b")));
        assert_eq!(range.next(), Some((&3, &"c")));
        assert_eq!(range.next(), None);
        let empty: BTreeMap<u32, u32> = BTreeMap::new();
        assert_eq!(empty.range(1..=2).next(), None);
    }

    #[test]
    fn l08_set_membership_and_ordered_intersection() {
        let mut unique = HashSet::new();
        assert!(unique.insert(String::from("你好")));
        assert!(!unique.insert(String::from("你好")));
        assert!(unique.contains("你好"));
        assert_eq!(unique.take("你好"), Some(String::from("你好")));
        assert!(!unique.contains("你好"));
        let a = BTreeSet::from([3, 1, 2]);
        let b = BTreeSet::from([2, 3, 4]);
        let result: Vec<_> = a.intersection(&b).copied().collect();
        assert_eq!(result, [2, 3]);
    }
}
