import pathlib,hashlib,tarfile,io
p=pathlib.Path(__file__).resolve().parent
b=b''.join(f.read_bytes() for f in sorted(p.glob('five-minor-proof.tar.gz.part-*')))
assert hashlib.sha256(b).hexdigest()=='36e0e65130ad7888976f5ed304ddcab6848548e51d91ff153b9e3da37f3adec7'
with tarfile.open(fileobj=io.BytesIO(b),mode='r:gz') as t:
 for m in t.getmembers():
  q=pathlib.PurePosixPath(m.name); assert m.isfile() and not q.is_absolute() and '..' not in q.parts
  out=p/q; c=t.extractfile(m).read(); out.parent.mkdir(parents=True,exist_ok=True)
  if out.exists(): assert out.read_bytes()==c
  else: out.write_bytes(c)
print('PASS')
