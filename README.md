# Mino's — مينوز

A brand-new standalone website for **Mino's**, a dessert & speciality coffee
shop in Faqus — built from scratch. It shares **nothing** with the
Latinoo Max / ashrai site: different layout, structure, sections, header,
hero, menu presentation and order flow (no cart, no delivery selector, no
admin panel, no offers).

## What is real (verified from the Facebook page)

- Page: https://www.facebook.com/people/Minos/61554114565502/
  (page ID 61554114565502, 8.6K followers, category: Dessert shop)
- Address: KAFR EL ADAWY ST. FAQUS (شارع كفر العدوي، فاقوس)
- Phone / WhatsApp: 01007155000 → tel:+201007155000, wa.me/201007155000
- Latest visible caption: "Every little detail makes a difference… ✨"
- Brand palette from the page: sage #8AA98E / #7A9B7E, cream #F5F1E6–#F7F3EA,
  white, pistachio #A8C686, pastry gold #C89A5B, coffee brown #6B4A2F
- Menu items: only what was visible in posts / the cover photo —
  pistachio croissant, almond croissant, cakes, tiramisu, Swiss roll,
  speciality coffee with latte art, iced coffees, red/orange iced drinks,
  waffles.

## What is NOT real / deliberately left blank

- **Logo:** the real logo file could NOT be downloaded. Facebook's
  unauthenticated Graph endpoint
  (`graph.facebook.com/61554114565502/picture`) returns only Facebook's
  generic grey silhouette placeholder, and the cover photo sits behind the
  Facebook login wall. The logo on this site is a faithful **inline SVG
  recreation** (sage disc, thin white oval broken top-right by a stylised
  spoon, MINO'S in thin letterspaced serif) defined in `index.html`.
  Replace it with the real logo file as soon as the owner sends one.
- **Photos:** the 8 photos in `assets/` are **stock/illustrative photos**
  (CC0 / CC-BY via Openverse and image search), chosen to look like the
  dishes on Mino's page — they are NOT Mino's own photos. The gallery
  says so on the site. Replace with the shop's real photos when available.
  `assets/swiss-roll.jpg` (added 2026-11-28) is a stock slice photo from tastyteresa.com — https://tastyteresa.com/fluffy-chinese-swiss-roll-recipe/ — used only as the Swiss Roll menu thumbnail until a real photo arrives.
- **Prices:** none were ever published by Mino's. Prices in `menu.js` are PLACEHOLDERS chosen for the demo (not Mino's real prices). Replace each `price` (EGP) when the owner sends the menu.
- **Hours:** not published anywhere. 
  and to call first. Do not guess them.
- **No email, no other social accounts, no offers** — none were found;
  none were invented.

## Files (publish all of these, as-is)

- `index.html` — the whole page (hero, story, menu, gallery, visit, footer)
- `styles.css` — all styling
- `menu.js` — menu data (items + TODOs for prices)
- `app.js` — renders the menu, AR/EN toggle, reveal animations
- `assets/hero.webp` — pistachio croissant & coffee (CC0, Rawpixel/Openverse)
- `assets/pistachio.webp` — pistachio croissant (CC0, Rawpixel/Openverse)
- `assets/almond.jpg` — almond croissant (CC-BY, Flickr via Openverse)
- `assets/latte.webp` — latte art (Shopify CDN, via image search)
- `assets/iced-coffee.jpg` — iced coffee (practicalwanderlust.com)
- `assets/tiramisu.jpg` — tiramisu slice (openfeast.org)
- `assets/waffles.jpg` — waffles with berries (pinimg.com)
- `assets/swiss-roll.jpg` — Swiss roll slice (tastyteresa.com, stock/illustrative)

## Run locally

```sh
cd ~/workspace/minos
python3 -m http.server 8000
# open http://localhost:8000
```

## Still needed from the owner

1. The real menu with prices (items + EGP prices).
2. The real logo file (PNG with transparency if possible).
3. Real photos of the shop's own dishes / interior.
4. Opening hours.

## Placeholders (invented, replace with real values)

`menu.js` top block `MINO_INFO` and each item's `descAr/descEn/sizeAr/sizeEn`, plus every `price`, are placeholders: delivery fee 25 EGP, minimum order 100 EGP, hours, delivery areas, item descriptions and sizes.

## Photo credits

- `assets/croissant.jpg`: "Croissants au beurre" (Wikimedia Commons, CC0).
- `assets/flatwhite.jpg`: "Flat white coffee with pretty feather pattern" (Wikimedia Commons, CC BY-SA 4.0).
