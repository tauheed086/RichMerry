from bs4 import BeautifulSoup
import re

with open('mode_homepage.html', 'r', encoding='utf-8') as f:
    html = f.read()

soup = BeautifulSoup(html, 'html.parser')

# Look for Us vs Them
us_vs_them = soup.find(lambda tag: tag.name in ['section', 'div'] and 'us vs' in tag.get_text().lower())
if us_vs_them:
    print('=== US VS THEM SECTION ===')
    print(us_vs_them.prettify()[:1500])
else:
    print('Us vs them not directly in homepage or loaded via link. Let us check links.')
    for a in soup.find_all('a'):
        if 'them' in a.get_text().lower():
            print('Found link:', a['href'], a.get_text())

# Look for product cards details
cards = soup.find_all(class_=re.compile(r'product__card'))
print(f'\n=== PRODUCT CARDS ({len(cards)}) ===')
for c in cards[:4]:
    print(c.prettify()[:600])
    print('-'*50)
