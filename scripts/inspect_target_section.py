from bs4 import BeautifulSoup
import re

with open('mode_homepage.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

target = soup.find(id='shopify-section-template--21918468243653__16638507701a5997f9')
if target:
    print('=== SECTION FOUND ===')
    print(target.prettify()[:2500])
