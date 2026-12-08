# TechNova Computer Institute – Website

Static website (HTML + CSS + JS) with a Netlify Forms enquiry form. No build step.

## 1. Open in VS Code
1. Unzip this folder and open it: **File → Open Folder…**
2. Install the **Live Server** extension (VS Code will suggest it).
3. Right-click `index.html` → **Open with Live Server**.

> The enquiry form only saves submissions on Netlify. On Live Server it will show a
> "could not send" message – that is expected. To test the form locally, run
> `npx netlify-cli dev` in this folder (needs Node.js).

## 2. Push to GitHub
```bash
git init
git add .
git commit -m "TechNova website"
git branch -M main
# create an empty repo on github.com first, then:
git remote add origin https://github.com/<your-username>/technova-website.git
git push -u origin main
```

## 3. Deploy on Netlify with GitHub
1. Netlify → **Add new site → Import an existing project → GitHub**, pick your repo.
2. Build command: *(leave empty)* · Publish directory: `.` (already set in `netlify.toml`).
3. Click **Deploy**. Every future `git push` redeploys automatically.

## 4. Make the form work
1. After the first deploy, open **Netlify → Forms**. A form called `course-enquiry` should appear.
   (If not: Site configuration → Forms → enable form detection, then redeploy.)
2. Submit a test enquiry on the live site and check **Forms → Active forms → course-enquiry**.
3. Get email alerts: **Forms → Form notifications → Add notification → Email notification**
   → choose `course-enquiry` → enter your email.
4. Spam is blocked by a hidden honeypot field plus Netlify's built-in spam filter.

## 5. Before going public – please confirm
- Phone/WhatsApp `+91 83184 40083`, email `sudhirsheat@gmail.com`, address.
- Course list, fees, batch timings, and any certification claims (none are made on the site right now).
- Optional: add a custom domain in Netlify → Domain management.

## Files
| File | Purpose |
|---|---|
| `index.html` | Main page (courses, enquiry form) |
| `styles.css`, `script.js` | Styling and behaviour (menu, form submit) |
| `success.html` | Thank-you page after enquiry |
| `404.html` | Custom not-found page |
| `netlify.toml` | Netlify settings & security headers |
