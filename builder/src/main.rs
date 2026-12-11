//! Assembles src/ into index.html.   cargo run -r            build
//!                                   cargo run -r -- serve   build, then preview on :8791
mod common;
use std::{fs, io, path::Path};

const OPEN: &str = "<!--@include ";
const CLOSE: &str = "-->\n";

fn include(src: &Path, name: &str) -> String {
    let text = fs::read_to_string(src.join(name)).unwrap_or_else(|e| panic!("{name}: {e}"));
    let mut out = String::with_capacity(text.len());
    let mut rest = text.as_str();
    while let Some(i) = rest.find(OPEN) {
        let after = &rest[i + OPEN.len()..];
        let end = after.find(CLOSE).unwrap_or_else(|| panic!("{name}: unclosed include"));
        out.push_str(&rest[..i]);
        out.push_str(&include(src, after[..end].trim()));
        rest = &after[end + CLOSE.len()..];
    }
    out + rest
}

fn main() -> io::Result<()> {
    let root = Path::new(env!("CARGO_MANIFEST_DIR")).parent().unwrap();
    let html = include(&root.join("src"), "page.html");
    common::check_assets(root, "index.html", &html);
    fs::write(root.join("index.html"), &html)?;
    println!("built index.html, {} bytes", html.len());
    if std::env::args().nth(1).as_deref() == Some("serve") { common::serve(root, 8791)? }
    Ok(())
}
