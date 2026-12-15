// From already supplies Into and the infallible blanket TryFrom.
struct Id(u32);
impl From<u32> for Id {
    fn from(value: u32) -> Self {
        Self(value)
    }
}
impl TryFrom<u32> for Id {
    type Error = ();
    fn try_from(value: u32) -> Result<Self, Self::Error> {
        if value == 0 { Err(()) } else { Ok(Self(value)) }
    }
}
fn main() {}
