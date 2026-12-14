from pathlib import Path
import gzip,base64,sys
P=Path(__file__).resolve().parent
F=P.parent
X=[tuple(map(int,s.split())) for s in (F/'c7-int32-621/grid.txt').read_text().splitlines()][:135]
assert len(X)==135
boxes=[
 ('wide80',-650000,(10000,10000,160000),56),
 ('wide81',-600000,(10000,10000,110000),55),
 ('cube82',-300000,(5000,5000,5000),54),
]
for _,z,w,_ in boxes:
 assert all(any(abs(a-b)>r for a,b,r in zip(x,(0,0,z),w)) for x in X)
inputs=[F/'c7-grid-strong-net-75/centers.tsv',
        *(F/'c7-grid-strong-net-compatibility'/s for s in ('cross.tsv.gz.b64','three-groups.tsv.gz.b64')),
        F/'c7-vertical-optimum-phase/extra.txt',
        F/'c7-pole-cubes-78-79/extra78.txt',
        F/'c7-pole-cubes-78-79/extra79.txt']
ans={k:set() for k,_,_,_ in boxes}
for path in inputs:
 text=gzip.decompress(base64.b64decode(path.read_bytes())).decode() if path.suffix=='.b64' else path.read_text()
 for row in text.splitlines():
  i,j,k,x,y,z,d=map(int,row.split()[:7])
  assert 0<=i<j<k<135 and d
  m=abs(d); s=1 if d>0 else -1; T=(i,j,k)
  scores=[s*((m*a-x)**2+(m*b-y)**2+(m*c-z)**2) for a,b,c in X]
  M=max(scores[i] for i in T)
  assert M<min(h for j,h in enumerate(scores) if j not in T)
  for key,z0,w,_ in boxes:
   if s*sum(max(0,abs(a)-s*m*b)**2 for a,b in zip((x,y,z-m*z0),w))>M:
    ans[key].add(T)
for key,z,w,omissions in boxes:
 print(key, z, *w, 'triples', len(ans[key]), 'exclude_omissions',omissions)
 (Path(sys.argv[1])/key).write_text(''.join(' '.join(map(str,t))+'\n' for t in sorted(ans[key])))
