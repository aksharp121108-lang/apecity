# ApeCity — arena website concept

A dark, orange-accented, informational multi-page website concept for ApeCity in Sanpada. It is built with static HTML, CSS and a small vanilla JavaScript file. There is no build step, booking flow or slot reservation. All local links and media use relative paths for GitHub Pages.

## Pages

- `index.html` — cinematic hero, arena overview, games, community, venue tour and café.
- `about.html` — venue, Orangutan context, reported equipment, community events and review listing.
- `zones.html` — interactive guide to PC, console, sim racing, watch parties and the café.
- `games.html` — publisher artwork, game descriptions and opt-in trailer embeds.
- `cafe.html` — Chug & Chow overview, menu categories and clearly labelled indicative pricing.
- `gallery.html` — venue/event photography with keyboard-accessible image lightbox.
- `contact.html` — location, hours, map, contact links and current-rate guidance. It does not book or reserve a slot.

## Local media

The `images/` folder contains bundled, locally referenced photos and game artwork. These are used as actual `<img>` elements so the cards do not collapse into empty color blocks if a background image fails. A few images are from ApeCity's public coverage; game artwork belongs to the game publishers. Photo credits and original links are below.

The home hero uses the official ApeCity venue tour in a muted, looping YouTube embed. It starts muted and has a play/pause control. If a venue-owned video is available, replace that embed with a locally licensed clip and keep the existing `images/pc-arena.jpg` image as the poster fallback. Put local `.mp4` files under `videos/` and reference them with a path such as `videos/arena-loop.mp4`.

Music is opt-in. The floating button opens a Spotify audio embed with two selectable Justice and Tame Impala tracks. It does not open YouTube. Spotify playback needs an internet connection and may ask the visitor to sign in, depending on region/account.

## Sources and credits

- ApeCity official website and venue details: <https://apecity.gg/>.
- Official ApeCity arena tour by Orangutan TV: <https://www.youtube.com/watch?v=valIy6nTP80>.
- PC arena photograph: GuruGamer launch coverage, <https://gurugamer.com/esports/cyberpowerpc-powers-indias-first-org-led-esports-arena-with-high-performance-gaming-pcs-24583>.
- Orange PC floor and console lounge photographs: public ApeCity venue posts on LinkedIn, <https://www.linkedin.com/posts/jaishah7_apecity-orangutan-esports-activity-7334161621612687360-LDoQ>.
- ApeCity sign photograph: India Today Gaming, <https://www.indiatodaygaming.com/news/story/untitled-design-79180425033124>.
- Watch-party crowd photos: Orangutan community event recap, <https://community.iqoo.com/in/thread/166787>.
- Café food photograph and indicative menu/spend reference: Chug & Chow's third-party listing, <https://www.zomato.com/mumbai/chug-chow-by-ape-city-sanpada-navi-mumbai>.
- Public address, hours and review snapshot: LyfSkills directory listing, <https://discover.lyfskills.com/play/listing/2310>.
- Game images and videos are publisher/channel promotional materials; each title remains the property of its owner.

Regular gaming prices were not verified in a current public rate card, so the site directs visitors to check with ApeCity. Third-party ratings, menus, hours and estimates can change.

## Publish on GitHub Pages

Upload the contents of this folder to the existing `apecity` repository, keeping the HTML files, `style.css`, `script.js`, `images/` and `videos/` paths together. GitHub Pages can then serve the static files without a build step.
