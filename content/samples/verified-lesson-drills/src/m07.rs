//! M07-L02 — the associated output type is fixed by each implementation.

use std::fmt::Display;

pub trait Summary {
    type Output: Display;
    fn summarize(&self) -> Self::Output;
}

pub struct QueueItem {
    pub id: u32,
}

pub struct ImportBatch {
    pub accepted: u32,
}

impl Summary for QueueItem {
    type Output = String;

    fn summarize(&self) -> Self::Output {
        format!("Q{}", self.id)
    }
}

impl Summary for ImportBatch {
    type Output = u32;

    fn summarize(&self) -> Self::Output {
        self.accepted
    }
}

pub fn render_summary<T: Summary>(value: &T) -> String {
    value.summarize().to_string()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn coherence_supertrait_defaults_and_local_wrapper() {
        struct Count(u32);
        impl std::fmt::Display for Count {
            fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
                write!(f, "{}", self.0)
            }
        }
        trait Label: std::fmt::Display {
            fn label(&self) -> String {
                self.to_string()
            }
        }
        impl Label for Count {}
        assert_eq!(Count(7).label(), "7");
    }

    #[test]
    fn coherence_blanket_implementation_covers_distinct_types() {
        trait Label {
            fn label(&self) -> String;
        }
        impl<T: std::fmt::Display> Label for T {
            fn label(&self) -> String {
                self.to_string()
            }
        }
        assert_eq!(7_u32.label(), "7");
        assert_eq!("ready".label(), "ready");
    }

    #[test]
    fn associated_constant_and_output_equality() {
        trait Measure {
            type Output;
            const UNIT: &'static str;
            fn measure(&self) -> Self::Output;
        }
        struct Bytes(u64);
        impl Measure for Bytes {
            type Output = u64;
            const UNIT: &'static str = "B";
            fn measure(&self) -> u64 {
                self.0
            }
        }
        fn bytes_only<T: Measure<Output = u64>>(value: &T) -> (u64, &'static str) {
            (value.measure(), T::UNIT)
        }
        assert_eq!(bytes_only(&Bytes(12)), (12, "B"));
    }

    #[test]
    fn gat_lending_respects_reborrow_boundaries() {
        trait Lend {
            type View<'a> where Self: 'a;
            fn lend(&mut self) -> Self::View<'_>;
        }
        struct Store([i32; 2]);
        impl Lend for Store {
            type View<'a> = &'a mut [i32] where Self: 'a;
            fn lend(&mut self) -> Self::View<'_> {
                &mut self.0
            }
        }
        let mut store = Store([1, 2]);
        let first = store.lend();
        first[0] += 10;
        let second = store.lend();
        second[1] += 20;
        assert_eq!(store.0, [11, 22]);
    }

    #[test]
    fn one_generic_function_supports_distinct_output_types() {
        assert_eq!(render_summary(&QueueItem { id: 17 }), "Q17");
        assert_eq!(render_summary(&ImportBatch { accepted: 8 }), "8");
    }
}
