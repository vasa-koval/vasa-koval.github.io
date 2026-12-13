# Beval Games — static website

A responsive, framework-free website built with plain HTML, CSS, and JavaScript. No build step, package manager, or backend is required.

## Files

- `index.html` — homepage and app carousel
- `privacy.html` — Privacy Policies index and individual app policies
- `terms.html` — Terms of Service index and individual app terms
- `assets/js/data.js` — brand settings and the list of apps (the main file to edit)
- `assets/js/site.js` — renders the app cards, navigation, and legal pages
- `assets/css/styles.css` — all layout, responsive behavior, and colors
- `assets/images/app-placeholder.svg` — replaceable sample app artwork

## 1. Add or edit an app

Open `assets/js/data.js` and edit the `window.BEVAL_APPS` array. The starter entry is intentionally named **Your App Name** and has no Google Play URL; replace it with your real app information.

Example:

```js
{
  id: "two-color-maze",
  name: "Two-Color Maze",
  description: "A short description of the game, ideally one or two sentences.",
  image: "assets/images/two-color-maze.webp",
  playUrl: "https://play.google.com/store/apps/details?id=your.package.name",
  privacy: DEFAULT_PRIVACY_POLICY,
  terms: DEFAULT_TERMS_OF_SERVICE
}
```

For each new app:

1. Copy the starter object in `window.BEVAL_APPS`.
2. Give it a unique lowercase `id` using Latin letters, numbers, and hyphens. This ID is used in the page URL.
3. Set its name, description, image path, and Google Play URL.
4. Set `privacy` and `terms`. You can start with `DEFAULT_PRIVACY_POLICY` and `DEFAULT_TERMS_OF_SERVICE`, then override the text for that app. For example, copy a default object into the app record and edit its `intro`, `updated`, and `sections`.

The site automatically creates links for each app. Its pages use URLs like:

- `privacy.html?app=two-color-maze`
- `terms.html?app=two-color-maze`

You do **not** need to create extra HTML files for each app.

## 2. Add app images

Place screenshots, a feature graphic, or another suitable image in `assets/images/`, then set the `image` field to its relative path. The cards use a 16:9 image area; a 1200 × 675 image works well. JPG, PNG, and WebP are supported by browsers. Keep image file names simple, for example `my-app.webp`.

## 3. Set your logo and accent color

At the top of `assets/js/data.js`:

```js
window.BEVAL_SITE = {
  name: "Beval Games",
  tagline: "Independent app developer",
  accent: "#b9e7c8",
  accentStrong: "#73bd8c",
  logo: "assets/images/beval-games-logo.png"
};
```

Use your actual horizontal logo file and update `logo`. If `logo` is an empty string, the site displays a text-based Beval Games wordmark. Change `accent` and `accentStrong` to experiment with the green accent. The rest of the palette is in `assets/css/styles.css` under `:root`.

## 4. Edit Privacy Policy and Terms

Every app has its own `privacy` and `terms` data. The default objects are starter outlines only. Update all sections so they describe the app accurately.

**Important:** do not publish the starter legal text unchanged. In particular, check the actual data collected by the app and its SDKs (analytics, ads, crash reporting, authentication, cloud services, etc.), permissions, children's audience, account deletion, purchases, and contact details. The right wording depends on the app's real behavior and the countries where it is offered. The visible draft notice on legal pages should be removed from `assets/js/site.js` only after the content has been reviewed and completed.

A section has this structure:

```js
{
  id: "data-retention",
  title: "Data Retention and Deletion",
  paragraphs: [
    "First paragraph.",
    "Second paragraph."
  ]
}
```

For Privacy Policy pages, the `Contents` list is generated automatically from `sections`. Each entry links to its corresponding section. Keep section IDs unique within a policy. You can also add `items: ["First item", "Second item"]` to show a bullet list.

## 5. Preview and publish

For a quick local preview, open `index.html` in a modern browser. For a more realistic local test, run a static server from this folder, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

You can publish the folder as a static site on GitHub Pages, Netlify, Cloudflare Pages, or any ordinary web host. Upload the contents of this folder so that `index.html` is at the website root. No server-side code is required.

## Wording note

- **Privacy Policies** is suitable as the navigation/section name because it contains policies for multiple apps.
- **Privacy Policy** is the title on an individual app's page.
- **Terms of Service** works as the section name and individual page title.
