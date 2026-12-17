# Lea Jazbinšek — portfolio site

Plain HTML, CSS and JavaScript. No build step and no libraries: open `index.html` in a browser, or upload the whole folder to any static host (Netlify, GitHub Pages, your current host).

```
index.html        page structure and the fixed Slovenian texts
css/style.css     all styling (colours and spacing are variables at the top)
js/projects.js    every project: texts (SL + EN), images, order
js/main.js        language switch, filters, CV list, project pages
img/<project>/    web-sized images (WebP, max 1800 px)
files/            CV PDFs
sketchbook.html   Skicirka and Klasika carousels (css/sketchbook.css, js/sketchbook.js)
js/sketches.js    the sketches (SKETCHES) and pencil studies (CLASSICS), in order
img/o-meni/       photo stickers that pop up as balloons when you hover the name
video/            process video for Razumnih 20
cv.html, contact.html, project.html   redirects from the old site’s addresses
```

## Add a project
1. Make a folder in `img/` and export images as WebP or JPG, about 1800 px on the long side.
2. Copy one entry in `js/projects.js`, change the texts and image paths. Its position in the list is its position on the site.
3. The project opens at `index.html#your-slug`.

## Change a fixed text
Slovenian is in `index.html`; the English version of the same text is in the `EN` list at the top of `js/main.js` (same key as `data-i18n`).

## Add sketches
Put images in `img/sketchbook/` (or `img/klasika/`) at about 1200–1800 px and add a line to `SKETCHES` (or `CLASSICS`) in `js/sketches.js`. The order in the list is the order in the carousel.

## Publish on GitHub Pages
Replace the contents of the existing repository with this folder (keep any `CNAME` file if the site uses its own domain). The address stays the same because it comes from the repository name, not from the files.
