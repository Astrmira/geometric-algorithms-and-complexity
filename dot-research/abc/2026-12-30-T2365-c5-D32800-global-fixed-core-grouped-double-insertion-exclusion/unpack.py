import base64,gzip,json,hashlib,pathlib
base=pathlib.Path(__file__).resolve().parent
out=base/'replay'; out.mkdir(exist_ok=True)
m=json.loads((base/'manifest.json').read_text())
data=json.loads(gzip.decompress(base64.b64decode(''.join(p.read_text().strip() for p in sorted(base.glob('archive-*.b64'))))))
assert set(data)=={x['alias'] for x in m['files']}
for f in m['files']:
 b=data[f['alias']].encode('utf-8'); assert len(b)==f['bytes'] and hashlib.sha256(b).hexdigest()==f['sha256']; (out/f['alias']).write_bytes(b)
print('Verified',len(data),'exact source/atlas files.')
