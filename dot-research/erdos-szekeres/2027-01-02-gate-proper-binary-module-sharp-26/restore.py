import hashlib,pathlib
parts=["binary/result.json.part00","binary/result.json.part01"]
b=b''.join(pathlib.Path(p).read_bytes() for p in parts)
assert len(b)==334904 and hashlib.sha256(b).hexdigest()=='1880c73290bece5198d93f3d0b91c123f19ec52b699cea9f86fcb5977a655e33'
pathlib.Path('result.json').write_bytes(b)
print('RESTORE MATCH result.json')
