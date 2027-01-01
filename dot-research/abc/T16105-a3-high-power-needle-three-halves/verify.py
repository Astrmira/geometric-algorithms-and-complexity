from fractions import Fraction as F
from itertools import combinations
from functools import cmp_to_key
import json
# Polynomial scaled coordinates eP. Exact rational signs for all sufficiently small e>0.
Z={}
def poly(*x):return {i:F(y)for i,y in enumerate(x)if y}
def add(a,b):
 z=dict(a)
 for i,c in b.items():
  z[i]=z.get(i,F(0))+c
  if not z[i]:del z[i]
 return z
def neg(a):return {i:-x for i,x in a.items()}
def sub(a,b):return add(a,neg(b))
def mul(a,b):
 z={}
 for i,x in a.items():
  for j,y in b.items():z[i+j]=z.get(i+j,F(0))+x*y
 return {i:c for i,c in z.items()if c}
def Vsub(a,b):return tuple(sub(x,y)for x,y in zip(a,b))
def dot(a,b):return add(mul(a[0],b[0]),mul(a[1],b[1]))
def det(a,b):return sub(mul(a[0],b[1]),mul(a[1],b[0]))
def sign(a):
 if not a:return 0
 c=a[min(a)];return (c>0)-(c<0)
def lead(a):return [min(a),str(a[min(a)])]if a else None
P=[(poly(0,-1),poly(0,0,2)),(poly(0,1),{}),(poly(0,3,-1),poly(0,0,1)),(poly(0,-3,1),poly(0,0,10)),(poly(0,F(6,5)),poly(1)),(poly(0,1),poly(3))]
n=len(P);E=list(combinations(range(n),2));ed=lambda a,b:tuple(sorted((a,b)))
D={e:dot(Vsub(P[e[0]],P[e[1]]),Vsub(P[e[0]],P[e[1]]))for e in E}
def dx(a,b):return {} if a==b else D[ed(a,b)]
def ori(a,b,c):return det(Vsub(P[b],P[a]),Vsub(P[c],P[a]))
def less(a,b):return sign(sub(a,b))<0
def cross(e,f):
 return len(set(e+f))==4 and sign(ori(*e,f[0]))*sign(ori(*e,f[1]))<0 and sign(ori(*f,e[0]))*sign(ori(*f,e[1]))<0
order=sorted(E,key=cmp_to_key(lambda a,b:sign(sub(D[a],D[b]))))
assert all(less(D[a],D[b])for a,b in zip(order,order[1:])) and all(sign(ori(*z))for z in combinations(range(n),3))
M=set()
for a in range(n):
 b=min((b for b in range(n)if b!=a),key=cmp_to_key(lambda x,y:sign(sub(dx(a,x),dx(a,y)))))
 M.add(ed(a,b))
assert M=={(0,3),(1,2),(3,4),(4,5)}
parts=[{i}for i in range(n)];T=set()
for a,b in order:
 if parts[a]is parts[b]:continue
 T.add((a,b));Z=parts[a]|parts[b]
 for u in Z:parts[u]=Z
assert T==M|{(0,1)}
U=M|{(0,2),(1,3)};C=M|{(0,1),(1,3),(2,3)}
rows={(s,t):{ed(s,u)for u in range(n)if less(dx(u,t),dx(s,t))}for s in range(n)for t in range(n)if s!=t}
assert rows[1,4]=={(1,3),(1,4)}
assert rows[2,5]=={(0,2),(2,3),(2,4),(2,5)}
assert rows[0,1]=={(0,1),(0,2)}
assert all(R&U and R&C for R in rows.values())
assert cross((0,2),(1,3))and not any(cross(e,f)for e,f in combinations(C,2))
assert all(lead(D[e])==[2,str(l*l)]for e,l in [((0,1),2),((0,2),4),((1,3),4),((2,3),6)])
# Since scaled by e, the anchor alternatives all have leading degree 0 (original physical lengths diverge).
assert all(lead(D[e])[0]==0 for e in [(1,4),(2,4),(2,5)])
# Real integer controls (scale original by 5*k^2 to clear denominators).
details=[]
for k in (100,300,1000,10000,100000):
 P0=[(-5*k*k,10*k),(5*k*k,0),(15*k*k-5*k,5*k),(-15*k*k+5*k,50*k),(6*k*k,5*k**3),(5*k*k,15*k**3)]
 def d(a,b):return sum((P0[a][j]-P0[b][j])**2 for j in range(2))
 def orient(a,b,c):
  X,Y,Z=[P0[i]for i in (a,b,c)];return (Y[0]-X[0])*(Z[1]-X[1])-(Y[1]-X[1])*(Z[0]-X[0])
 if k>=100:
  assert sorted(E,key=lambda e:d(*e))==order
  assert all(((orient(*z)>0)-(orient(*z)<0))==sign(ori(*z))for z in combinations(range(n),3))
 RR={(s,t):{ed(s,u)for u in range(n)if d(u,t)<d(s,t)}for s in range(n)for t in range(n)if s!=t}
 assert all(R&U and R&C for R in RR.values())
 assert RR[1,4]==rows[1,4]and RR[2,5]==rows[2,5]and RR[0,1]==rows[0,1]
 # Exhaust actual full optional subsets with exact even powers. 11 optional edges.
 powers=[]
 for s in (1,2,3,5,10):
  W={e:d(*e)**s for e in E};A=[e for e in E if e not in M];free=plane=None;FU=FC=None;nu=nc=0
  for mask in range(1<<len(A)):
   H={A[i]for i in range(len(A))if mask>>i&1};G=M|H
   if not all(R&G for R in RR.values()):continue
   w=sum(W[e]for e in H)
   if free is None or w<free:free=w;FU=G;nu=1
   elif w==free:nu+=1
   if any(len(set(e+f))==4 and orient(*e,f[0])*orient(*e,f[1])<0 and orient(*f,e[0])*orient(*f,e[1])<0 for e,f in combinations(G,2)):continue
   if plane is None or w<plane:plane=w;FC=G;nc=1
   elif w==plane:nc+=1
  assert FU==U and FC==C and nu==nc==1
  ratio=F(plane-W[0,1],free-W[0,1])
  powers.append([2*s,str(ratio)])
 details.append(dict(k=k,powers=powers))
print(json.dumps(dict(M=sorted(M),T=sorted(T),U=sorted(U),C=sorted(C),distance_order=order,adjacent_differences=[lead(sub(D[b],D[a]))for a,b in zip(order,order[1:])],oriented_triple_leads=[lead(ori(*z))for z in combinations(range(n),3)],rows=[[s,t,sorted(R)]for(s,t),R in rows.items()if not R&M],controls=details),indent=2,sort_keys=True))
