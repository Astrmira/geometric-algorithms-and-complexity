import sys,gzip,base64,hashlib
from pathlib import Path
D=Path(__file__).resolve().parent
raw=gzip.decompress(base64.b64decode(''.join((D/f'certificate-{i:02}.b64').read_text().strip()for i in range(29))))
assert len(raw)==3773406 and hashlib.sha256(raw).hexdigest()=='160d19aaa95c4a6ed75cc8fd57d4782402e71f0de97b06110f8d75b13569d268'
sys.stdout.buffer.write(raw)
