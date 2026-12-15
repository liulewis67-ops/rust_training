//! M07-L15/L16: value laws and owning conversion contracts.
use std::borrow::Cow;
use std::cmp::Ordering;
use std::hash::{Hash, Hasher};

#[derive(Debug)]
pub struct Key {
    pub id: u64,
    pub label: String,
}
impl PartialEq for Key {
    fn eq(&self, other: &Self) -> bool {
        self.id == other.id
    }
}
impl Eq for Key {}
impl Ord for Key {
    fn cmp(&self, other: &Self) -> Ordering {
        self.id.cmp(&other.id)
    }
}
impl PartialOrd for Key {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}
impl Hash for Key {
    fn hash<H: Hasher>(&self, state: &mut H) {
        self.id.hash(state);
    }
}

pub fn own<B: ToOwned + ?Sized>(input: &B) -> B::Owned {
    input.to_owned()
}
pub fn without_spaces(text: &str) -> Cow<'_, str> {
    if text.contains(' ') {
        Cow::Owned(text.replace(' ', ""))
    } else {
        Cow::Borrowed(text)
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::collections::{BTreeMap, HashMap, hash_map::DefaultHasher};

    fn hash<T: Hash + ?Sized>(value: &T) -> u64 {
        let mut state = DefaultHasher::new();
        value.hash(&mut state);
        state.finish()
    }

    #[test]
    fn l15_identity_laws_and_hash_agreement() {
        let values = [
            Key { id: 1, label: "a".into() },
            Key { id: 1, label: "b".into() },
            Key { id: 2, label: "a".into() },
            Key { id: 3, label: "a".into() },
        ];
        for a in &values {
            assert_eq!(a, a);
            for b in &values {
                assert_eq!(a == b, b == a);
                assert_eq!(a.cmp(b), b.cmp(a).reverse());
                assert_eq!(a.partial_cmp(b), Some(a.cmp(b)));
                assert_eq!(a == b, a.cmp(b) == Ordering::Equal);
                if a == b {
                    assert_eq!(hash(a), hash(b));
                }
                for c in &values {
                    if a == b && b == c {
                        assert_eq!(a, c);
                    }
                    if a < b && b < c {
                        assert!(a < c);
                    }
                }
            }
        }
        assert_ne!(values[0].label, values[1].label);
        assert_eq!(values[0], values[1]);
    }

    #[test]
    fn l15_floats_partial_and_total_comparison() {
        let nan = f64::NAN;
        assert_ne!(nan, nan);
        assert_eq!(nan.partial_cmp(&0.0), None);
        assert_eq!(-0.0_f64, 0.0);
        assert_eq!((-0.0_f64).total_cmp(&0.0), Ordering::Less);
    }

    #[test]
    fn l15_borrowed_lookup_and_cross_representation_hashes() {
        let mut hash_map = HashMap::new();
        let mut tree_map = BTreeMap::new();
        for input in ["", "你好", "Rust"] {
            let owned = input.to_owned();
            assert_eq!(hash(&owned), hash(input));
            hash_map.insert(owned.clone(), 1);
            tree_map.insert(owned, 2);
            assert_eq!(hash_map.get(input), Some(&1));
            assert_eq!(tree_map.get(input), Some(&2));
        }
        assert_eq!(hash_map.get("rust"), None);
        assert_eq!(tree_map.get("rust"), None);
    }

    #[test]
    fn l16_owned_associated_type_survives_source() {
        let result = {
            let source = String::from("你好");
            own(source.as_str())
        };
        assert_eq!(result, "你好");
        let slice: &[u32] = &[1, 2];
        let owned: Vec<u32> = own(slice);
        assert_eq!(owned, [1, 2]);
        let mut target = String::from("before");
        "after".clone_into(&mut target);
        assert_eq!(target, "after");
    }

    #[test]
    fn l16_borrowed_and_owned_paths_preserve_contract() {
        let input = String::from("你好");
        let unchanged = without_spaces(&input);
        assert!(matches!(unchanged, Cow::Borrowed(_)));
        assert_eq!(unchanged.as_ptr(), input.as_ptr());
        assert!(matches!(without_spaces(""), Cow::Borrowed("")));
        assert!(matches!(without_spaces("a b"), Cow::Owned(s) if s == "ab"));
    }

    #[test]
    fn l16_mutation_and_extraction_use_expected_ownership_path() {
        let source = String::from("rust");
        let mut cow: Cow<'_, str> = Cow::Borrowed(&source);
        cow.to_mut().push('!');
        assert!(matches!(&cow, Cow::Owned(s) if s == "rust!"));
        assert_eq!(source, "rust");
        let moved = String::from("owned");
        let ptr = moved.as_ptr();
        let cow: Cow<'_, str> = Cow::Owned(moved);
        let extracted = cow.into_owned();
        assert_eq!(extracted.as_ptr(), ptr);
        assert_eq!(extracted, "owned");
        let copied = Cow::Borrowed(source.as_str()).into_owned();
        drop(source);
        assert_eq!(copied, "rust");
    }
}
