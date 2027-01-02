from itertools import combinations_with_replacement,product,combinations
from collections import defaultdict
import json
def ideals(a,b):return [tuple(reversed(t)) for t in combinations_with_replacement(range(a+1),b)]
def T(D,a):return tuple(sum(v>=u for v in D) for u in range(1,a+1))
def word(D,a):return "H"*(a-D[0])+''.join("V"+"H"*(D[k]-(D[k+1] if k+1<len(D) else 0)) for k in range(len(D)))
def inner(D,a):
 w=word(D,a);return w[1:-1]
def path(W,D):return [W[:j]+D[j:] for j in range(1,len(D))]
def inter(D,w):
 return all(D[k]>=w[k]>=(D[k+1] if k+1<len(D) else 0) for k in range(len(D)))
def run(a,b):
 st=defaultdict(int);small=[d+(0,) for d in ideals(a-1,b-1)]
 S=defaultdict(set);V=defaultdict(set)
 for D in small:
  E=T(D,a);c=[k for k in range(b-1) if D[k]>D[k+1]]
  Ws=set();events=defaultdict(set)
  for bits in product([0,1],repeat=len(c)):
   w=list(D)
   for k,t in zip(c,bits):w[k]-=t
   w=tuple(w);Ws.add(w)
   W=(a,)+tuple(x+1 for x in w[:-1]);WT=T(W,a)
   P=path(W,D);Q=[T(z,b) for z in path(WT,E)]
   assert all(D[k]<=v[k] for v in [W]+P+Q for k in range(b))
   for kind,R in [('O',W)]+[('S',v) for v in P]+[('V',v) for v in Q]:events[(kind,R)].add(bits)
   st["corner_assignments"]+=1
  expected={w for w in small if inter(D,w) and inter(E,T(w,a))}
  assert Ws==expected;st["all_small_pairs"]+=len(small)
  cube=2**len(c);allbits=set(product([0,1],repeat=len(c)))
  for (kind,R),ev in events.items():
   fixed={i for i in range(len(c)) if len({v[i] for v in ev})==1}
   val=next(iter(ev))
   assert ev=={z for z in allbits if all(z[i]==val[i] for i in fixed)}
   if kind=='S':assert fixed==set(range(len(fixed)))
   if kind=='V':assert fixed==set(range(len(c)-len(fixed),len(c)))
   if kind=='O':assert len(fixed)==len(c)
   st["cylinders"]+=1
  for ((k1,R1),e1),((k2,R2),e2) in combinations(events.items(),2):
   if len(e1)==cube or len(e2)==cube:continue
   if len(e1|e2)!=cube:continue
   assert len(e1)==len(e2)==cube//2 and e1.isdisjoint(e2)
   if k1!=k2 or k1=='O':assert len(c)==1
   st["complementary_two_events"]+=1
  W=(a,)+tuple(x+1 for x in D[:-1])
  w=inner(D,a);assert word(W,a)=='V'+w+'H'
  ownS=path(W,D);ownV=[T(z,b) for z in path(T(W,a),E)]
  expectedS={'V'+w[:j]+'H'+w[j+1:]+'V' for j in range(len(w)) if w[j]=='V'}
  expectedV={'H'+w[:j]+'V'+w[j+1:]+'H' for j in range(len(w)) if w[j]=='H'}
  assert {word(s,a) for s in ownS}==expectedS
  assert {word(v,a) for v in ownV}==expectedV
  for m in ownS:S[m].add(D);st["source_incidence"]+=1
  for m in ownV:V[m].add(D);st["sink_incidence"]+=1
 for p,q in combinations(S,2):
  assert len(S[p]&S[q])<=1;st["source_pairs"]+=1
 for p,q in combinations(V,2):
  assert len(V[p]&V[q])<=1;st["sink_pairs"]+=1
 for p in S:
  hs={i for i,x in enumerate(inner(p,a)) if x=='H'}
  for q in V:
   hv={i for i,x in enumerate(inner(q,a)) if x=='H'}
   z=S[p]&V[q];assert len(z)==(2 if hv<hs else 0)
   if z:
    D,E=sorted(z);assert all(x<=y for x,y in zip(D,E));st["mixed_nonempty"]+=1
   st["mixed_pairs"]+=1
 return st
st=defaultdict(int)
for a in range(2,7):
 for b in range(2,7):
  for k,v in run(a,b).items():st[k]+=v
  st["dimensions"]+=1
print(json.dumps(dict(st),sort_keys=True))
