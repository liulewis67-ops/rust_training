//! M07-L01: a generic function needs the minimum capability it uses.
pub fn greater<T: PartialOrd>(left: T, right: T) -> T {
    if left >= right { left } else { right }
}
pub fn named_pair<T: std::fmt::Display>(left: T, right: T) -> String {
    format!("{left} / {right}")
}
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn const_length_and_conditional_copy_access() {
        struct Buffer<T, const N: usize>([T; N]);
        impl<T, const N: usize> Buffer<T, N> {
            fn as_slice(&self) -> &[T] {
                &self.0
            }
        }
        impl<T: Copy, const N: usize> Buffer<T, N> {
            fn first(&self) -> Option<T> {
                self.0.first().copied()
            }
        }
        assert_eq!(Buffer([1, 2, 3]).first(), Some(1));
        assert_eq!(Buffer::<u8, 0>([]).first(), None);
        let text = Buffer([String::from("rust")]);
        assert_eq!(text.as_slice()[0], "rust");
    }

    #[test]
    fn relaxed_sized_bound_accepts_str_and_numbers() {
        fn describe<T: std::fmt::Display + ?Sized>(value: &T) -> String {
            format!("{value}")
        }
        assert_eq!(describe("rust"), "rust");
        assert_eq!(describe(&42), "42");
    }
    #[test]
    fn ordering_bound_supports_multiple_concrete_types() {
        assert_eq!(greater(7_i32, 4), 7);
        assert_eq!(greater("aaa", "bbb"), "bbb");
        assert_eq!(greater("equal", "equal"), "equal");
    }
    #[test]
    fn display_bound_is_only_required_where_formatting_is_used() {
        assert_eq!(named_pair(3, 4), "3 / 4");
        assert_eq!(named_pair("a", "b"), "a / b");
    }
}
