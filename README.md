# Crystal Peak Lookout

Direct-booking site for a restored 1959 fire lookout near Fernwood, Idaho. Static HTML, built with [Astro](https://astro.build). The public URL is a placeholder until DNS for `crystalpeaklookout.com` points at a host.

No owner biography is on the site, and none should be added.

## Develop

```bash
npm install
npm run assets   # OG image, small hero poster, icons. Safe to re-run.
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview  # serve dist/
```

Deploy the `dist/` folder only. Do not publish the repository root. `docs/source-briefs/` is internal source material and is not part of the built site.

Any static host works (Netlify, Cloudflare Pages, S3, nginx). The build uses trailing slashes (`/the-lookout/`), so the host should serve each route as a directory with `index.html`.

## Edit the copy

| What | Where |
| --- | --- |
| Page prose | `src/pages/*.astro` |
| FAQ questions and answers | `src/data/faq.ts` (the FAQPage structured data is generated from this file) |
| Name, tagline, approximate map point, town | `src/data/site.ts` |
| Primary navigation | `src/data/site.ts` (`nav`) |
| Footer links | `src/components/Footer.astro` |
| Journal list | `src/data/journal.ts` |
| Photo order, captions that flag a photo, and which photos are held | `src/data/photos.ts` |
| Alt text | `src/data/alt-text.json` |
| Colors and type | `src/styles/global.css` |

The domain is set once, in `astro.config.mjs` (`site`). Canonical URLs, Open Graph, JSON-LD, the sitemap, and `robots.txt` all use it. Change it there before launch if the host is different.

Town-only address in structured data: Fernwood, ID 83830. The map coordinate is Fernwood rounded to two decimals, not the driveway. Do not add a street address, gate note, or lock instruction anywhere in this repo.

## Photos

Curated JPGs live in `src/assets/photos/`. The build makes responsive WebP and JPEG files at 480, 800, 1200, 1600, and 2400 pixels wide, never wider than the source. Originals whose long edge is 1280px or less are marked `limited` and are used in columns, not as full-bleed heroes.

Alt text is the sentence in `src/data/alt-text.json`, keyed by filename without the extension.

Three usage groups, set in `src/data/photos.ts`:

- `public` — used on the marketing pages
- `unconfirmed` — snowcat and fire-pit frames, shown only in the gallery under “not a current promise”
- `model-release` — identifiable people, held at `/gallery/#held` until releases are confirmed

To add a photo: drop the JPG in `src/assets/photos/` with a descriptive kebab-case name, add alt text, and add a row to the `meta` and `order` lists in `photos.ts`. The build fails if either is missing.

## Swap the hero video

The homepage film is a preview reel (stills plus a short clip), labeled on the page. Replace it by putting new files at the same paths:

- `public/hero/crystal-peak-fire-lookout-hero-loop-1080p.webm`
- `public/hero/crystal-peak-fire-lookout-hero-loop-1080p.mp4`
- `public/hero/crystal-peak-fire-lookout-hero-poster.webp`
- `public/hero/crystal-peak-fire-lookout-hero-poster.jpg`

Keep the video muted, with no audio track. The `<video>` tag already has `autoplay`, `muted`, `loop`, `playsinline`, and a poster. If the filenames change, update `src/pages/index.astro`.

Then replace the poster JPG and run `npm run assets` so the 960px mobile poster and the 1200×630 share image (`public/og/crystal-peak-lookout.jpg`) match the new frame. When the film is a real walk-up, delete the “Preview film” line in the hero.

Reduced motion and data-saver mode leave the poster up and do not play the video. That behavior is in the inline script on the homepage and the `hold-motion` class in `src/layouts/Base.astro`. Leave it in place.

## Drop in the OwnerRez widget

OwnerRez is the booking engine this site is built for (see `docs/source-briefs/booking-options.md`). It syncs with a new Airbnb listing. Booking history and ratings from a previous listing do not carry over. Guest words already published on `/reviews/` stay.

1. In OwnerRez, copy the **Book Now** widget embed.
2. Open `src/pages/book.astro`. Inside `<div id="booking-widget">`, paste the snippet under the `OWNERREZ WIDGET` comment. Remove the `<Placeholder>` block and the fake calendar above the comment. Leave the `id="booking-widget"` on the wrapper.
3. Copy the **availability calendar** widget. Paste it into `<div id="availability-widget">` in `src/pages/the-lookout.astro`, under the `OWNERREZ CALENDAR` comment, and remove that placeholder.
4. Rebuild. If the widget is an iframe, keep a heading near it (the booking page already has “Check availability”) and keep the inquiry form as a fallback.

The homepage date form sends `?arrive=&depart=` to `/book/`. A small script on the booking page prints those dates above the widget. Point the OwnerRez embed at that query string if the widget supports it.

Rates should come from the widget, not from hard-coded numbers. Do not type a nightly rate into the page.

The inquiry form (`src/components/ContactForm.astro`) and the footer form do not send. They show a placeholder message. Connect them later to a form service or to email, and put the public address in `src/data/site.ts` only when you want it visible. Structured data leaves telephone and email out while those fields are null.

Click tracking is a no-op until you add Plausible (or similar). Book links use `data-track="book"`. The layout calls `window.plausible` if it exists. No analytics script is loaded.

## SEO that is already in the build

- Unique `<title>` and meta description per page, taken from the content brief
- One `h1` per page, canonical URL, Open Graph and Twitter card
- JSON-LD: `WebSite` and `Organization` on every page; `VacationRental` / `LodgingBusiness` on the home page and The Lookout; `FAQPage` on the FAQ and on The Lookout (only the questions visible there); `Article` on History; `ImageGallery` on the gallery; `BreadcrumbList` on inner pages
- No `aggregateRating`, no review markup, no `VideoObject` (the hero is still a preview reel)
- `sitemap-index.xml` from `@astrojs/sitemap`, and `robots.txt` pointing at it
- Responsive images, lazy loading below the fold, self-hosted fonts with `font-display: swap`

## Do not publish

These are easy to add by accident. Leave them out until they are true, and some of them never belong on the site.

- A street address, GPS pin of the driveway, gate instructions, lock or padlock codes, caretaker names or phone numbers
- Review counts, Superhost, Guest Favorite, `aggregateRating`, or Review JSON-LD. `/reviews/` may show the single Airbnb average rating and quotes guest words verbatim. It does not add a review count, Superhost, Guest Favorite, `aggregateRating`, or Review JSON-LD.
- The previous host’s name, other properties, or “as seen in” press
- A nightly rate, until it is set in OwnerRez
- Smoke or carbon monoxide alarms (install them first, then add one sentence)
- A final acreage. The page says the number is unconfirmed (about 12 vs. 13)
- An elevation for this ridge
- “Open all winter” or a named snowcat / shuttle / side-by-side as something guests can buy
- A deck fire pit as a current amenity
- Pets, check-in times, or a cancellation policy, until they are chosen
- “Licensed” or “insured”
- People photos in ads, until model releases are confirmed

## Placeholders still needing real content

Each one is marked on the page with the word **Placeholder**, except the hero film note, which is a caption.

1. Hero film is a preview reel, not a finished walk-up.
2. OwnerRez Book Now embed in `#booking-widget` on `/book/`.
3. OwnerRez calendar embed in `#availability-widget` on `/the-lookout/`.
4. Inquiry form and footer form do not send. No public email or phone.
5. Nightly rate, fees, taxes, minimum stay, damage deposit.
6. Cancellation policy.
7. Check-in and check-out times. Lock details stay off the site even after they exist.
8. Direct-booking perk, and the new Airbnb listing URL.
9. Pet policy.
10. Bed size (queen in an old listing, a full mattress in a supply note).
11. Towels, linens, and what the kitchen is stocked with.
12. Toilet model (composting bucket vs. dry-flush cartridge).
13. Which cell carriers work at the cab.
14. Acreage, after a survey or the title (about 12 vs. 13).
15. Winter access: method, price, and whether any ride is offered.
16. What happens if a guest cannot drive the 4WD driveway, including parking at the bottom.
17. Spring access conditions.
18. A real autumn photograph. Fall copy is up; the picture is a summer sunset standing in.
19. Sauna capacity, operating limits, and confirmation of the torch and firestarter.
20. Deck fire pit: older photo held back; recent reports say it was removed.
21. Smoke and CO alarms: not claimed. Install them, then add one line to the safety answer.
22. Add-ons: side-by-side ride, stargazing kit, firewood and ice bundle, winter ride. Each needs insurance, a waiver, and a price.
23. Stargazing kit contents.
24. People photos, pending model-release confirmation (`/gallery/#held`).
25. Snowcat photos are an earlier season and are not transport.
26. Photographer credit.
27. Final logo. The mark in the header is a working stand-in.
28. One neutral “today” sentence on the history page, with no person’s name, if you want a line about new stewardship.
29. Social profile URLs (`sameAs` is omitted until they exist).
30. Summer ventilation / opening windows.
31. Journal essays marked **Planned**. They are not separate URLs yet.
32. Missing pictures: the driveway, fall, spring, the stair as a guest sees it, the sauna in winter, and higher-resolution summer frames.
33. Analytics, Google Business Profile, and Google Vacation Rentals. Those are accounts, not pages.

`docs/source-briefs/` has the content brief, the booking comparison, the asset manifest, and the alt text the pages were written from.
