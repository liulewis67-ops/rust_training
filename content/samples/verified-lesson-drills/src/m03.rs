//! M03-L02 — an exhaustive match keeps a new state visible.

pub enum UploadState {
    Waiting,
    Sending,
    Failed { attempts: u8 },
    Complete,
}

pub fn next_action(state: UploadState) -> &'static str {
    match state {
        UploadState::Waiting => "send",
        UploadState::Sending => "wait",
        UploadState::Failed { attempts } if attempts < 3 => "retry",
        UploadState::Failed { .. } => "inspect",
        UploadState::Complete => "none",
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn pattern_shapes_and_alternatives() {
        let [first, middle @ .., last] = [1, 2, 3, 4];
        assert_eq!((first, middle, last), (1, [2, 3], 4));
        enum Token {
            A(u8),
            B(u8),
        }
        let number = |token| match token {
            Token::A(n @ 0..=9) | Token::B(n @ 0..=9) => Some(n),
            _ => None,
        };
        assert_eq!(number(Token::A(0)), Some(0));
        assert_eq!(number(Token::B(9)), Some(9));
        assert_eq!(number(Token::B(10)), None);
    }

    #[test]
    fn pattern_reference_bindings_preserve_ownership() {
        let values = [String::from("rust")];
        let [name] = &values;
        let _: &String = name;
        assert_eq!(values[0], "rust");
        let mut scores = [1_i32];
        let [score] = &mut scores;
        *score += 1;
        assert_eq!(scores, [2]);
    }

    #[test]
    fn pattern_control_flow_handles_boundaries() {
        fn band(value: u8) -> &'static str {
            match value {
                n @ 0..=100 if n >= 90 => "high",
                0..=100 => "normal",
                _ => "invalid",
            }
        }
        fn positive(input: Option<i32>) -> Option<i32> {
            let Some(n) = input else {
                return None;
            };
            if n > 0 { Some(n) } else { None }
        }
        assert_eq!(band(89), "normal");
        assert_eq!(band(90), "high");
        assert_eq!(band(100), "high");
        assert_eq!(band(101), "invalid");
        assert_eq!(positive(None), None);
        assert_eq!(positive(Some(-1)), None);
        assert_eq!(positive(Some(0)), None);
        assert_eq!(positive(Some(1)), Some(1));
        let mut current = Some(2);
        let mut total = 0;
        while let Some(n) = current && n > 0 {
            total += n;
            current = Some(n - 1);
        }
        assert_eq!(total, 3);
    }

    #[test]
    fn every_variant_has_a_business_action() {
        assert_eq!(next_action(UploadState::Waiting), "send");
        assert_eq!(next_action(UploadState::Sending), "wait");
        assert_eq!(next_action(UploadState::Complete), "none");
    }

    #[test]
    fn retry_threshold_is_exclusive() {
        assert_eq!(next_action(UploadState::Failed { attempts: 0 }), "retry");
        assert_eq!(next_action(UploadState::Failed { attempts: 2 }), "retry");
        assert_eq!(next_action(UploadState::Failed { attempts: 3 }), "inspect");
        assert_eq!(
            next_action(UploadState::Failed { attempts: u8::MAX }),
            "inspect"
        );
    }
}
