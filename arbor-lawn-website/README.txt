ARBOR LAWN TREE SERVICE — NEW WEBSITE
=====================================

WHAT'S IN THIS FOLDER
---------------------
  index.html              The homepage (all sections + quote request form)
  pine-beetle-guide.html  Tree care article: southern pine beetles
  css/styles.css          All styling (colors, fonts, layout, responsive rules)
  js/main.js              Mobile menu, scroll animations, quote form, year
  img/                    All photos, logo, favicons, social share image
  robots.txt              Search crawler rules
  sitemap.xml             Helps Google find your pages

Everything is plain HTML/CSS/JS — no build step, no database, nothing to install.
It works on any web host.

HOW TO UPLOAD
-------------
1. Unzip this folder.
2. Upload EVERYTHING inside the "arbor-lawn-website" folder to your web host,
   into the folder that serves your domain (commonly "public_html", "www",
   or "htdocs").
   - The file index.html must sit at the top of that folder.
   - Keep the css/, js/, and img/ folders exactly as they are — index.html
     references them by those paths.
3. If you use cPanel: File Manager -> Upload (or use "Extract" after uploading
   the .zip directly into public_html, then move files out of the subfolder
   so index.html sits directly in public_html).
4. If you use Netlify / Vercel / Cloudflare Pages: drag the unzipped folder
   into their deploy drop-zone, or push it to a Git repo and connect it.
5. Visit your domain and hard-refresh (Ctrl+F5 / Cmd+Shift+R) to see the
   new site.

Note on the quote form: it opens the visitor's email app with the request
pre-filled and addressed to arborlawnappt@hotmail.com. If you later want the
form to send directly without opening an email app, sign up (free) at
formspree.io, then replace the mailto logic in js/main.js — a comment-free,
copy-paste instructions are in that file's form section.

QUICK EDITS YOU MIGHT WANT
--------------------------
- Phone number: search for "919-823-7819" in index.html,
  pine-beetle-guide.html, and js/main.js.
- Email address: search for "arborlawnappt@hotmail.com".
- Colors: edit the values at the top of css/styles.css under ":root"
  (--green = main brand green, --safety = emergency orange).
- Headline / wording: all text lives directly in index.html.

FONTS
-----
The site loads Archivo + Inter from Google Fonts (requires the visitor to be
online, which any website visitor is). If you ever need it fully offline,
download the two font families from Google Fonts and add @font-face rules.

CREDITS
-------
Photos: Arbor Lawn's own job-site photography (downloaded from the original
arborlawninc.com media library). Logo: original Arbor Lawn emblem.
