# ApeCity website

A static, multi-page student website about ApeCity in Navi Mumbai. Open `index.html` locally or publish the folder contents to GitHub Pages; no build step is required.

## Intro media

The intros use bundled assets and CSS motion; no intro embeds YouTube or trailer footage. The home intro uses a wide Jason and Lucia image from Rockstar's official media page. The esports intro layers player portraits over a local LAN gaming clip. The Games intro uses local Formula car footage. Both clips are included in `videos/` and have no YouTube dependency.

The Formula car clip is by Dylan Spangler on Pexels: https://www.pexels.com/video/montreal-grand-prix-17324151/ . The esports clip is by RDNE Stock project on Pexels: https://www.pexels.com/video/young-men-in-video-gaming-tournament-7915034/ . Autoplay starts muted; the F1 intro's Enable engine audio button turns on the clip audio and a light synthesized engine note. Browsers require that tap before sound can start.

Separate arena and game reels elsewhere on the site may still use YouTube; those are not part of an intro.

## Music and pricing

After a Spotify track starts, its large picker closes. A small music icon remains; selecting it opens the picker to change tracks or use the close control. Playback stays mounted while moving between the site's information pages.

The contact page transcribes the supplied ApeCity price references. Weekend figures use the requested 1.5× calculation, the weekday PlayStation offer is separate, and private-room pricing is omitted.

## Publishing

Upload the contents of this folder to the root of the GitHub Pages repository, including the HTML files, `style.css`, `script.js`, `images/` and `videos/`.

This is a student concept site, not an official ApeCity booking service.