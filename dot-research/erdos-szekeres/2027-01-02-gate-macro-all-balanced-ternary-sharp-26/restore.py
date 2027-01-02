import hashlib,pathlib,tarfile,io,json
p=pathlib.Path(__file__).resolve().parent
b=b''.join((p/('profile-data.tar.gz.part-0'+str(i))).read_bytes() for i in range(4));assert hashlib.sha256(b).hexdigest()=='4c907a57483d0ef734df96f02bb8d060838b4665d299e8aefbf0d4f1598cca44'
m=json.loads((p/'manifest.json').read_text())['files']
with tarfile.open(fileobj=io.BytesIO(b),mode='r:gz') as t:
 for f in t.getmembers():
  assert f.isfile() and pathlib.Path(f.name).name==f.name and f.name in m
  c=t.extractfile(f).read();assert len(c)==m[f.name]['bytes'] and hashlib.sha256(c).hexdigest()==m[f.name]['sha256']
  out=p/f.name
  if out.exists():assert out.read_bytes()==c
  else:out.write_bytes(c)
  print(f.name,'PASS')
