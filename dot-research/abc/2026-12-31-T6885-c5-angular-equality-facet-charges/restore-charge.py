import pathlib,base64,gzip,hashlib
p=pathlib.Path(__file__).resolve().parent
b=gzip.decompress(base64.b64decode((p/'charge-replay-gzip.b64').read_text(),validate=True))
assert len(b)==115996 and hashlib.sha256(b).hexdigest()=='c3600bca58cff46de7aaa93ac14671fced79ca653796f3621026da4837817817'
(p/'charge-replay.json').write_bytes(b)
print('Exact charge evidence restored and verified.')
