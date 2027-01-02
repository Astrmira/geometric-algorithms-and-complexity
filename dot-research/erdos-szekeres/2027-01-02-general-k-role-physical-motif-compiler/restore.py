import pathlib,hashlib,tarfile,io
p=pathlib.Path(__file__).resolve().parent
b=b''.join(f.read_bytes() for f in sorted(p.glob('k-motif-proof.tar.gz.part-*')))
assert hashlib.sha256(b).hexdigest()=='296e15b09de9f171b4e013e4f9745e6174e73c756aa320204897a63e161c99ab'
with tarfile.open(fileobj=io.BytesIO(b),mode='r:gz') as t:
 for m in t.getmembers():
  q=pathlib.PurePosixPath(m.name); assert m.isfile() and not q.is_absolute() and '..' not in q.parts
  out=p/q; c=t.extractfile(m).read(); out.parent.mkdir(parents=True,exist_ok=True)
  if out.exists(): assert out.read_bytes()==c
  else: out.write_bytes(c)
print('PASS')
