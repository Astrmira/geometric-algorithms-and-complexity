import pathlib,hashlib,tarfile,io
p=pathlib.Path(__file__).resolve().parent
b=b''.join(f.read_bytes() for f in sorted(p.glob('eight-inner-proof.tar.gz.part-*')))
assert hashlib.sha256(b).hexdigest()=='00c98038ce241aeb9646ec187580285894e4df91692d0e6e49975131ba76b10b'
with tarfile.open(fileobj=io.BytesIO(b),mode='r:gz') as t:
 for m in t.getmembers():
  q=pathlib.PurePosixPath(m.name); assert m.isfile() and not q.is_absolute() and '..' not in q.parts
  out=p/q; c=t.extractfile(m).read(); out.parent.mkdir(parents=True,exist_ok=True)
  if out.exists(): assert out.read_bytes()==c
  else: out.write_bytes(c)
print('PASS')
