import sys,gzip,base64,hashlib
from pathlib import Path
D=Path(__file__).parent
G={15305:(2,169301,'cf4e481d80760dc677551f3a161511c7523f5495ccdff64b56c3fcb6515daf1c'),41216:(6,489108,'20f2a244bd5ddc481355f5b89de6024f7420d8dc24d20e159495802d107398b1'),41639:(5,392951,'3a67f58ec3dd8f6ebbee4792d0435b2e07ef2a8dbc818bc103c6d0ab1cf55477')}
id=int(sys.argv[1]);n,s,h=G[id];raw=gzip.decompress(base64.b64decode(''.join((D/f'farkas-{id}-{i:02}.b64').read_text().strip()for i in range(n))))
assert len(raw)==s and hashlib.sha256(raw).hexdigest()==h
sys.stdout.buffer.write(raw)
