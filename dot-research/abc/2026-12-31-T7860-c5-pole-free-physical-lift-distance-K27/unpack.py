import sys,gzip,base64,hashlib
from pathlib import Path
D=Path(__file__).resolve().parent
raw=gzip.decompress(base64.b64decode(''.join((D/f'certificate-{i:02}.b64').read_text().strip()for i in range(54))))
assert len(raw)==6245585 and hashlib.sha256(raw).hexdigest()=='f1ace2d0c5166850f5286b9618f3864138c15a19bea43a3ee5af6a6aed9e0afd'
sys.stdout.buffer.write(raw)
