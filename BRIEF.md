# Roei Lulu: brief

Self-authored under explicit creative delegation. Omri asked for a scroll-craft site built on ChatGPT images and heavy research, with no WhatsApp ordering. He gave no interview answers, so every decision below is authored. Facts come from research (see "Evidence"). Assumptions are marked.

## The eight topics (authored)

1. **Vibe:** a loft salon at golden hour, cheeky and warm, hands that know what they're doing. References: the loft he designed himself ("New York feel"), hanging Edison bulbs, pothos plants, and his own reels' punchline energy.
2. **Journey:** walk into his Haifa loft. Hear his line. See the craft up close. Turn to the mirror and see real clients. Brides. Find a chair in Haifa or Tel Aviv and call.
3. **Energy:** calm and warm at arrival, playful at his line, focused in the craft rail, a hush, the loudest moment at the mirror, then calm confidence and a clear phone number.
4. **Feeling curve:** see below. The one moment: the mirror.
5. **What no other salon site does:** you sit in his chair. The page is one appointment, and the mirror turn is when you see the result.
6. **Range:** warm editorial-cinematic, not premium-minimal black-and-gold. The palette comes from his real loft: walnut, concrete, honey-blonde, olive leaf. Accent: tungsten amber, used for one role only (calls to action and the active mark).
7. **World:** distinct scenes inside one place (his loft). Not a worldflight.
8. **Assets:**
   - 12 real Instagram thumbnails, low resolution, used only as "real work".
   - Generated (OpenAI Images API, gpt-image-2, via imgen; magenta-keyed cutouts): loft plate, foreground leaves, still-lifes of tools. These are atmosphere only, never presented as a client result.

## Journey

1. Arrival: the loft, his name. You are inside.
2. Being heard: "תהיי יפה ותני לי לעבוד", and the consultation.
3. Craft: the services, shown through the tools on his station.
4. Hush: one dark beat, "עכשיו תסתובבי למראה".
5. The mirror: his real work fills the mirror.
6. Brides: the process and real quotes.
7. Your chair: Haifa or Tel Aviv, call now.

## Feeling curve

| Act | Feeling | Cause |
|---|---|---|
| 1 | Warm curiosity | Layered loft hero. Leaves drift apart, bulbs nearer than the name, the name recedes behind a hanging bulb plane. |
| 2 | Amused intimacy | His catchphrase assembles line by line in a held frame, then plain words about the consultation. |
| 3 | Fascination | Sideways travel along his station, one tool per service, macro detail. |
| 4 | Hush (authored silence) | Near-black, one short line, almost nothing moving. |
| 5 | Delight, the PEAK | A round mirror opens from a small disc to full-bleed and his real clients appear inside it. |
| 6 | Trust | Brides: three steps, two real review lines. |
| 7 | Resolve | Two chairs (Haifa, Tel Aviv), large phone numbers. Holds. |

**Peak:** "you scroll and you're turned to the mirror. It grows until it fills the screen, and it's full of his actual clients." Lives in act 5, largest span.

**Tell-someone:** "it's the site where you get turned to the mirror and see his real clients in it."

**Signature move:** the mirror. A circular mirror (a CSS circle clip around his real work, with a generated mirror rim plane) grows from a small reflection in the loft into a full-bleed portal as you scroll. The work tiles inside drift with a reflection parallax that inverts the pointer direction, the way a mirror does. Bespoke page JS driven by act progress.

**Authored silence:** act 4 is intentionally near-empty: one line on near-black. It is not dead scroll.

## Evidence (research, 2026-12-09)

Sources: Instagram bio, Facebook page, YouTube about, Haifa municipality article (29.11.2023), anatshaked.co.il (2023), newshaifakrayot (2021), Mako (2011), HKN reviews, mit4mit, d.co.il.

- Salon at שדרות מוריה 105, Kikar Sapir, Haifa, since 2004. A loft he designed himself. (H)
- Tel Aviv: by appointment only. Facebook lists ירמיהו 33. (M)
- Phones: Haifa 04-8200200, Tel Aviv 054-5604010. (H) A directory lists 04-8114410. (M, not used)
- Services: hair, makeup, highlights, color, extensions, thin-hair solutions, brides, evening makeup. (H)
- His own highlighting technique, "גווני רוח", which he teaches around the country. (H)
- Wella presenter since about 2005. (H) His mother Alice, a cosmetician, works in the salon. (H)
- Reviews: HKN 5.0 from 24 reviews (M, aggregated). Quotes used: "יחס מהמם, נעים, מזמין ומצחיק!" and "מעצב שיער מקצועי ומוכשר עם ידיי זהב".
- Hours conflict across three sources, so no hours are published, only "by phone".
- Left out on purpose: politics, the Netanyahu link, ages, the Big Brother clash.
- Booking: by phone. No WhatsApp ordering (Omri: "you don't order from there").

## As built (2026-12-09)

- **Grammar:** new, "the appointment": the page is one visit, chrome is an appointment card (right-side step list on desktop, phone pill always visible). Filmic one-shot rejected (no video, and the brief is distinct scenes); chaptered editorial bans the media hero; split stage has no two-sided argument; gallery would bury the call; live surface, continuous world, typographic poster and cutlist do not fit a salon visit.
- **Score:** loft = pinned layered planes (loft plate, name, near bulbs, hanging leaves, pointer depth) · consult = flow + reveal on paper · station = pan (RTL via mirrored rail) · hush = flow, one line on black · mirror = pin, bespoke JS (PEAK, 5.2vh) · brides = flow + reveal + reviews + FAQ · chair = pointer close (magnet + spotlight), two cards, footer inside.
- **CTAs:** header call, hero call + Waze, consult call, rail Instagram, mirror Instagram, brides Haifa/TLV call, chair call x2 + Waze + Maps. No WhatsApp, no forms, no ordering.
- **Not published:** hours (three sources disagree), prices (none found).
