with open('mode_bundle.css', 'r', encoding='utf-8') as f:
    css = f.read()

# Find root variables
import re
root_vars = re.findall(r'--c-[^:]+:[^;]+;', css)
print('Root CSS variables:')
for r in root_vars[:20]:
    print(' ', r)

# Find key class definitions like .hero, .product__card, etc.
for cls in ['.hero', '.product__card', '.header__bar', '.featured', '.h1', '.h2', '.button']:
    m = re.search(re.escape(cls) + r'\s*\{([^}]+)\}', css)
    if m:
        print(f'\n{cls}:')
        print(' ', m.group(1).strip()[:150])
