import base64, hashlib, pathlib, zipfile, io, json
p=pathlib.Path(__file__).resolve().parent
raw=base64.b64decode((p/'evidence.b64').read_text(),validate=True)
assert hashlib.sha256(raw).hexdigest()=='a14f36bc5b5f85047ed8ef4424fc283acf0219f964ff6ab726a0b882a051d1e7'
manifest=json.loads((p/'manifest.json').read_text())
with zipfile.ZipFile(io.BytesIO(raw)) as z:
 for x in manifest['files']:
  if x['generated']:
   b=z.read(x['file']); assert len(b)==x['bytes'] and hashlib.sha256(b).hexdigest()==x['sha256']; (p/x['file']).write_bytes(b)
print('All three exact generated evidence files restored and verified.')
