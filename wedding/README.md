# Ralph & Maria Luz wedding website

## 1. Preview in VS Code
1. Unzip, then File > Open Folder > `wedding`.
2. Install the **Live Server** extension.
3. Right-click `index.html` > Open with Live Server.

## 2. Add your files (keep the exact names)
- images/venue.jpg
- images/attire-guests.jpg
- images/attire-groom-parents.jpg
- images/attire-bride-parents.jpg
- music/song.mp3

## 3. Connect RSVP to Google Sheets
1. Create a new Google Sheet (keep it private).
2. Extensions > Apps Script. Delete what is there and paste `google-apps-script.gs`. Save.
3. Deploy > New deployment > type **Web app**.
4. Execute as: **Me**. Who has access: **Anyone**.
5. Authorize, then copy the URL ending in `/exec`.
6. In `script.js`, paste it into `RSVP_URL = ""`.
7. Send one test reply. It appears in a tab named **RSVP**. Delete the test row after.

## 4. Publish on GitHub Pages
1. Create a public repository.
2. Upload the contents of the `wedding` folder (index.html must be at the top level).
3. Settings > Pages > Deploy from a branch > `main` and `/ (root)` > Save.
4. Wait a few minutes for your link.
