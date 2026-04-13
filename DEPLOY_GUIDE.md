# Deploy Guide — Harsha Vardhan Portfolio

## ✅ Before You Deploy — 3 Things to Update in `index.html`

Search for these placeholders and replace with your real URLs:

1. **GitHub URL** — search `harshmoguloju` → replace with your actual GitHub username/URL  
2. **LinkedIn URL** — search `harsha-vardhan-moguloju` → replace with your actual LinkedIn profile URL  
3. **Shodshi Live Demo** — search `href="#" target="_blank" class="plink"` under project 03 → add real URL  

---

## 🚀 Option 1 — Netlify Drop (Fastest, No Account Needed)

1. Unzip `portfolio_harsha_v2.zip`
2. Go to **https://app.netlify.com/drop**
3. Drag the entire unzipped folder onto the page
4. Live in ~30 seconds! You'll get a URL like `random-name.netlify.app`
5. (Optional) Click **"Claim your site"** to rename or use a custom domain

---

## 🚀 Option 2 — GitHub Pages (Free, Custom Domain Support)

1. Create a new GitHub repo named `your-username.github.io`  
   *(e.g., `harshmoguloju.github.io`)*
2. Unzip and push all files to that repo:
   ```bash
   git init
   git add .
   git commit -m "Deploy portfolio"
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_USERNAME.github.io.git
   git push -u origin main
   ```
3. Go to repo **Settings → Pages → Source → Deploy from branch → main → / (root)**
4. Your site will be live at `https://YOUR_USERNAME.github.io` in 2-3 minutes

---

## 🚀 Option 3 — Vercel (Best Performance + Auto HTTPS)

1. Go to **https://vercel.com** and sign in with GitHub
2. Click **"Add New Project"** → Import your GitHub repo  
   *(Push the files to a GitHub repo first, any repo name works)*
3. Vercel auto-detects it as a static site — just click **Deploy**
4. Live at `your-repo.vercel.app`

---

## 🌐 Custom Domain (Any Platform)

If you own a domain (e.g., `harshavardhan.dev`):
1. Buy on Namecheap / Google Domains / GoDaddy
2. On Netlify/Vercel → **Domain Settings → Add Custom Domain**
3. Update your DNS records as instructed
4. Free HTTPS included automatically ✓

---

## 📁 File Structure

```
portfolio/
├── index.html      ← Main page (update 3 links before deploy)
├── style.css       ← All styles
├── script.js       ← Terminal animation, cursor, scroll effects
├── Resume.pdf      ← Your resume (linked in the header)
└── DEPLOY_GUIDE.md ← This file
```

---

## 🔧 Common Issues

**Resume PDF not loading?**  
Make sure `Resume.pdf` is in the same folder as `index.html`. Case-sensitive!

**Custom cursor not showing?**  
Normal on mobile — cursor is hidden automatically on touch devices.

**Fonts not loading offline?**  
The portfolio uses Google Fonts (JetBrains Mono + Space Grotesk). Internet connection needed. For fully offline use, download and self-host the fonts.

---

*Good luck with the deployment! 🚀*
