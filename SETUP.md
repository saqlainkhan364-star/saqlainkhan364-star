# Setup & GitHub Deployment Guide

This repository powers both your **GitHub Profile README** (`saqlainkhan364-star`) and your **Interactive GitHub Pages Portfolio** (`index.html`).

---

## 1. Repository Name
Ensure the repository is public and named **exactly** after your GitHub username:
`saqlainkhan364-star`

## 2. Upload / Push Files
From inside the `saqlainkhan364-star` folder:
```bash
git add .
git commit -m "Deploy premium GitHub profile and interactive portfolio"
git push -u origin main
```

## 3. Configure GitHub Pages
1. Open your repository on GitHub: `https://github.com/saqlainkhan364-star/saqlainkhan364-star`
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.

## 4. Enable & Verify the Deployment Workflow
1. Go to the **Actions** tab.
2. Confirm **Deploy Portfolio to GitHub Pages** (`.github/workflows/deploy.yml`) completes with a green checkmark.
3. If workflows are disabled on a new repository, click **I understand my workflows, go ahead and enable them**.

## 5. Verify Your Live Website
Once deployed, your interactive portfolio will be available at:
`https://saqlainkhan364-star.github.io/saqlainkhan364-star/`

## 6. Update Your GitHub Bio & Profile Sidebar
Open `https://github.com/settings/profile` and set:
- **Name:** `Saqlain Farouk`
- **Bio:** `Digital Marketing Specialist, SEO & Backlinks Expert, Brand Designer | 5+ Yrs | 2.5M+ Reach | Fiverr: @saqlainfarouk01`
- **Company:** `SF✳ Digital Marketing & Creative Studio`
- **Location:** `Jaipur, Rajasthan, India`
- **Website:** `https://saqlainkhan364-star.github.io/saqlainkhan364-star/` (or your Netlify URL)

## 7. Updating Content in the Future
- **Links, Projects & Socials:** Edit `js/config.js` (including adding your `linkedinUrl` when ready).
- **Profile README Graphics:** Edit the SVGs in `assets/banners/` and `README.md`.
- **Portfolio Sections & Styles:** Edit `index.html`, `css/style.css`, and `css/responsive.css`.
