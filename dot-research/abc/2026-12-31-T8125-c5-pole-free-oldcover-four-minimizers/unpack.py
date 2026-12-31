import sys,gzip,base64,hashlib
from pathlib import Path
raw=gzip.decompress(base64.b64decode((Path(__file__).parent/'extra.b64').read_text()))
assert len(raw)==29450 and hashlib.sha256(raw).hexdigest()=='ca0a756983cfc9dc75d05ecc7f2ec94c6f015329a09762c28d6020fb4d221644'
sys.stdout.buffer.write(raw)
