# Drishti Homeopathic World website

A responsive static website for Drishti Homeopathic World.

## Files
- `index.html` — website content and sections
- `style.css` — responsive styling
- `script.js` — mobile menu and WhatsApp appointment request
- `assets/drishti-logo.jpg` — cropped emblem from the supplied clinic poster

## Run locally
Open `index.html` in a browser. For a local development server, open this folder in VS Code and use the Live Server extension.

## Publish free with Cloudflare Pages
1. Create a GitHub account and a new repository, for example `drishti-homeopathy-world`.
2. Upload all files and folders in this project. Keep `index.html` in the repository root.
3. Sign in at https://dash.cloudflare.com/ and open **Workers & Pages**.
4. Choose **Create application** → **Pages** → **Connect to Git**.
5. Select the GitHub repository.
6. For this plain HTML/CSS/JS website, choose no framework / static HTML. Build command: leave blank. Build output directory: `/` (or the repository root, depending on the dashboard form).
7. Deploy. Cloudflare will provide a `*.pages.dev` address.

## Important
- The appointment form does not save data in a database. It creates a WhatsApp message to `+91 9555715210`; the visitor must press Send in WhatsApp.
- This project is a static frontend. A patient login, admin panel, database, payments, video consultation or private medical-record storage would require a separately designed backend and secure hosting.
- Verify the clinic's contact details, social links, practitioner details, consultation-fee policy and branch address before publishing.
- The page includes a general medical disclaimer. It does not claim that homeopathy cures or replaces evidence-based medical treatment.
