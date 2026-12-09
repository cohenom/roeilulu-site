# Roei Lulu: hair and makeup site (demo)

Hebrew RTL scroll site for Roei Lulu's Haifa loft salon. Static HTML, no build step.

- `index.html`: the page (scroll-craft engine: `scrollcraft.js`, `scrollcraft.css`)
- `assets/`: web images. `assets/hd/` holds his Instagram work upscaled 4x with Real-ESRGAN
- `src-art/`: generated source art (OpenAI Images, gpt-image-2) and its prompt preamble
- `BRIEF.md`: research, journey and design decisions

Run locally: `python3 -m http.server 8791` and open http://127.0.0.1:8791/
