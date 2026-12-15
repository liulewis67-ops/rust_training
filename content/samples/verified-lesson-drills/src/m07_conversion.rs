//! M07-L04: newtypes prevent identity confusion and TryFrom rejects invalid values.
#[derive(Debug, PartialEq, Eq)]
pub struct ServicePort(u16);
#[derive(Debug, PartialEq, Eq)]
pub struct InvalidPort(pub u32);
impl TryFrom<u32> for ServicePort {
    type Error = InvalidPort;
    fn try_from(value: u32) -> Result<Self, Self::Error> {
        if (1..=u16::MAX as u32).contains(&value) {
            Ok(Self(value as u16)) // Validated before narrowing.
        } else {
            Err(InvalidPort(value))
        }
    }
}
impl ServicePort {
    pub fn number(&self) -> u16 { self.0 }
}

#[derive(Debug, PartialEq, Eq)]
pub struct AccountId(pub u64);
impl From<u64> for AccountId {
    fn from(value: u64) -> Self {
        Self(value)
    }
}

#[derive(Debug, PartialEq, Eq)]
pub enum PortTextError {
    Parse(std::num::ParseIntError),
    Port(InvalidPort),
}
impl std::str::FromStr for ServicePort {
    type Err = PortTextError;
    fn from_str(s: &str) -> Result<Self, Self::Err> {
        let value = s.parse::<u32>().map_err(PortTextError::Parse)?;
        Self::try_from(value).map_err(PortTextError::Port)
    }
}

#[derive(Debug, PartialEq, Eq)]
pub struct EmptyText;
#[derive(Debug, PartialEq, Eq)]
pub struct NonEmptyView<'a>(pub &'a str);
impl<'a> TryFrom<&'a str> for NonEmptyView<'a> {
    type Error = EmptyText;
    fn try_from(value: &'a str) -> Result<Self, Self::Error> {
        let trimmed = value.trim();
        if trimmed.is_empty() {
            Err(EmptyText)
        } else {
            Ok(Self(trimmed))
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn boundary_ports_are_accepted_or_rejected_with_original_value() {
        assert_eq!(ServicePort::try_from(1).unwrap().number(), 1);
        assert_eq!(ServicePort::try_from(65535).unwrap().number(), 65535);
        assert_eq!(ServicePort::try_from(0), Err(InvalidPort(0)));
        assert_eq!(ServicePort::try_from(65536), Err(InvalidPort(65536)));
    }
    #[test]
    fn unchecked_narrowing_would_silently_corrupt_the_value() {
        assert_eq!(65536_u32 as u16, 0);
        assert!(ServicePort::try_from(65536).is_err());
    }

    #[test]
    fn blanket_into_and_infallible_try_from_follow_from() {
        fn convert<T: Into<AccountId>>(value: T) -> AccountId {
            value.into()
        }
        let direct = AccountId::from(42_u64);
        assert_eq!(convert(42_u64), direct);
        let infallible: Result<AccountId, std::convert::Infallible> =
            AccountId::try_from(42_u64);
        assert_eq!(infallible, Ok(AccountId(42)));
        let reflexive: AccountId = AccountId(42).into();
        assert_eq!(reflexive, AccountId(42));
        let fallible: Result<ServicePort, InvalidPort> = 0_u32.try_into();
        assert_eq!(fallible, Err(InvalidPort(0)));
    }

    #[test]
    fn from_str_distinguishes_syntax_and_domain_errors() {
        assert_eq!("443".parse::<ServicePort>().unwrap().number(), 443);
        assert_eq!("65535".parse::<ServicePort>().unwrap().number(), 65535);
        assert_eq!("0".parse::<ServicePort>(), Err(PortTextError::Port(InvalidPort(0))));
        assert_eq!("65536".parse::<ServicePort>(), Err(PortTextError::Port(InvalidPort(65536))));
        for input in ["bad", " 443", "", "-1"] {
            assert!(matches!(input.parse::<ServicePort>(), Err(PortTextError::Parse(_))));
        }
    }

    #[test]
    fn try_from_borrowed_text_preserves_source_lifetime() {
        let source = String::from("  rust  ");
        let view = NonEmptyView::try_from(source.as_str()).unwrap();
        assert_eq!(view.0, "rust");
        assert_eq!(view.0.as_ptr(), source[2..6].as_ptr());
        assert_eq!(NonEmptyView::try_from("  "), Err(EmptyText));
    }
}
