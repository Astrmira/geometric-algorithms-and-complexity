from pathlib import Path
import base64,gzip,hashlib
p=Path(__file__).resolve().parent
z=base64.b64decode((p/'replay.json.gz.b64').read_bytes(),validate=True)
assert hashlib.sha256(z).hexdigest()=='888d1b9fbfd97560ed9de02e9b4fc3715ea96663db43f22c165eca8136627e38'
b=gzip.decompress(z)
assert len(b)==120720 and hashlib.sha256(b).hexdigest()=='46c37c4e70696826a144ce5b7aa0380612b908c12fa9f21dd18fc4ba6d76861e'
(p/'replay.json').write_bytes(b)
print('MATCH')
