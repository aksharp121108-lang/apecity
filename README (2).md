# ApeCity website

A static, multi-page student website about ApeCity in Navi Mumbai. Open `index.html` locally or publish the folder contents to GitHub Pages; no build step is required.

## Pages and media

The site uses semantic HTML, CSS and vanilla JavaScript. Its page intros use local artwork and CSS motion; none of the intros embeds YouTube or trailer footage. The home intro uses a wide Jason and Lucia image, while the esports intro shows player portraits. The Games intro uses a locally bundled Formula car clip with a visible sound button. Autoplay starts muted because browsers block autoplay with sound until a visitor opts in.

The F1 clip is a free Pexels video by Dylan Spangler: https://www.pexels.com/video/montreal-grand-prix-17324151/ . It is bundled at `videos/f1-car-intro.mp4`. The site's separate arena and game reels outside page intros may still use YouTube.

## Music and pricing

The Spotify picker opens when choosing or changing a track. After playback starts, it closes and leaves a compact track strip with Change and Stop controls. Playback continues while moving between the site's pages.

The contact page transcribes the supplied ApeCity price references. Weekend figures use the requested 1.5× calculation, the weekday PlayStation offer is kept separate, and private-room pricing is omitted.

## Publishing

Upload the contents of this folder to the root of the GitHub Pages repository, including the HTML files, `style.css`, `script.js`, `images/` and `videos/`.

The site is a student concept and is not an official ApeCity booking service.