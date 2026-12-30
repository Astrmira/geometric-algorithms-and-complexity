import json, gzip, base64, hashlib, pathlib
root=pathlib.Path(__file__).parent
man=json.loads((root/'data-archive-manifest.json').read_text())
c=''.join((root/p).read_text().strip() for p in man['chunks'])
z=base64.b64decode(c,validate=True)
assert hashlib.sha256(z).hexdigest()==man['archive_sha256']
files=json.loads(gzip.decompress(z)); assert set(files)=={e['filename'] for e in man['entries']}
for e in man['entries']:
 n=e['filename']; assert pathlib.Path(n).name==n
 b=files[n].encode('utf-8'); assert len(b)==e['bytes'] and hashlib.sha256(b).hexdigest()==e['sha256']
 dest=root/n
 if dest.exists(): assert dest.read_bytes()==b
 else: dest.write_bytes(b)
print('Verified and unpacked',len(files),'exact data files')
