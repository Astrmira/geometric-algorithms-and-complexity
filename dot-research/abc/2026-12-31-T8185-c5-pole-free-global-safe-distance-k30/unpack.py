import sys,gzip,base64,hashlib
from pathlib import Path
D=Path(__file__).parent
raw=gzip.decompress(base64.b64decode(''.join((D/f'certificate-{i:03}.b64').read_text().strip()for i in range(97))))
assert len(raw)==29642712 and hashlib.sha256(raw).hexdigest()=='3c958d290944e3e82168279857cec2e7c1394677e429a57317f58f22c841c844'
sys.stdout.buffer.write(raw)
