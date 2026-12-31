import sys,gzip,base64,hashlib
from pathlib import Path
raw=gzip.decompress(base64.b64decode((Path(__file__).parent/'global-detail-00.b64').read_text()))
assert len(raw)==104406 and hashlib.sha256(raw).hexdigest()=='105ea92e5964881e96671e99b1ee87a66f29799c9288d3aa0b6b903bf90b0cfe'
sys.stdout.buffer.write(raw)
