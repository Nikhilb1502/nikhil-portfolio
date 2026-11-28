# Nikhil B — Portfolio

A responsive portfolio built with plain HTML, CSS, and JavaScript. No build step or package install is required.

## Preview locally

Open `index.html` in a browser, or run a local server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Upload the contents of this folder to the root of the `nikhil-portfolio` repository, keeping `index.html`, CSS, JavaScript, and the `assets/` folder together.
2. In the repository, open **Settings → Pages**.
3. Choose **Deploy from a branch**, select `main` and `/ (root)`, then choose **Save**.
4. GitHub Pages publishes updates to `https://nikhilb1502.github.io/nikhil-portfolio/` after each commit.

## Publish with Netlify

1. Choose **Add new site → Import an existing project** and connect the GitHub repository.
2. Leave the build command blank and use `.` as the publish directory.
3. Deploy the site. Netlify will provide a public URL.

## Notes and privacy

The visitor note form requires no account. It downloads each note as a Markdown file and keeps a local copy in that visitor's browser. The static GitHub Pages site cannot write visitor submissions into this repository or send them to Nikhil on its own. To maintain a shared log, append notes visitors send you to `visitor-notes.md`.

The optional GoatCounter integration in `analytics.js` is inactive until `SITE_CODE` is set. Add the public site code from your GoatCounter subdomain to enable anonymous visit counts. Do not add a password or API key.

## Site files

- `index.html` — portfolio content and sections
- `styles.css`, `marking.css`, `guestbook.css` — responsive visual design and motion
- `script.js` — navigation, reveals, and hero motion
- `guestbook.js` — section-aware avatar insights and local Markdown note download
- `analytics.js` — optional GoatCounter visit counter
- `nikhil-portrait.jpg` — portrait supplied for the portfolio
- `assets/favicon.svg` — site icon
- `visitor-notes.md` — optional shared notes log maintained by the site owner
