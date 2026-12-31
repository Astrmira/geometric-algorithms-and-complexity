"""Restore the seven exact binary XZ certificates from checked base64 chunks."""
from pathlib import Path
import json, hashlib, base64
p=Path(__file__).resolve().parent
h=lambda x: hashlib.sha256(x).hexdigest()
for row in json.loads((p/'binary-parts.json').read_text()):
    data=[]
    for part in row['parts']:
        raw=(p/part['file']).read_bytes()
        assert len(raw)==part['bytes'] and h(raw)==part['sha256'],part['file']
        data.append(base64.b64decode(raw,validate=True))
    b=b''.join(data)
    assert len(b)==row['bytes'] and h(b)==row['sha256'],row['output']
    target=p/row['output']
    if target.exists(): assert target.read_bytes()==b,target
    else: target.write_bytes(b)
    print('RESTORED',target.name,len(b),h(b))
