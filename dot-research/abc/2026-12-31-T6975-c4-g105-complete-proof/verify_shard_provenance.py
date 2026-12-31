"""Verify disjoint checkpoint-shard provenance of original C2 packet streams.
Read the public mathematical root-list JSON and restored private packet files.
This is additional provenance; the independent final exact tree checker
still recomputes every row/target and rejects every missing/unreachable node.
"""
from pathlib import Path
import json,lzma,base64,hashlib
D=Path(__file__).resolve().parent
M=json.loads((D/'private-input-manifest.json').read_text(encoding='utf-8'))
B=json.loads((D/'shard-boundary.json').read_text(encoding='utf-8'))
A=B['shards'];assert len(A)==2 and len(A[0])==len(A[1])==199
roots=[p for pair in zip(*A) for p in pair];assert len(roots)==398 and len(set(roots))==398
assert hashlib.sha256(json.dumps(roots,separators=(',',':')).encode()).hexdigest()==B['sha256']
assert all(not q.startswith(p+'.') for p in roots for q in roots if q!=p)
C=next(c for c in M['classes'] if c['class']==2)
seen=set();seen0=set();counts=[0,0]
for packet in C['packets']:
 lines=[]
 for i,z in enumerate(packet['segments']):
  lines.extend((D/'inputs'/'class2'/packet['label']/f'{i:03d}.b64').read_text(encoding='ascii').splitlines())
 R=[json.loads(l) for l in lzma.decompress(base64.b64decode(''.join(lines),validate=True)).splitlines()]
 S={r['path'] for r in R}
 assert len(S)==len(R) and not S&seen;seen|=S
 if 'shard' not in packet:
  for p in S:assert not any(p==r or p.startswith(r+'.') for r in roots)
  seen0|=S
 else:
  s=packet['shard'];assert s in (0,1)
  assert all(any(p==r or p.startswith(r+'.') for r in A[s]) for p in S)
  counts[s]+=len(S)
assert len(seen)==C['leaves']+C['splits']
print('SHARD_PATHS checkpoint records',len(seen0),'new disjoint records',counts,'union',len(seen),flush=True)
