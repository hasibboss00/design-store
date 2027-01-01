# App Store — design rules

Rules from Fayzur's reference reel on fixing websites that look AI-generated.
Apply them to every future change to this store. Fayzur's chosen reference
design (light blue-white theme, navy hero, "App Store." logo, category
tiles, discount badges, bottom navigation) and the features he asked for
(15 UI effects, 20 animated backgrounds with admin picker) always win over
a literal reading of a rule.

## The 18 rules

1. No decorative tags and pills.
2. No negative letter-spacing.
3. No excessive italics.
4. No Instrument Serif (this store uses Nunito).
5. No over-detailed interface — keep screens simple, one job per area.
6. No dividers everywhere — separate with whitespace and grouping.
7. No stacked shades and transparencies — solid surfaces, checked contrast.
8. No bordered boxes around everything — use spacing and background contrast.
9. No overly detailed diagrams.
10. No code-style breadcrumbs as decoration.
11. No numbered decorative sections.
12. No eyebrow/kicker labels above headings.
13. No dithering or noise textures.
14. No ASCII imagery.
15. No squircles — one consistent brand radius scale
    (20px cards/panels, 16px tiles, 14px small controls, pill, circle).
16. No all-caps subtitles — sentence case.
17. No full stops in titles.
18. No gratuitous gradient backgrounds — flat brand surfaces.

## Sensible commerce exceptions (keep these)

- Real discount percentage badges and sold-out state on product cards.
- Order status labels (Pending verification / Confirmed / Rejected) and
  admin Active / Out of stock labels — they carry real information.
- Category filter chips and admin order-filter chips — they are controls,
  not decoration.
- Checkout step numbers — they show a real sequence.
- Borders on inputs, selects, search field and payment-method options —
  they show where to type and what is selected.
- The "App Store." logo, including its full stop and tagline — it is
  Fayzur's chosen brand identity.
- The navy hero and the animated background-effect picker Fayzur asked
  for (default Flowing Lines); product artwork may use gradients.
- Semantic warning/error boxes keep their tinted border so problems stand
  out; modal/drawer scrims stay translucent so context is visible.

## Standing store rules

- Drive access links never reach the customer before admin payment
  confirmation. Never leak `driveLink` in customer API responses.
- Cart Remove deletes instantly on a normal click (Undo snackbar after);
  no hold-to-confirm anywhere.
- No fake ratings, reviews, sales or customer proof.
- Respect `prefers-reduced-motion`; tap targets at least 44px;
  no horizontal overflow at 390px.

## Hacker theme update (2026-12-30, Fayzur's approved reference)

- Whole store: black + neon green matrix/code-rain, terminal accents,
  hooded hacker hero with glowing circular chest emblem. Planet/star/
  orbit/gold-luxury hero elements are removed.
- Chest emblem is the Flash Sale hub: scroll or tap emblem → discounted
  in-stock products emerge radially around it; tap product → detail;
  no selection for ~6s → apps retract into the emblem. Scrolling down
  without tapping still scrolls normally.
- Default background effect is Code Rain (admin picker still available).
- Bottom navigation is floating liquid glass (dark translucent hacker glass, backdrop blur/saturate, glossy refraction edge, neon-green active state, raised glass Search) with safe-area spacing and a solid fallback when backdrop-filter is unsupported.

- Apps pivot (2026-12-30): store sells premium APPS, brand display name
  "App Store." (repo/domain unchanged). Seed categories/products are
  app categories/sample apps; one-time migration only touches untouched
  seed defaults/samples, preserving orders/payment/custom products.
- Scroll-based trending home: reveal-on-scroll, parallax hacker hero,
  marquee strip, horizontal featured/flash rows, scroll progress bar,
  sticky shop toolbar. No global smooth scroll; route change goes
  instant to top (scroll-jump bug must not return). Reduced-motion off.
- Decrypt-to-Open icons (2026-12-30, Fayzur approved from bike reference):
  app listings are bare large floating icons — no card, price or discount
  badge; monospace name under icon, tiny green dot only for Flash Sale,
  out-of-stock dimmed with `out_of_stock`. Click = coin-flip decrypt
  (scan ring, binary particles, ACCESS GRANTED_) then morph into detail
  hero icon. Detail top is a large floating icon hero; price only there.
- Simple classic redesign (2026-12-30, owner: hacker theme too complicated,
  looked bad): clean black/white, ONE neon green accent, breathing space.
  Removed marquee, counter boxes, terminal panel, code-rain layers, glitch/
  binary particles, scan rings, stagger/float, parallax, scroll progress.
  Hacker stays subtle: faint hero image, Premium Access pill, chest emblem
  Flash Sale hub (click/scroll radial, auto-retract). Bare aligned app icons,
  simple flip click, plain benefit/how rows, classic liquid-glass bottom nav,
  simple logo+bar loading. Do not re-add clutter.

- Button micro-interactions (2026-12-30, owner video '36 Ways to Press a Button'): only fitting classic ones — press-down, arrow slide, shine, border draw, liquid fill, add-to-cart load-to-check morph, heart like-burst, copied morph, checkout error shake, delete+undo (instant, no hold), chip ripple, nav jelly, search/emblem echo ring, share split, support bell wiggle. Skipped magnetic/tilt/pixel/peel/gooey/confetti/day-night/stepper/reactions/tooltip clutter. Reduced-motion off.

- Free services (2026-12-30, free-for-dev): Supabase/Neon persistent DB via env, GA4/Plausible/Sentry/Resend/Cloudinary via Admin Settings -> Free services, all off until owner adds key/ID. Secrets masked in admin, never in public API or email. SEO sitemap/robots, gzip, security headers. Keep classic simple look.

- Unlock Journey homepage (2026-12-30, owner approved live): old hacker
  hero/emblem removed. First visit = ~260vh sticky scroll story, one locked
  app icon travels (locked -> choose -> pay -> verify/unlock -> Drive),
  native scroll, transform/opacity only, Shop apps + Skip on first screen,
  progress dots. Repeat visitor gets compact hero + Replay story; admin
  Landing toggle can disable story. Then trust strip, Featured, Flash Sale,
  Categories, All apps (search/chips/stock/sort), How it works, FAQ, footer.
  Simple classic only; do not re-add hacker clutter.

- Mockup match (2026-12-30, approved mockups hubuhu): header is ONLY
  "App Store." with green dot (no bag, no tagline, no hamburger);
  profile is plain thin white circle, no green ring. Story icon is a
  dark charcoal generic icon (never purple/branded), thin green ring,
  padlock badge, access_locked/access_granted. Listing has no hearts,
  three-dots or excess dots; clean names (never snake_case/Sample:),
  calmer darker tiles, discount badge only in Flash Sale row.
  All-apps toolbar = search + chips on top, compact In-stock + sort.
  Detail/checkout follow mockups. Bottom nav = translucent capsule,
  centre Search with thin green ring, low glow, fully visible.
  Final screenshots: screenshots/final-match/ (assets v28).

- Light premium store-first homepage (2026-12-30, CEO decision + Human
  reviewer agreement; replaces Unlock Journey): off-white, black text,
  ONE calm green accent, mobile-first real store. Hero: only "App Store."
  + cart/account, small line "Premium apps, এক জায়গায়", huge UNLOCK
  (never clipped on mobile), real admin app icons in front of the letters
  (SAMPLE clearly shown, word stays readable), Bangla support line, black
  "অ্যাপ দেখুন" button, white Flash Sale button only when a real discount
  exists. Trust row = real process only. Search + category pills once
  (Premium/Editing/Streaming/VPN/AI Tools/Bundles); bottom-nav Search
  opens the same search on home; no top search button. Flash Sale only
  with real admin discounts, highest first, otherwise section + hero
  button hidden. Featured carousel centre-large/side-small, admin-chosen
  (product form Featured toggle), max 5, hidden when none chosen.
  All apps: 2-column mobile grid, white cards, price + real stock on
  card, SAMPLE on samples. How-to-buy 3 steps, small FAQ, final CTA
  card, huge light "App Store." footer watermark. Reveal 0.3-0.45s,
  varied, reduced-motion respected. No hacker/code-rain/long story/
  scroll-jacking, no fake numbers/reviews/claims/prices. Drive link
  still never before admin payment confirmation.

- Scroll presentation (2026-12-30, owner: everything same as the
  reference, including how sections present while scrolling):
  whole home is one floating rounded card on a light backdrop
  with a calm green glow (clear on desktop, full-width calm on
  mobile). Rhythm measured from the reference on a 240fps grid
  (native 30fps): smooth scroll ~1.7s, hold ~0.9-1.1s, repeat;
  hero ease-out then still; each section arrives whole in one
  calm ease-out (~0.6s), never card-by-card stagger, spring,
  pulse or flash. Scroll-snap proximity section stops (long
  All-apps grid exempt, buyer never trapped, buy path on first
  screen). Featured carousel mandatory step-and-stop; how-it-
  works step bar grows gently on landing; final CTA is a white
  card pressed onto the big light card; watermark footer last.
  Reduced motion turns snap/arrival off. Assets v34.

- Scroll presentation v35 (2026-12-30, Human NOT PASS v34): no
  section fade/opacity/blur/translate reveal at all — content is
  opaque and still from the first frame, only the page scrolls,
  sharp at every frame like the reference; carousel steps clear
  with no fade. Desktop home: centred serif brand title + small
  "Premium apps" pill above one floating card on a continuous
  light backdrop, green glow spreading under the card (no cut
  green bands, header not separate from the scene); cart/account
  stay reachable at the right of the title row. Mobile home is
  full-screen edge to edge (no side margins wasted). How-it-works
  green progress line removed; FAQ/helper copy in Bangla
  ("যাচাই চলছে", never "Pending verification"). Proof scroll
  video must be real recording with no frame interpolation/motion
  blur — every frame sharp. Assets v35.

## v35 + Jan's 8 directives (2026-12-30)
- Hierarchy: first screen one headline (UNLOCK), one main button; Flash Sale is a plain text link; order headline -> one sentence -> button.
- Grid: CSS variables, 12 columns / 24px gap / 72px margin desktop, 4 columns / 20px phone; spacing scale 4/8/16/24/48/96; G-key overlay development (localhost) only.
- Type: one family (Hind Siliguri); Nunito only for the UNLOCK accent word; first screen 3 sizes via rem+clamp variables.
- Colour: one calm green accent (#157f49) for main button / active state / one small detail per screen; rest neutral; no decorative gradients or coloured shadows on home.
- Three.js glass-card fan of real app icons/images on the right (stacked below headline on mobile), lazy after text, pixel ratio <=2, pauses off-screen, static fallback without WebGL / reduced motion.
- Headline staggered reveal once (~30ms letters, sentence, button, ~1.2s ease-out); aria-label full word, split letters aria-hidden; JS-off noscript shows headline/sentence/link.
- Scroll-linked: backdrop dark->light by scroll position (reversible), 3 parallax layers, Featured pinned one screen while carousel steps; transform/opacity, one rAF loop, native scroll kept; reduced motion = no movement.
- Micro-interactions: 150ms one curve variables; hover colour + arrow 2px; press scale .97; focus ring; checkout button loading -> success/error on the button.

## v36 (2026-12-30, Human NOT PASS v35 — 3D hero only)
- Glass fan rebuilt: three big rounded extruded glass cards (thickness,
  green glass edge, bright face outline, baked sheen, soft grounding
  shadow), fanned with depth behind the centre card. Real app icons
  shown WHOLE (contain + padding in the texture, saturation/contrast
  lifted so colours read true, never grey-washed or cropped); three
  cards so no icon is half-hidden behind the centre card.
- Camera fits the fan to its host: desktop fan fills the right half
  balanced beside the headline (host 448px tall); mobile fan big
  (264px), dead space removed, search title on the first screen,
  SAMPLE calm at the fan's corner. v35 hierarchy/grid/type/colour/
  clear-scroll unchanged. Assets v36.
- FPS honesty: headless SwiftShader only (~17-24fps measured);
  real GPU laptop / real phone not measured — never claim otherwise.

## v37 (2026-12-30, Jan's load-animation reference)
- Reference measured on a 240fps grid (native 720x1280, 30fps,
  2.7s, 81 frames): card + main visual already present with green
  glow under it; round nav pill widens from small centred to full
  navigation ~0-0.8s, inner labels fade after; huge headline
  fades translucent -> solid in place ~0.4-1.4s (no jump); small
  copy/stats/side cards fade last ~1.2-1.8s, all still by ~1.8s.
  Ease-out only, no spring/bounce/flash.
- Applied: hero card + 3D fan present first; bottom
  Home/Category/Search/Cart/Account bar widens from a small
  centred pill (~0.8s), icons/labels fade in one by one with
  Search last, then the bar works as before; UNLOCK fades solid
  in place (letter stagger removed); kicker/sentence/button/
  trust row fade last, still by ~1.8s. Once on first home load
  only; scroll presentation unchanged and sharp. Reduced motion
  shows everything at once; JS-off noscript keeps headline,
  sentence, link and the five nav links. Assets v37.

## v38 (2026-12-30, Jan's hero copy)
- Hero kicker is only "Premium apps" (rendered PREMIUM APPS);
  "এক জায়গায়" removed. Hero subtext is exactly
  "Only for Android device" (previous Bangla sentence removed
  from the hero and noscript hero only; footer copy unchanged).
  All other words/links/features/buying path, v37 load
  animation, one headline/one button and 3D fan unchanged.
  Assets v38.

## v39 (2026-12-30, Jan's hero spacing + LOCK -> UNLOCK)
- "PREMIUM APPS" closer above UNLOCK, "Only for Android
  device" closer below it: one tight group, never touching.
- Load animation: huge LOCK first (~0-0.42s, fading solid),
  then UN joins on the left (revealed left -> right, fast
  ease-out so N shows early) while LOCK slides calmly right
  into place; UNLOCK complete by ~1.0s, small copy/button/
  trust last, all still by ~1.65s.
  Ease-out only, no jump/bounce/flash. DOM word always
  UNLOCK with aria-label="UNLOCK" and aria-hidden spans, so
  screen readers never read LOCK, reduced motion shows
  UNLOCK still at once, and JS failure keeps UNLOCK (never
  stuck on LOCK). All other words/links/features/buying
  path, one button and 3D fan unchanged. Assets v39.

## v40 (2026-12-30, Jan's bottom-nav scroll expand)
- Bottom bar loads as ONLY the round Search icon in the centre;
  Home/Category/Cart/Account are not shown. It never opens on
  a timer — however long the visitor waits without scrolling,
  only Search stays. On the FIRST scroll it widens calmly from
  Search into the full Home/Category/Search/Cart/Account bar
  (icons + labels fade in, ease-out, no bounce); tapping
  Search also opens it. Once open it stays open — scrolling
  back to the top never re-collapses it, and every button
  works as before. Same on desktop where the bar shows.
  Reduced motion opens it at once on scroll with no
  animation; JS failure keeps the full noscript navigation.
  This replaces the v37 load-time widening of the bar;
  LOCK -> UNLOCK, tight hero copy, one button, 3D fan and
  buying path unchanged. Assets v40.

## v41 (2026-12-30, Jan's lock-icon hero)
- Load animation: a lock icon first — the U glyph itself turned
  over is the shackle (inverted U) above the lock body — then
  the shackle flips round (180deg, ease-out, growing to full
  size) into a straight U while the lock body fades away, then
  NLOCK joins beside it to form UNLOCK (~1.7s; small copy/
  button/trust last, all still by ~2.15s). Because the shackle
  is the font's own U, the final U matches NLOCK in font, size
  and baseline exactly. Calm, no bounce/flash/jump. This
  replaces the v39 LOCK -> UNLOCK headline animation; tight
  hero copy (PREMIUM APPS close above, Only for Android device
  close below), v40 Search-only bottom bar, one button, 3D fan
  and buying path unchanged. DOM word always UNLOCK with
  aria-label="UNLOCK" and aria-hidden spans, so screen readers
  read only UNLOCK, reduced motion shows UNLOCK still at once,
  and JS failure keeps UNLOCK (never a stuck lock). Assets v41.

## v42 (2026-12-30, Jan's floating Search + slow expand)
- Search-only state: no white pill/bar behind the round Search
  button — only the button floats (transparent background, no
  shadow/blur, button's light ring also gone until expanded).
- First scroll opens the bar slowly and smoothly: ~1.2s soft
  ease widening (was ~0.65s), white bar fading in as it widens,
  icons/labels fading in slowly from the centre out
  (Category/Cart, then Home/Account, Search label last), no
  jerk/bounce. No scroll = never opens, once open it stays
  open, Search tap opens it too; reduced motion opens at once
  with no animation. v41 lock hero and everything else
  unchanged. Assets v42.

## v43 (2026-12-30, Jan's big padlock hero)
- Load animation: Jan's big glossy padlock first (real shackle
  and body cut from workspace/muse-image/big-padlock-hero.png
  into alpha WebP parts, background removed — no white box),
  then the shackle flips round into a U while the body fades
  away and the lock settles into the U slot, crossfading to
  the font's U; NLOCK then joins to form UNLOCK. Small copy/
  button/trust last, all still by ~2.4s. Calm ease-out, no
  bounce/flash. This replaces the v41 glyph lock icon; tight
  hero copy (PREMIUM APPS close above, Only for Android device
  close below), floating Search + slow scroll expand, one
  button, 3D fan and buying path unchanged. DOM word always
  UNLOCK with aria-label="UNLOCK" and aria-hidden spans, so
  screen readers read only UNLOCK, reduced motion shows
  UNLOCK still at once, and JS failure keeps UNLOCK (never a
  stuck padlock). Assets v43.

## v44 (2026-12-30, Jan's hero trust lines removed)
- The three trust lines under the hero button ("পেমেন্ট
  যাচাইয়ের পর access", "Drive access আপনার অর্ডারেই",
  "অর্ডার কোড দিয়ে খোঁজা যায়") are removed from the hero;
  after the button the fan/next section follows directly with
  balanced spacing. The same information stays in FAQ /
  how-to-buy. Noscript hero never had them. Everything else
  (v43 padlock hero included) unchanged. Assets v44.

## v45 (2026-12-30, Jan's exact padlock U stays in UNLOCK)
- Load animation uses Jan's exact padlock image
  (workspace/muse-image/padlock-u-shackle-transparent.png,
  flat black, green border), split into alpha WebP shackle
  (public/padlock-u-shackle.webp, ~10.3KB) and body
  (public/padlock-u-body.webp, ~7.4KB). The padlock comes
  big first, the shackle flips round into a U while the body
  fades away, and that SAME shackle image with its green
  border remains as the U of UNLOCK — it is never replaced
  by a font U. NLOCK joins beside it; PREMIUM APPS close
  above, Only for Android device close below, button last,
  all still by ~2.4s. Calm ease-out, no bounce.
- Reduced motion shows the final UNLOCK (image U included)
  still at once; aria-label="UNLOCK", image aria-hidden;
  JS failure keeps the noscript UNLOCK text. No trust lines,
  floating Search + slow scroll expand, one button, 3D fan
  and buying path unchanged. The old v43 padlock-shackle/
  padlock-body WebP files are no longer referenced (kept on
  disk/repo until a deploy replaces them). Assets v45.

## v46 (2026-12-30, Jan's green-wave hero background)
- Hero/first screen sits on soft green waves like Jan's
  reference image (workspace/user/files/1000177936_33_jgm0.png):
  dark green top-right, light green mid-right, green
  bottom-left, pale glow under the fan, over off-white.
  Pure CSS inline-SVG background, no image download; first
  screen only, calm and premium, text/cards stay readable.
  Assets v46.

## v47 (2026-12-30, Jan's UNLOCK underline)
- Hand-drawn-style green curved underline under UNLOCK
  (under the NLOCK stretch, as in his reference), drawn
  left-to-right as UNLOCK completes (~1.55s, calm ease-out),
  then still. Clear gap before "Only for Android device".
  Reduced motion: line present at once. Assets v47.

## v48 (2026-12-30, Jan's active nav pill)
- Active bottom-nav item sits on a light-green round pill
  whose colour was sampled from Jan's reference image Home
  pill: #def7e2 (icon/label dark green #033015, also
  sampled) — not an invented green. Tapping another item
  slides the pill smoothly behind it (calm ease-out, no
  bounce; position remembered across page re-renders) and
  the previous item returns to the normal colour. Round
  black Search button unchanged, never covered; Search-only
  load and slow scroll-expand unchanged (pill hidden while
  collapsed). Reduced motion: pill moves at once. Assets v48.

## v49 (2026-12-31, Jan's grid reference video)
- Product grids (Flash Sale, সব অ্যাপ, products page) arrive
  column by column like Jan's reference: middle/leading
  column rises whole first, side columns lag half-hidden
  below and rise into place on scroll; name/price details
  fade in after the card settles. Mobile 2 columns: left
  leads, right lags. Scroll-position driven and reversible,
  transform/opacity only in the one rAF loop, sharp, calm
  ease-out, no bounce/flash/blur; clicks/buying path never
  blocked. Reduced motion / no JS: all cards visible still.
  Padlock-U UNLOCK, waves, underline, nav pill, Search-only
  load, SAMPLE, Flash/Featured hiding, Drive secrecy intact.
  Assets v49.

## v50 (2026-12-31, Human NOT PASS v49: solid scrolled header)
- Header is transparent only at the very top, over the green
  hero waves. Once scrolled past 24px (body.header-scrolled,
  set in app.js), it turns opaque off-white (#fbfbf8) with a
  hairline and soft shadow, so card names/prices passing
  underneath never show through or tangle with "App Store.".
  Scrolling back to the top restores the transparent hero
  header. Desktop home header is sticky with the same solid
  scrolled bar (dark logo/pill on it). Reduced motion: the
  background change has no fade. Grid parallax, padlock-U,
  waves, underline, nav pill and Search-only load unchanged.
  Assets v50.

## v51 (2026-12-31, Jan NOT PASS fix: premium padlock U)
- Live complaint: padlock half-cut, U looked stuck on, no
  premium feel. Now a glossy inline-SVG padlock (metal
  gradient shackle, glossy body, green keyhole, soft shadow,
  no image download) appears whole and centred in frame —
  nothing cut at 390px. Its shackle flips into the U and
  that same shackle stays as UNLOCK's U at the letters' own
  cap height (.72em), stroke (.16em) and baseline; green
  edge is a hairline only, not a visible border. NLOCK,
  kicker, sub, button and underline join after it settles.
  Reduced motion / no JS: UNLOCK still. Waves, pill,
  Search-only, grid parallax, solid scrolled header, one
  button, fan, SAMPLE, Drive secrecy unchanged. Assets v51.

## v52 (2026-12-31, Jan: delete home search section + bottom waves)
- Home "কোন অ্যাপটা খুঁজছেন?" section deleted whole: title,
  search box, category pills, stock toggle, sort dropdown.
  Hero button now scrolls to Flash Sale (or all apps).
  Bottom-nav Search opens the products search page
  (#/products?focus=search, input auto-focused, search works
  there); Category opens #/products with its pills.
- Background bottom-left and bottom-right green waves
  removed; top green corner unchanged, pale fan glow kept.
  Padlock U, underline, nav pill, Search-only load, grid
  parallax, solid scrolled header, SAMPLE, Drive secrecy
  unchanged. Assets v52.

## v53 (2026-12-31, Human NOT PASS v51+v52: tall U, no jump)
- U was flat (~half the letters' height, floating): the SVG
  viewBox 100x72 letterboxed inside its .80x.72em box. Now
  viewBox 78x72 in a .78x.70em box; shackle
  path M10 0 V38 A29 26 0 0 0 68 38 V0 with stroke 16
  (.16em), outer top y=0 and outer bottom y=72, so the same
  shackle stands full cap height (.70em) on the baseline —
  same height, stroke and line as NLOCK, no stuck-on look,
  green edge hairline only.
- No jump: the shackle flips WHILE travelling smoothly from
  screen centre to its UNLOCK place (one continuous 2.4s
  ease, travel 34%-84%, flip 32%-80%); NLOCK joins as it
  arrives. Padlock whole/centred, search section deleted,
  bottom green corners removed, top corner, grid parallax,
  solid header, nav pill, Search-only, underline, SAMPLE,
  Drive secrecy unchanged. Assets v53.

## v54 (2026-12-31, Jan: old logos remained + refresh flash)
- One brand-logo system everywhere (inline SVG, first frame
  already new — nothing loads in later): CapCut white mark on
  black, Netflix red N on black, ChatGPT white knot on black,
  NordVPN mountain on navy, Spotify green circle/arcs, Canva
  white C on gradient, YouTube red play button, Bundle mini
  brand tiles; Facebook/Instagram marks too. Same logo in hero
  fan + fallback, Flash/all-apps cards, detail, cart, orders,
  search, admin thumbs. Admin-uploaded image still wins;
  art inferred from name when stored art is old/missing.
  SAMPLE labels unchanged.
- Refresh flash causes removed: index.html no longer preloads
  the old v45 padlock WebPs; favicon is the new App Store.
  A. mark (old shopping-bag gone); old hero-fallback CSS that
  recoloured tiles to generic is neutralised for brand tiles;
  hero3d textures use true brand colours (no saturation
  filter) and are cache-busted. Boot screen shows only the
  new "App Store." wordmark. Old padlock/hacker image files
  are not referenced by code (left on disk, live-safe).
  Assets v54.

## v55 (2026-12-31, Jan: bottom bar locked after opening)
- Load unchanged: round Search only, first scroll opens the
  bar slowly and smoothly. Once expanded the bar is locked:
  fixed bottom (16px + safe area) without the visual-viewport
  offset that lifted it on tab clicks, no entrance animation
  replay on page change, no icon jelly — Home/Category/
  Search/Cart/Account clicks move only the active pill.
  Measured 390x844: bar x12 y760 w366 h68, bottom gap 16px
  on every tab, even with a simulated 56px viewport offset.
  Assets v55.

## v56 (2026-12-31, Jan reference: order button lock + key)
- Checkout Place order is a black pill. Click: label fades,
  gold lock appears at left, key appears in the middle, lock
  slides to the middle and unlocks with the key (shackle
  opens, key turns), lock slides right, dark-green
  "Order Placed" rises — reference timing/easing, transform
  and opacity only, no bounce.
- The unlock stage holds until the real order API answers:
  success completes the sequence then goes to order-done;
  failure reverts the button and shows the error (never a
  false Order Placed). Double submit blocked while running.
  Payment-number rule unchanged (button stays disabled with
  no valid number). Reduced motion: direct result.
  Assets v56.

## v57 (2026-12-31, Human NOT PASS v56: checkout steps)
- Checkout steps above the order button (1 Pay / 2 We
  verify / 3 Drive access opens) are dark and readable:
  #1c1c18 text, white numbers in green circles, contrast
  above 4.5:1; third step stays on one line at 390px.
  Order button animation unchanged. Assets v57.

## v58 (2026-12-31, Jan prompt: 3D cylinder carousel hero)
- The three hero fan cards are replaced by app cards on the
  inside of a CSS-3D cylinder (plain transforms, no WebGL/
  Three.js for this part, no sky/background change; wave,
  UNLOCK, buttons, nav unchanged). Two motion values drive
  it: formation (~2.6s, cards dealt from one stack around
  the ring, ease-out cubic, waiting stack invisible) and
  expansion (~1.9s strong ease, small ring from above/
  outside to large ring from inside: radius/tilt/roll/
  perspective/scale interpolated). One pure pose function
  reelPose(angle, formation, scene), unit-tested in
  tests/hero-carousel.test.js.
- Every app rides the carousel (featured first, then all
  products); admin-added apps join automatically with no
  code change. Ring fills 16 slots by repeating when fewer
  apps; above 16 the ring widens and cards shrink a little.
  Card click opens that app's detail page.
- Slow idle spin; drag/swipe/horizontal-wheel turn it with
  a spring (never snaps); vertical wheel and page scroll
  are never trapped. Escape, focus or the Skip button end
  the entrance; reduced motion shows the settled carousel.
  No loader counter / "Loading Reels" (Jan asked only for
  the app presentation). SAMPLE label kept. Assets v58.

## v59 (2026-12-31, Jan: much more curved carousel)
- Hero cylinder curve deepened to match Jan's video: much
  lower perspective (280px mobile / 340px desktop), larger
  radius and card scale, so centre cards sit far and small
  while side cards come near, large and strongly turned —
  the inside-of-cylinder bow is clearly visible, names in
  the middle still readable. Formation/expansion, drag/
  swipe spring, every-app + admin-auto-join and click-to-
  detail unchanged.
- Top hero buttons removed ("অ্যাপ দেখুন" and "Flash Sale
  দেখুন" gone from the hero). Below the carousel a
  "See More Apps" button scrolls to the all-apps grid.
  UNLOCK, wave, nav unchanged. Assets v59.

## v60 (2026-12-31, Jan: See More -> Category, Search-only bottom)
- "See More Apps" now goes straight to the Category/apps
  page (#/products) instead of scrolling to the home grid.
- Bottom bar: Home, Category, Cart and Account deleted —
  only the round Search button floats, always, and never
  expands on scroll. Search tap opens the search page as
  before; cart/account stay reachable from header icons.
- Categories added on home below Flash Sale (admin
  categories, tile per category with app count); tap opens
  that category's apps (#/products?cat=...).
- Curved carousel, UNLOCK and See More Apps position
  unchanged. Assets v60.
- Carousel is full screen edge to edge: cards slide off
  both screen edges on drag/auto-slide, blurring and
  fading at the sides (edge mask + per-card blur), centre
  card stays sharp and readable.

## v61 (2026-12-31, Jan: carousel tap + story opening)
- Carousel tap fixed: pointer capture on the scene was
  retargeting the click away from the card anchor, so
  tapping a spinning card never opened detail. Drag now
  tracks on window; a real tap (<=7px move) opens the
  app, a drag still turns the ring and never navigates.
- Story-type animation: tapping any app (carousel,
  Flash Sale, all-apps grid, search/products) flies its
  icon in an arc into the detail hero over a soft veil
  (~480ms) while name/price rise in behind it. Back
  flies the icon home to the most visible copy of the
  card. Reduced motion: plain navigation, no clone.
  Assets v61.
- Flash Sale section deleted from home (Jan, same v61);
  categories now come right after hero / See More Apps.
- Loading Skip button removed (Jan, same v61); entrance
  still ends on Escape/focus/reduced motion.
- Soft SFX from Jan's file (trimmed, no music, no
  autoplay, only at the action moment): click tick,
  product select, add-to-cart pop, order unlock,
  order success chime. Files public/sfx-*.mp3.

## v62 (2026-12-31, Jan: clean search focus)
- Search input click no longer shows the green focus
  outline/border/ring; the bar keeps its calm neutral
  border and no shadow. Assets v62.

## v63 (2026-12-31, Jan: back button on subpages)
- Round white back button at the top of every subpage
  (search/products, category, detail, cart, checkout,
  account, orders, downloads, wishlist, support); home
  has none. Click goes to the previous in-app page
  (history back tracked in-app); a direct landing with
  nowhere to go back to falls back to home. Detail back
  keeps the story fly-home animation. Assets v63.

## v64 (2026-12-31, Jan: carousel up, green corner smaller)
- Carousel raised close under "Only for Android device" —
  the big empty gap between the line and the app cards is
  gone (shorter carousel box, negative top margin).
- Green corner wave made smaller and pushed up into the
  top-right corner, so the raised cards never sit on the
  green. Everything else unchanged. Assets v64.

## v65 (2026-12-31, Jan: detail full screen, English text)
- Product detail: floating Search slides down and hides
  (direct landing starts hidden, no flash; leaving detail
  it slides back up). Buy bar sits at the bottom edge;
  detail fills the screen with icon, name, category,
  price, save, What You Get, Details, How Access Works,
  More Apps and Add to Cart / Buy Now.
- All website text is English (Jan's rule for his sites):
  home, categories, cards, steps, FAQ, detail, cart,
  checkout, orders, support, footer, toasts. Admin-given
  product name/details stay as the admin wrote them;
  Bangla search synonyms stay invisible for search only.
  Untouched Bangla default FAQ migrates to English.
  Assets v65.
- Back is previous page, never undo: products search /
  category / stock toggle / sort / page replace the
  current history entry, so back leaves the page and
  the filter state stays exactly as it was on return.

## v66 (2026-12-31, Jan: Play Store-style list, distinct SFX)
- App lists are Play Store-style vertical rows everywhere
  (home All Apps, products/search/category, More Apps,
  saved apps): one column, small rounded icon left, name +
  category · stock in the middle, price right with old
  price / discount and a small SAMPLE under it. The two
  big cards side by side are gone. Tap still opens detail
  with the story animation; back returns to the list.
- SFX are now synthesized with Web Audio (no files, no
  music/background, gentle volume), each action clearly
  different: click = soft tick, product select = rising
  two-note blip, add-to-cart = round pop, back = soft
  descending sweep, order unlock = sparkle arpeggio,
  order success = warm bell chime, error = low descending
  buzz. Assets v66.

## v67 (2026-12-31, Jan: apply every taught button animation)
- Reel 15 UI effects all live on the light theme: shared-element
  story morph, skeleton handoff, search expand + smoked-glass
  live-search chip (result count), tap-pill glide remembered
  across re-renders (elastic stretch), directional tab/view
  slide, accordion reveal, toast swipe & stack, undo countdown
  ring, button-to-progress success/error morph, liquid heart,
  copy-to-check morph + copy chip, parallax header collapse
  (hero copy drift + compact solid header), origin-aware share
  menu + modal sheet, toggle squash, staggered list entry.
- Smoked-glass: live-search chip, cart +1 float absorbed into
  the header cart with badge pop/glow, copy chip, share bloom,
  elastic buttons everywhere, order lock slides to confirm
  (v56 unchanged). 36-ways layer: press .97, arrow slide 2px,
  shine (primary), border draw (ghost), liquid fill (black
  CTA), heart burst, error shake, delete wiggle + instant
  remove/undo, chip ripple, Search jelly + echo ring, share
  split/bloom, support bell wiggle. ChatGPT-card absorb on
  category tiles + cart; word-roll of category names under
  Categories (active sharp + green dot, neighbours blurred).
- Find Order / admin Login / Settings save use the button
  progress morph with error shake. Reduced motion: all of it
  still. Assets v67.

## v68 (2026-12-31, Jan: homepage content up)
- The large empty gap under the "App Store." header is
  removed: header bottom padding, home top padding and
  hero top padding are tightened, and home sections sit
  a little closer, so PREMIUM APPS, UNLOCK, Only for
  Android, the carousel, See More Apps, Categories and
  the app list all start higher with calm breathing
  room. Desktop top spacing tightened the same way.
  Assets v68.

## v69 (2026-12-31, Jan: remove SAMPLE everywhere)
- No SAMPLE label anywhere on the website: hero carousel,
  app rows/tiles, detail, cart, checkout/order lines and
  admin (product list and edit form) show no SAMPLE text.
  Stored seed names/details are stripped on display
  (displayName/cleanDetails), so no "Sample:" prefix or
  sample note is ever visible. Layout unchanged.
  Assets v69.

## v70 (2026-12-31, Jan: small See More Apps below app list)
- A small "See More Apps" pill sits at the right corner
  below the home app list, above How to Buy. It goes to
  the same place as the hero See More Apps button
  (#/products). Assets v70.

## v71 (2026-12-31, Jan: Play Store slide rows with peek)
- Home All Apps is a Play Store-style horizontal pager:
  columns of three app rows slide sideways, the next
  column peeks in at the right edge (~44px at 390px),
  scroll-snap proximity, hidden scrollbar, vertical page
  scroll never blocked (touch-action pan-x pan-y). Rows
  keep small icon, name, category · stock, price right;
  tap opens detail. Home pager is excluded from the
  vertical grid stagger so row text is never faded.
  Assets v71.

## v72 (2026-12-31, Jan: smoother story animation)
- Tapping an app flies its icon into the detail hero on a
  staged smooth path: it rises to the hero row first, then
  glides sideways into its slot while growing — it never
  crosses over the app name. The veil stays near-opaque
  until the icon is clear of the text zone and the detail
  name/price rise in only after the icon settles above
  them. Back is the mirror: slide to the destination
  column first, then descend straight into the slot.
  Page scale during opening removed (it shifted the
  landing spot and made the icon jump on land).
  Assets v72.

## v73 (2026-12-31, Jan: carousel never pauses at the arc)
- Hero carousel motion is continuous: expansion now starts
  at 1.9s, overlapping the tail of formation instead of
  waiting for it to finish, and the ring spins from the
  first frame, ramping 2 -> 5 deg/s across the entrance
  into the idle turn. Formation -> arc -> expansion ->
  idle rotation is one unbroken flow with no held frame,
  so it never looks like the animation has ended.
- After a drag/wheel the spin eases back in (0.6s grace,
  full by 1.8s) instead of sitting still for 2.5s.
  Drag/swipe/wheel, click-to-detail, reduced motion
  (settled, still) unchanged. Assets v73.

## v74 (2026-12-31, Jan: delete Choose Your App section)
- The home 'Choose Your App' final-CTA section is deleted
  entirely, box included (heading, Drive-access line and
  View Apps button). FAQ now flows straight into the
  footer. Assets v74.

## v75 (2026-12-31, Jan: slow scroll moves the page)
- Page-level scroll-snap removed: the v34 y-proximity
  snap with section snap-align pulled a slow drag back
  to the section start, so the page only moved on a
  fast flick. Home page scroll is now fully native at
  any speed. Carousel (touch-action pan-y) and app
  pager (pan-x pan-y) keep horizontal snap only;
  vertical drags starting on them scroll the page.
  Assets v75.

## v76 (2026-12-31, Jan: Buy bar fixed at bottom)
- Detail Add to Cart / Buy Now bar no longer rides up
  when scrolling up: the --vv-offset lift (bottom calc
  plus translate, a double lift) is removed for the
  Buy bar only. It stays fixed 14px from the bottom
  (24px desktop) in both scroll directions. Assets v76.

## v77 (2026-12-31, Jan: hide Search on cart)
- The floating round Search button slides down and hides
  on the cart page, same as product detail, and slides
  back up when leaving cart. Direct landing on cart starts
  hidden with no flash; detail <-> cart keeps it hidden.
  Assets v77.

## v78 (2026-12-31, Jan: hold-to-checkout lock + key)
- Cart "Proceed to Checkout" is now "Hold to Checkout":
  a plain click does nothing. Holding flies every cart
  app icon in an arc into the gold lock at the button's
  left (green badge counts them in), the lock slides to
  the key waiting in the middle, the key turns and the
  shackle opens, then the lock slides right unlocked
  ("Unlocked") and checkout opens. Releasing early
  rewinds the whole sequence and stays on cart; a short
  tap shows "Press and hold to checkout". Keyboard hold
  (Space/Enter) works the same; reduced motion keeps the
  hold with a short fill and no flying icons. Assets v78.

## v79 (2026-12-31, Jan: realistic lock + key)
- Hold to Checkout and Place Order share one big glossy
  3D-style brass padlock (bevelled body, steel shackle,
  deep keyhole, rivets, shadow) and a matching gold key,
  not a small flat emoji key. Cart: items fly into the
  lock, the lock moves right, the key comes in from the
  right, its tip meets the exact centre of the keyhole
  and pauses without wrapping over the lock body, then
  inserts (shaft shortens, teeth vanish inside), turns
  90 degrees, and the shackle clicks open with a soft
  green glow before "Unlocked" and checkout. Releasing
  early rewinds the whole sequence. The count badge sits
  clear above the lock and never covers its body.
  Place Order follows the same insert-pause-turn-open
  sequence; "Order Placed" still shows only after the
  real order API succeeds. Assets v79.

## v80 (2026-12-31, local only — not live)
- Plans: every app 1 Year ৳100 / Lifetime ৳300; bundle any
  5 apps ৳100 or any 15 apps ৳300 on the 1 Year plan
  (best bundle total auto-applies, e.g. 6 yearly = bundle
  5 + 1). Detail plan picker, cart/checkout plan labels,
  bundle saving line. Ordering stays paused with an honest
  notice until Jan sets each app's real Drive link in
  admin; Drive link still opens only after payment
  confirmation and closes again on reject/revoke.
- Admin slimmed to only what is needed: Dashboard (sales /
  orders / pending + waiting confirmations), Apps
  (add/edit/delete, category, 1 Year + Lifetime price,
  logo upload, details, Drive link, featured, stock),
  Orders (confirm/revoke/reject, WhatsApp), Settings
  (General: store name, tagline, support WhatsApp, bundle
  prices; Payment: bKash/Nagad/Rocket). Removed from the
  panel: Customers page, Categories page, sales chart,
  Landing/Notifications/Appearance/Free-services tabs,
  Duplicate, Preview Style, Old Price and Includes fields.
  Category is still chosen per app in the app form.
- Admin text alignment fixed at 390px: nav is a 3-column
  grid (nothing cut off), app list is aligned rows instead
  of an overflowing table, settings tabs are two equal
  tabs, bundle/price fields sit side by side, stat rows
  align icon-label-value, order filters fit one row.
  Overflow 0 at 390px on every admin screen.
- Catalog: exactly the 29 verified apps in order — CapCut
  Pro, InShot, Wink, KineMaster Pro, Filmora Premium,
  Alight Motion Pro, VN Video Editor, PowerDirector,
  PixLab, PicsArt Pro, Adobe Lightroom Premium, Remini
  Pro, Hypic Premium, EPIK, Photoroom, DramaBox,
  ReelShort, DramaWave, GoodShort, NetShort, ShortMax,
  Netflix, MX Player, CamScanner, PDF Editor, Truecaller,
  WPS Office Pro, Eyecon Premium, TeraBox Premium.
  Categories/counts: Video Editing 8, Photo Editing 7,
  Short Drama 6, Streaming 2, Utilities 6. Every app is
  1 Year ৳100 / Lifetime ৳300; the 5/15 bundles use the
  same list. All SAMPLE labels and old sample products are
  removed; migration replaces the old catalog while keeping
  orders, payment settings, and any real Drive link, stock,
  featured flag or admin-uploaded logo for the same app.
  Each app has a clear 512px real logo in public/logos/
  (Pinterest-sourced where a pin image was available;
  otherwise the clearest large real app icon found), Wink
  included and visually checked with all 29. Assets v80.

## v81 (2026-12-31, local only — not live)
- Fix: live v80 detail showed Lifetime ৳100 because the
  deployed server.js predated plans and its publicProduct
  did not expose lifetimePrice (frontend fell back to the
  yearly price). server.js MUST be included in the v81
  deploy. Data repair (catalogVersion 81) also fills a
  missing/non-positive lifetimePrice with ৳300 on the 29
  catalog apps in already-saved v80 data, preserving
  orders, payment settings, Drive link, stock, featured,
  admin logo and any admin-set Lifetime price.
  Assets v81.


## v82 (2026-12-31, local only — not live)
- Product detail header: cart icon button sits beside the
  Share button and opens the cart page. Add to Cart clones
  the real app icon, lifts it from the detail hero and arcs
  it smoothly into that cart button, shrinking as it is
  absorbed; the cart badge counts up and pops only when it
  lands. If the hero is scrolled out of view the icon starts
  from above the buy bar instead. Reduced motion: no flight,
  badge updates at once. Buy Now is unchanged. Assets v82.
  Human NOT PASS fix: the flying icon is only a clone and the
  real big hero icon always stays in place — adding to cart
  no longer re-renders the detail page (that replayed the
  hero fade and left empty space where the icon was).

## v83 (2026-12-31, local only — not live)
- Fix: choosing a checkout payment method (clearest on
  Rocket) slid the whole checkout form sideways, so the
  green selected state sat offset from its row. Payment
  selection no longer triggers the directional page slide;
  bKash/Nagad/Rocket green stays exactly on its own row.
  Paste button sits inside the Transaction ID field on the
  right (v67 copy-chip rule had made it position:relative,
  dropping it outside); typed text never runs under it.
  Support "How buying works" text darkened (was pale
  dark-era grey on white); page cannot widen sideways
  during slide animations.
  Assets v83.

## v84 (2027-01-01, Jan: admin data must never be removed by updates)
- Owner data (Drive links, bKash/Nagad/Rocket numbers, prices,
  stock, orders, settings) is never deleted/reset by an
  update; only Jan deleting it himself removes it. Seed is
  only for completely empty data; migrations touch only
  untouched seed/sample data (v80 price reset can no longer
  run over owner data).
- Empty remote DB (Supabase/Postgres) first imports the
  existing local JSON state instead of seeding. If the
  remote DB fails to load, remote saves are blocked for that
  process and /health reports degraded — fallback/seed can
  never overwrite real remote data. An unreadable local
  data file is never overwritten.
- Admin Settings -> Backup: Download Backup (full state
  JSON, admin-only) and Restore from file with confirm;
  an invalid file changes nothing.
- Live is still JSON mode (ephemeral) until Supabase/Neon
  env is set. Safe switch order: backup live data FIRST,
  set env + deploy, restore the backup in admin, verify
  counts, redeploy once more and verify data survives.
  Assets v84.
- Direct download: a stored Drive FILE link is served (only
  after payment confirmation) as a one-click
  drive.usercontent.google.com/download?id=...&export=download
  &confirm=t URL derived at serve time — the stored link is
  never changed, confirm=t skips Google's large-file scan
  page where APK downloads stalled. Button reads
  "Download App". Folder/other links keep "Open Drive
  Access". Before confirmation neither link nor file ID
  appears in any customer response.
- Admin new-order alerts: entering admin asks once per
  browser session for notification permission (Allow /
  Not now). While admin is open, /api/admin/notifications
  is polled every 10s; a new order updates the Orders
  badge instantly, shows a popup list (View Orders /
  Later), plays the select SFX, and fires a browser
  Notification when permission was granted.
- Admin Apps search (v85): typing filters the app list
  instantly by partial, case-insensitive name match;
  count shows "N of M apps" while searching, a clear
  button restores all apps, and no match shows
  "No apps found". Filtering is display-only — Edit,
  Delete and Drive-link status are untouched and no
  data is changed or removed. Assets v85.
