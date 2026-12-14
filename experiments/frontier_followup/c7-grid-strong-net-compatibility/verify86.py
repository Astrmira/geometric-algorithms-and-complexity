"""Check all 753 three-group balls exactly; optionally emit their text."""
import base64,gzip,sys
from pathlib import Path
p=Path(__file__).resolve().parent
S=[tuple(map(int,r.split())) for r in (p.parent/'c7-int32-621/grid.txt').read_text().splitlines()][:135]
G=list(map(int,(p.parent/'c7-grid-strong-net-75/groups.txt').read_text().split()))
s=gzip.decompress(base64.b64decode((p/'three-groups.tsv.gz.b64').read_bytes())).decode()
seen=set()
for l in s.splitlines():
 a,b,c,x,y,z,d,n,r=map(int,l.split())
 T=(a,b,c)
 assert 0<=a<b<c<135 and T not in seen and len({G[a],G[b],G[c]})==3 and n>0 and d>0 and r==2*d*d
 seen.add(T)
 for i,(u,v,w) in enumerate(S):
  t=2*((d*u-x)**2+(d*v-y)**2+(d*w-z)**2)
  assert t!=n and (t<n)==(i in T)
assert len(seen)==753
if len(sys.argv)==2:Path(sys.argv[1]).write_text(s)
print('753 strict three-group traces')
