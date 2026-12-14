from fractions import Fraction as F
from itertools import combinations,product
from functools import cmp_to_key,cache
from math import lcm
from collections import Counter
from pathlib import Path
from hashlib import sha256
import json,sys
src=Path(sys.argv[1]);S=json.load(open(src/'SITES.json'));P=[tuple(map(int,p))for p in S['P']]
Q0=json.load(open(src/'BLOCKERS.json'));Q=Q0['traces']
J=Path(sys.argv[2]).read_bytes();assert sha256(J).hexdigest()==Q0['reference_fast_sha256']
missing={tuple(q['targets'])for q in json.loads(J.decode().splitlines()[-1])['negative']}
assert missing=={tuple(q['target'])for q in Q} and len(missing)==71 and len(P)==135
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(v):
 (a,b,c),(d,e,f),(g,h,i)=v;return a*e*i+b*f*g+c*d*h-a*f*h-b*d*i-c*e*g
T0=(0,26,108,134);E=[sub(P[i],P[T0[0]])for i in T0[1:]];W=det(E);assert W
O4=tuple(sum(P[i][j]for i in T0)for j in range(3))
X=[tuple(4*x-z for x,z in zip(p,O4))for p in P]
def bary(p):
 y=sub(p,P[T0[0]])
 q=[F(det(E[:j]+[y]+E[j+1:]),W)for j in range(3)]
 return [1-sum(q)]+q
A=[]
for p in P:
 v=bary(p)
 assert all(sum(v[i]*P[T0[i]][j]for i in range(4))==p[j]for j in range(3))
 A.append(tuple(v[j]-v[3]for j in range(3)))
def integer_row(x):
 d=lcm(*(v.denominator for v in x));return tuple(int(v*d)for v in x)
Ai=[integer_row((F(1),*a))for a in A]
@cache
def den(x):
 z=integer_row((F(1),*x));return tuple(dot(row,z) for row in Ai)
def cf(V,U):
 c=[]
 for j in range(5):
  x=[X[i]for k,i in enumerate(V)if k!=j]
  c.append((-1)**j*det([sub(p,x[0])for p in x[1:]]))
 if (c[0]>0)!=(V[0]in U):c=[-z for z in c]
 assert all(z and (z>0)==(i in U)for i,z in zip(V,c))
 assert sum(c)==0 and all(sum(w*X[i][j]for w,i in zip(c,V))==0 for j in range(3))
 # integer denominator normalization depends on site; multiply each summand by own row scaling
 return tuple(w*dot(X[i],X[i])*Ai[i][0] for i,w in zip(V,c))
R=[(tuple(p['target']),[(tuple(v),cf(v,p['target'])) for v in p['supports']])for p in Q]
hard=(40,67,120); ro=next(v for tag,v in R if tag==hard)
for e in ((31,94),(31,105),(31,107)):
 v=hard+e;ro.append((v,cf(v,hard)))
outer=(53,80,107);outer_supports=(outer+(35,79),outer+(26,67))
R.append((('exterior',*outer),[(v,cf(v,v[3:]))for v in outer_supports]))
E=list(sorted({tuple(sorted(k))for k in product(range(4),repeat=4)}))
EI={k:i for i,k in enumerate(E)}
K={i:[k for k in product(range(4),repeat=4) if tuple(sorted(k))==e]for i,e in enumerate(E)}
def coeffs(P,Y):
 V,F0=P
 D0=[[den(p)[j]for p in Y]for j in V]
 co=[0]*len(E)
 for i,c in enumerate(F0):
  A0,B0,C0,D1=(v for j,v in enumerate(D0)if i!=j)
  for k,X in K.items():
   co[k]+=c*sum(A0[a]*B0[b]*C0[d]*D1[e]for a,b,d,e in X)
 return co
chosen=(0,26,53,55,56,57,58,59,62,64,71,73,79,80,82,83,105,107,108,109,134)
def vertex(S):
 M=[A[i]for i in S];d=det(M)
 if not d:return None
 return tuple(det([tuple(-1 if j==k else a for j,a in enumerate(r))for r in M])/d for k in range(3))
V=sorted({x for s in combinations(chosen,3)if (x:=vertex(s))is not None and all(den(x)[i]>=0 for i in chosen)})
assert len(V)==36 and all(min(den(x))>=0 for x in V)
assert all(-1<=min(p[j]for p in V)<=-F(99,100) and F(2999,1000)<=max(p[j]for p in V)<=3 for j in range(3))
scale=F(65535,65536);d={'chosen':chosen}
O=(F(0),)*3
def lexorder(points,a):
 i=max(range(3),key=lambda j:abs(a[j])); ax=[j for j in range(3)if i!=j]
 p=list(tuple(v[d]for d in ax)for v in points)
 def turn(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
 def hull(z):
  q=[]
  for i in z:
   while len(q)>1 and turn(p[q[-2]],p[q[-1]],p[i])<=0:q.pop()
   q.append(i)
  return q[:-1]
 k=sorted(range(len(p)),key=lambda i:p[i])
 return [points[i]for i in hull(k)+hull(k[::-1])]
cells=[]
for i in d['chosen']:
 fac=[x for x in V if not den(x)[i]]
 if len(fac)<3:continue
 F0=lexorder(fac,A[i])
 for j in range(1,len(F0)-1):
  Y=(O,F0[0],F0[j],F0[j+1]);assert det(Y[1:]);cells.append(Y)
edges=Counter(tuple(sorted((Y[i],Y[j])))for Y in cells for i,j in [(1,2),(1,3),(2,3)])
assert set(edges.values())=={2}
assert len(cells)==68 and len(set(tuple(sorted(Y))for Y in cells))==68
vol6=sum(abs(det(Y[1:]))for Y in cells);assert vol6>0
cells=[tuple(tuple(scale*x for x in p)for p in C)for C in cells]
assert all(min(den(x))>0 for Y in cells for x in Y)
for tag,roster in R:
 for j,Y in enumerate(cells):
  assert any(min(coeffs(P0,Y))>=0 for P0 in roster),(tag,j)
U=json.load(open(sys.argv[3]));seen=set()
for a in U:
 t=tuple(a['target']);i=a['inside'];V0=a['outside'];q=list(map(F,a['weights']))
 assert t in missing-seen and i in t and len(q)==len(V0) and len(V0)<=4
 assert min(q)>0 and sum(q)==1 and all(j not in t for j in V0)
 assert all(sum(v*P[j][h]for v,j in zip(q,V0))==P[i][h]for h in range(3))
 seen.add(t)
assert seen==missing-{(53,80,107)}
print('exact complete chart: 21 site planes, 36 vertices, 68 rational tetrahedra')
print('exact chart lies in [−1,3]^3 and each maximum exceeds 2.999; scale',scale,'minimum denominator ≥ 1/65536')
print('all 71 strict inside plus one strict exterior trace blocked by',len(R)*len(cells),'exact local Bernstein certificates')
print('outer exception (53,80,107) uses two circuits with outsiders (35,79) and (26,67), with no subdivision')
print('deep-chart interior (40,67,120) additionally uses (31,94),(31,105),(31,107)')
print('other 70 strict exterior traces blocked under all positive charts by convex dependencies')
