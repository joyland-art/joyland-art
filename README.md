# Joy Land Art — developer handover

A working bilingual (Arabic / English) web app for Joy Land Art: the gallery, artist pages, the
UCJOY bourse, a three-step purchase flow and a "join us" form, plus a PWA shell for install and
offline opening.

Plain HTML, CSS and JavaScript. No framework, no build step, no dependencies. Open the folder in an
editor, run a static server, and it works.

The product is built; two integrations are deliberately left for a developer: the **data source**
and the **payment provider**. Both sit behind a single module (`api.js`), so connecting them is a
replacement of that module's internals, not a rewrite.

---

## 1. Run it

```bash
cd joyland-art
python3 -m http.server 8080     # or: npx serve .
# open http://localhost:8080
```

A local server is required for the service worker (offline + install prompt). Opening `index.html`
from disk also works; only the service worker stays off.

---

## 2. File map

| File | Owns | Rough size |
| --- | --- | --- |
| `index.html` | All markup for all nine views, in one document. No logic beyond `data-i18n` keys. | 528 lines |
| `style.css` | All styling: design tokens, layout, RTL/LTR, responsive breakpoints. Mobile first. | 2302 lines |
| `script.js` | Translation dictionary (`DICT`), hash router, view renderers, event wiring. Contains no storage access. | 1472 lines |
| `api.js` | **The mock API layer.** The only file that reads or writes data. Swap this file's internals for HTTP calls. | 589 lines |
| `manifest.json` | PWA manifest: name, direction, language, display mode, theme colours, icons. | 27 lines |
| `sw.js` | Service worker: precaches the shell, serves cache-first, falls back to `index.html`. | 63 lines |
| `icons/icon-192.png`, `icons/icon-512.png` | App icons, generated from the brand wheel mark. | — |
| `img/` | Ten JPEGs (CC0, The Met Open Access) used by the hero wall, the category cards, the "why" strip and the artwork records, plus five images supplied by the client (hero band, phone band, logo mark and two mockup crops). Pre-sized so the first paint stays light. | 15 images, 2.0 MB |
| `img/manifest.json` | Per-file title, artist, date, Met object id and licence. The source of the credit lines the app shows. | 10 entries |
| `README.md` | This document. | — |

Views are switched by URL hash, so deep links and the back button work:

| Route | View | Renderer in `script.js` |
| --- | --- | --- |
| `#home` | Home | static markup |
| `#gallery?cat=<id>&q=<text>` | Gallery | `renderGallery()` |
| `#painting/<id>` | Artwork page | `renderPainting()` |
| `#artists` | Artists index | `renderArtists()` |
| `#artist/<id>` | Artist page | `renderArtist()` |
| `#bourse` | UCJOY bourse | `renderBourse()` |
| `#money` | money model page | static markup |
| `#checkout/<paintingId>` | Order summary | `renderCheckout()` step 1 |
| `#checkout/<paintingId>/payment/<orderId>` | Payment placeholder | `renderCheckout()` step 2 |
| `#checkout/<paintingId>/done/<orderId>` | Confirmation | `renderCheckout()` step 3 |
| `#join` | Join us form | static markup + `onJoinSubmit()` |

---

## 3. The one seam

```
index.html  ─┐
style.css    ├──> script.js ──> JLApi (api.js) ──> localStorage (today)
icons, sw    ┘                                   └─> your REST/GraphQL API (tomorrow)
```

- Every page call goes through `window.JLApi`. Nothing else touches data.
- `api.js` is the only file with `localStorage` in it. Search the project for `localStorage` and you
  will find only `api.js`.
- Every method returns a Promise, takes and returns plain JSON, and simulates ~160 ms of network
  latency (`wait()`), so loading states already exist in the UI.

To go live: keep the method names and return shapes, replace the bodies with `fetch`. No change is
needed in `index.html`, `style.css` or `script.js`.

---

## 4. Data model

Field names below are the exact keys in the code. `{ar, en}` means a localised pair.

### Painting

```js
{
  id: "golden",                       // string, stable slug, used in routes
  title: { ar: "الألوان الذهبية", en: "Golden Colours" },
  artistId: "sara",                   // string -> Artist.id  (raw data)
  artist: { id: "sara", name: { ar, en } },   // resolved by decorate()
  category: "paintings",              // raw: category id
  // resolved shape used by views:
  category: { id: "paintings", ar: "لوحات", en: "Paintings" },
  price: 40000,                       // number, whole EGP
  currency: "EGP",
  size: { ar: "120 × 90 سم", en: "120 × 90 cm" },
  desc: { ar: "…", en: "…" },
  art: "radial-gradient(...)",        // any CSS background value; see note below
  bourse: { likes: 1248, change: "+12.5%" }   // null when the work is not on the bourse
}
```

`art` is dropped straight into a `style="background: …"` attribute. To use real photography, put
`url('/img/golden.jpg') center / cover no-repeat` in the same field — no other change is needed.

### Artist

```js
{
  id: "sara",
  name: { ar: "سارة النيل", en: "Sarah El-Nile" },
  bio:  { ar: "…", en: "…" },
  works: 2            // count, only in listArtists()
  works: [Painting]   // array, only in getArtist()
}
```

### Order

```js
{
  id: "ord-my4utbax",                 // internal id, used in the route
  ref: "JL-261226-OFZLI",             // human reference shown to the buyer
  paintingId: "golden",
  title: { ar, en },                  // snapshot at purchase time
  artist: { ar, en },
  category: { id, ar, en },
  size: { ar, en },
  art: "radial-gradient(...)",
  subtotal: 40000,
  total: 40000,
  currency: "EGP",
  status: "awaiting_payment",         // "awaiting_payment" | "demo_paid"
  createdAt: "2026-12-26T20:09:00.000Z",
  paidAt: null
}
```

### Member application (the "join us" form)

```js
{
  id: "join-my4utbax",
  ref: "JLA-261226-YXDW9",
  name: "هدى سامي",
  email: "huda@example.com",
  discipline: "paintings",            // a category id
  message: "…",                       // optional, may be ""
  createdAt: "2026-12-26T20:09:00.000Z"
}
```

### Painting.leaders (demo audience data)

`decorate()` adds a `leaders` array to every painting: ten `{ rank, name, points }` rows, derived from the painting's demo likes so the order is stable. The names are demo handles, not accounts; nothing is earned per user or stored per user. The painting page prints the list as `المتصدرون` / "Top point-holders" and shows the painting's pool (`10%` of its price) above it.

### Gift tiers

`listGiftTiers()` returns `[{ egp, points }]` for the gift picker: 250 / 500 / 1,000 / 2,500 EGP, at 1 point per 10 EGP of the gift price. The picker is display-only: choosing a tier shows what it would be worth and charges nothing.

### Category

```js
{ id: "paintings", ar: "لوحات", en: "Paintings" }
```

---

## 5. API contract (`api.js`)

All methods return a Promise. All reject with an `Error` whose message is a stable code
(`PAINTING_NOT_FOUND`, `ARTIST_NOT_FOUND`, `ORDER_NOT_FOUND`, `BAD_GIFT_VALUE`, `NOT_IN_BOURSE`).

| Method | Arguments | Resolves to |
| --- | --- | --- |
| `getLang()` | — | `"ar"` \| `"en"` |
| `setLang(lang)` | `lang: "ar" \| "en"` | the stored `lang` |
| `listCategories()` | — | `Category[]` |
| `listPaintings(filters)` | `{ category?: string, q?: string }` — `category` `"all"` or a category id; `q` matches title, artist, category and description in both languages | `Painting[]` |
| `getPainting(id)` | `id: string` | `Painting` |
| `listGiftTiers()` | — | `{ egp, points }[]`, the gift picker's four tiers |
| `listArtists()` | — | `Artist[]` with `works` as a **count** |
| `getArtist(id)` | `id: string` | `Artist` with `works` as a **Painting[]** |
| `getBourse()` | — | `Painting[]` with `points`, `likes`, `rank`, sorted by points desc |
| `like(id)` | `id: string` | `{ id, points, likes }` |
| `gift(id, value)` | `id`, `value: 50 \| 100 \| 500` | `{ id, points, likes, value }` |
| `resetBourse()` | — | `true` |
| `createOrder(paintingId)` | `paintingId: string` | `Order` with `status: "awaiting_payment"` |
| `getOrder(orderId)` | `orderId: string` | `Order` |
| `payOrder(orderId)` | `orderId: string` | `Order` with `status: "demo_paid"` and `paidAt` |
| `listOrders()` | — | `Order[]`, newest first |
| `joinArtist(payload)` | `{ name, email, discipline, message }` | `{ ok: true, application: Member }` or `{ ok: false, errors: { name?, email?, discipline? } }` |

Example replacement, keeping the shape:

```js
// today
listPaintings: function (filters) {
  return wait().then(function () { return PAINTINGS.map(decorate).filter(/* … */); });
},

// with a backend
listPaintings: function (filters) {
  const qs = new URLSearchParams();
  if (filters.category && filters.category !== "all") qs.set("category", filters.category);
  if (filters.q) qs.set("q", filters.q);
  return fetch("/api/paintings?" + qs).then(function (r) { return r.json(); });
}
```

---

## 6. Purchase flow and the payment hook

Flow, as built:

1. **Order summary** — `#checkout/<paintingId>`. Shows artwork, artist, size, price, total.
   The button "متابعة للدفع" calls `JLApi.createOrder(paintingId)` and then routes to the payment
   step with the returned `order.id`.
2. **Payment** — `#checkout/<paintingId>/payment/<orderId>`. A marked placeholder panel; there are
   no card fields anywhere in the project. The button "تأكيد الطلب (نسخة تجريبية)" calls
   `JLApi.payOrder(orderId)` and routes to the confirmation.
3. **Confirmation** — `#checkout/<paintingId>/done/<orderId>`. Reads the order again with
   `getOrder()` and shows the reference, artwork and total. Reloading the page keeps the state,
   because it comes from storage, not from memory.

### Which call is replaced

Exactly one: **`payOrder(orderId)` in `api.js`**.

```js
// today
payOrder: function (orderId) {
  /* marks the order "demo_paid" in localStorage */
}

// with a provider
payOrder: function (orderId) {
  return fetch("/api/orders/" + orderId + "/checkout", { method: "POST" })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      window.location.href = data.checkoutUrl;   // provider's hosted page
      return data;
    });
}
```

**What the provider (or your backend in front of it) must return:** a JSON body with one field,
`checkoutUrl` — a string, the absolute URL of the hosted payment page. That is the whole contract.
The provider then redirects the browser back to:

```
https://<your-domain>/#checkout/<paintingId>/done/<orderId>
```

The confirmation step calls `getOrder(orderId)`, so `getOrder` must return the **real** status from
your database at that point (`status: "paid"` once the gateway's webhook has confirmed it). Keep
`total` server-side and recompute it there; never trust a price sent from the page.

Nothing else in the checkout code changes. If you prefer a redirect-free flow (provider iframe or
wallet button), replace `payOrder` with the provider's client call and resolve with the updated
order — the three steps and the routes stay as they are.

---

## 7. Storage today, and what it becomes

| State | Key today | Shape today | With a backend |
| --- | --- | --- | --- |
| Language | `joyland.lang` | `"ar"` \| `"en"` (plain string) | keep local, or a user profile field |
| Bourse likes & gifts | `joyland.bourse.v1` | `{ points: {id: n}, likes: {id: n} }` | `POST /api/bourse/:id/like`, `POST /api/bourse/:id/gift`; server owns the totals |
| Orders | `joyland.orders.v1` | `Order[]`, newest first, capped at 50 | `orders` table, one row per order; `ref` stays the customer-facing id |
| Join applications | `joyland.joins.v1` | `Member[]`, newest first, capped at 100 | `applications` table |

Order references are generated in `api.js` → `makeRef("JL")`: `JL-` + `YYMMDD` + `-` + 5 random
base-36 characters (for example `JL-261226-OFZLI`). The join form uses the same generator with the
`JLA` prefix. With a backend, move `makeRef` server-side so references are unique across devices;
the client only displays whatever the API returns.

Bourse points: `points` is the ranking score, `likes` is the public counter. A like adds 1 to both;
a gift adds its value to `points` only. Both start at the work's `bourse.likes` figure. Ranking is
computed in `getBourse()` (points desc, ties by base likes) and re-rendered after each action, so the
order changes without a reload. With a backend this sort moves into the query, and the client keeps
rendering whatever order it receives.

---

## 8. Translations

One dictionary, `DICT` at the top of `script.js`, with `ar` and `en` keys (105 keys each, currently
in sync). Markup carries keys, never duplicated text:

```html
<h2 data-i18n="shop_title">تسوق حسب القسم</h2>
<input data-i18n-placeholder="search_ph">
```

`applyLang(lang)` sets `<html lang>` and `<html dir>`, updates every `[data-i18n]` and
`[data-i18n-placeholder]` node, re-renders the dynamic views, and persists through `JLApi.setLang`.
Default is Arabic / RTL; the header button reads "EN" in Arabic mode and "عربي" in English mode.
Titles, names, descriptions, sizes and category names are localised in the data (`{ar, en}` pairs).
Brand names (Joy Land Art, UCJOY) and EGP prices are never translated.

Adding a third language: add a key to `DICT`, add it to the toggle in `boot()`, and every
`data-i18n` node picks it up.

**Numerals.** Every number is Latin digits in both languages, never Arabic-Indic. Numeric spans
carry the `.num` class (`style.css`), which pins a Latin font stack and disables the font's
localized digit forms, so a device's Arabic font cannot turn `1,248` into `١٬٢٤٨`. Apply `.num` to
any new element that shows a figure.

---

## 9. PWA shell

- `manifest.json`: `name` "Joy Land Art", `short_name` "Joy Land", `dir` "rtl", `lang` "ar",
  `display` "standalone", `theme_color` `#14532D`, `background_color` `#FFF8EC`, 192 and 512 icons
  marked `any maskable`, `start_url` `./index.html`, `scope` `./`.
- `sw.js`: precaches the eight shell files, serves cache-first, falls back to `index.html` offline,
  and drops older caches on activate. Bump `CACHE` (`joyland-art-v2` → `v3`) on every deploy.
- Registration happens in `registerServiceWorker()` at the end of `script.js`, only over `http(s)`.

---

## 10. Hosting

Any static host: Netlify, Vercel, Cloudflare Pages, GitHub Pages, or ordinary shared hosting.

1. Upload the whole folder; `index.html`, `manifest.json` and `sw.js` stay at the root.
2. Serve over HTTPS (service worker and install prompt require it; `localhost` is exempt).
3. Point the domain at the host and enable HTTPS.
4. Bump `CACHE` in `sw.js` on each deploy.
5. No build command, no output directory, no environment variables.

---

## 11. Google Play as a TWA

The PWA is already installable, so the store build is a wrapper around the same URL:

1. Deploy over HTTPS and confirm `manifest.json` and `sw.js` load.
2. Publish `/.well-known/assetlinks.json` containing your app's package name and SHA-256 signing
   fingerprint, so the app opens full screen without a browser bar.
3. `npm i -g @bubblewrap/cli`
4. `bubblewrap init --manifest https://<your-domain>/manifest.json` (or use PWABuilder with the URL).
5. `bubblewrap build`, then upload the generated `.aab` to the Play Console.

The manifest already supplies name, colours, display mode and both icon sizes, so the wrapper needs
no extra configuration. App updates ship by deploying the site; no store release is needed for
content changes.

---

## 12. Built vs. to connect

| Area | Status | What a developer still does |
| --- | --- | --- |
| Home page | Built | — |
| Gallery: grid, category filter, live search | Built | point `listPaintings` at the API |
| Artwork page, artist pages | Built | point `getPainting` / `getArtist` at the API |
| Bourse: ranking, likes, gifts, reset | Built (per device) | server-side totals, one like per user |
| Checkout: summary → payment → confirmation | Built | replace `payOrder`, add the gateway |
| Order reference and persistence | Built (localStorage) | move `makeRef` and the orders table to the server |
| Join form: validation, errors, success state | Built | replace `joinArtist` with a real endpoint |
| Bilingual AR/EN with RTL/LTR | Built | — |
| PWA install, offline shell | Built | — |
| Images | Ten CC0 Met files in `img/`, wired into the artwork records and the home page | replace with the real catalogue photography, keep the `credit` object per work |
| Painting leaderboard and pool line | Built (demo data from `api.js`) | real points per member, a server-side pool that closes at sale |
| Gift picker on the painting page | Built (display only, nothing charged) | price the gift, take payment, then credit points and the plaque |
| Accounts, login, saved works | Not built (not in scope) | add auth, then a `me` endpoint |
| Payment gateway | Placeholder | connect Paymob / Fawry / Stripe, return `checkoutUrl` |
| Terms and privacy pages | Links only | real pages, linked from the footer |
| Analytics, SEO metadata | Not built | add tags and a sitemap |

---

## 13. Deliberately absent

- **No card fields anywhere.** No card number, expiry or CVV input exists in the markup, by design.
  Card data is collected on the provider's hosted page, never here.
- No backend, no database, no auth. Data lives in the browser through `api.js`.
- No build tooling, no bundler, no package.json: the folder runs as it is.

The visible "prototype / nothing is charged" strip and the bourse disclaimer are the only demo
markers; remove them when the real backend and gateway are connected.


## 13. The home page, piece by piece

The home page follows the client's own mockup: a painted hero, then the bourse as a shop window,
then the gallery. Order and weights matter here; the client reviews it visually.

| Block | Markup | What it does |
| --- | --- | --- |
| Hero band | `.hero` → `.hero-band` | Full-bleed painted band cropped from the client's own hero artwork (`img/hero-band.jpg`, 1300x212): gallery wall, gold sculpture and painted face, with his headline and subline baked into the picture. On desktop the live `h1`/paragraph are `.sr-only`, so screen readers still get the text and the page keeps one `h1`. The baked logo and the baked button were cropped out of that file (right edge and bottom), because the header carries the real logo and the live CTA sits under the band. From 640px down the band switches to a face crop of the same artwork (`img/hero-face.jpg`, 250x192, `cover`) at 268px tall with the live headline and subline in white over a dark gradient, because the baked type is unreadable at phone width. |
| Hero CTA | `.hero-cta` → `.btn-primary` | One orange button, «اكتشف المعرض», below the band. The artwork's own buttons are cropped out of the band so two button rows never appear. |
| Category bar | `.cat-seam` → `.cat-bar` → `.cat-list` | White pill bar on the seam under the CTA. One row and horizontally scrollable on wide screens; it wraps below 1024px so no pill is cut mid-word. |
| Bourse teaser | `#home-bourse` → `#homeBourse`, `.pf-card`, `#homePerf` | Three numbered painting cards (growth, price, buy / gift / heart), the dark-navy «محفظتى» card, and the index chart card. All figures are illustrative and the section carries the `demo-note` line. |
| Money teaser | `#money-teaser` → `.mt-inner` | Short block under the three feature cards: kicker, one line carrying the 55 / 35 / 10 split, and one button to `#money`. The full model lives on its own page, not here. |
| Selected works | `#home-selected` → `#homeSelected` | Six painting cards with the «السعر عند الاستثمار» label and a details button. |
| Three blocks | `#home-blocks` → `.ht-card` | Three feature blocks - navy, orange and deep navy - each with one image and one short paragraph. |
| Footer | `footer` → `#newsForm` | Brand and social row, three link columns, newsletter form (client-side toast only, no list behind it), rights line. |

Three rules the CSS depends on:

1. Every framed image is a `<figure>` with `overflow: hidden` and a fixed `aspect-ratio`, so swapping a file cannot break the layout.
2. Everything is positioned with logical properties (`inset-inline-start`, `margin-inline`), so the page mirrors in RTL without a second stylesheet.
3. Grid tracks are declared `minmax(0, 1fr)` with `> * { min-width: 0 }`. Without that the pill row's intrinsic width pushes the grid wider than the viewport and the copy gets clipped.

## 14. Images and licences

Every image in `img/` is a public-domain file from **The Metropolitan Museum of Art Open Access** programme, released CC0. They are downloaded and stored with the app; nothing is hotlinked, so the demo works offline and cannot break when a remote URL changes.

| File | Work | Artist | Date | Met object |
| --- | --- | --- | --- | --- |
| `img_vangogh-wheat.jpg` | Wheat Field with Cypresses | Vincent van Gogh | 1889 | 436535 |
| `img_renoir-flowers.jpg` | Still Life with Flowers and Prickly Pears | Auguste Renoir | ca. 1885 | 441104 |
| `img_fantin-flowers.jpg` | Still Life with Flowers and Fruit | Henri Fantin-Latour | 1866 | 436293 |
| `img_roesen-flowers.jpg` | Still Life: Flowers and Fruit | Severin Roesen | 1850-55 | 11938 |
| `img_massys-portrait.jpg` | Portrait of a Woman | Quinten Massys | ca. 1520 | 436986 |
| `img_rembrandt-portrait.jpg` | Portrait of a Woman | Rembrandt (Rembrandt van Rijn) | 1633 | 437390 |
| `img_seascape.jpg` | Seascape | Walter Shirlaw | - | 12580 |
| `img_bronze-man.jpg` | Bronze statue of a man | Greek | ca. mid-2nd-1st century BCE | 257580 |
| `img_eros-bronze.jpg` | Bronze statue of Eros sleeping | Greek | 3rd-2nd century BCE | 254502 |
| `img_tile.jpg` | Tile | - | early 14th century | 450370 |

Five files in `img/` are **not** museum works: `img/hero-band.jpg` and `img/hero-face.jpg` (the hero band on desktop and phone, cropped from the hero artwork the client supplied), `img/logo-mark.png` (the ferris-wheel mark cut from the transparent logo lockup he supplied, used in the header and footer), and `img/hero-mockup.jpg` and `img/img_hero-gallery.jpg` (his original mockup crops, kept as the design reference and used by the three feature cards). They are his to use; keep them out of the CC0 table above and out of `img/manifest.json`.

The same facts live in `img/manifest.json`, and each artwork record in `api.js` carries a `credit` object (`title`, `artist`, `museum`, `license`) that the artwork page prints under the image. **These are demo works standing in for the real catalogue.** They are not the works the artists on this platform made, no artist profile in the app is attached to them, and the hero carries the line `hero_credit` ("Artworks from The Met Open Access collection - shown for this demo"). Replace the files and the `credit` objects together when the real catalogue arrives, and keep that line until it does.

## 15. The money model as the page states it

All of this is copy, in both languages, with the wording held in `DICT`. **None of it is enforced in code.** There is no wallet, no points ledger per member, no gift payment, no host payout and no resale flow. The bourse keeps likes and points per device in `localStorage` (`joyland.bourse.v1`); the leaderboard on each painting page is demo data from `api.js`; the gift picker charges nothing. Do not put this model in front of a real buyer until the ledger exists.

**The legal line the copy is written to.** Joy Land Art sells a whole painting, never a share of one, and never promises a return. Everything below is phrased to stay inside that. Keep it that way: no share language, no buy-back at a higher price, no «the value does not fall», and every growth or return figure marked as an example.

**The split on a sale.** 55% to the artist and 35% to Joy Land. The company's share pays for advertising, exhibition rent and running auctions. The remaining 10% comes out of the company's share and funds the audience reward pool, so it is a marketing reward from the company, not a share of the painting and not a charge on the artist or the buyer.

**Point weights.** Like 1, comment 3, share 5, attending an exhibition 20, purchase 200. A gift gives 1 point per 10 EGP of its price. Points are earned by hosting, viewing, sharing and promoting, and redeemed for discounts, free hosting or invitations. They are never sold, never paid as cash, and never convert into a share of any painting.

**The pool and its split.** Every painting has a marketing reward pool funded by Joy Land, and a leaderboard of its top point-holders. When the painting sells, the pool is split: 1st 30%, 2nd 15%, 3rd 10%, ranks 4 to 10 take 5% each, and the remainder carries over to that painting's next pool. The page works the example through: a 10,000 EGP sale gives a pool of 1,000; 300 + 150 + 100 + (7 x 50 = 350) = 900, so 100 carries over.

**The host.** A host who displays a painting - at home, in a gallery or on their channels - is paid a fixed cash fee for hosting and marketing, agreed in advance and shown as a service fee. It is not a percentage of the sale price or of any profit, and it does not come out of the audience pool.

**Gifts.** A gift buys visibility and influence only: a badge, the gifter's name on the painting's plaque, first option to buy, and an invitation to the exhibition. A gift does not buy a share of the painting or its profit, and the page says so in those words. The picker offers four tiers (250 / 500 / 1,000 / 2,500 EGP, worth 25 / 50 / 100 / 250 points) and charges nothing.

**The buyer's side.** The owner lists their painting on the bourse at an asking price they set, and a buyer buys at the agreed price. The bourse shows asking prices and completed sales separately, and Joy Land takes a commission on each sale; Joy Land is not the buyer and does not buy works back. A trade-in toward a more expensive painting is available at a valuation agreed at the time. The copy carries no promised return and no guarantee that the value will not fall, and neither should anything added later.

**What a backend needs before this is real:** a points ledger with one entry per action (weighted as above), one like per verified member, a per-painting pool that closes at sale and carries its remainder forward, a wallet balance the checkout can spend, gift payments that credit points and the plaque, a host record per displayed work with its service fee, and a resale flow with its commission and trade-in valuation. Until then the page explains the model; it does not run it. It lives at `#money`, linked from the main nav, the footer and the teaser on the home page.
