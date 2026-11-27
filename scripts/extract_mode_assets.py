import re

with open('mode_homepage.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Find all stylesheet links or inline style tags
stylesheets = re.findall(r'<link[^>]+href=[\'"]([^\'"]+\.css[^\'"]*)[\'"]', html)
print('Stylesheets:')
for s in stylesheets:
    print(' ', s)

# Find all script src
scripts = re.findall(r'<script[^>]+src=[\'"]([^\'"]+)[\'"]', html)
print('\nScripts:')
for s in scripts:
    print(' ', s)

# Find images
images = re.findall(r'<img[^>]+src=[\'"]([^\'"]+)[\'"]', html)
print(f'\nImages ({len(images)}):')
for img in images[:15]:
    print(' ', img)

# Find colors in inline styles
colors = set(re.findall(r'#(?:[0-9a-fA-F]{3}){1,2}\b', html))
print('\nHex colors found:', colors)
