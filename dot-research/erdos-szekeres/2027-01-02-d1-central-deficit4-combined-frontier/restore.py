import gzip, hashlib, json, pathlib
p=pathlib.Path(__file__).resolve().parent
for f in json.loads((p/'restore-manifest.json').read_text())['files']:
    b=gzip.decompress(b''.join((p/n).read_bytes() for n in f['parts']))
    assert len(b)==f['size'] and hashlib.sha256(b).hexdigest()==f['sha256']
    out=p/f['name']
    if out.exists(): assert out.read_bytes()==b
    else: out.write_bytes(b)
    print(f['name'],len(b),'PASS')
