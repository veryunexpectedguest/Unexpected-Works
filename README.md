# My Creations

A responsive multi-page static website for GitHub Pages.

## Preview locally
Open `index.html` in a browser. For a local server, run:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Publish with GitHub Pages
1. Create a GitHub repository named `my-creations`.
2. Upload the contents of this folder to the repository root (not the enclosing folder).
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site.

## Add screenshots
1. Create a folder such as `assets/creations/visville/`.
2. Put screenshots in that folder.
3. In `js/creations-data.js`, add an `images` array to the matching project object, e.g.:
   `"images": ["assets/creations/visville/screenshot-1.png", "assets/creations/visville/screenshot-2.png"]`
4. Open that project's detail page. The thumbnail gallery and lightbox will appear automatically.

## Edit project details
Edit `js/creations-data.js`. Each item has an ID, title, category, description, and optional credit, featured, newest, and isBLGT fields.
The gallery order uses `dateOrder`; higher values appear first in Newest first.

## Notes
- The four featured projects are manually selected in the data file.
- The three BLGT versions are separate gallery entries and also appear on the BLGT page.
- Projects with unknown ownership are not automatically credited to UnexpectedGuest.
- `creation.html?id=project-id` is the reusable detail-page template; each project has its own link and page content.
- Google Fonts are loaded from Google Fonts; the site falls back to system fonts if unavailable.
