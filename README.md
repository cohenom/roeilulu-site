# Roei Lulu: hair and makeup site (demo)

Design demo, not the official site. Hebrew RTL scroll site, live at https://cohenom.github.io/roeilulu-site/

- `src/`: edit here (`page.html`, `sections/`, `style.css`, `page.js`)
- `builder/`: Rust builder, standard library only. Writes `index.html`
- `scrollcraft.js`, `scrollcraft.css`: scroll engine, used as is

```
cd builder
cargo run -r            # build
cargo run -r -- serve   # build, then preview on http://127.0.0.1:8791/
```
