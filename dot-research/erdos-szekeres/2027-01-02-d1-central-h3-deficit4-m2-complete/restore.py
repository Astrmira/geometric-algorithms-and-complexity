import pathlib,hashlib,tarfile,io
p=pathlib.Path(__file__).resolve().parent
for stem,expected in [('full-proof.tar.gz','e3dc76ec7bf305f869a3aaf26b2e083992ceec9c141267a8f66afe4434598189'),('compact-proof.tar.gz','3058a8a9c12f9211dd041aab37efef778840b78e42ad3dfaae9d994646bc5fa2')]:
 b=b''.join(f.read_bytes() for f in sorted(p.glob(stem+'.part-*')));assert hashlib.sha256(b).hexdigest()==expected
 with tarfile.open(fileobj=io.BytesIO(b),mode='r:gz') as t:
  for m in t.getmembers():
   assert m.isfile() and pathlib.Path(m.name).name==m.name
   c=t.extractfile(m).read();out=p/m.name
   if out.exists(): assert out.read_bytes()==c
   else:out.write_bytes(c)
 print(stem,'PASS')
