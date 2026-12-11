//! Shared by both site builders: local-asset check and a preview server. Std only.
use std::{fs, io::{self, BufRead, BufReader, Write}, net::{TcpListener, TcpStream}, path::Path, thread};

/// Every assets/... path mentioned in `text` must exist under `base`.
pub fn check_assets(base: &Path, page: &str, text: &str) {
    for (at, _) in text.match_indices("assets/") {
        let path: &str = text[at..].split(|c: char| !(c.is_ascii_alphanumeric() || "/._-".contains(c))).next().unwrap();
        if Path::new(path).extension().is_some() && !base.join(path).is_file() {
            panic!("{page}: missing file {path}");
        }
    }
}

pub fn serve(root: &Path, port: u16) -> io::Result<()> {
    let listener = TcpListener::bind(("127.0.0.1", port))?;
    println!("http://127.0.0.1:{port}/");
    let root = root.canonicalize()?;
    for stream in listener.incoming().flatten() {
        let root = root.clone();
        thread::spawn(move || { let _ = answer(stream, &root); });
    }
    Ok(())
}

fn answer(mut out: TcpStream, root: &Path) -> io::Result<()> {
    let mut lines = BufReader::new(out.try_clone()?).lines();
    let first = lines.next().unwrap_or(Ok(String::new()))?;
    for line in lines { if line?.is_empty() { break } }
    let mut parts = first.split(' ');
    let method = parts.next().unwrap_or("");
    let url = parts.next().unwrap_or("/").split(['?', '#']).next().unwrap().trim_start_matches('/');
    let mut file = root.join(url);
    if file.is_dir() { file = file.join("index.html") }
    let hidden = url.split('/').any(|p| p.starts_with('.'));
    // canonicalize resolves .. and links, so nothing outside the site is served
    let found = file.canonicalize().ok().filter(|f| !hidden && f.starts_with(root) && f.is_file());
    let (status, kind, body) = match found {
        Some(f) => ("200 OK", mime(&f), fs::read(&f)?),
        None => ("404 Not Found", "text/plain", b"not found".to_vec()),
    };
    write!(out, "HTTP/1.1 {status}\r\nContent-Type: {kind}\r\nContent-Length: {}\r\nCache-Control: no-store\r\nConnection: close\r\n\r\n", body.len())?;
    if method != "HEAD" { out.write_all(&body)? }
    Ok(())
}

fn mime(f: &Path) -> &'static str {
    match f.extension().and_then(|e| e.to_str()).unwrap_or("") {
        "html" => "text/html; charset=utf-8", "css" => "text/css; charset=utf-8",
        "js" => "text/javascript; charset=utf-8", "webp" => "image/webp", "png" => "image/png",
        "woff2" => "font/woff2", "xml" => "application/xml", "txt" => "text/plain; charset=utf-8",
        _ => "application/octet-stream",
    }
}
