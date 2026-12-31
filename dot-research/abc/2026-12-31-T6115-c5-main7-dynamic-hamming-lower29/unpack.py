import pathlib,json,hashlib,gzip,base64
p=pathlib.Path(__file__).resolve().parent
m=json.loads((p/'root-compressed-manifest.json').read_text()); parts=[]
for name,v in sorted(m['files'].items()):
 b=(p/name).read_bytes(); assert len(b)==v['bytes'] and hashlib.sha256(b).hexdigest()==v['sha256'];parts.append(b)
z=base64.b64decode(b''.join(parts));assert hashlib.sha256(z).hexdigest()==m['gzip_sha256'];raw=gzip.decompress(z);assert hashlib.sha256(raw).hexdigest()==m['source_sha256'];(p/'certificate.json').write_bytes(raw)
print('certificate verified',len(raw))
