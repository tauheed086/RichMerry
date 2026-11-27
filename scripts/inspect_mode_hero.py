from bs4 import BeautifulSoup
import re

with open('mode_homepage.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

hero = soup.find(class_=re.compile(r'hero'))
if hero:
    print('=== HERO HTML ===')
    print(hero.prettify()[:1200])

featured = soup.find(class_=re.compile(r'featured-wrapper'))
if featured:
    print('\n=== FEATURED WRAPPER ===')
    print(featured.prettify()[:2500])
