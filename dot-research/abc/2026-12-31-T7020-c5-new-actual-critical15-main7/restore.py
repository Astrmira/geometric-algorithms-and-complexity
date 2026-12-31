from pathlib import Path
import base64,gzip,hashlib
p=Path(__file__).resolve().parent
z=base64.b64decode((p/'replay.json.gz.b64').read_bytes(),validate=True)
assert hashlib.sha256(z).hexdigest()=='7afd9ecb781e25e6a2106ce137626c58abca41783dc71c9378b2bc872098dd52'
b=gzip.decompress(z)
assert len(b)==455909 and hashlib.sha256(b).hexdigest()=='c7766c310fafceb5367d8486070f4022efe607e2fd52ca0ef5a001d321931895'
(p/'replay.json').write_bytes(b)
print('MATCH')
