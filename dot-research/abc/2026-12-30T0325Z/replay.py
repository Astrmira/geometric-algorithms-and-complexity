from fractions import Fraction as F
from itertools import combinations
from collections import Counter
from math import prod
import random,json
R=random.Random(624261229); C=Counter()
def dd(x,Y,I):return sum(Y[i]/prod(x[i]-x[j] for j in I if j!=i) for i in I)
def residual(x,Y,a,b,c):return Y[b]-(x[c]-x[b])*Y[a]/(x[c]-x[a])-(x[b]-x[a])*Y[c]/(x[c]-x[a])
def contactsets(x,Y):
 # Literal supporting-line test over every pair; deduplicate full contact sets.
 out=set()
 for a,c in combinations(sorted(x),2):
  Rr={b:residual(x,Y,a,b,c) for b in x if b not in (a,c)}
  if all(v>=0 for v in Rr.values()):
   z=tuple(sorted([a,c]+[b for b,r in Rr.items() if r==0]))
   out.add(z)
   C['literal_supporting_pairs']+=1
  C['literal_contact_pair_tests']+=1
 return out
def solve(x,B,G,T):
 I=list(sorted(x));n=len(I)
 if n<=3:return [{I[0]},{I[0]}]
 th={b:max(-dd(x,G,(a,b,c)) for a in I if a<b for c in I if c>b) for b in I[1:-1]}
 V=sorted(set(th.values()))
 J={(I[0],I[-1])};W={(I[0],I[-1]):V[0]-1};active=[I[0],I[-1]]
 for y in V:
  insert={b for b in th if th[b]==y}
  if len(insert)>1:C['tied_threshold_batches']+=1
  if len(insert)==n-2:C['all_equal_threshold_nodes']+=1
  H={i:x[i]**2*y+G[i] for i in I}
  for a,c in zip(active,active[1:]):
   new=[b for b in sorted(insert) if a<b<c]
   if not new:continue
   assert all(residual(x,H,a,b,c)==0 for b in new)
   assert all(residual(x,H,a,b,c)>=0 for b in I if b not in (a,c))
   E=list(zip([a]+new,new+[c]))+[(a,b) for b in new[1:]]
   assert len(E)==2*len(new) and len(set(E))==len(E)
   assert not J.intersection(E)
   for e in E:W[e]=y;J.add(e)
   C['simultaneous_insertions_checked']+=len(new)
  active=sorted(set(active)|insert)
 assert active==I and len(J)==2*n-3
 for (a,c),(b,d) in combinations(J,2):
  assert not (a<b<c<d or b<a<d<c)
  C['weak_triangulation_noncrossing_checks']+=1
 for (a,c),y in W.items():
  H={i:x[i]**2*y+G[i] for i in I}
  assert all(residual(x,H,a,b,c)>=0 for b in I if b not in (a,c))
  C['literal_weak_separator_witnesses']+=1
 diag=[]
 for b,d in J:
  A=[i for i in I if b<i<d];Z=[i for i in I if i<b or i>d]
  if A and Z and 3*min(len(A),len(Z))>=n-3:diag.append((b,d,A,Z))
 assert diag
 b,d,A,Z=min(diag,key=lambda e:abs(len(e[2])-len(e[3])))
 g={i:dd(x,B,(b,i,d)) for i in A+Z}
 for q in A:
  for p in Z:
   Q=tuple(sorted([p,b,q,d]));L0=dd(x,G,Q);D=dd(x,B,Q)
   assert D==(g[q]-g[p])/(x[q]-x[p])
   assert (L0<=0 if p<b else L0>=0)
   C['literal_weak_divdiff_checks']+=1
 A.sort(key=lambda q:g[q]);Z.sort(key=lambda q:g[q])
 a_med=(g[A[(len(A)-1)//2]]+g[A[len(A)//2]])/2
 z_med=(g[Z[(len(Z)-1)//2]]+g[Z[len(Z)//2]])/2
 if a_med>=z_med: AA=A[len(A)//2:];ZZ=Z[:(len(Z)+1)//2];side=0
 else:AA=A[:(len(A)+1)//2];ZZ=Z[len(Z)//2:];side=1
 SA=solve({i:x[i] for i in AA},B,G,T);SZ=solve({i:x[i] for i in ZZ},B,G,T)
 S=[None,None];S[side]=SA[side]|SZ[side];S[1-side]=max(SA[1-side],SZ[1-side],key=len)
 f=len(S[0])*len(S[1]);assert f>=len(SA[0])*len(SA[1])+len(SZ[0])*len(SZ[1])
 assert f**25*4**12>=(n+1)**12
 C['recursive_product_controls']+=1
 for t in T:
  H={i:x[i]**2*t*t+B[i]*t+G[i] for i in I}
  Fset=contactsets(x,H);z=t>0
  assert not any(set(Q)<=S[z] for Q in Fset)
  for Q in Fset:
   if len(Q)>2:C['actual_multicontact_sets']+=1
   C['actual_contact_independence_checks']+=1
   if z==side and set(Q).intersection(AA) and set(Q).intersection(ZZ):
    assert b in Q and d in Q
    C['cross_contact_forced_endpoints']+=1
 return S
for trial in range(50):
 n=4+trial%18
 x=dict(enumerate(sorted(R.sample(range(-30,50),n))))
 x={i:F(v) for i,v in x.items()}
 B={i:F(R.randrange(-60,61)) for i in x}
 G={i:F(R.randrange(-60,61)) for i in x}
 if trial%5==0:G={i:x[i]**2+2*x[i]+3 for i in x}
 if trial%5==1:
  B={i:F(0) for i in x};G={i:-x[i]**2 for i in x} # all weak at +/-1
 if trial%5==2:
  G={i:max(F(0),x[i]) for i in x} # tied insertions in affine pieces
 if trial%5==3:
  G={i:-x[i]**2-B[i]*2 for i in x} # all labels on line at v=2
  B={i:B[i]+(-F(3,2))*x[i]**2 for i in x} # adjust collinearity to known time 2? unnecessary
 if trial%5==4:
  G={i:abs(x[i]) for i in x}
 T=list(set([F(-100),F(100),F(-1),F(1),F(2),F(-2)]+[F(R.randrange(-100,101),R.randrange(1,20)) for _ in range(8)]))
 T=sorted(t for t in T if t)
 solve(x,B,G,T);C['degenerate_root_banks']+=1
print(json.dumps(C,indent=2,sort_keys=True))
