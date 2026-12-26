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
| `index.html` | All markup for all eight views, in one document. No logic beyond `data-i18n` keys. | 325 lines |
| `style.css` | All styling: design tokens, layout, RTL/LTR, responsive breakpoints. Mobile first. | 1434 lines |
| `script.js` | Translation dictionary (`DICT`), hash router, view renderers, event wiring. Contains no storage access. | 1020 lines |
| `api.js` | **The mock API layer.** The only file that reads or writes data. Swap this file's internals for HTTP calls. | 537 lines |
| `manifest.json` | PWA manifest: name, direction, language, display mode, theme colours, icons. | 27 lines |
| `sw.js` | Service worker: precaches the shell, serves cache-first, falls back to `index.html`. | 44 lines |
| `icons/icon-192.png`, `icons/icon-512.png` | App icons generated from the CSS wheel logo. | — |
| `README.md` | This document. | 373 lines |

Views are switched by URL hash, so deep links and the back button work:

| Route | View | Renderer in `script.js` |
| --- | --- | --- |
| `#home` | Home | static markup |
| `#gallery?cat=<id>&q=<text>` | Gallery | `renderGallery()` |
| `#painting/<id>` | Artwork page | `renderPainting()` |
| `#artists` | Artists index | `renderArtists()` |
| `#artist/<id>` | Artist page | `renderArtist()` |
| `#bourse` | UCJOY bourse | `renderBourse()` |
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
| Images | CSS gradients as placeholders | put `url(...)` in each painting's `art` field |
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
