from pathlib import Path
import gzip,base64,hashlib
D=Path(__file__).resolve().parent
parts=['certificate-00.b64', 'certificate-01.b64']
b=gzip.decompress(base64.b64decode(''.join((D/k).read_text().strip() for k in parts)))
assert hashlib.sha256(b).hexdigest()=='5688178c578f0a78f9f0f4da6f743c28b64d80a4a79bcc358b77c34f5af3c52a'
(D/'certificate.json').write_bytes(b)
