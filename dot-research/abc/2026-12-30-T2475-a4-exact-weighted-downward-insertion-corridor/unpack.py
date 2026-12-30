import pathlib,base64,gzip,json,hashlib
p=pathlib.Path(__file__).resolve().parent
m=json.loads((p/'manifest.json').read_text())
f=json.loads(gzip.decompress(base64.b64decode(''.join(x.read_text().strip() for x in sorted(p.glob('data-*.b64'))))))
assert set(f)==set(m)
for n,s in f.items():
 b=s.encode();assert hashlib.sha256(b).hexdigest()==m[n];(p/n).write_bytes(b)
y=json.loads(f['data-meta.json']);y['banks']=sum([json.loads(f[f'banks-{i}.json']) for i in range(1,11)],[])
(p/'expected.json').write_text(json.dumps(y))
print('verified 11 literal source data parts')
