from fractions import Fraction as F
from itertools import combinations
import random
T=F(5,2);q=T/2;k=F(3,4)
def param(t):return q+k*(1-t*t)/(1+t*t),2*k*t/(1+t*t)
def intersection(P,a,b):
 c,d=P[a];e,f=P[b];assert c!=e
 x=(d-f)/(c-e);y=c*x-d;z=T*x-y
 return x,y,z
def ray(x):return (F(1),-x)
def cot(a,b):
 x,y=a;u,v=b;D=x*v-y*u;assert D
 return (x*u+y*v)/D
def legal(A,B):
 return cot(ray(A[1]),ray(B[1]))+cot(ray(A[2]),ray(B[2]))==T*cot(ray(A[0]),ray(B[0]))
def line(A,B):
 x,y,_=A;u,v,_=B;c=(y-v)/(x-u);b=c*x-y
 return c,b
def circle(P):
 c,b=P;return (c-q)**2+b*b==k*k
def bank(v):
 d=F(1,10**5);E=list(combinations(range(v),2))
 for j in range(20):
  t=[F(1,3)+d*2**i for i in range(v)]
  if max(t)>=1:d/=10;continue
  P=[param(x) for x in t];A={e:intersection(P,*e) for e in E};S=sorted(A.values())
  if all(S[i][l]<S[i+1][l] for i in range(len(S)-1) for l in (0,1,2)):
   assert all(circle(u) for u in P);return A,d
  d/=10
 raise AssertionError('finite generic order control failed')
def sparse_pairs(m):
 assert m>=4;E=list(combinations(range(4),2));n=m-4
 if n==1:E.extend((i,4) for i in range(3))
 elif n>=2:
  E.extend((i,j) for i in (0,1) for j in range(4,m))
  E.extend((j,j+1) for j in range(4,m-1,2))
  if n%2:E.append((m-2,m-1))
 assert len(E)+m==3*(m+1)-5+((m-4)+1)//2
 return E
def common(P):
 if len(P)<2:return False
 c,b=line(P[0],P[1]);return circle((c,b)) and all(y==c*x-b for x,y,z in P)
def reverse(P,Z):
 # Each actual legal line has at least two labels; give points with fewer
 # than two such lines private dummy vertices.
 m=len(P);S=[set() for p in P]
 for i,j in Z:
  l=line(P[i],P[j]);assert circle(l)
  a=('line',str(l[0]),str(l[1]));S[i].add(a);S[j].add(a)
 E=[]
 for i,U in enumerate(S):
  assert len(U)<=2
  while len(U)<2:U.add(('private',i,len(U)))
  E.append(frozenset(U))
 assert len(set(E))==m
 assert {(i,j) for i,j in combinations(range(m),2) if E[i]&E[j]}==Z
 return E
rng=random.Random(800611);graphs=0;pairs=0;fails=0;noncommon=0;extremal=0;sparsepass=0;reversecount=0;largest=0
for v in (2,3,4,5,6,8,10,12):
 A,d=bank(v);E=sorted(A)
 print('axis parameter bank',v,'all pair intersections',len(E),'ordered rational scale',d,flush=True)
 if v<=5:graphs0=[[e for i,e in enumerate(E) if mask>>i&1] for mask in range(1<<len(E))]
 else:
  graphs0=[[e for e in E if rng.random()<p] for p in (.15,.35,.6,.9) for j in range(6)]
  graphs0.append([(0,j) for j in range(1,v)])
  graphs0.append([(0,j) for j in range(1,v)]+[(1,2)])
 for es in graphs0:
  es=sorted(es,key=lambda e:A[e][0]);P=[A[e] for e in es];m=len(P);Z=set()
  for i,j in combinations(range(m),2):
   ok=legal(P[i],P[j]);target=bool(set(es[i])&set(es[j]));assert ok==target
   if ok:Z.add((i,j))
   else:fails+=1
   pairs+=1
  reverse(P,Z);reversecount+=m
  if m>=4:
   C=common(P)
   if not C:
    noncommon+=1;B=(m-1)*(m-2)//2+2;assert len(Z)<=B
    extremal+=len(Z)==B
   if all(e in Z for e in sparse_pairs(m)):
    assert C;sparsepass+=1
  graphs+=1;largest=max(largest,m)
# Independent rational family (not generated as a parameter-intersection graph):
# m-1 on y=2x, D=(1,1/2,2). Exactly two legal ties with x=-1,0.
sharp=0;test2fail=0
for m in range(4,51):
 xs=[-1,0]+list(range(5,5+m-3));ref=[(F(x),F(2*x),F(x,2)) for x in xs];P=ref+[(F(1),F(1,2),F(2))]
 assert len(P)==m
 sort=sorted(P);assert all(sort[i][l]<sort[i+1][l] for i in range(m-1) for l in (0,1,2))
 Z={(i,j) for i,j in combinations(range(m),2) if legal(P[i],P[j])}
 assert len(Z)==(m-1)*(m-2)//2+2 and not common(P);reverse(P,Z);sharp+=1
 assert (0,m-1) in Z and (1,m-1) in Z and all((i,m-1) not in Z for i in range(2,m-1))
 if m>=5:assert not all(e in Z for e in sparse_pairs(m));test2fail+=1
print('actual rational graph banks',graphs,'literal pair checks',pairs,'failed pair identities',fails,'reverse-incidence vertices',reversecount,'largest stock',largest,'noncommon bound cases',noncommon,'extremal cases',extremal,'sparse-pass cases',sparsepass,'PASS')
print('independent sharp family',sharp,'matching inventory rejects off-line point',test2fail,'PASS')
