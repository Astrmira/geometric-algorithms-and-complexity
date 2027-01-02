import pathlib,hashlib,tarfile,io
p=pathlib.Path(__file__).resolve().parent
b=b''.join(f.read_bytes() for f in sorted(p.glob('seven-minor-proof.tar.gz.part-*')))
assert hashlib.sha256(b).hexdigest()=='176ca8e1997941ca987f99398b6ac04e61710049ff53b2aa9e332e7b64562ddc'
with tarfile.open(fileobj=io.BytesIO(b),mode='r:gz') as t:
 for m in t.getmembers():
  q=pathlib.PurePosixPath(m.name); assert m.isfile() and not q.is_absolute() and '..' not in q.parts
  out=p/q; c=t.extractfile(m).read(); out.parent.mkdir(parents=True,exist_ok=True)
  if out.exists(): assert out.read_bytes()==c
  else: out.write_bytes(c)
print('PASS')
