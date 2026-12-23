from pathlib import Path
from zipfile import ZipFile
import json
from io import BytesIO
root=Path('.').resolve()
archives=list(sorted(root.glob('site-part-*.zip')))
for first in sorted(root.glob('site-part-*.zip.001')):
 chunks=sorted(root.glob(first.name[:-3]+'[0-9][0-9][0-9]'))
 archives.append(BytesIO(b''.join(p.read_bytes() for p in chunks)))
for group in [archives,sorted((root/'updates').glob('update_*.zip'))]:
 for archive in group:
  with ZipFile(archive) as z:
   for item in z.infolist():
    target=(root/item.filename).resolve()
    if not target.is_relative_to(root/'docs') or item.file_size>100*1024*1024:
     raise ValueError(f'Unexpected archive entry: {item.filename}')
   z.extractall(root)
assert (root/'docs/index.html').exists()
for row in json.loads((root/'docs/data/schemes.json').read_text()):
 p=(root/'docs'/row['pdf']).resolve()
 assert p.is_relative_to(root/'docs') and p.is_file(),row['filename']
print('Pages ready; all indexed PDF files exist.')

from assemble_regulations import assemble
assemble(root)

# Add the ORP tab to the v2 map directory after applying archived updates.
v2 = root / 'docs/v2'
page = v2 / 'index.html'
html = page.read_text(encoding='utf-8')
script = (root / 'tools/orp.js').read_bytes()
(v2 / 'orp.js').write_bytes(script)
if 'src="./orp.js' not in html:
    import hashlib
    version = hashlib.sha256(script).hexdigest()[:12]
    tag = f'<script defer src="./orp.js?v={version}"></script>'
    pos = html.lower().rfind('</body>')
    if pos < 0:
        pos = len(html)
    page.write_text(html[:pos] + tag + html[pos:], encoding='utf-8')

# The December data-only update renamed the entry but reused dynamic chunks.
# Keep one React root. Give the relinked module graph fresh cache keys.
entry = 'index-ea15d9acfe.js'
old_entry = 'index-DYJWvuCz.js'
assets = v2 / 'assets'
if f'src="./assets/{entry}"' in html:
    import hashlib
    dependencies = ['tow-map-BCc48h1D.js', 'pdf-BZ0yysrA.js']
    modules = {name: (assets / name).read_bytes() for name in [entry, *dependencies]}
    etag = hashlib.sha256(b'google-tow-odh-20261215' + b''.join(modules.values())).hexdigest()[:12]
    names = {name: name[:-3] + '-' + etag + '.js' for name in modules}
    main = modules[entry]
    for dep in dependencies:
        original = modules[dep]
        if b'./' + old_entry.encode() in original:
            fixed = original.replace(b'./' + old_entry.encode(), b'./' + names[entry].encode())
        else:
            fixed = original.replace(b'./' + entry.encode(), b'./' + names[entry].encode())
        (assets / names[dep]).write_bytes(fixed)
        main = main.replace(b'./' + dep.encode(), b'./' + names[dep].encode())
    # Use the existing Google My Maps branch for tow posts too. Keep the
    # current workbook as the table source and retain its KML export.
    js = main.decode('utf-8')
    start = js.index('e===`tow`?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`div`,{className:`ssp-google-actions`')
    end = js.index(':(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`div`,{className:`ssp-google-actions`', start)
    button = js[js.index('(0,Q.jsx)(`button`',start):js.index('}),(0,Q.jsx)(C.Suspense',start)]
    assert 'Jg(r)' in button and '1n-fC1WBV-GJu5ktA1Nv2Q7rP--TueMc' in js
    js = js[:start] + js[end+1:]
    marker = 'children:`Открыть карту в Google`}),'
    assert js.count(marker) == 1
    js = js.replace(marker, marker + 'e===`tow`&&' + button + ',')
    # List the December amendment immediately after the main ODH regulation.
    amendment = {
        "id": "odh-20261215",
        "title": "Изменения от 15.12.2026 № 01-01-14-689/26 к распоряжению № 01-01-14-505/19 — зимняя уборка ОДХ при снегопаде",
        "filename": "Регламент по ОДХ дополнение от 15.12.2026.pdf",
        "format": "PDF", "bytes": 1214217, "pages": 2,
        "href": "resources/regulations/odh-20261215.pdf",
        "role": "Дополнительный документ"
    }
    anchor = '{"id":"document-19",'
    assert js.count(anchor) == 1
    js = js.replace(anchor, json.dumps(amendment, ensure_ascii=False) + ',' + anchor)
    main = js.encode('utf-8')
    (assets / names[entry]).write_bytes(main)
    page.write_text(page.read_text(encoding='utf-8').replace('./assets/' + entry, './assets/' + names[entry]), encoding='utf-8')
