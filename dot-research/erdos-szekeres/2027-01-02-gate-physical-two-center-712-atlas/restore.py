import gzip,hashlib,pathlib
p=pathlib.Path(__file__).resolve().parent
b=gzip.decompress(b''.join((p/('result.json.gz.part-0'+str(k))).read_bytes() for k in range(3)))
assert len(b)==1395009 and hashlib.sha256(b).hexdigest()=='0a52c995c0d5d3a7075821455431f583f6abd203f4c7704bbd8eba105374b06b'
out=p/'result.json'
if out.exists(): assert out.read_bytes()==b
else: out.write_bytes(b)
print('result.json restored and hash verified')
