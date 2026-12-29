"""Independent integer audit of the seven-site stress-face atlas."""
import itertools,json
from collections import defaultdict,Counter
reps=[[15,31744],[15,32191],[15,32255],[31,24576],[31,28672],[31,31744],[31,32027],[31,32031],[63,24576],[63,28672],[127,24576],[127,32031],[127,32255],[142,32767],[174,30720],[174,31136],[174,31152],[174,31163],[174,31167],[174,31231],[190,30720],[254,31231],[254,32767],[396,32240],[396,32254],[396,32255],[428,31200],[428,31216],[508,31231],[511,24576],[881,28671]]
P=set(range(7));tri=sorted(itertools.combinations(range(7),3),key=lambda t:(t[2],t[0]));ti={t:i for i,t in enumerate(tri)}
expected=[{"j":0,"valid":6,"byF":{"5":4,"6":2},"basic":16},{"j":1,"valid":0,"byF":{},"basic":0},{"j":2,"valid":1,"byF":{"5":1},"basic":2},{"j":3,"valid":1,"byF":{"5":1},"basic":2},{"j":4,"valid":0,"byF":{},"basic":0},{"j":5,"valid":8,"byF":{"5":6,"6":2},"basic":14},{"j":6,"valid":1,"byF":{"5":1},"basic":2},{"j":7,"valid":0,"byF":{},"basic":0},{"j":8,"valid":5,"byF":{"5":4,"6":1},"basic":8},{"j":9,"valid":3,"byF":{"5":2,"6":1},"basic":4},{"j":10,"valid":6,"byF":{"5":4,"6":2},"basic":8},{"j":11,"valid":6,"byF":{"5":4,"6":2},"basic":8},{"j":12,"valid":3,"byF":{"5":2,"6":1},"basic":4},{"j":13,"valid":3,"byF":{"5":2,"6":1},"basic":4},{"j":14,"valid":0,"byF":{},"basic":0},{"j":15,"valid":0,"byF":{},"basic":0},{"j":16,"valid":1,"byF":{"5":1},"basic":2},{"j":17,"valid":1,"byF":{"5":1},"basic":2},{"j":18,"valid":0,"byF":{},"basic":0},{"j":19,"valid":8,"byF":{"5":6,"6":2},"basic":14},{"j":20,"valid":1,"byF":{"5":1},"basic":2},{"j":21,"valid":42,"byF":{"5":12,"6":26,"7":4},"basic":70},{"j":22,"valid":4,"byF":{"5":2,"6":2},"basic":8},{"j":23,"valid":5,"byF":{"5":4,"6":1},"basic":8},{"j":24,"valid":5,"byF":{"5":4,"6":1},"basic":5},{"j":25,"valid":3,"byF":{"5":2,"6":1},"basic":4},{"j":26,"valid":4,"byF":{"5":2,"6":2},"basic":8},{"j":27,"valid":10,"byF":{"5":8,"6":2},"basic":14},{"j":28,"valid":10,"byF":{"5":6,"6":4},"basic":16},{"j":29,"valid":10,"byF":{"5":6,"6":4},"basic":16},{"j":30,"valid":42,"byF":{"5":12,"6":26,"7":4},"basic":70}]
def scan(lo,hi):
 w=lo+(hi<<20)
 def o(a,b,c):
  p=(a,b,c);return (1 if (w>>ti[tuple(sorted(p))])&1 else -1)*(-1)**sum(p[i]>p[j] for i in range(3) for j in range(i+1,3))
 cross=set();adj=defaultdict(set)
 for q in itertools.combinations(range(7),4):
  cf=[(-1)**i*o(*(q[:i]+q[i+1:])) for i in range(4)]
  if sum(cf)!=0:continue
  e,f=[tuple(v for v,c in zip(q,cf) if c==a) for a in (1,-1)]
  cross.add(frozenset((e,f)));adj[e].add(f);adj[f].add(e)
 def crossed(e,f):return frozenset((tuple(sorted(e)),tuple(sorted(f)))) in cross
 # Compute hull of each possible subset using oriented supporting sides.
 supports=[]
 for k in range(4,8):
  for T in itertools.combinations(P,k):
   T=set(T);hull=[];insidehalf=[]
   for a,b in itertools.combinations(sorted(T),2):
    vals={o(a,b,c) for c in T-{a,b}}
    if len(vals)==1:
     hull.append((a,b));insidehalf.append((a,b,next(iter(vals))))
   if len(hull)!=k:continue
   if any(all(o(a,b,c)==v for a,b,v in insidehalf) for c in P-T):continue
   assert k==4
   supports.append((T,hull))
 # Mark graph components and enumerate inequivalent two-colorings.
 colors={};ncomp=0
 for e in sorted(adj):
  if e in colors:continue
  Q=[e];colors[e]=(ncomp,0)
  while Q:
   e=Q.pop();n,c=colors[e]
   for f in adj[e]:
    if f in colors:assert colors[f]==(n,1-c)
    else:colors[f]=(n,1-c);Q.append(f)
  ncomp+=1
 def disjoint(i,j):
  A,ea=supports[i];B,eb=supports[j];I=A&B
  if len(I)>2:return False
  if len(I)==2:
   a,b=sorted(I);sa={o(a,b,c) for c in A-I};sb={o(a,b,c) for c in B-I}
   if len(sa)!=1 or len(sb)!=1 or sa==sb:return False
  return not any(crossed(e,f) for e in ea for f in eb)
 def tangent(p,A,B):
  for q in P-{p}:
   for d in (-1,1):
    signs={i:(d if i==q else o(p,q,i)) for i in (A|B)-{p}}
    if len({signs[i] for i in A-{p}})==1 and len({signs[i] for i in B-{p}})==1:return True
  return False
 def families(allowed):
  return [T for k in range(min(4,len(allowed))+1) for T in itertools.combinations(sorted(allowed),k) if all(disjoint(i,j) for i,j in itertools.combinations(T,2))]
 good=Counter();basic=0
 for tail in itertools.product((0,1),repeat=ncomp-1):
  phase=(0,)+tail;owner={e:(phase[n]^c) for e,(n,c) in colors.items()}
  FF=[families({i for i,(T,he) in enumerate(supports) if all(not crossed(e,f) for e in he for f,v in owner.items() if v==m)}) for m in (0,1)]
  for X,Y in itertools.product(*FF):
   T=[(0,supports[i][0]) for i in X]+[(1,supports[i][0]) for i in Y]
   if len(T)<4:continue
   deg=Counter(p for _,S in T for p in S)
   if 1 in deg.values():continue
   ok=strong=True
   for (m,A),(n,B) in itertools.combinations(T,2):
    I=A&B;t=[p for p in I if deg[p]==2];k=len(t)
    if m==n:
     if k and len(I)!=1:ok=False;break
    elif len(I)+k>4:ok=False;break
    if k>=2 or any(not tangent(p,A,B) for p in t):strong=False
   if not ok:continue
   basic+=1
   if strong:good[len(T)]+=1
 return basic,dict(good)
out=[]
for j,(lo,hi) in enumerate(reps):
 b,F=scan(lo,hi);ex=expected[j]
 assert b==ex["basic"] and F=={int(k):v for k,v in ex["byF"].items()},(j,b,F,ex)
 out.append(dict(j=j,basic=b,byF=F,valid=sum(F.values())))
assert sum(x["valid"] for x in out)==189
print(json.dumps(dict(checked=len(out),totalBasic=sum(x["basic"] for x in out),totalValid=sum(x["valid"] for x in out),faceCount=dict(sum((Counter(x["byF"]) for x in out),Counter())),noCore=[x["j"] for x in out if not x["valid"]]),indent=2))
