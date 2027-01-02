import pathlib,hashlib,tarfile,io
p=pathlib.Path(__file__).resolve().parent
b=(p/'nine-inner-proof.tar.gz.part-00').read_bytes()
assert hashlib.sha256(b).hexdigest()=='6f9676f78ca8452ab7bf1f7460628eee5916bc88349c5f8f1911cdb91fffca22'
with tarfile.open(fileobj=io.BytesIO(b),mode='r:gz') as t:
 for m in t.getmembers():
  q=pathlib.PurePosixPath(m.name); assert m.isfile() and not q.is_absolute() and '..' not in q.parts
  out=p/q; c=t.extractfile(m).read(); out.parent.mkdir(parents=True,exist_ok=True)
  if out.exists(): assert out.read_bytes()==c
  else: out.write_bytes(c)
print('PASS')
