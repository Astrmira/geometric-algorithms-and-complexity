import gzip,hashlib,pathlib
p=pathlib.Path(__file__).resolve().parent
b=gzip.decompress(b''.join((p/('h3-d5-m0-cores.json.gz.part-0'+str(i))).read_bytes() for i in range(2)))
assert len(b)==396355 and hashlib.sha256(b).hexdigest()=='2994f431e8535b8de2ac50cec49ef03725673746f79598b0a7fcef8200913952'
out=p/'h3-d5-m0-cores.json'
if out.exists(): assert out.read_bytes()==b
else: out.write_bytes(b)
print('PASS exact 26 selected core metadata')
