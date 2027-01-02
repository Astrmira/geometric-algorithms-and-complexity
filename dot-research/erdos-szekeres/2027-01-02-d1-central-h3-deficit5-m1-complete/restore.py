import pathlib,hashlib,tarfile,io
p=pathlib.Path(__file__).resolve().parent
for stem,expected in [('full-proof.tar.gz','2ca69ad0ab725593953156a2fe63cded219eeaf90d826b42319ce5c1557af89d'),('compact-proof.tar.gz','7e1a924384d3c7285ddcd6518a5c51bf82d7479902ea0ec61b4e1f2bb86010eb')]:
 b=b''.join(f.read_bytes() for f in sorted(p.glob(stem+'.part-*')));assert hashlib.sha256(b).hexdigest()==expected
 with tarfile.open(fileobj=io.BytesIO(b),mode='r:gz') as t:
  for m in t.getmembers():
   assert m.isfile() and pathlib.Path(m.name).name==m.name
   c=t.extractfile(m).read();out=p/m.name
   if out.exists(): assert out.read_bytes()==c
   else:out.write_bytes(c)
 print(stem,'PASS')
