#!/usr/bin/env python3
import hashlib,base64,json,pathlib,sys
root=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '.')
M=json.loads((root/'corepack-manifest.json').read_text())
def sha(x):return hashlib.sha256(x).hexdigest()
parts=[]
for p in M['chunks']:
 s=(root/p['name']).read_bytes();assert len(s)==p['bytes'] and sha(s)==p['sha256'];z=base64.b64decode(s,validate=True);assert len(z)==p['decoded_bytes'] and sha(z)==p['decoded_sha256'];assert sum(map(len,parts))==p['offset'];parts.append(z)
b=b''.join(parts);assert len(b)==M['bytes'] and sha(b)==M['sha256']
for f in M['files']:
 z=b[f['offset']:f['offset']+f['bytes']];assert sha(z)==f['sha256'];(root/f['name']).write_bytes(z)
print('PASS',len(M['files']),'core files',len(b),'bytes')
