from fractions import Fraction as F
from itertools import combinations
from collections import Counter
import random,json
R=random.Random(448291229);C=Counter()
def DD(x,Y,I):
 return sum(Y[i]/prod([x[i]-x[j] for j in I if j!=i]) for i in I)
def prod(a):
 p=F(1)
 for z in a:p*=z
 return p
def res(x,y,a,b,c):
 return y[b]-(x[c]-x[b])*y[a]/(x[c]-x[a])-(x[b]-x[a])*y[c]/(x[c]-x[a])
def hull(x,y):
 h=[]
 for i in sorted(x):
  while len(h)>=2 and res(x,y,h[-2],h[-1],i)>=0:h.pop()
  h.append(i)
 return h
def strict_edges(x,y):
 h=hull(x,y);return {(a,c) for a,c in zip(h,h[1:]) if all(res(x,y,a,b,c)>0 for b in x if b not in (a,c))}
def time_edges(x,B,G,T):
 E=[set(),set()]
 for t in T:
  y={i:x[i]**2*t*t+B[i]*t+G[i] for i in x}
  e=strict_edges(x,y)
  E[t>0]|=e
  C['literal_kinetic_hull_times']+=1
 return E
def exact_small_ind(x,E):
 X=sorted(x)
 for n in range(len(X),0,-1):
  for A in combinations(X,n):
   if not set(combinations(A,2))&E:return set(A)
def test_triangle(x,B,G,T):
 I=sorted(x);n=len(I)
 E=time_edges(x,B,G,T)
 if n<=3:return [exact_small_ind(x,e) for e in E]
 val={Q:-DD(x,G,Q) for Q in combinations(I,3)}
 assert len(set(val.values()))==len(val)
 threshold={b:max(val[a,b,c] for a in I if a<b for c in I if c>b) for b in I[1:-1]}
 Y=sorted(threshold.values())
 assert len(Y)==n-2
 probes=[Y[0]-1]+[(a+c)/2 for a,c in zip(Y,Y[1:])]+[Y[-1]+1]
 J=set(); witness={}
 for y in probes:
  H={i:x[i]**2*y+G[i] for i in I}
  h=hull(x,H)
  assert h==[I[0]]+[i for i in I[1:-1] if y>threshold[i]]+[I[-1]]
  for e in strict_edges(x,H):J.add(e);witness[e]=y
  C['exact_auxiliary_hull_probes']+=1
 assert len(J)==2*n-3
 for (a,c),(b,d) in combinations(J,2):
  assert not(a<b<c<d or b<a<d<c)
  C['triangulation_noncrossing_checks']+=1
 diag=[]
 for b,d in J:
  A=[i for i in I if b<i<d]
  Z=[i for i in I if i<b or i>d]
  if min(len(A),len(Z))*3>=n-3 and max(len(A),len(Z))>0 and A and Z:
   diag.append((b,d,A,Z))
 assert diag
 b,d,A,Z=min(diag,key=lambda item:abs(len(item[2])-len(item[3])))
 g={i:DD(x,B,(b,i,d)) for i in A+Z}
 for q in A:
  for p in Z:
   Q=tuple(sorted((p,b,q,d)));Qe=tuple(sorted((p,q)))
   L0=DD(x,G,Q);D=DD(x,B,Q)
   assert D==(g[q]-g[p])/(x[q]-x[p])
   assert DD(x,{i:x[i]**2*witness[b,d]+G[i] for i in I},Q)==L0
   assert (L0<0 if p<b else L0>0)
   for z,e in enumerate(E):
    if Qe in e:
     assert (g[q]<g[p] if z==0 else g[q]>g[p])
     C['cross_actual_exposure_sign_checks']+=1
   C['exact_cross_divdiff_checks']+=1
 A=sorted(A,key=lambda q:g[q]);Z=sorted(Z,key=lambda q:g[q])
 mA=(g[A[(len(A)-1)//2]]+g[A[len(A)//2]])/2
 mZ=(g[Z[(len(Z)-1)//2]]+g[Z[len(Z)//2]])/2
 # same pair allowed in independent side 0 if gA>=gZ.
 if mA>=mZ:
  AA=A[len(A)//2:];ZZ=Z[:(len(Z)+1)//2];side=0
 else:
  AA=A[:(len(A)+1)//2];ZZ=Z[len(Z)//2:];side=1
 assert 6*min(len(AA),len(ZZ))>=n-3 and 2*(len(AA)+len(ZZ))>=n-2
 assert all(tuple(sorted((q,p))) not in E[side] for q in AA for p in ZZ)
 S1=test_triangle({i:x[i] for i in AA},B,G,T)
 S2=test_triangle({i:x[i] for i in ZZ},B,G,T)
 S=[None,None]
 S[side]=S1[side]|S2[side]
 S[1-side]=max(S1[1-side],S2[1-side],key=len)
 f=len(S[0])*len(S[1]);f1=len(S1[0])*len(S1[1]);f2=len(S2[0])*len(S2[1])
 assert f>=f1+f2
 for j in (0,1):assert not(set(combinations(sorted(S[j]),2))&E[j])
 assert f**25*4**12>=(n+1)**12 # exact weaker theta=12/25
 C['balanced_recursive_splits']+=1
 return S
for trial in range(48):
 n=4+trial%27
 x={i:F(a,R.randrange(1,4)) for i,a in enumerate(range(1,n+1))}
 # Distinct arbitrary rational abscissas in increasing order.
 vals=sorted(set(x.values()))
 while len(vals)<n:vals=sorted(set(vals+[F(R.randrange(-1000,1001),R.randrange(1,50))]))
 x=dict(enumerate(vals))
 B={i:F(R.randrange(-1000,1001),R.randrange(1,20)) for i in x}
 # Start some degenerate height banks and check preservation of strict sampled edges.
 G0={i:(x[i]**2 if trial%6==0 else F(R.randrange(-1000,1001),R.randrange(1,20))) for i in x}
 T=sorted(set([F(-10000),F(10000)]+[F(R.randrange(-1000,1001),R.randrange(1,100)) for _ in range(28)]))
 T=[t for t in T if t!=0]
 E0=time_edges(x,B,G0,T)
 mag=F(1)
 for _ in range(100):
  G={i:G0[i]+mag*F(R.randrange(-1000,1001),R.randrange(1,100)) for i in x}
  val=[DD(x,G,Q) for Q in combinations(x,3)]
  if len(set(val))==len(val):
   E=time_edges(x,B,G,T)
   if all(E0[z]<=E[z] for z in (0,1)):break
  mag/=100
 else:raise AssertionError('generic perturbation')
 C['strict_witness_preservations']+=sum(map(len,E0))
 S=test_triangle(x,B,G,T)
 for j in (0,1):assert not(set(combinations(sorted(S[j]),2))&E0[j])
 if n<=14:
  for j in (0,1):
   O=exact_small_ind(x,E[j])
   assert len(O)>=len(S[j])
   C['literal_maxind_checks']+=1
 C['complete_root_banks']+=1
print(json.dumps(C,indent=2,sort_keys=True))
