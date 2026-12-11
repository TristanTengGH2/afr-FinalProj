# Many Thousand Go: Songs of Freedom

An un-essay for an African American history course. It looks at three songs from the slavery and Civil War era and asks:

> How did African Americans use songs to display their humanity and hopes for freedom within a society that denied them equal rights?

**Live site:** https://tristantenggh2.github.io/songs-of-freedom/

## The songs
1. **Go Down, Moses** (slavery and the first contraband camps, 1861)
2. **Many Thousand Go** (emancipation at Port Royal, 1861–63)
3. **We'll Soon Be Free** (Black soldiers and the pay gap, 1862–64)

## How the site works
- Plain HTML, CSS and JavaScript. No build step.
- `songs.js` holds all the content: lyrics, notes, sources, timeline, terms, and images.
- `app.js` builds the page from that content and handles tabs, hover/tap notes, reading mode, per-line links (`#thousand-4`), the audio player, and the pay-gap slider.
- `style.css` and `tabs.css` hold the design (dark and light themes, responsive layout, print rules).
- `Cited-Sources.docx` is the annotated, cited sources document.

When a note is a guess about what a lyric meant, it says so with words like "may" or "could".

## Running locally
```
npx http-server -p 8766 -c-1 .
```

## Credits
Texts: Higginson, *Army Life in a Black Regiment* (1870); Douglass, *Narrative* (1845). Images and audio are public domain via the Library of Congress and Wikimedia Commons. Full citations are in the site's Sources section and in `Cited-Sources.docx`.
