import pathlib, json, base64, lzma, hashlib
base=pathlib.Path(__file__).resolve().parent
sha=lambda b:hashlib.sha256(b).hexdigest()
e=json.loads((base/'compressed-results.json').read_text())
expected=next(x for x in json.loads((base/'manifest.json').read_text())['files'] if x['file']==e['file'])
b=base64.b64decode(''.join((base/p).read_text() for p in e['parts']),validate=True)
assert len(b)==e['xz_bytes'] and sha(b)==e['xz_sha256']
plain=lzma.decompress(b); assert len(plain)==expected['bytes'] and sha(plain)==expected['sha256']
p=base/e['file']
if p.exists(): assert p.read_bytes()==plain
else: p.write_bytes(plain)
print(e['file'],len(plain),sha(plain))
