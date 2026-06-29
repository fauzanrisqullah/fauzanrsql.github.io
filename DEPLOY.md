# Publishing this site on GitHub Pages

Your site is a plain static site (HTML/CSS/JS), so GitHub Pages hosts it **free** with
free HTTPS. You only pay for the domain.

---

## 0. One manual step first

Save the social-preview image I generated into the `assets` folder as:

```
assets/og-image.png
```

(That's the image that shows when your link is shared on LinkedIn / WhatsApp.)

Files that should be in the folder before you upload:

```
index.html   style.css   script.js   README.md   DEPLOY.md
CNAME        .nojekyll    favicon.svg
assets/book-cover.svg     assets/og-image.png
```

---

## 1. Create a GitHub repository

1. Go to https://github.com/new (sign in as **fauzanrisqullah**).
2. Repository name: **`fauzanrisqullah.github.io`**
   (using this exact name gives you a clean `https://fauzanrisqullah.github.io` URL even
   before the custom domain is ready).
3. Visibility: **Public** (required for free Pages — the source has no secrets; client names
   are already anonymized).
4. Click **Create repository**.

---

## 2. Upload the files

**Easiest (no command line):**
1. On the new repo page, click **uploading an existing file**.
2. Drag in **all** the files above, including the `assets` folder.
3. Important: the hidden **`.nojekyll`** file may not drag in. If it's missing, click
   **Add file → Create new file**, type `.nojekyll` as the name, leave it empty, commit.
4. Click **Commit changes**.

**Or with Git (if you prefer the terminal):**
```bash
cd "D:\Bootcamp\Portfolio Website"
git init
git add -A
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/fauzanrisqullah/fauzanrisqullah.github.io.git
git push -u origin main
```

---

## 3. Turn on GitHub Pages

1. In the repo: **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)** → **Save**.
4. Wait ~1 minute. Your site goes live at **https://fauzanrisqullah.github.io**.

> If you're NOT using a custom domain yet, edit `index.html` and change the three
> `fauzanrisqullah.com` URLs (canonical, `og:url`, `og:image`) to
> `fauzanrisqullah.github.io` so the link preview works. Switch them back to your domain
> once it's connected (step 5).

---

## 4. Buy the domain

Recommended `fauzanrisqullah.com` (~$10–11/yr).
- **Cloudflare Registrar** (at-cost, no markup) or **Namecheap** for `.com`.
- For `.id`, use an Indonesian registrar (Niagahoster / Rumahweb / Qwords); note `.id`
  requires ID document verification.

If you pick a different name, update the `CNAME` file and the `fauzanrisqullah.com` URLs in
`index.html`.

---

## 5. Connect the custom domain

**At your domain registrar's DNS settings, add:**

| Type  | Name / Host | Value |
|-------|-------------|-------|
| A     | `@`         | `185.199.108.153` |
| A     | `@`         | `185.199.109.153` |
| A     | `@`         | `185.199.110.153` |
| A     | `@`         | `185.199.111.153` |
| CNAME | `www`       | `fauzanrisqullah.github.io` |

(Optional, for IPv6, add AAAA records on `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`,
`2606:50c0:8002::153`, `2606:50c0:8003::153`.)

**Then in GitHub:**
1. **Settings → Pages → Custom domain** → enter `fauzanrisqullah.com` → **Save**.
   (The `CNAME` file in your repo already holds this, so this should match.)
2. Wait for the green **DNS check successful** (minutes up to ~24h while DNS propagates).
3. Tick **Enforce HTTPS**.

Done — your site is live at **https://fauzanrisqullah.com** with HTTPS. ✅

---

## Updating the site later

- **Web:** open the file in your repo → pencil (Edit) → commit. Live in ~1 min.
- **Git:** edit locally, then `git add -A && git commit -m "update" && git push`.

## Quick checklist

- [ ] `assets/og-image.png` added
- [ ] Repo `fauzanrisqullah.github.io` created (Public)
- [ ] All files uploaded incl. `.nojekyll` and `CNAME`
- [ ] Pages enabled (main / root)
- [ ] Domain purchased
- [ ] DNS A + www CNAME records added
- [ ] Custom domain set in Pages + Enforce HTTPS
