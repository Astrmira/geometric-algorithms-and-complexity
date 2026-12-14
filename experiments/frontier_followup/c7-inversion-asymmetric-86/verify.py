from pathlib import Path
import sys,base64,gzip
r=Path(sys.argv[1])
X=[tuple(map(int,l.split())) for l in (r/"c7-int32-621/grid.txt").read_text().splitlines()][:135]
assert len(X)==135
inputs=[r/'c7-grid-strong-net-75/centers.tsv',
        *(r/'c7-grid-strong-net-compatibility'/s for s in ('cross.tsv.gz.b64','three-groups.tsv.gz.b64')),
        *(r/c/f for c,f in [
           ('c7-inverted-86','extra.txt'),('c7-vertical-optimum-phase','extra.txt'),
           ('c7-pole-cubes-78-79','extra78.txt'),('c7-pole-cubes-78-79','extra79.txt'),
           ('c7-pole-cubes-80-82','extra80.txt')])]
boxes={
 "top":((-10000,-10000,0),(10000,10000,10000)),
 "lower1":((-10000,-10000,-6000),(10000,10000,-5000)),
 "lower2":((-10000,-10000,-7000),(10000,10000,-6000)),
 "mid":((-10000,-10000,-5000),(10000,10000,0)),
}
sets={k:set() for k in boxes}
for path in inputs:
 text=gzip.decompress(base64.b64decode(path.read_bytes())).decode() if path.suffix=='.b64' else path.read_text()
 for row in text.splitlines():
  i,j,k,x,y,z,d=map(int,row.split()[:7]); assert 0<=i<j<k<135 and d
  m=abs(d); sgn=1 if d>0 else -1; triple=(i,j,k)
  q=[sgn*sum((m*a-b)**2 for a,b in zip(site,(x,y,z))) for site in X]
  cutoff=max(q[i] for i in triple)
  assert cutoff<min(h for j,h in enumerate(q) if j not in triple)
  for key,(lo,hi) in boxes.items():
   c=(x,y,z)
   bd=sum((min(max(t,l*m),u*m)-t)**2 for t,l,u in zip(c,lo,hi)) if sgn>0 else -sum(max((l*m-t)**2,(u*m-t)**2) for t,l,u in zip(c,lo,hi))
   if bd>cutoff:sets[key].add(triple)
for key,T in sets.items():
 print("box",key,"certified triples",len(T),flush=True)
 (Path(sys.argv[2])/key).write_text("".join(" ".join(map(str,t))+"\n" for t in sorted(T)))
