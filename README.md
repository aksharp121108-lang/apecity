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

Put local photos in `images/`. Replace the hero and reel `data-youtube` IDs with videos you have permission to embed. Reels load muted only while visible and are unloaded after scrolling away. `images/watch-crowd-2.webp` is used for the close community watch-party crop. `images/cafe-food.jpg` is the café photo currently available; the public café listing provides menu categories, but no verified dish-specific video source was found, so the café page uses the official general ApeCity venue tour and labels it as such.

The music picker uses Spotify's iframe API. It stays visible until playback starts, then collapses to the compact controls. The same player remains mounted during in-site page transitions and stops only when the visitor uses the stop control. ADÉLA's “Nicole Kidman” starts at 10 seconds; Brent Faiyaz's “Full Moon (Fall in Tokyo)” starts at 15 seconds. Dark mode is the default; the header switch remembers an optional light-mode choice.

Home, Games, Zones, About and Esports each have their own skippable intro, shown once per session per page. Their sequences last 7.8–9.5 seconds, with reduced-motion visitors getting a shorter, static treatment. The intros embed official trailers or event footage from YouTube (GTA VI / Rockstar Games, F1 The Movie, Spider-Man: No Way Home, Thor: Ragnarok, and the WCG National Showdown) with muted autoplay and CSS HUD effects. The clips remain hosted by their publishers; the site does not download or rehost them.

## Pricing and venue facts

ApeCity pricing shown on the contact page is transcribed from the two rate-reference screenshots supplied for this update: PC from ₹99/hour, PC Happy Hour ₹70/hour (Mon–Thu, 3–7 PM), PS5 offers and controller rates, and racing simulator rates of ₹250/30 minutes or ₹450/60 minutes. Weekend PS5 and private bootcamp-room rates were not shown, so the site labels those as unlisted instead of guessing. The screenshots do not include a publication date or offer-stacking terms; confirm current details with ApeCity.

- [Chug & Chow by Ape City public listing](https://www.zomato.com/mumbai/chug-chow-by-ape-city-sanpada-navi-mumbai)
- [ApeCity venue overview video](https://www.youtube.com/watch?v=valIy6nTP80)

Venue equipment, prices, menu, hours and contact details can change. Confirm with ApeCity before visiting. The published visitor-facing location is presented as Navi Mumbai; the full postal/locality wording may still appear in third-party links.

## Attribution

Game titles, character names, screenshots and trailers belong to their respective publishers. This independent student project is not affiliated with those publishers or an official ApeCity booking service.
