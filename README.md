# alvinxwang.com

Personal site — stage management, design, and code. Hand-coded static site
(HTML/CSS/JS), no build step.

## Files
    index.html              Home
    stage-management.html    | 
    design.html              |  discipline pages (auto-filled from the data file)
    cs.html                  |
    about.html              About
    404.html                Not-found page (GitHub Pages serves it automatically)
    css/style.css           All styles (palette + fonts at the top in :root)
    js/main.js              All behavior (shared across pages)
    data/productions.js     >>> YOUR CONTENT. Edit this to add/change work. <<<
    images/                 Photos + logo.png (your signature)
    CNAME                   Custom domain for GitHub Pages
    .nojekyll               Tells GitHub Pages to serve files as-is

## Add or change a project
Open `data/productions.js`. Everything on the site comes from this one file:
- `featured` — the rotating hero projects (home).
- `upcoming` — the small "Upcoming" list (home).
- `works` — every project; `discipline` decides which page it lands on
  ("stage-management" | "design" | "cs"), `status` is "selected" or "upcoming".
Add a photo by dropping it in `images/` and setting `image: "images/name.jpg"`.
Save, refresh — done.

## Preview locally
Just double-click `index.html` (works offline).
Or run a tiny server:  `python3 -m http.server`  then open http://localhost:8000

## Deploy free on GitHub Pages
1. Create a GitHub repo and push these files.
2. Repo → Settings → Pages → Source: `main` branch, `/ (root)` → Save.
3. Your site is live at https://<username>.github.io/<repo>/ within a minute.
4. Custom domain: the included `CNAME` points to alvinxwang.com. In your
   domain's DNS add a CNAME record for `www` → `<username>.github.io`, and
   four A records for the apex domain to GitHub Pages' IPs
   (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153).
   Then set the custom domain in Settings → Pages and enable HTTPS.

Keep the old Squarespace site up until images are moved over, so nothing 404s.
