//! Executable contrasts for nine published Rust modules.
//! Every test asserts a behavior, not just a successful compilation.

pub mod m01;
pub mod m02;
pub mod m03;
pub mod m04;
pub mod m05;
pub mod m06;
pub mod m07;
pub mod m08;
pub mod m09;

// Second wave: one additional, independent lesson per module.
pub mod m01_diagnostics;
pub mod m02_shapes;
pub mod m03_missing;
pub mod m04_partial;
pub mod m05_utf8;
pub mod m06_static;
pub mod m07_conversion;
pub mod m08_iteration;
pub mod m09_propagation;
// Third wave: new verified explanations for another lesson in every module.
pub mod m01_toolchain;
pub mod m02_control;
pub mod m03_visibility;
pub mod m04_scope;
pub mod m05_api;
pub mod m06_views;
pub mod m07_dispatch;
pub mod m08_closures;
pub mod m09_boundaries;

// Capstone wave: nine independent module-level L05/L06 contract pairs.
pub mod m01_capstone;
pub mod m02_capstone;
pub mod m03_capstone;
pub mod m04_capstone;
pub mod m05_capstone;
pub mod m06_capstone;
pub mod m07_capstone;
pub mod m08_capstone;
pub mod m09_capstone;

// Final concept pass: previously unverified lessons (one per module).
pub mod m01_decision;
pub mod m02_bindings;
pub mod m03_structs;
pub mod m04_moves;
pub mod m05_borrows;
pub mod m06_validity;
pub mod m07_generics;
pub mod m08_collections;
pub mod m09_recovery;

// Standard-library borrowed conversion and dereference contracts.
pub mod m07_borrow_traits;

// Comparison, hashing and owning conversion contracts.
pub mod m07_value_traits;

// Default construction and formatting contracts.
pub mod m07_formatting;

// Sequence, map and set collection contracts.
pub mod m08_collection_contracts;

// Closure representation and iterator state contracts.
pub mod m08_protocols;

// Adapter output and fallible iteration contracts.
pub mod m08_adapters;

// Option and Result composition contracts.
pub mod m09_composition;
