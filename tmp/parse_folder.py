import urllib.request
import re
import os
import sys

url = 'https://drive.google.com/drive/folders/17aIdYgb9a3mLeAwcFQ7F4qAqwSqi9mGd'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'})
with urllib.request.urlopen(req) as resp:
    html = resp.read().decode('utf-8', errors='ignore')

with open('/tmp/drive_folder.html', 'w', encoding='utf-8') as f:
    f.write(html)

print("Saved HTML, length:", len(html))

# Let's inspect how items are represented in Google Drive's initial data blob (window['_DRIVE_ivd'] or similar)
# Look for data structures containing filenames
lines = html.split('\n')
for i, line in enumerate(lines):
    if '.jpg' in line or '.png' in line or '.jpeg' in line:
        print(f"Line {i} has images, snippet around match:")
        idx = line.find('.jpg')
        if idx == -1: idx = line.find('.png')
        start = max(0, idx - 150)
        end = min(len(line), idx + 150)
        print(line[start:end])
        break
