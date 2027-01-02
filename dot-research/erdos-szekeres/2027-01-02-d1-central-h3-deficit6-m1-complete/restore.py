import pathlib,hashlib,tarfile,io
p=pathlib.Path(__file__).resolve().parent
for stem,expected in [('full-proof.tar.gz','17a25650e556641045b8ec385d76c3d96f07812a264b0b62dc87a14bc8aa19c1'),('compact-proof.tar.gz','c4fccc37944933ebb5d824eb8b51233dfdef43f8b3059763b29898a812081adc')]:
 b=b''.join(f.read_bytes() for f in sorted(p.glob(stem+'.part-*')));assert hashlib.sha256(b).hexdigest()==expected
 with tarfile.open(fileobj=io.BytesIO(b),mode='r:gz') as t:
  for m in t.getmembers():
   assert m.isfile() and pathlib.Path(m.name).name==m.name
   c=t.extractfile(m).read();out=p/m.name
   if out.exists(): assert out.read_bytes()==c
   else:out.write_bytes(c)
 print(stem,'PASS')
