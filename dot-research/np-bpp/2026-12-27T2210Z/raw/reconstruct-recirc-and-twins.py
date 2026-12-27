import json,base64,zlib,hashlib,pathlib
p=pathlib.Path(__file__).resolve().parent
for n,m in json.loads((p/'recirc-and-twin-portable-manifest.json').read_text()).items():
 a=[]
 for v in m['parts']:
  b=(p/v['name']).read_bytes(); assert len(b)==v['bytes'] and hashlib.sha256(b).hexdigest()==v['sha256'];a.append(b)
 d=zlib.decompress(base64.b64decode(b''.join(a)));assert len(d)==m['size'] and hashlib.sha256(d).hexdigest()==m['sha256'];(p/(n+'.json')).write_bytes(d)
