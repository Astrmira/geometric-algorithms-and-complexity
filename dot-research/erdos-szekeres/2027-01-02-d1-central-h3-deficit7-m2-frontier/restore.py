import pathlib,hashlib,tarfile,io
p=pathlib.Path(__file__).resolve().parent
b=b''.join(f.read_bytes() for f in sorted(p.glob('d7m2-frontier.tar.gz.part-*')));assert hashlib.sha256(b).hexdigest()=='263473b8551b3d4265eed09b75e8668f124289942e16d3bf7f0da56e12621f87'
with tarfile.open(fileobj=io.BytesIO(b),mode='r:gz') as t:
 for m in t.getmembers():
  assert m.isfile() and pathlib.Path(m.name).name==m.name
  out=p/m.name;c=t.extractfile(m).read()
  if out.exists():assert out.read_bytes()==c
  else:out.write_bytes(c)
print('PASS')
