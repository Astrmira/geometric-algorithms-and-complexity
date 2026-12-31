import base64, gzip, hashlib, pathlib
p=pathlib.Path(__file__).resolve().parent
raw=base64.b64decode(''.join((p/('replay-gzip-%03d.b64'%i)).read_text() for i in range(2)),validate=True)
assert hashlib.sha256(raw).hexdigest()=='50bcdd580234192b2386a20373dce471b129f59c6ecff31bcfe43079eadf353c'
data=gzip.decompress(raw)
assert len(data)==1556314 and hashlib.sha256(data).hexdigest()=='74fadc2f6e95677bc14a36ebdb2e423746440002eba21c3f0072b6593e1e505d'
(p/'replay.json').write_bytes(data)
print('Exact replay restored and SHA256 verified.')
