# Bailey O'Regan — personal site

Live at https://baileyoregan.com (hosted free on GitHub Pages).

## What's in here

| File | What it does |
|------|--------------|
| `content.js` | **All the words on the site.** Edit this to change the text. |
| `render.js` | Puts the text from content.js onto the page. You usually won't need to touch it. |
| `nav.js` | Switches pages when you click a sidebar tab (with the wave transition). |
| `index.html` | The page structure. Each sidebar tab is a `<section class="page">`. |
| `style.css` | Colors, fonts, layout. |
| `CNAME` | Tells GitHub Pages to serve the site at baileyoregan.com. Don't delete it. |

There's no build step: what's in this folder is exactly what gets published.

## Changing the text

1. Open `content.js` in any text editor.
2. Change the text between the quotes, e.g. `tagline: "Designer & developer"`.
3. Save the file.

To preview before publishing, just double-click `index.html` to open it in your browser.

## Adding pictures or links to your work

Each project in the `work` list in `content.js` has "pieces", and each piece has an
`image` and a `link`:

1. Put the picture in the `images` folder (e.g. `images/fanfare-website.jpg`).
   JPG or PNG, around 1200px wide is plenty.
2. In `content.js`, fill it in: `image: "images/fanfare-website.jpg"`.
3. To link to the real thing, fill in `link: "https://..."`. A "View it →" link appears.

Leave either one as `""` and that piece just shows the text.

## Publishing your changes

In Terminal, from this folder:

```bash
git add -A
git commit -m "Describe what you changed"
git push
```

GitHub rebuilds the site automatically. Changes are usually live within a minute or two
(refresh with Cmd+Shift+R if you still see the old version).

## If something breaks

- Check the build status: `gh run list` or the **Actions** tab on GitHub.
- Undo the last change: `git revert HEAD` then `git push`.
