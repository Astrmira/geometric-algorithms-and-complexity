import json,gzip,base64,hashlib,pathlib
root=pathlib.Path(__file__).parent
m=json.loads((root/'data-archive-manifest.json').read_text())
z=base64.b64decode(''.join((root/p).read_text().strip() for p in m['chunks']),validate=True)
assert hashlib.sha256(z).hexdigest()==m['archive_sha256']
files=json.loads(gzip.decompress(z));assert set(files)=={e['filename'] for e in m['entries']}
for e in m['entries']:
 n=e['filename'];assert pathlib.Path(n).name==n
 b=files[n].encode();assert len(b)==e['bytes'] and hashlib.sha256(b).hexdigest()==e['sha256']
 dest=root/n
 if dest.exists():assert dest.read_bytes()==b
 else:dest.write_bytes(b)
print('Verified and unpacked',len(files),'exact atlas shards')
