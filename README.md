# Living AI Bot World — sales website

**Live site:** https://nahhhjhon.github.io/living-ai-bot-world/
**Source repository:** https://github.com/nahhhjhon/living-ai-bot-world

Static marketing site for **Living AI Bot World** by **Stickman Productions** (creator: Jhon Marson D. Simbulas).
Visitors can read every real feature (with honest status labels), browse the bot roster and QA screenshots,
check the price, and contact the owner to arrange payment. There is **no online checkout** and **no payment
details are collected here**.

Built with plain HTML5, CSS3 and vanilla JavaScript — no frameworks, no build step, no paid services, no
cookies, no analytics and no third-party requests. Everything (fonts, images, icons) is local.

---

## 1. Open the website

**Option A — double-click (works offline)**
1. Open the folder `website/`.
2. Double-click `index.html` — it opens in your default browser.

The fonts are embedded inside `styles.css` as base64 data URIs, so the pixel display type also renders when
the page is opened straight from disk (`file://`), where Chrome otherwise blocks font files for security.

**Option B — local web server (closest to hosting)**
```powershell
cd "C:\Users\admin\My Digital Workspace\02 Projects\Content-Bot\website"
python -m http.server 8899
# then open http://127.0.0.1:8899/
```

Tested in Chrome at desktop (1440×900) and phone (390×844) sizes.

---

## 2. Files

```
website/
├─ index.html                 All page content (hero, workflow, features, city, bots, demo, pricing,
│                             resources, product info, FAQ, contact, footer, dialogs)
├─ styles.css                 All styles (dark navy + vibrant blue, glass panels, responsive layout)
├─ script.js                  Vanilla JS: price, contacts, bots, gallery, form, FAQ, nav, dialogs
├─ config.js                  ← EDIT THIS FILE: price, owner, contacts, links, demos, bots, form
├─ README.md                  This file
└─ assets/
   ├─ fonts/                  pixelify-sans.woff2, press-start-2p.woff2 (SIL OFL 1.1 — source files)
   ├─ icons/                  favicon.png, favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png
   ├─ bots/                   26 pixel-art portraits: 25 canonical bots + assistant.png (interface card)
   └─ images/                 hero-city.webp, city-map.webp, city-rooms.webp, 10 demo-*.webp screenshots,
                              8 walk-*.png sprite strips (4 frames each) for the animated hero lane
```

`index.html` + `styles.css` + `script.js` + `config.js` + `assets/` are everything you upload. This README
is for you and does not need to be published.

---

## 3. Change the price

Open `config.js` and edit the `pricing` block:

```js
pricing: {
  productName: "Living AI Bot World",
  amount: 1367,              // number → shows a price;  null → shows fallbackLabel
  currency: "PHP",           // informational (for your own reference)
  currencySymbol: "₱",       // shown before the number
  priceNote: "",             // optional short pill beside the price, e.g. "one-time"
  fallbackLabel: "Contact for Pricing",
  ...
}
```

- **Current setting:** `amount: 1367` with `currencySymbol: "₱"` → the page displays **₱1,367** in the pricing
  card and in the FAQ answer “How much does it cost?”.
- **Currency assumption:** the figure you supplied was `1367` without a currency. It is configured as
  Philippine pesos (₱). To change it, change `currencySymbol` (e.g. `"$"`, `"₱"`, `"€"`) and `currency`.
- **No fixed price / hide the number:** set `amount: null` → every price spot shows
  `fallbackLabel` (“Contact for Pricing”) automatically.
- Thousands separators are added automatically (`1367` → `₱1,367`).
- Also editable in the same block: `eyebrow`, `heading`, `lead`, `ctaLabel` (“Contact Me for Payment”),
  `prefillProduct`, `prefillMessage` (what the inquiry form is pre-filled with when someone clicks the
  pricing button), `askAbout` (the “Ask me about” ticks), `includes` (what the card lists as included) and
  `finePrint`. Leave a text field empty to keep the HTML default; arrays replace the lists on the page.
- Nothing in the pricing section invents discounts, promos, payment methods, guarantees or online checkout.
  Keep it that way when editing.

> Price appears in two HTML spots with `data-price` (pricing card + FAQ). Both are filled from `config.js`
> on load, so you only edit `config.js`.

---

## 4. Add or change contact information

Edit `owner`, `contact` and `site.publicUrl` in `config.js`:

```js
site: {
  publicUrl: "",   // e.g. "https://living-ai-bot-world.netlify.app" once published; empty = hidden
  ...
},
owner: {
  name: "Jhon Marson D. Simbulas",
  role: "Creator & Owner · Stickman Productions",
  location: "General Santos City, Philippines",
  initials: "JS",          // shown in the avatar circle when no photo is set
  photo: ""                // optional, e.g. "assets/images/owner.jpg"
},
contact: {
  email: "jhonmarsonsimbulas@gmail.com",
  phoneDisplay: "+63 907 668 1537",
  phoneHref: "tel:+639076681537",
  facebook: "https://www.facebook.com/profile.php?id=61577600271872",
  messenger: "",           // ← placeholder: add a full https://m.me/... link to show it
  tiktok: "https://www.tiktok.com/@stickmanstudio3d",
  youtube: "https://www.youtube.com/@StickmanStudio3D",
  whop: "https://whop.com/@jhonsimbulas/",
  linkedin: "https://www.linkedin.com/in/jhon-marson-simbulas-8468a8457/",
  portfolio: "https://legendary-pothos-1cbb6e.netlify.app/",
  extra: []                // extra links: { label: "Shop", url: "https://..." }
}
```

How the page uses this:

- **Only non-empty, valid entries are shown.** Clear a field (`""`) to hide that button everywhere
  (contact card, “More from Jhon” pills, footer). Links are only accepted when they start with `http://`
  or `https://`; `phoneHref` only when it starts with `tel:`.
- **Automatic rendering:** contact channels appear in the “Contact & Payment” card, the creator pills under
  Resources, and the footer “Contact” column. If every channel is empty, the creator pill row, the footer
  contact column and the pricing “Email me directly” button are hidden, and the contact card explains that
  no channels are configured yet.
- **Messenger is intentionally blank** because no verified public `m.me` link exists yet. Paste a full
  `https://m.me/<your-id>` URL and the Messenger button appears automatically.
- **Official website button:** leave `site.publicUrl` empty until the site is actually published. Set it to
  the live URL afterwards and it will show up as “Official website” in the contact card, creator pills and
  footer.
- **Email is required for the inquiry form to work in default (mailto) mode** — see section 7.

Current values were taken from the project's verified records (email and phone from the owner profile,
Facebook/LinkedIn/portfolio from project status docs, TikTok/YouTube/Whop from the publishing profile docs).
Re-verify anything before changing it; do not add unverified handles, addresses or IDs.

---

## 5. Update product links & resources

### Open-source resources (`config.js` → `resources`)

| Card | URL (checked Dec 25, 2026) | Licence |
|---|---|---|
| Motion Skills | `https://github.com/iart-ai/motion-skills` | MIT |
| Video Editing Skill | `https://github.com/social-media-skills/video-editing-skill` | MIT |
| YouTube Automation Skill | `https://github.com/claude-office-skills/skills/blob/main/youtube-automation/SKILL.md` | MIT |
| Video Automation Projects | `https://github.com/topics/video-automation` | Varies per repo |

- **Note on the YouTube link:** the originally supplied URL
  `.../tree/main/youtube-automation/blob/main/SKILL.md` returned **404**. The working canonical file link
  above (checked: HTTP 200) is used instead, and the card's note explains this.
- Each resource is an **external** project — nothing is bundled, downloaded or auto-installed. The copy on
  the page says so; keep that wording if you edit descriptions. `status` and `note` are optional fields per
  item. Each card is rendered from `title`, `url`, `license`, `source`, `description`, `status`, `note`.
- The footer “Resources” column is generated from the same list.

### Product facts & other links

- **Product information table, FAQ and feature cards** are written directly in `index.html`. Facts came
  from the product documentation (`README.md`, `LAUNCH_READINESS.md`, `PERFORMANCE_REPORT.md`,
  `BOT_TEAM.md`, `world_meta.json`, `skills_library.py`). If the product changes (e.g. v9.3 ships), update
  the version labels and status badges there — and keep “In v9.0” vs “v9.3 preview · in development”
  clearly separated until a feature really ships.
- **External `<a target="_blank">` links** already include `rel="noopener noreferrer"`.
- After publishing this site, put its URL into `config.site.publicUrl` so the “Official website” buttons
  appear.

---

## 6. Replace screenshots, bot art and images

### Demo gallery (`config.js` → `demos`)
Each entry drives one gallery card and its lightbox:

```js
{
  id: "city",
  title: "Living city home",
  tag: "In v9.0",                          // badge on the card + lightbox
  cat: "workspace",                        // workspace | studio | control | mobile → filter chips
  img: "assets/images/demo-city.webp",
  w: 1280, h: 800,                         // intrinsic size (prevents layout shift)
  fit: "cover",                            // "cover" or "contain" (contain adds a framed backdrop)
  caption: "…shown in the lightbox…"
}
```

- **Easiest replacement:** overwrite the matching file in `assets/images/` (keep the same filename) with a
  new screenshot of the same aspect ratio. `.webp`, `.png`, `.jpg` all work in browsers, but the config
  points at `.webp`; if your new file has another extension, update `img` in `config.js` too.
- **Adding a screenshot:** add another object to `demos`. Filter chips and counts are generated
  automatically from `cat`. Wide landscape images (`w / h ≥ 1.35` with `fit: "cover"`) automatically span
  two columns on desktop; tall phone screenshots look best with `fit: "contain"` (portrait 390×844).
- **Recommended sizes:** 1280×800–1600×1000 for desktop captures (16:10), 390×844 for phone captures.
  Use `.webp` quality ~82 (or compress PNG/WebP with Pillow/ImageMagick) to keep pages fast.
- **Be honest in `tag` and `caption`:** label preview-only or in-development screens separately, and keep
  the note under the gallery accurate. There is deliberately **no screenshot of per-bot threads or the
  Skills Library** because those v9.3 features have no build yet.
- Source QA captures live in the app repo under `hq/assets/qa_v9/` (and `hq/assets/qa_v7/team_ui/` for the
  Team Board capture). The current images were produced by a local Pillow build script (not shipped here).

### Bot portraits (`assets/bots/<id>.png`)
- 26 pixel portraits are shown at 76–96 px (pixel-art scaling). Replace a file with another square PNG
  using the same name (`assets/bots/assistant.png`, `team_coordinator.png`, …) or generate new V7-style
  art in the app repo with `hq/tools/v7_build_bots.py` (the preview bots `motion`, `youtube`, `voice` were
  added to its `CATALOG`, and `assistant.png` was created from the same generator with accent `#22d3ee`).
- Bot names, roles, categories, accents, blurbs, skills, example tasks and availability text all come from
  `config.js` → `bots`. `release: "v9.0"` shows the green “In v9.0” badge; `release: "preview"` shows the
  purple “v9.3 preview” badge. Category chips and counts update automatically.

### Hero and city artwork
- `assets/images/hero-city.webp` — illustrative hero preview composite (1600×899) built from the v9.0 map
  plate and plaza artwork. Replace with a new 16:9 image if you have updated key art.
- `assets/images/city-map.webp` — full city map shown in the “View full city map” dialog.
- `assets/images/city-rooms.webp` — wide band of city rooms shown in the Living City section.
- `assets/images/walk-*.png` — 100×432 vertical strips of 4 frames (idle + 3 walk frames) used by the
  animated bot lane under the hero preview. Keep the 4-frame layout if replacing them. The lane and hero
  image are clearly labelled “Illustrative / animated preview from real product artwork” — keep that label.
- Icons/favicons come from the app's own icon set (`hq/assets/favicon.png`, `icon-192.png`, `icon-512.png`).

---

## 7. How the inquiry form works

The form fields are **Name**, **Email or preferred contact**, **Interested product** (dropdown from
`config.form.products`), **Message** (2,000 character counter) and **Send Inquiry**. It has two modes:

### Mode A (default): email-app mode — no message service connected
`form.endpoint` is `""`. On valid submit, the page:
1. validates the fields and shows friendly inline errors / focuses the first problem,
2. opens the visitor's own email app with a prefilled message to `contact.email`
   (`mailto:` — subject “Website inquiry from <name> — <product>” and a plain-text body),
3. shows an **amber notice that nothing has been sent yet** and that the visitor must press *Send* in
   their own email app. It also offers buttons to **open the email app again**, **copy the message**, or
   **copy the email address** (useful for webmail users whose browser does not open a mail client).
4. Never claims a message was sent. The line under the button explains this mode before submitting.

If `contact.email` is empty and no endpoint is set, the mode line says the form is not connected and a
submit attempt shows “Nothing was sent — this form is not connected yet.”

### Mode B: optional endpoint mode
Set `form.endpoint` to a URL you control, e.g. `"https://your-worker.example.workers.dev/inquiry"` (or a
form service that accepts JSON). The page then sends:

```http
POST <endpoint>
Content-Type: application/json
Accept: application/json

{ "name": "…", "contact": "…", "product": "…", "message": "…" }
```

- **On 2xx:** the green result shows exactly “The form service accepted your inquiry (HTTP 200)” plus the
  service's `message`/`error`/`detail` field if returned. It never claims delivery beyond that response.
- **On non-2xx:** the red result reports the real HTTP status and any response text, states the inquiry
  was not accepted, and suggests trying again or emailing directly.
- **On network failure:** the red result says the service could not be reached and nothing was confirmed.
- The button is disabled with “Sending…” while the request is in flight and restored afterwards.
- The endpoint must allow your website's origin (CORS) if it is on another domain. Never put API keys or
  secrets in `config.js` or any website file — this is a public static site.
- `config.form.products` and `config.form.defaultProduct` control the dropdown.

### Prefill behaviours
- Pricing button **Contact Me for Payment** scrolls to the form, selects the `pricing.prefillProduct`
  option, fills the pricing message if the message box is empty, then focuses the Name field.
- In a bot's detail dialog, **Ask about this bot** closes the dialog, selects the default product, and
  pre-fills a message naming that bot if the message box is empty. Text the visitor already typed is
  never overwritten.

---

## 8. Publish for free (static hosting, no build step)

**Already live on GitHub Pages:** https://nahhhjhon.github.io/living-ai-bot-world/

This folder is a Git repository whose `main` branch is published by GitHub Pages from the repository root
(`nahhhjhon/living-ai-bot-world`, public). To update the live site after editing files here:

```powershell
cd "C:\Users\admin\My Digital Workspace\02 Projects\Content-Bot\website"
git add -A
git commit -m "Describe what changed"
git push
```

GitHub Pages rebuilds automatically (usually 1–2 minutes). `site.publicUrl` in `config.js` is already set to
the live address.

Everything in `website/` is static — upload the folder as-is, with `index.html` at the top level, if you
prefer another host:

**Netlify Drop (fastest alternative):**
1. Go to `https://app.netlify.com/drop`.
2. Drag the whole `website` folder onto the page.
3. Netlify returns a free `https://<name>.netlify.app` URL instantly. Rename the site or add a custom
   domain in Site configuration if you want.
4. Put the final URL into `config.site.publicUrl` and re-upload / redeploy.

**GitHub Pages (what this folder uses):**
1. Repository → Settings → Pages → Source: “Deploy from a branch”, branch `main`, folder `/ (root)`.
2. The `.nojekyll` file tells Pages to serve the files as-is (no Jekyll processing).
3. The site appears at `https://<username>.github.io/<repo>/`.
4. Keep `site.publicUrl` set to that URL.

**Cloudflare Pages:**
1. Cloudflare dashboard → Workers & Pages → Create → Pages → “Direct Upload” (drag-and-drop a zip of
   `website/`) **or** connect the Git repo.
2. No build command is needed; output directory is where `index.html` lives.
3. Use the free `*.pages.dev` URL (or a custom domain), then set `site.publicUrl`.

**After any of these:** visit the live URL on desktop and phone, click a few contact buttons, check the
browser console is clean, and confirm the price and contact links are what you expect. Free hosting tiers
can change; this page needs only static file hosting.

---

## 9. What is real vs preview (keep this honest)

The copy was written from the product's own documentation. If you edit text, keep these distinctions:

- **Shipping now — v9.0 (local single-owner Windows release):** living isometric city (22 canonical bots,
  54 rooms, HD map plate + plaza overlay), server-authoritative world state/SSE, Personal AI Assistant
  panel with a clearly labelled local rule-based planner, Team Coordinator Bot + Team Board (deterministic
  planner, up to 4 parallel tasks, template drafts), Human Approval Center (version-bound, bots cannot
  approve), Attention Center, Video Automation Studio (real local FFmpeg renders — previews and finals),
  Voice Lab (real Windows SAPI voices; the test PC had English Microsoft David/Zira only), World Coder
  Bot local dev cycle with approval-gated deploy/rollback, Skill Scout discovery, Admin & Ops console with
  explicit launch gaps, Learning/Analytics with verified-only records, Content-Bot pipeline (manual
  YouTube Shorts handoff, no auto-upload), performance presets, responsive browser UI incl. private
  Tailscale phone access.
- **In development — v9.3 preview (not shipped):** 25-bot roster (adds Motion Graphics, YouTube Strategy
  and Voiceover Director workers/walkers), independent bot workers with their own threads/memory and
  automatic handoffs, searchable Skills Library & Learning Center (17-skill catalogue), Caveman/Ultracave
  reply styles, parallel dependency-aware video pipeline.
- **Not built yet (stated plainly on the page):** cloud hosting / 24-7 operation, installable desktop or
  mobile apps, multi-customer accounts/tenancy/invite codes, online checkout or payments, analytics APIs,
  automatic publishing connectors, AI video generation and video-footage upload/trimming, Tagalog TTS
  by default, file attachments in Assistant.
- **No fabricated social proof:** there are no testimonials, star ratings, customer counts, earnings
  claims, discounts or “limited offer” countdowns, and no sales numbers. Do not add invented ones.

---

## 10. Fonts, licences and credits

- **Artwork & icons:** original Living AI Bot World / Stickman Productions pixel art from the product's
  own repository (city plates, bot portraits, sprites, app icons). No third-party artwork is embedded.
- **Fonts:** `Pixelify Sans` and `Press Start 2P` — both under the **SIL Open Font License 1.1**. Source
  `.woff2` files stay in `assets/fonts/`; they are also embedded (base64) in `styles.css` so the page
  renders its display type when opened from `file://` without a web server. Body copy uses the visitor's
  system font stack. If you swap fonts, keep licence-compatible files and update the embedded `@font-face`
  rules at the top of `styles.css`.
- **Resources listed on the page:** external repositories (not bundled) with licences shown on each card
  (MIT for the three named skill repos; the GitHub topic varies per repository). Their GitHub URLs were
  checked on Dec 25, 2026.
- **Product facts:** from the Living AI Bot World project docs (v9.0 release, QA reports, bot metadata).

---

## 11. Verification notes (Dec 25, 2026)

Automated checks run against this build with headless Chrome (desktop 1440×900, phone 390×844) plus static
link/asset checks:

- Price `₱1,367` rendered in pricing card and FAQ; with `amount: null` both switch to “Contact for Pricing”.
- 26 bot cards render with counts **All 26 · In v9.0 23 · v9.3 preview 3** and categories
  Leadership 5 / Creative 7 / Quality 5 / Tech & Dev 3 / City Life 5 / Assistant 1; filters, search and
  detail dialog work; bot counts match config.
- Demo gallery: 10 real QA screenshots with category filters (Workspace & Team 3, Video & Voice 2,
  Approvals & Admin 3, Mobile 2), lightbox with previous/next and keyboard arrows.
- Contact config: 8 verified channels shown; Messenger and Official website hidden while empty; clearing
  all channels hides the creator pills, footer contact column and pricing email button and explains why.
- Empty config contact + endpoint: submit shows “Nothing was sent”; endpoint mode reports the real HTTP
  status (tested 200 and 422 responses via a mock endpoint).
- Default form mode: opens a prefilled `mailto:` to the owner's email and clearly says nothing was sent
  yet, with retry/copy buttons.
- No horizontal overflow at 1440 or 390 px; all 43 visible images load; lazy images load while scrolling.
- No console errors on the local server; `file://` double-click load has no errors (fonts embedded).
- Static scan: no missing local assets/anchors, no duplicate IDs, no private paths/hostnames/tokens.

These checks cover the website only — the app itself was not modified for this delivery.
