# ResumeOS — Resume workspace

A static, browser-based resume builder. No backend, login, database, API key or build process required. The existing 23 resume templates and six editing sections are retained.

## Run locally or deploy

- Extract the entire ZIP. Keep all files and the `assets` folder together.
- Recommended: serve the folder over HTTP for reliable local storage. Run `python -m http.server 8000` from this folder and visit `http://localhost:8000/` in your browser.
- Alternatively, deploy the folder as a static site to your existing hosting provider. The homepage remains `index.html`; `about.html` remains the builder, so existing URLs still work.
- Opening the files directly may work, but local-storage behavior for file URLs varies by browser.

## Main features

- Responsive landing page with 23 rendered sample templates, category filters, FAQs, a sample workspace illustration and a link to the actual interactive demo (`about.html?demo=1`).
- Resume editor: personal info, summary, experience, education, skills and projects; optional photo, 23 templates and live preview.
- Automatic draft saving in local storage (same browser and device, if allowed). Reset clears resume data. Demo edits do not save. There is no cloud sync.
- PDF button opens the native browser print dialog. Select Save as PDF, A4, disable headers/footers and enable background graphics if offered. Review the page breaks, especially for long or two-column resumes. PDF output is text-based; ATS compatibility has not been certified.
- No AI writing or PDF/DOCX importing in this version. No fake reviews, hiring claims or user metrics.

## File structure

| File | Purpose |
| --- | --- |
| index.html | Landing page and template gallery |
| landing.css / landing.js | Landing-page design and interactions |
| about.html | Builder interface and form fields |
| builder-base.css / builder-ui.css | Existing base builder CSS and refreshed workspace design |
| template-preview.css | Shared 23 resume layouts for the builder and gallery |
| builder.js | Resume renderer and editing/print functions |
| workspace.js | Local draft management, sample data and responsive/accessibility setup |
| assets/icon.svg | Product icon and favicon |

## Privacy and dependencies

Resume data stays in the browser; draft data is stored in local storage, not encrypted. Do not store sensitive information on shared devices. Google Fonts are loaded externally when reachable, with local system font fallbacks. Hosting providers may collect ordinary access logs.

## QA scope

JavaScript syntax, template renderer output for all 23 templates (sample inputs with a mocked DOM), contact-link escaping, HTML duplicate IDs, nested anchors and local asset paths were checked. Real browser rendering, print output and touch interactions were not tested in the editing environment because browser navigation was blocked by environment policy. Verify these on the deployed site, particularly multi-page PDF print and mobile layout.

Originally developed by Yash Makani.

## SEO
The homepage and new `resume-writing-guide.html` have on-page SEO, social metadata and crawlable content. See `SEO-SETUP.md` for live-domain configuration. Run `configure-seo.py` with the actual public HTTPS URL to generate the sitemap and absolute canonical/social URLs before deployment. The builder is deliberately excluded from indexing to avoid workspace and demo variants competing with the homepage.
