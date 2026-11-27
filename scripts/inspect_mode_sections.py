from bs4 import BeautifulSoup
import re

with open('mode_homepage.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

print('=== TITLE ===')
print(soup.title.string if soup.title else 'No title')

print('\n=== HEADER / NAV ===')
header = soup.find('header') or soup.find(class_=re.compile(r'header'))
if header:
    print(header.get_text(separator=' | ', strip=True)[:300])

print('\n=== SECTIONS ===')
sections = soup.find_all(['section', 'div'], class_=re.compile(r'shopify-section|hero|product|featured|testimonial'))
for s in sections:
    cls = s.get('class', [])
    id_val = s.get('id', '')
    txt = s.get_text(separator=' ', strip=True)[:180]
    if txt:
        print(f"\n--- Section: class={cls} id={id_val} ---")
        print(txt)
