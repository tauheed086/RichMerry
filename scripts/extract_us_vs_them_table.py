from bs4 import BeautifulSoup

with open('mode_us_vs_them.html', 'r', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

table = soup.find('table') or soup.find(class_=lambda c: c and 'table' in c) or soup.find(class_=lambda c: c and 'comparison' in c)
if table:
    print('=== TABLE FOUND ===')
    print(table.prettify()[:2000])
else:
    # Look for rows or grid
    for div in soup.find_all('div', class_=lambda c: c and any(k in c.lower() for k in ['versus', 'compare', 'stack', 'chart'])):
        print('=== DIV FOUND ===', div.get('class'))
        print(div.prettify()[:1000])
