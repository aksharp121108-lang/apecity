# ApeCity website

An informational website concept for ApeCity in Sanpada, created as a Website Development project. It uses semantic HTML, CSS for layout and animation, and a small vanilla JavaScript file for navigation, the zone selector, gallery lightbox, video controls and music player. There is no build step or booking flow.

## Media

The site uses credited public photographs and video from ApeCity's launch coverage, the official Orangutan TV arena tour, and publisher trailer embeds. External media needs an internet connection. The CSS keeps a designed dark-orange fallback if an image host is unavailable.

Optional venue-owned assets can be added locally:

- `images/arena.jpg`, `images/pc.jpg`, `images/ps5.jpg`, `images/sim.jpg`, `images/watch.jpg`, `images/nest.jpg`, `images/bootcamp.jpg`, `images/cafe.jpg`, `images/team.jpg`
- `images/logo.png` for the brand mark beside the text wordmark
- `videos/hero.mp4` for a muted looping video behind the home hero

Keep these paths relative. The home hero already has an image fallback if no local video is supplied.

## Venue details

The site links to ApeCity's official website and Instagram for current rates, opening hours, menus and game availability. A previously advertised introductory rate is clearly labelled as historical and may no longer apply; confirm current prices with the venue before visiting.

## Publish on GitHub Pages

Upload the contents of this folder to the existing `apecity` repository, preserving the HTML pages, `style.css`, `script.js`, `images/` and `videos/` paths. GitHub Pages can then serve the static files from the configured branch.
