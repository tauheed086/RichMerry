with open('mode_us_vs_them.html', 'r', encoding='utf-8') as f:
    text = f.read()

idx = text.find('stack up')
if idx != -1:
    print(text[max(0, idx-200):idx+1500])
else:
    print('Not found')
