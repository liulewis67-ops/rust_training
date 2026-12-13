//! M02-L01: mutability and numeric conversions are distinct rules.
pub fn parse_retry_limit(raw: &str) -> Result<u8, &'static str> {
    let wide = raw.parse::<u32>().map_err(|_| "not a number")?;
    u8::try_from(wide).map_err(|_| "out of u8 range")
}
pub fn increment_from(value: u8) -> u16 {
    let mut counter: u16 = u16::from(value);
    counter += 1;
    counter
}
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn numeric_overflow_policies_have_distinct_results() {
        let n = u8::MAX;
        assert_eq!(n.checked_add(1), None);
        assert_eq!(n.saturating_add(1), 255);
        assert_eq!(n.wrapping_add(1), 0);
        assert_eq!(n.overflowing_add(1), (0, true));
        assert_eq!(10_i32.checked_div(0), None);
        assert_eq!(i32::MIN.checked_div(-1), None);
        assert_eq!(1_u8.checked_shl(8), None);
    }

    #[test]
    fn numeric_casts_are_not_range_checks() {
        assert_eq!(300_u16 as u8, 44);
        assert!(u8::try_from(300_u16).is_err());
        assert!(u8::try_from(-1_i32).is_err());
        assert_eq!(f64::NAN as u8, 0);
        assert_eq!(f64::INFINITY as u8, 255);
        assert_eq!(16_777_217_u32 as f32, 16_777_216.0);
    }

    #[test]
    fn numeric_float_comparison_has_special_values() {
        assert!((0.1_f64 + 0.2 - 0.3).abs() < 1e-12);
        assert!(f64::NAN.is_nan());
        assert_eq!(f64::NAN.partial_cmp(&1.0), None);
        assert!((1.0_f64 / 0.0).is_infinite());
    }

    #[test]
    fn mutable_binding_does_not_enable_implicit_widening() {
        assert_eq!(increment_from(0), 1);
        assert_eq!(increment_from(u8::MAX), 256);
        let source = "42";
        let source = source.parse::<u8>().unwrap(); // A new shadowed binding.
        assert_eq!(source, 42);
    }
    #[test]
    fn parsing_and_numeric_range_fail_for_different_reasons() {
        assert_eq!(parse_retry_limit("0"), Ok(0));
        assert_eq!(parse_retry_limit("255"), Ok(255));
        assert_eq!(parse_retry_limit("256"), Err("out of u8 range"));
        assert_eq!(parse_retry_limit("abc"), Err("not a number"));
        assert_eq!(parse_retry_limit("-1"), Err("not a number"));
    }
}
