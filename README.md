# ApeCity website

A static, multi-page student concept for ApeCity in Navi Mumbai. Open `index.html` locally, or publish the folder contents to GitHub Pages. It uses semantic HTML, CSS, and vanilla JavaScript; there is no build step.

## Pages

- `index.html` — cinematic home, game showcase, zone selector, price context, venue footage, café feature and location.
- `zones.html` — arena areas and visitor guide.
- `games.html` — game titles and muted on-scroll trailer previews.
- `esports.html` — community and competitive esports context, player spotlights, and ApeCity's distinction from Orangutan's separate team training base.
- `cafe.html` — Chug & Chow menu categories and the available café photo.
- `gallery.html` — venue and community images.
- `about.html` — ApeCity and Orangutan context.
- `contact.html` — address, directions, hours and public contact links. No booking or reservation flow.

## Media

Put local photos in `images/`. Replace the hero and reel `data-youtube` IDs with videos you have permission to embed. Reels load muted only while visible and are unloaded after scrolling away. `images/watch-crowd-4.webp` is used for the clearer existing watch-party frame. `images/cafe-food.jpg` is the café photo currently available; the public café listing provides menu categories, but no verified dish-specific video source was found, so the café page uses the official general ApeCity venue tour and labels it as such.

The music picker uses Spotify's iframe API. Music is started only after a visitor selects a track; the compact dock stays available for changing or stopping playback. The iframe is kept mounted so playback can continue during in-site page transitions. Dark mode is the default; the header switch remembers an optional light-mode choice.

Home, Games, Zones, About and Esports each have their own short intro overlay, shown once per session per page and skippable at any time. The intros embed official trailers or event footage from YouTube (GTA VI / Rockstar Games, F1 The Movie, Spider-Man: No Way Home, Thor: Ragnarok, and the WCG National Showdown) with muted autoplay and CSS HUD effects. The clips remain hosted by their publishers; the site does not download or rehost them.

## Pricing and venue facts

ApeCity's exact gaming-session rate card was not publicly verifiable when this page was prepared. The homepage calls out PC and console hourly prices only as **nearby market examples**, not ApeCity tariffs. Sources:

- [Nearby Mumbai gaming-café rate examples](https://www.gamehood.in/blog/gaming-cafe-prices-mumbai)
- [Chug & Chow by Ape City public listing](https://www.zomato.com/mumbai/chug-chow-by-ape-city-sanpada-navi-mumbai)
- [ApeCity venue overview video](https://www.youtube.com/watch?v=valIy6nTP80)

Venue equipment, prices, menu, hours and contact details can change. Confirm with ApeCity before visiting. The published visitor-facing location is presented as Navi Mumbai; the full postal/locality wording may still appear in third-party links.

## Attribution

Game titles, character names, screenshots and trailers belong to their respective publishers. This independent student project is not affiliated with those publishers or an official ApeCity booking service.
