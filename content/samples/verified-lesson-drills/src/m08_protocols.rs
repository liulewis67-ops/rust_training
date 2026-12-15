//! M08-L09/L10: capture precision, callable representations and iterator state.
pub fn prefixer<'a>(prefix: &'a str) -> impl Fn(&str) -> String + 'a {
    move |word| format!("{prefix}{word}")
}

pub struct Countdown {
    pub remaining: u32,
}

impl Iterator for Countdown {
    type Item = u32;

    fn next(&mut self) -> Option<Self::Item> {
        if self.remaining == 0 {
            return None;
        }
        let current = self.remaining;
        self.remaining -= 1;
        Some(current)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn disjoint_field_capture_keeps_unused_field_available() {
        let pair = (String::from("red"), String::from("blue"));
        let length = move || pair.0.len();
        assert_eq!(pair.1, "blue");
        assert_eq!((length(), length()), (3, 3));
    }

    #[test]
    fn returned_closure_borrows_callers_text() {
        let prefix = String::from("rust:");
        let format = prefixer(&prefix);
        assert_eq!(format("path"), "rust:path");
        assert_eq!(format("book"), "rust:book");
        assert_eq!(prefix, "rust:");
    }

    #[test]
    fn callable_representations_support_different_types() {
        let increment: fn(i32) -> i32 = |n| n + 1;
        let delta = 2;
        let add = |n| n + delta;
        let callbacks: [&dyn Fn(i32) -> i32; 2] = [&add, &|n| n * 2];
        assert_eq!(increment(4), 5);
        assert_eq!(callbacks[0](4), 6);
        assert_eq!(callbacks[1](4), 8);
    }

    #[test]
    fn countdown_consumes_remaining_state_and_handles_empty() {
        let mut countdown = Countdown { remaining: 3 };
        assert_eq!(countdown.next(), Some(3));
        assert_eq!(countdown.collect::<Vec<_>>(), [2, 1]);
        assert_eq!(Countdown { remaining: 0 }.next(), None);
    }

    #[test]
    fn fuse_prevents_resumption_after_none() {
        fn alternating() -> impl Iterator<Item = u32> {
            let mut state = 0;
            std::iter::from_fn(move || {
                state += 1;
                match state {
                    1 => Some(10),
                    2 => None,
                    3 => Some(20),
                    _ => None,
                }
            })
        }
        let mut raw = alternating();
        assert_eq!((raw.next(), raw.next(), raw.next()), (Some(10), None, Some(20)));
        let mut fused = alternating().fuse();
        assert_eq!((fused.next(), fused.next(), fused.next()), (Some(10), None, None));
    }

    #[test]
    fn double_ended_iterator_and_by_ref_share_remaining_state() {
        let mut values = [10, 20, 30, 40].into_iter();
        assert_eq!(values.size_hint(), (4, Some(4)));
        assert_eq!(values.next_back(), Some(40));
        assert_eq!(values.by_ref().take(1).collect::<Vec<_>>(), [10]);
        assert_eq!(values.len(), 2);
        assert_eq!(values.collect::<Vec<_>>(), [20, 30]);
    }
}
