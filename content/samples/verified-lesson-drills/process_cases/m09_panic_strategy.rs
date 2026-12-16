struct Guard;
impl Drop for Guard {
    fn drop(&mut self) {
        eprintln!("drop");
    }
}
fn main() {
    std::panic::set_hook(Box::new(|_| eprintln!("hook")));
    let result = std::panic::catch_unwind(|| {
        let _guard = Guard;
        panic!("synthetic invariant violation");
    });
    assert!(result.is_err());
    eprintln!("caught");
}
