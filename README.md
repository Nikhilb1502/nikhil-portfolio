# Nikhil B — Portfolio Website

A deployable, responsive portfolio site built with plain HTML, CSS, and JavaScript. There is no build step, framework, or required package install. The project is designed to work on GitHub Pages, Netlify, or any static web host.

## Preview locally

Open `index.html` in a browser. For a local web server, from this folder run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a new GitHub repository (for example, `nikhil-portfolio`).
2. Upload the contents of this folder to the repository's root. Keep `index.html`, `styles.css`, `script.js`, and `assets/` at the root level.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then choose **Save**.
6. Wait for the Pages deployment to finish. The public URL will be shown in **Settings → Pages**, usually `https://<your-github-username>.github.io/nikhil-portfolio/`.

Updates pushed to the selected branch will publish automatically. If using a custom domain, add it in the same Pages settings and follow GitHub's DNS instructions.

## Publish with Netlify

1. Sign in to Netlify and choose **Add new site → Import an existing project**.
2. Connect the GitHub repository containing these files.
3. For build settings, leave **Build command** blank and set **Publish directory** to `.` (the repository root).
4. Choose **Deploy site**. Netlify will provide a public `*.netlify.app` URL.

Alternatively, use Netlify's manual deploy flow to drag this project folder (or its ZIP contents) into the deploy area. To update the site, upload the updated folder again or connect a Git repository.

## Personalize before publishing

- **Portrait:** `assets/avatar-monogram.svg` is an abstract monogram placeholder and does not depict a person. Replace it with a portrait you have permission to use. In `index.html`, change the `<img>` source in the hero avatar to your image path. No Google profile image was retrievable through the connected account tools during this build, so none is included.
- **Content:** Check all resume-derived copy, links and dates before publishing. The public contact section includes email and LinkedIn only; it does not display the resume phone number.
- **Social preview:** If desired, add a social sharing image and an `og:image` meta tag in `index.html`.
- **Fonts:** The site loads Manrope, DM Mono and Playfair Display from Google Fonts. System fallbacks are provided if those fonts are unavailable.

## Site contents

- `index.html` — all portfolio sections and resume-derived content
- `styles.css` — responsive visual design, animated diagrams, and reduced-motion support
- `script.js` — mobile navigation, scroll reveals, and pointer-responsive hero scene
- `assets/avatar-monogram.svg` — abstract profile placeholder, not a likeness
- `assets/favicon.svg` — site icon

Content is drawn from the resume provided for this project. The site does not add unsubstantiated business impact figures; the 88% forecasting accuracy is included as stated in the resume.
