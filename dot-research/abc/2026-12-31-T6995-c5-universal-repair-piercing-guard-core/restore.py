from pathlib import Path
import json,base64,gzip,hashlib
p=Path(__file__).resolve().parent
for z in json.loads((p/'evidence-transport.json').read_text()):
 b=(p/z['path']).read_bytes()
 assert hashlib.sha256(b).hexdigest()==z['base64_sha256']
 raw=gzip.decompress(base64.b64decode(b,validate=True))
 assert len(raw)==z['bytes'] and hashlib.sha256(raw).hexdigest()==z['raw_sha256']
 (p/z['output']).write_bytes(raw)
 print('MATCH',z['output'])
