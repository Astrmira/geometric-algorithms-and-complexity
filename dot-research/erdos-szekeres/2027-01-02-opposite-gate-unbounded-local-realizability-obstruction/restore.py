import pathlib,hashlib,tarfile,io
p=pathlib.Path(__file__).resolve().parent
b=(p/'local-depth-proof.tar.gz.part-00').read_bytes()
assert hashlib.sha256(b).hexdigest()=='bdea9ec38108cfeb7143afbd85d3a1c32b804d37a55184051b42a1034b6e2aee'
with tarfile.open(fileobj=io.BytesIO(b),mode='r:gz') as t:
 for m in t.getmembers():
  q=pathlib.PurePosixPath(m.name); assert m.isfile() and not q.is_absolute() and '..' not in q.parts
  out=p/q; c=t.extractfile(m).read(); out.parent.mkdir(parents=True,exist_ok=True)
  if out.exists(): assert out.read_bytes()==c
  else: out.write_bytes(c)
print('PASS')
