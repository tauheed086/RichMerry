from bs4 import BeautifulSoup
import re

with open('mode_homepage.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

testim = soup.find(class_=re.compile(r'testimonials'))
if testim:
    print('=== TESTIMONIALS ===')
    print(testim.prettify()[:1500])

social = soup.find(class_=re.compile(r'social-banner'))
if social:
    print('\n=== SOCIAL BANNER ===')
    print(social.prettify()[:1500])

footer = soup.find('footer') or soup.find(id=re.compile(r'footer'))
if footer:
    print('\n=== FOOTER ===')
    print(footer.prettify()[:1500])
