# Unfoggled

The website for [Unfoggled](https://www.youtube.com/@unfoggled). AI and money, made clear. Live at https://unfoggled.github.io

## Add an article
1. Copy the newest file in `_posts` and name it `YYYY-MM-DD-short-name.html`.
2. Change the block at the top: title, description (under 160 letters), date, link, picture, and the YouTube id, title and length if there's a film.
3. Put a 1280 x 720 picture in the main folder.
4. Write it the way you'd say it. Open with the answer. Use the questions people type into Google as headings. End with the sources, and paste the film's words into the `details` block.
5. New word that needs explaining? Add it to `ai-words.html` and link to it.

One with a future date stays off the site until that day. A small job (`.github/workflows/publish.yml`) rebuilds the site each morning at about 9:20 Central and tells Bing about the pages.

## What does what
- `_layouts/default.html`: the frame of every page, titles, sharing pictures and search data. `_layouts/post.html`: articles.
- `index.html`, `about.html`, `ai-words.html`: the fixed pages. `sitemap.xml` and `feed.xml` fill themselves in.
- `site.js`: plays a film in the page only after a click.
- The long `.txt` file is the Bing key. It's meant to be public.

Fonts: Zilla Slab and Atkinson Hyperlegible (SIL Open Font License).
