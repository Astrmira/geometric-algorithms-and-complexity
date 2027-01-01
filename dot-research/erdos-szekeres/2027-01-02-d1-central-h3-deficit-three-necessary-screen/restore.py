import hashlib,json,pathlib
for s in json.load(open('restore-manifest.json')):
 data=b''.join(pathlib.Path(p).read_bytes() for p in s['parts'])
 assert len(data)==s['bytes'] and hashlib.sha256(data).hexdigest()==s['sha256']
 pathlib.Path(s['name']).write_bytes(data)
 print('RESTORE MATCH',s['name'])
