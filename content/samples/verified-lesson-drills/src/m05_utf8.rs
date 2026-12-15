//! M05-L03: byte indices are not Unicode scalar indices.
pub fn first_token(text: &str) -> &str {
    text.split_whitespace().next().unwrap_or("")
}
pub fn byte_prefix(text: &str, end_byte: usize) -> &str {
    &text[..end_byte]
}
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn text_capacity_is_not_length() {
        let mut text = String::with_capacity(16);
        assert!(text.capacity() >= 16);
        assert_eq!(text.len(), 0);
        text.push('你');
        text.push_str("好");
        assert_eq!(text.len(), 6);
        text.clear();
        assert!(text.is_empty());
        assert!(text.capacity() >= 16);
    }

    #[test]
    fn text_ranges_and_scalar_offsets_are_distinct() {
        let text = "a中é";
        assert_eq!(text.char_indices().collect::<Vec<_>>(),
            [(0, 'a'), (1, '中'), (4, 'é')]);
        assert_eq!(text.get(1..4), Some("中"));
        assert_eq!(text.get(2..4), None);
        assert_eq!(text.get(6..6), Some(""));
        assert_eq!(text.get(7..7), None);
        assert_eq!(text.get(4..1), None);
        assert!(!text.is_char_boundary(2));
        assert_eq!("e\u{301}".chars().count(), 2);
        assert_ne!("e\u{301}", "é");
    }

    #[test]
    fn text_queries_edits_and_encoding_have_distinct_contracts() {
        fn pair(input: &str) -> Option<(&str, &str)> {
            input.trim().split_once(':')
        }
        assert_eq!(pair("  a:b:c "), Some(("a", "b:c")));
        assert_eq!(pair(":"), Some(("", "")));
        assert_eq!(pair(""), None);
        assert_eq!(pair("abc"), None);
        assert_eq!("你好".find('好'), Some(3));
        let mut text = String::from("a中b");
        text.insert(1, '你');
        assert_eq!(text.remove(4), '中');
        assert_eq!(text.pop(), Some('b'));
        text.truncate(1);
        assert_eq!(text, "a");
        fn validate(bytes: &[u8]) -> bool {
            std::str::from_utf8(bytes).is_ok()
        }
        assert!(!validate(&[0xff]));
        assert_eq!(String::from_utf8(vec![0xff]).unwrap_err().into_bytes(), [0xff]);
        assert_eq!(String::from_utf8_lossy(&[0xff]), "\u{fffd}");
    }

    #[test]
    #[should_panic]
    fn text_truncate_rejects_non_character_boundary() {
        let mut text = String::from("你好");
        text.truncate(1);
    }
    #[test]
    fn zero_copy_tokens_support_unicode_whitespace() {
        assert_eq!(first_token("中文\u{3000}Rust"), "中文");
        assert_eq!(first_token("alpha\u{2009}beta"), "alpha");
        assert_eq!(first_token(""), "");
    }
    #[test]
    fn byte_length_and_character_count_are_different() {
        assert_eq!("你好".len(), 6);
        assert_eq!("你好".chars().count(), 2);
        assert_eq!("你好".get(..3), Some("你"));
        assert_eq!("你好".get(..1), None);
    }
    #[test]
    #[should_panic(expected = "is not a char boundary")]
    fn invalid_utf8_byte_boundary_panics_when_indexed() {
        let _ = byte_prefix("你好", 1);
    }
}
