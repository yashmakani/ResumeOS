#!/usr/bin/env python3
"""Configure the deployed URL, then upload the generated site files. No dependencies."""
import argparse
import json
import re
from html import escape
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree.ElementTree import Element, SubElement, ElementTree

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('url', help='Public HTTPS site URL, ending at the site root (or its deployment subdirectory).')
args = parser.parse_args()
base = args.url.strip().rstrip('/') + '/'
u = urlsplit(base)
if u.scheme != 'https' or not u.hostname or u.username or u.password or u.query or u.fragment or any(c.isspace() or c in '<>"\'' for c in base):
    parser.error('Use the actual public HTTPS URL, without a query or fragment.')
root = Path(__file__).resolve().parent
pages = {'index.html': base, 'resume-writing-guide.html': base+'resume-writing-guide.html'}
image = base+'assets/social-preview.png'
for name, url in pages.items():
    p = root/name
    s = p.read_text(encoding='utf-8')
    def attr(x): return escape(x, quote=True)
    tags = '\n'.join([
        '<!-- SEO:DOMAIN:START -->',
        f'<link rel="canonical" href="{attr(url)}">',
        f'<meta property="og:url" content="{attr(url)}">',
        f'<meta property="og:image" content="{attr(image)}">',
        '<meta property="og:image:width" content="1200">',
        '<meta property="og:image:height" content="630">',
        '<meta property="og:image:alt" content="ResumeOS: free resume builder with 23 templates and PDF export">',
        f'<meta name="twitter:image" content="{attr(image)}">',
        '<meta name="twitter:image:alt" content="ResumeOS free resume builder">',
        '<!-- SEO:DOMAIN:END -->',
    ])
    s, count = re.subn(r'<!-- SEO:DOMAIN:START -->.*?<!-- SEO:DOMAIN:END -->', lambda m: tags, s, count=1, flags=re.S)
    if count != 1: raise RuntimeError(f'SEO markers not found in {name}')
    if name == 'index.html':
        def schema(m):
            data = json.loads(m.group(2))
            data['url'] = base
            data['image'] = image
            data['offers']['url'] = base+'about.html'
            return m.group(1)+json.dumps(data, ensure_ascii=False, separators=(',', ':'))+m.group(3)
        s = re.sub(r'(<script type="application/ld\+json" id="app-schema">)(.*?)(</script>)', schema, s, count=1, flags=re.S)
    p.write_text(s, encoding='utf-8')
urlset = Element('urlset', {'xmlns':'http://www.sitemaps.org/schemas/sitemap/0.9'})
for url in pages.values(): SubElement(SubElement(urlset,'url'),'loc').text=url
ElementTree(urlset).write(root/'sitemap.xml', encoding='utf-8', xml_declaration=True)
(root/'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {base}sitemap.xml\n', encoding='utf-8')
print('SEO configured:', base)
print('Upload the updated HTML, sitemap.xml, robots.txt and assets. Submit', base+'sitemap.xml', 'in Google Search Console.')
