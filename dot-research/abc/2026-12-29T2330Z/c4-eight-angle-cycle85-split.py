#!/usr/bin/env python3
from pathlib import Path
import hashlib,json,sys
p=Path(sys.argv[1]);G=sys.argv[2]
assert G=='17/2'
def canonical(x):return json.dumps(x,sort_keys=True,separators=(',',':')).encode('utf-8')
m={'format':'c4-angle-cycle-chunked-1','G':G,'charts':[]}
for cl in range(7):
 c=json.loads((p/f'c4-eight-angle-cycle85-class{cl}.json').read_text())
 assert c['cls']==cl
 rec={'meta':{k:v for k,v in c.items() if k not in ('bank','branches')},'leaves':len(c['bank']),'splits':len(c['branches']),'canonical_sha256':hashlib.sha256(canonical(c)).hexdigest(),'parts':[]}
 part={'cls':cl,'bank':{},'branches':{}}
 def flush():
  raw=canonical(part)
  assert len(raw)<=48000
  name=f'c4-eight-angle-cycle85-class{cl}-part{len(rec["parts"]):02d}.json'
  (p/name).write_bytes(raw)
  rec['parts'].append({'file':name,'bytes':len(raw),'sha256':hashlib.sha256(raw).hexdigest()})
  part['bank'].clear();part['branches'].clear()
 for kind in ('branches','bank'):
  for path,val in sorted(c[kind].items()):
   part[kind][path]=val
   if len(canonical(part))>48000:
    part[kind].pop(path);flush();part[kind][path]=val
 if part['bank'] or part['branches']:flush()
 m['charts'].append(rec)
 print('class',cl,'leaves',len(c['bank']),'splits',len(c['branches']),'parts',len(rec['parts']),'bytes',sum(x['bytes'] for x in rec['parts']),flush=True)
(p/'c4-eight-angle-cycle85-manifest.json').write_bytes(canonical(m))
print('total parts',sum(len(r['parts']) for r in m['charts']))
