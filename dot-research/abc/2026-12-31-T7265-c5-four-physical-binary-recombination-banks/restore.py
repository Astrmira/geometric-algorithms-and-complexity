import pathlib, json, base64, gzip, hashlib
base=pathlib.Path(__file__).resolve().parent
sha=lambda b:hashlib.sha256(b).hexdigest()
expected={x['file']:x for x in json.loads((base/'manifest.json').read_text())['files']}
for entry in json.loads((base/'compressed-results.json').read_text()):
 b=base64.b64decode(''.join((base/p).read_text() for p in entry['parts']),validate=True)
 assert len(b)==entry['gzip_bytes'] and sha(b)==entry['gzip_sha256']
 plain=gzip.decompress(b); e=expected[entry['file']]
 assert len(plain)==e['bytes'] and sha(plain)==e['sha256']
 target=base/entry['file']
 if target.exists(): assert target.read_bytes()==plain
 else: target.write_bytes(plain)
 print(entry['file'],len(plain),sha(plain))
