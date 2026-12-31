import sys,gzip,base64,hashlib
from pathlib import Path
D=Path(__file__).parent
raw=gzip.decompress(base64.b64decode(''.join((D/f'certificate-{i:02}.b64').read_text().strip()for i in range(61))))
assert len(raw)==17545328 and hashlib.sha256(raw).hexdigest()=='8efb96a46765705a8bb202fd84f3111ce631cec7f870d7aa8993656c0ae8d6d4'
sys.stdout.buffer.write(raw)
