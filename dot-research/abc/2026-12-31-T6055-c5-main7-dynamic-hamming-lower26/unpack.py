from pathlib import Path
import base64,gzip,hashlib
D=Path(__file__).resolve().parent
parts=['certificate-00.b64', 'certificate-01.b64', 'certificate-02.b64', 'certificate-03.b64', 'certificate-04.b64', 'certificate-05.b64', 'certificate-06.b64']
b=gzip.decompress(base64.b64decode(''.join((D/k).read_text().strip()for k in parts)))
assert hashlib.sha256(b).hexdigest()=='9c0f5897d6c426b6eee6e17b7639af69a8b81925fba579513a4573678ff0e006'
(D/'certificate.json').write_bytes(b)
