import hashlib,json,pathlib,gzip
H=lambda x:hashlib.sha256(x).hexdigest()
for s in json.load(open('restore-manifest.json')):
 data=b''.join(pathlib.Path(p).read_bytes() for p in s['parts'])
 assert len(data)==s['bytes'] and H(data)==s['sha256']
 if s.get('decompress_to'):
  data=gzip.decompress(data)
  assert len(data)==s['raw_bytes'] and H(data)==s['raw_sha256']
  pathlib.Path(s['decompress_to']).write_bytes(data)
 else: pathlib.Path(s['name']).write_bytes(data)
 print('RESTORE MATCH',s['name'])
