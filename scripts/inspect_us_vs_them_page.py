from bs4 import BeautifulSoup
import re

with open('mode_us_vs_them.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

print('Title:', soup.title.string if soup.title else '')

# Find main content
main = soup.find('main') or soup.find(id='app')
if main:
    headings = [h.get_text(strip=True) for h in main.find_all(['h1', 'h2', 'h3', 'h4', 'th', 'td'])]
    print('\nHeadings & Table entries in Us vs Them:')
    for h in headings[:40]:
        print(' -', h)
