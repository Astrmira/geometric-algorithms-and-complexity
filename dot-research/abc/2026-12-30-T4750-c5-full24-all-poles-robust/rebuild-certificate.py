from pathlib import Path
from hashlib import sha256
import base64
p=Path(__file__).resolve().parent
parts=sorted(p.glob('cert-*.b64'))
assert len(parts)==17
data=base64.b64decode(b''.join(q.read_bytes() for q in parts),validate=True)
assert len(data)==587000 and sha256(data).hexdigest()=='52c927baf7f85f1a9c14ce8817382588b4f31e23165715f89e5740a9cf9d49f4'
(p/'certificates.json.gz').write_bytes(data)
print('certificates.json.gz SHA256 verified')
