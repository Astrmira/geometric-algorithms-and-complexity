import sys,gzip,base64,hashlib
from pathlib import Path
D=Path(__file__).parent
raw=gzip.decompress(base64.b64decode(''.join((D/f'certificate-{i:02}.b64').read_text().strip()for i in range(12))))
assert len(raw)==1031519 and hashlib.sha256(raw).hexdigest()=='7631c292e0bc80f32ec5ec2f30ecd6952f686006f3da5579c3c0f7585de74ed7'
sys.stdout.buffer.write(raw)
