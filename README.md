# Deploy on GitHub Pages (free)
1. On github.com (account mm0718-srmist): New repository, name `wedding`, Public.
2. "uploading an existing file": drag in index.html and the photos folder, then Commit.
3. Settings > Pages > Source: Deploy from a branch > main, / (root) > Save.
4. Wait a few minutes: https://mm0718-srmist.github.io/wedding/

# Photos
Name them 1.jpg and 2.jpg (lowercase), portrait, about 900 x 1200, under 200 KB each, inside `photos/`.

# Edit text
Open index.html, find "EDIT HERE". Each line is ["Tamil", "English"].
Fill bParents, lagnam and story to make those blocks appear.

# Wishes wall
1. Create a Google Sheet with headings: Time, Name, Wish, Approved.
2. Extensions > Apps Script: paste wishes-apps-script.gs. Deploy as Web app (Execute as: Me, Access: Anyone).
3. Paste the web app URL into WISH_URL in index.html.
4. Type yes in the Approved column to publish a wish.
