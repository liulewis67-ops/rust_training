//! M06-L02 — a returned view borrows text, not the search query.

pub fn find_token<'text>(text: &'text str, query: &str) -> Option<&'text str> {
    text.split_whitespace().find(|token| *token == query)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn outlives_shortening_and_reborrowing() {
        fn shorten<'a, 'b>(text: &'a str, _: &'b ()) -> &'b str
        where
            'a: 'b,
        {
            text
        }
        let source = String::from("outer");
        let mut number = 0;
        let parent = &mut number;
        {
            let marker = ();
            assert_eq!(shorten(&source, &marker), "outer");
            let child = &mut *parent;
            *child += 1;
        }
        *parent += 2;
        assert_eq!(number, 3);
    }

    #[test]
    fn variance_shared_views_and_owned_replacement() {
        struct View<'a> {
            text: &'a str,
        }
        fn shorten<'a>(view: View<'static>, _: &'a ()) -> View<'a> {
            view
        }
        let marker = ();
        assert_eq!(shorten(View { text: "ready" }, &marker).text, "ready");
        let mut slot = String::from("permanent");
        {
            let local = String::from("temporary");
            slot.push_str(&local);
        }
        assert_eq!(slot, "permanenttemporary");
    }

    #[test]
    fn token_is_borrowed_from_the_longer_lived_input() {
        let text = String::from("alpha beta gamma");
        let result;
        {
            let temporary_query = String::from("beta");
            result = find_token(&text, &temporary_query);
        } // The query ends here, but the view depends only on text.
        assert_eq!(result, Some("beta"));
    }

    #[test]
    fn matching_uses_whole_unicode_separated_tokens() {
        assert_eq!(find_token("红\u{3000}蓝", "蓝"), Some("蓝"));
        assert_eq!(find_token("alphabet", "alpha"), None);
        assert_eq!(find_token("", "alpha"), None);
    }
}
