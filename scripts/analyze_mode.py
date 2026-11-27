import re
from html.parser import HTMLParser

with open('mode_homepage.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Extract title
title_match = re.search(r'<title>(.*?)</title>', html, re.IGNORECASE | re.DOTALL)
print('Title:', title_match.group(1).strip() if title_match else 'None')

# Extract CSS stylesheet links
css_links = re.findall(r'<link[^>]+rel=[\'"]stylesheet[\'"][^>]+href=[\'"]([^\'"]+)[\'"]', html, re.IGNORECASE)
print('\nCSS links:')
for c in css_links[:5]:
    print(' ', c)

# Extract fonts
font_links = re.findall(r'https://fonts\.[^\'"]+', html)
print('\nGoogle fonts:', font_links)

# Extract main section ids or classes
sections = re.findall(r'<(section|header|footer|div)[^>]+(id|class)=[\'"]([^\'"]*(?:section|hero|product|banner|slider|footer|nav)[^\'"]*)[\'"]', html, re.IGNORECASE)
print(f'\nKey Sections found ({len(sections)}):')
for tag, attr, val in sections[:25]:
    print(f' <{tag} {attr}="{val[:60]}">')

# Extract text content by sections
class HeadingExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = []
        self.curr = None
    def handle_starttag(self, tag, attrs):
        self.curr = tag
    def handle_endtag(self, tag):
        self.curr = None
    def handle_data(self, data):
        txt = data.strip()
        if txt and self.curr in ['h1', 'h2', 'h3', 'h4', 'h5', 'p', 'span', 'button', 'a']:
            if len(txt) > 3:
                self.tags.append((self.curr, txt))

h = HeadingExtractor()
h.feed(html)
print(f'\nText samples ({len(h.tags)}):')
for tag, txt in h.tags[:40]:
    if any(k in txt.lower() for k in ['sugar', 'chocolate', 'dark', 'milk', 'shop', 'mode', 'bar', 'ingredient', 'taste', 'sweet', 'carb', 'keto']):
        print(f' [{tag}] {txt}')
