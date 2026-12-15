//! M07-L17: default construction and formatting contracts.
use std::fmt;

#[derive(Debug, Default, PartialEq, Eq)]
pub enum Mode {
    #[default]
    Automatic,
    Manual,
}

pub struct Slot<T> {
    pub value: Option<T>,
}
impl<T> Default for Slot<T> {
    fn default() -> Self {
        Self { value: None }
    }
}

pub struct Point {
    pub x: i32,
    pub y: i32,
}
impl fmt::Display for Point {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "({}, {})", self.x, self.y)
    }
}

pub struct Credential {
    secret: String,
}
impl Credential {
    pub fn new(secret: String) -> Self {
        Self { secret }
    }
    pub fn secret(&self) -> &str {
        &self.secret
    }
}
impl fmt::Debug for Credential {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.debug_struct("Credential")
            .field("secret", &"[REDACTED]")
            .finish()
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn enum_default_is_designated_variant() {
        assert_eq!(Mode::default(), Mode::Automatic);
        assert_ne!(Mode::default(), Mode::Manual);
    }

    #[test]
    fn generic_default_does_not_require_element_default() {
        struct NoDefault;
        let mut slot: Slot<NoDefault> = Slot::default();
        assert!(slot.value.is_none());
        slot.value = Some(NoDefault);
        let old = std::mem::take(&mut slot);
        assert!(old.value.is_some());
        assert!(slot.value.is_none());
    }

    #[test]
    fn display_supplies_to_string_and_write() {
        use std::fmt::Write;
        let point = Point { x: 2, y: -3 };
        assert_eq!(point.to_string(), "(2, -3)");
        let mut output = String::new();
        write!(&mut output, "{point}").unwrap();
        assert_eq!(output, "(2, -3)");
    }

    #[test]
    fn debug_redacts_secret_in_both_modes() {
        let credential = Credential::new("private-token".into());
        for output in [format!("{credential:?}"), format!("{credential:#?}")] {
            assert!(output.contains("[REDACTED]"));
            assert!(!output.contains(credential.secret()));
        }
    }
}
