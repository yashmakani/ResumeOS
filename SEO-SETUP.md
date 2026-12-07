# ResumeOS — SEO setup and launch checklist

## Already implemented
- Homepage title, description, H1 and headings aligned with free online resume builder, professional resume templates and PDF export search intent.
- Static, crawlable template previews and a separate resume writing guide with internal links.
- WebApplication JSON-LD with real features and free pricing. No invented ratings, reviews, or ATS certification. Structured data does not guarantee a Google rich result.
- Open Graph and Twitter metadata; original 1200 × 630 social-preview PNG; SVG and PNG favicon.
- Crawl-friendly robots.txt. The editor and its demo/template URL variants have `noindex,follow` so the public homepage and guide are the intended search landing pages. This is not a privacy/security control.
- No meta-keywords tag: Google does not use it for ranking.

## Required once: set the real live URL
The original project does not identify its public deployment URL. No made-up domain or invalid sitemap is included. Once the site URL is known, open a terminal in the extracted project folder and run:

```bash
python configure-seo.py https://YOUR-ACTUAL-DOMAIN
```

Replace the example with your real HTTPS site URL (including a subdirectory if applicable). On Windows, `py configure-seo.py https://YOUR-ACTUAL-DOMAIN` also works if Python is installed. This command requires only Python 3. It writes `sitemap.xml`, updates `robots.txt`, sets absolute canonical/social URLs on the homepage and guide, and updates the application schema. Re-running with a different URL replaces the prior values. Do not run with the example placeholder. Deploy the resulting files to the same URL; do not expose the configuration script or Markdown files if your host allows excluding them.

For root-domain hosting, robots.txt must be served at `/robots.txt`. If hosted under a subdirectory, merge its sitemap directive into the host's root robots.txt if you control it. The existing `about.html` builder path remains unchanged. The homepage canonical assumes that the host serves index.html at the directory root.

## Google Search Console
1. Add the actual site property at https://search.google.com/search-console/ and verify ownership (DNS or the supported URL-prefix methods).
2. Submit the generated sitemap URL in Sitemaps. It contains the homepage and resume guide only.
3. Inspect the homepage and guide URLs, run the live test, and request indexing if appropriate.
4. Test the deployed pages with https://pagespeed.web.dev/ and check mobile layout, crawlability, rendered HTML, canonical, social card and PDF workflow. Use https://validator.schema.org/ to validate the schema.
5. Track impressions, clicks and search terms in Search Console; use findings to improve genuinely useful content. Ranking and indexing are not guaranteed. No live domain, Search Console access or production performance measurements were provided.

## Search intent targets (not search-volume research)
- Homepage: free resume builder, online resume builder, resume maker, free resume templates, resume PDF download.
- Guide: how to write a resume, resume writing for freshers, professional resume format, resume writing tips.

Reference: https://developers.google.com/search/docs/fundamentals/seo-starter-guide ; https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
