# Unexpected Studio — GitHub Pages

A static portfolio website for Build Logic creations. All files are in the repository root so they can be uploaded individually through GitHub's web interface.

## Upload to GitHub without folders
1. Extract this ZIP on your computer.
2. Open your GitHub repository.
3. Choose **Add file → Upload files**.
4. Open the extracted `my-creations` folder on your computer and select **all files inside it** (not the folder itself).
5. Drag the selected files into GitHub's upload area, then commit the changes to `main`.
6. In **Settings → Pages**, use **Deploy from a branch**, branch `main`, folder `/ (root)`.

The repository root should contain `index.html`, `style.css`, `main.js`, and the other HTML/JS files. Do not put them inside a nested folder.

## Add screenshots
Put screenshot files in the repository root too. Then edit `creations-data.js` and add their filenames to the relevant project's `images` array. Example:

`images: ['visville-1.png', 'visville-2.png']`

Use exact filenames, including capitalization and extension. Commit the updated files. The detail page will display the screenshots and provide a lightbox viewer.

## Notes
- The featured projects are controlled by `FEATURED_IDS` in `creations-data.js`.
- The gallery's newest/oldest ordering currently follows the supplied inventory sequence (`dateOrder`). Adjust those numbers if the actual chronology differs.
- Ownership is only stated where it was supplied; unspecified credits are not invented.
