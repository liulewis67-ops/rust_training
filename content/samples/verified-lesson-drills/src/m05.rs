//! M05-L02 — the last use of an element borrow precedes vector mutation.

pub fn append_after_read(queue: &mut Vec<String>, next: String) -> (usize, usize) {
    assert!(!queue.is_empty(), "the caller must provide a nonempty queue");
    let first = &queue[0];
    let first_byte_count = first.len(); // Last use: the shared borrow ends here.
    queue.push(next); // Now the mutable borrow is exclusive.
    (first_byte_count, queue.len())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn reborrow_parent_recovers_after_child_use() {
        fn increment(value: &mut i32) {
            *value += 1;
        }
        let mut value = 0;
        let parent = &mut value;
        increment(parent);
        increment(parent);
        let child = &mut *parent;
        *child += 1;
        let view = &*parent;
        assert_eq!(*view, 3);
        *parent += 1;
        assert_eq!(value, 4);
    }

    #[test]
    fn reborrow_two_phase_method_call_reads_before_activation() {
        let mut values = vec![10_usize, 20];
        values.push(values.len());
        assert_eq!(values, [10, 20, 2]);
    }

    #[test]
    fn disjoint_slice_boundaries_and_patterns() {
        let mut values = [1, 2, 3, 4];
        let (left, right) = values.split_at_mut(2);
        left[0] += 10;
        right[0] += 20;
        assert_eq!(values, [11, 2, 23, 4]);
        let (empty, all) = values.split_at_mut(0);
        assert!(empty.is_empty());
        assert_eq!(all.len(), 4);
        let len = values.len();
        let (all, empty) = values.split_at_mut(len);
        assert_eq!(all.len(), 4);
        assert!(empty.is_empty());
        assert!(values.split_at_mut_checked(len + 1).is_none());
        let [first, .., last] = &mut values;
        *first += 1;
        *last += 1;
        assert_eq!(values, [12, 2, 23, 5]);
        let mut empty: [i32; 0] = [];
        assert!(empty.split_at_mut_checked(0).is_some());
        assert!(empty.split_at_mut_checked(1).is_none());
    }

    #[test]
    fn disjoint_move_borrow_and_replacement() {
        struct Record {
            title: String,
            body: String,
        }
        let record = Record {
            title: "title".into(),
            body: "body".into(),
        };
        let Record { title, ref body } = record;
        assert_eq!(title, "title");
        assert_eq!(body, "body");
        assert_eq!(record.body, "body");
        let mut text = String::from("old");
        let reference = &mut text;
        let old = std::mem::replace(reference, String::from("new"));
        assert_eq!(old, "old");
        assert_eq!(reference, "new");
        let new = std::mem::take(reference);
        assert_eq!(new, "new");
        assert!(text.is_empty());
    }

    #[test]
    fn a_read_then_push_keeps_the_queue_usable() {
        let mut queue = vec![String::from("one")];
        assert_eq!(append_after_read(&mut queue, "two".into()), (3, 2));
        assert_eq!(queue, ["one", "two"]);
    }

    #[test]
    fn utf8_lengths_still_count_bytes() {
        let mut queue = vec![String::from("中")];
        assert_eq!(append_after_read(&mut queue, "next".into()), (3, 2));
    }
}
