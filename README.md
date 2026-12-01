# DataDuo Official Website

Dedicated company website for **DataDuo** ([LinkedIn](https://www.linkedin.com/company/dataduo-official/)), built as a fast, zero-dependency static site (`HTML5`, `CSS3`, `JavaScript`).

## What's Included

- **Hero & Brand Positioning**: Highlights DataDuo's dual-track mission—Applied AI, Data Science & IT Consulting alongside Career & Executive Advisory—with location & availability (`Greater Kolkata Area · Remote Worldwide`).
- **Interactive Services Directory**: Filterable showcase of all 10 DataDuo LinkedIn services (`Business Analytics`, `IT Consulting`, `Technical Writing`, `Search Engine Optimization (SEO)`, `Non-profit Consulting`, `Resume Writing`, `Resume Review`, `Career Development Coaching`, `Executive Coaching`, and `Educational Consulting`).
- **AI & Tech Dispatches**: Interactive modal reader for DataDuo AI, career, and analytics briefs.
- **Proposal Brief Generator**: Clicking any service pre-populates the inquiry form and builds a formatted proposal brief with 1-click copy and direct LinkedIn Service Marketplace integration.

## Preview Locally

You can open `index.html` directly in your browser, or serve it with Python:

```bash
cd dataduo-website
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deploy to Vercel (`*.vercel.app`)

This project includes a [vercel.json](./vercel.json) configuration for clean URLs and security headers.

1. Open a terminal inside `dataduo-website`:
   ```powershell
   cd d:\files-0-0-main\files-0-0-main\dataduo-website
   ```
2. Log in to your Vercel account:
   ```powershell
   npx vercel login
   ```
3. Deploy to production:
   ```powershell
   npx vercel --prod
   ```
   *(Or use `npx vercel deploy --temporary` to generate a temporary preview deployment you can claim to your account later.)*

## Other Free Hosting Options

Since there is no build step, you can also deploy the `dataduo-website` folder to:
- **GitHub Pages** (push to a repo and enable Pages from the root branch)
- **Cloudflare Pages** / **Netlify** (drag-and-drop the folder or link your Git repository)

## Contact Configuration

- Contact links and the **Open Email App** action in `script.js` are pre-configured to send inquiries to `dataduo23@gmail.com`.
