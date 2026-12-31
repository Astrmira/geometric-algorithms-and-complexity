import sys,gzip,base64,hashlib
from pathlib import Path
D=Path(__file__).resolve().parent
raw=gzip.decompress(base64.b64decode(''.join((D/f'certificate-{i:02}.b64').read_text().strip()for i in range(43))))
assert len(raw)==10346826 and hashlib.sha256(raw).hexdigest()=='cbdc34e197d2d01e404f37ee574f9a86f003ced65616aabf2cd324b35ec6b7bc'
sys.stdout.buffer.write(raw)
