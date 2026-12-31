from pathlib import Path
import base64, hashlib, json
P = Path(__file__).resolve().parent
M = json.loads((P/'binary-transport.json').read_text(encoding='utf-8'))
assert M['format']=='C4GX1 split base64 transport'
assert [c['class'] for c in M['classes']]==list(range(7))
for c in M['classes']:
    parts=[]
    for z in c['parts']:
        b=(P/z['path']).read_bytes()
        assert len(b)==z['chars'] and hashlib.sha256(b).hexdigest()==z['b64_sha256'], z['path']
        raw=base64.b64decode(b,validate=True)
        assert len(raw)==z['decoded_bytes'], z['path']
        parts.append(raw)
    raw=b''.join(parts)
    assert len(raw)==c['bytes'] and hashlib.sha256(raw).hexdigest()==c['sha256'],c['output']
    p=P/c['output']
    if p.exists():
        assert p.read_bytes()==raw,p
    else:
        p.write_bytes(raw)
    print('RESTORED',c['output'],len(raw),c['sha256'])
