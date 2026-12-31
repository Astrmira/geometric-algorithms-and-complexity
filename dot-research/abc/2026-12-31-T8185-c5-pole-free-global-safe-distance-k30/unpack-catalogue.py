import sys,gzip,base64,hashlib
from pathlib import Path
raw=gzip.decompress(base64.b64decode((Path(__file__).parent/'oldcover-catalogue.b64').read_text()))
assert len(raw)==97147 and hashlib.sha256(raw).hexdigest()=='dad96f18c19ca2c7de728afb28d5d1fe9b6162e19854efd2dd2bb3826cc3393b'
sys.stdout.buffer.write(raw)
