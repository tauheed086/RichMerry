from bs4 import BeautifulSoup
import re

with open('mode_homepage.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

rad = soup.find(lambda t: t.name in ['section', 'div'] and 'radically' in t.get_text().lower())
if rad:
    print('=== RADICALLY LESS SUGAR SECTION ===')
    print(rad.prettify()[:2500])
