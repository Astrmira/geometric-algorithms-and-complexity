"""Independent integer audit of the seven-site stress-face atlas."""
import itertools,json
from collections import defaultdict,Counter
reps=[[15,31744],[15,32191],[15,32255],[31,24576],[31,28672],[31,31744],[31,32027],[31,32031],[63,24576],[63,28672],[127,24576],[127,32031],[127,32255],[142,32767],[174,30720],[174,31136],[174,31152],[174,31163],[174,31167],[174,31231],[190,30720],[254,31231],[254,32767],[396,32240],[396,32254],[396,32255],[428,31200],[428,31216],[508,31231],[511,24576],[881,28671]]
P=set(range(7));tri=sorted(itertools.combinations(range(7),3),key=lambda t:(t[2],t[0]));ti={t:i for i,t in enumerate(tri)}
expected=[{"j":0,"basic":16,"signed":6,"valid":6,"byF":{"5":4,"6":2}},{"j":1,"basic":0,"signed":0,"valid":0,"byF":{}},{"j":2,"basic":2,"signed":0,"valid":0,"byF":{}},{"j":3,"basic":2,"signed":1,"valid":1,"byF":{"5":1}},{"j":4,"basic":0,"signed":0,"valid":0,"byF":{}},{"j":5,"basic":14,"signed":6,"valid":6,"byF":{"5":4,"6":2}},{"j":6,"basic":2,"signed":1,"valid":1,"byF":{"5":1}},{"j":7,"basic":0,"signed":0,"valid":0,"byF":{}},{"j":8,"basic":8,"signed":5,"valid":3,"byF":{"5":2,"6":1}},{"j":9,"basic":4,"signed":3,"valid":2,"byF":{"5":1,"6":1}},{"j":10,"basic":8,"signed":5,"valid":3,"byF":{"5":1,"6":2}},{"j":11,"basic":8,"signed":5,"valid":3,"byF":{"5":1,"6":2}},{"j":12,"basic":4,"signed":3,"valid":2,"byF":{"5":1,"6":1}},{"j":13,"basic":4,"signed":3,"valid":2,"byF":{"5":1,"6":1}},{"j":14,"basic":0,"signed":0,"valid":0,"byF":{}},{"j":15,"basic":0,"signed":0,"valid":0,"byF":{}},{"j":16,"basic":2,"signed":1,"valid":1,"byF":{"5":1}},{"j":17,"basic":2,"signed":1,"valid":1,"byF":{"5":1}},{"j":18,"basic":0,"signed":0,"valid":0,"byF":{}},{"j":19,"basic":14,"signed":6,"valid":6,"byF":{"5":4,"6":2}},{"j":20,"basic":2,"signed":0,"valid":0,"byF":{}},{"j":21,"basic":70,"signed":36,"valid":18,"byF":{"6":14,"7":4}},{"j":22,"basic":8,"signed":3,"valid":3,"byF":{"5":1,"6":2}},{"j":23,"basic":8,"signed":5,"valid":3,"byF":{"5":2,"6":1}},{"j":24,"basic":5,"signed":5,"valid":3,"byF":{"5":2,"6":1}},{"j":25,"basic":4,"signed":3,"valid":2,"byF":{"5":1,"6":1}},{"j":26,"basic":8,"signed":3,"valid":3,"byF":{"5":1,"6":2}},{"j":27,"basic":14,"signed":10,"valid":6,"byF":{"5":4,"6":2}},{"j":28,"basic":16,"signed":4,"valid":4,"byF":{"6":4}},{"j":29,"basic":16,"signed":4,"valid":4,"byF":{"6":4}},{"j":30,"basic":70,"signed":36,"valid":18,"byF":{"6":14,"7":4}}]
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
 def tangent(p,A,B,opp):
  for q in P-{p}:
   for d in (-1,1):
    signs={i:(d if i==q else o(p,q,i)) for i in (A|B)-{p}}
    if len({signs[i] for i in A-{p}})==1 and len({signs[i] for i in B-{p}})==1 and ((signs[next(iter(A-{p}))]!=signs[next(iter(B-{p}))])==opp):return True
  return False
 def families(allowed):
  return [T for k in range(min(4,len(allowed))+1) for T in itertools.combinations(sorted(allowed),k) if all(disjoint(i,j) for i,j in itertools.combinations(T,2))]
 good=Counter();basic=0;signed=0
 for tail in itertools.product((0,1),repeat=ncomp-1):
  phase=(0,)+tail;owner={e:(phase[n]^c) for e,(n,c) in colors.items()}
  def wins(q,F,m):
   ee=[e for pair in cross if set().union(*map(set,pair))==F for e in pair if owner[e]==m]
   assert len(ee)==1
   return q in ee[0]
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
    if k>=2 or any(not tangent(p,A,B,wins(p,A,m)==wins(p,B,n)) for p in t):strong=False
   if not ok:continue
   basic+=1
   if strong:
    signed+=1
    sep=False
    for p0,deg0 in deg.items():
     incident=[[(q,1 if wins(p0,S,m) else -1) for q in S-{p0}] for m,S in T if p0 in S]
     def cr(u,v):return 0 if u[0]==v[0] else o(p0,u[0],v[0])*u[1]*v[1]
     def incone(v,C):
      return any(cr(a,b)>0 and cr(a,v)>=0 and cr(v,b)>=0 for a,b in itertools.permutations(C,2))
     if any(all(incone(v,C) for C in incident) for v in itertools.chain.from_iterable(incident)):
      sep=True;break
    if not sep:good[len(T)]+=1
 return basic,signed,dict(good)
out=[]
for j,(lo,hi) in enumerate(reps):
 b,z,F=scan(lo,hi);ex=expected[j]
 assert b==ex["basic"] and z==ex["signed"] and F=={int(k):v for k,v in ex["byF"].items()},(j,b,F,ex)
 out.append(dict(j=j,basic=b,signed=z,byF=F,valid=sum(F.values())))
assert sum(x["valid"] for x in out)==101 and sum(x["signed"] for x in out)==155
print(json.dumps(dict(checked=len(out),totalBasic=sum(x["basic"] for x in out),signedValid=sum(x["signed"] for x in out),totalValid=sum(x["valid"] for x in out),faceCount=dict(sum((Counter(x["byF"]) for x in out),Counter())),noCore=[x["j"] for x in out if not x["valid"]]),indent=2))
