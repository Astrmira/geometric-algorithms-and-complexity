import pathlib,hashlib,tarfile,io
p=pathlib.Path(__file__).resolve().parent
for stem,expected in [('d7m2-full-proof.tar.gz','3bc0dab844d93dcacb0ef89480c1783c1b249167c7f7c54f2c3657b057a1cb6f'),('d7m2-compact-proof.tar.gz','165da22251252c475355f39b439fe2970a11b944c8c37e5de3cb10056d79afcc')]:
 b=b''.join(f.read_bytes() for f in sorted(p.glob(stem+'.part-*')));assert hashlib.sha256(b).hexdigest()==expected
 with tarfile.open(fileobj=io.BytesIO(b),mode='r:gz') as t:
  for m in t.getmembers():
   assert m.isfile() and pathlib.Path(m.name).name==m.name
   c=t.extractfile(m).read();out=p/m.name
   if out.exists():assert out.read_bytes()==c
   else:out.write_bytes(c)
 print(stem,'PASS')
