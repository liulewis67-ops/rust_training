//! M07-L13/L14: views, equivalence and dereference.
use std::borrow::{Borrow, BorrowMut};
use std::ops::{Deref, DerefMut};

pub fn text_bytes<T: AsRef<str> + ?Sized>(value: &T) -> usize {
    value.as_ref().len()
}
pub fn clear_first<T: AsMut<[u8]> + ?Sized>(value: &mut T) {
    if let Some(first) = value.as_mut().first_mut() {
        *first = 0;
    }
}
pub fn borrowed_text<T: Borrow<str> + ?Sized>(value: &T) -> &str {
    value.borrow()
}
pub fn increment<T: BorrowMut<u32>>(value: &mut T) {
    *value.borrow_mut() += 1;
}

pub struct Bytes(pub [u8; 2]);
impl Deref for Bytes {
    type Target = [u8];
    fn deref(&self) -> &[u8] {
        &self.0
    }
}
impl DerefMut for Bytes {
    fn deref_mut(&mut self) -> &mut [u8] {
        &mut self.0
    }
}

pub struct Text(pub String);
impl Deref for Text {
    type Target = str;
    fn deref(&self) -> &str {
        &self.0
    }
}
impl Text {
    pub fn len(&self) -> usize {
        self.0.len() + 1
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::collections::hash_map::DefaultHasher;
    use std::hash::{Hash, Hasher};

    fn hash<T: Hash + ?Sized>(value: &T) -> u64 {
        let mut state = DefaultHasher::new();
        value.hash(&mut state);
        state.finish()
    }

    #[test]
    fn l13_shared_view_retains_owner_and_counts_bytes() {
        let value = String::from("你好");
        assert_eq!(text_bytes(&value), 6);
        assert_eq!(text_bytes("rust"), 4);
        assert_eq!(value, "你好");
    }

    #[test]
    fn l13_exclusive_view_handles_empty_and_nonempty() {
        let mut bytes = [7_u8, 8];
        clear_first(&mut bytes);
        assert_eq!(bytes, [0, 8]);
        let mut empty: [u8; 0] = [];
        clear_first(&mut empty);
        assert_eq!(empty.len(), 0);
    }

    #[test]
    fn l13_owned_and_borrowed_text_preserve_equivalence() {
        for input in ["", "Rust", "你好"] {
            let owned = String::from(input);
            assert_eq!(borrowed_text(&owned), input);
            assert_eq!(hash(&owned), hash(input));
            let other = String::from("rust");
            assert_eq!(owned.cmp(&other), input.cmp(other.as_str()));
            assert_eq!(owned == other, input == other.as_str());
        }
        let mut number = 4_u32;
        increment(&mut number);
        assert_eq!(number, 5);
    }

    #[test]
    fn l13_case_insensitive_identity_is_not_raw_text_equivalence() {
        #[derive(Debug)]
        struct AsciiKey(String);
        impl PartialEq for AsciiKey {
            fn eq(&self, other: &Self) -> bool {
                self.0.eq_ignore_ascii_case(&other.0)
            }
        }
        impl Eq for AsciiKey {}
        impl AsRef<str> for AsciiKey {
            fn as_ref(&self) -> &str {
                &self.0
            }
        }
        let a = AsciiKey(String::from("Rust"));
        let b = AsciiKey(String::from("rust"));
        assert_eq!(a, b);
        assert_ne!(a.as_ref(), b.as_ref());
    }

    #[test]
    fn l14_method_lookup_and_coercion_are_distinct() {
        let text = Text(String::from("rust"));
        let view: &str = &text;
        assert_eq!(view, "rust");
        assert_eq!(text.len(), 5);
        assert_eq!(str::len(&text), 4);
    }

    #[test]
    fn l14_mutable_coercion_changes_the_original_target() {
        fn edit(bytes: &mut [u8]) {
            bytes[0] = 9;
        }
        let mut bytes = Bytes([1, 2]);
        edit(&mut bytes);
        assert_eq!(bytes.0, [9, 2]);
    }
}
