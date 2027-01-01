from fractions import Fraction as F
from itertools import combinations
from math import isqrt
import json
# Exact Q(sqrt(3))[e]. Polynomials are sparse degree→(rational,rational).
Z=(F(0),F(0))
def qa(x,y):return (x[0]+y[0],x[1]+y[1])
def qm(x,y):return (x[0]*y[0]+3*x[1]*y[1],x[0]*y[1]+x[1]*y[0])
def qs(x):
 a,b=x
 if not a:return (b>0)-(b<0)
 if not b:return (a>0)-(a<0)
 if (a>0)==(b>0):return (a>0)-(a<0)
 x=a*a-3*b*b
 assert x
 return ((a>0)-(a<0))*((x>0)-(x<0))
def poly(*coeff):
 return {i:(F(a),F(b))for i,(a,b)in enumerate(coeff)if a or b}
def const(a,b=0):return poly((a,b))
def plus(x,y):
 z=dict(x)
 for i,c in y.items():
  z[i]=qa(z.get(i,Z),c)
  if z[i]==Z:del z[i]
 return z
def neg(x):return {i:(-a,-b)for i,(a,b)in x.items()}
def minus(x,y):return plus(x,neg(y))
def mul(x,y):
 z={}
 for i,a in x.items():
  for j,b in y.items():z[i+j]=qa(z.get(i+j,Z),qm(a,b))
 return {i:c for i,c in z.items()if c!=Z}
def Vminus(x,y):return tuple(minus(a,b)for a,b in zip(x,y))
def dot(x,y):return plus(mul(x[0],y[0]),mul(x[1],y[1]))
def det(x,y):return minus(mul(x[0],y[1]),mul(x[1],y[0]))
def sign(x):
 if not x:return 0
 return qs(x[min(x)])
def lead(x):
 if not x:return None
 p=min(x);a,b=x[p];return [p,str(a),str(b),qs((a,b))]
e=poly((0,0),(1,0));e2=mul(e,e);e3=mul(e,e2);threeq=mul(const(F(3,4)),e2);r=const(0,1)
P=[(plus(e,e2),neg(plus(r,threeq))),(e,neg(r)),(const(1),{}),(plus(neg(e),e3),r),(minus(plus(neg(e),e3),e2),plus(plus(r,threeq),e3)),(const(-1),{}),(const(1000),const(1000)),(const(-1000),plus(const(-1000),e3))]
n=len(P);ALL=list(combinations(range(n),2));D={z:dot(Vminus(P[z[0]],P[z[1]]),Vminus(P[z[0]],P[z[1]]))for z in ALL}
ed=lambda x,y:tuple(sorted((x,y)))
def dx(a,b):return {} if a==b else D[ed(a,b)]
def ori(a,b,c):return det(Vminus(P[b],P[a]),Vminus(P[c],P[a]))
def less(a,b):return sign(minus(a,b))<0
def cross(a,b):
 return len(set(a+b))==4 and sign(ori(*a,b[0]))*sign(ori(*a,b[1]))<0 and sign(ori(*b,a[0]))*sign(ori(*b,a[1]))<0
from functools import cmp_to_key
order=sorted(ALL,key=cmp_to_key(lambda e,f:sign(minus(D[e],D[f]))))
assert all(less(D[u],D[v])for u,v in zip(order,order[1:]))
assert all(sign(ori(*t)) for t in combinations(range(n),3))
M=set()
for a in range(n):
 u=min((b for b in range(n)if a!=b),key=cmp_to_key(lambda x,y:sign(minus(dx(a,x),dx(a,y)))))
 M.add(ed(a,u))
assert M=={(0,1),(1,2),(1,7),(3,4),(3,5),(3,6)}
co=[{i}for i in range(n)];T=set()
for a,b in order:
 if co[a]is not co[b]:
  T.add((a,b));Q=co[a]|co[b]
  for i in Q:co[i]=Q
assert T==M|{(2,5)}
U=M|{(0,5),(2,4)};C=M|{(0,2),(1,5),(2,3),(4,5)}
A={z for z in D if z not in M and max(z)<6}
assert len(A)==11
rows=[(s,t,{ed(s,u)for u in range(n)if less(dx(u,t),dx(s,t))})for s in range(n)for t in range(n)if s!=t]
RR=[(s,t,R)for s,t,R in rows if not (R&M)]
mins={frozenset(R&A)for s,t,R in RR if not any((R0&A)<(R&A)for s0,t0,R0 in RR)}
assert mins=={frozenset(x)for x in [{(0,2),(0,3),(0,4),(0,5)},{(2,3),(2,4)},{(0,4),(1,4),(2,4),(4,5)},{(0,5),(1,5)}]}
assert all(R&U and R&C for s,t,R in rows)
CM={e for e in A if any(cross(e,f)for f in M)}
assert CM=={(0,3),(0,4),(0,5),(1,4),(2,4)}
assert not any(cross(a,b)for a,b in combinations(C,2))
assert {frozenset({e,f})for e,f in combinations(U,2)if cross(e,f)}=={frozenset({(0,5),(1,2)}),frozenset({(2,4),(3,5)})}
assert {len(M)}=={6}
# Exact limit costs: each unforced core edge has length 2 or 2sqrt3; each anchor alternative has >1000.
def val0(p):return p.get(0,Z)
assert all(qs(qa(val0(D[e]),(-F(4),F(0))))>=0 for e in A)
assert all(qs(qa(val0(D[e]),(-F(1000000),F(0))))>0 for e in D if e not in A|M)
assert all(val0(D[e])==(F(4),F(0))for e in (U-M)|(C-M)|(T-M))
assert all(val0(D[e])==(F(12),F(0))for e in A if e not in (U-M)|(C-M)|(T-M))
def rowcheck(M,A):
 cnt=[0,0];arg2=[]
 L=sorted(A)
 for mask in range(1<<len(L)):
  H={L[i]for i in range(len(L))if mask>>i&1};G=M|H
  if all(R&G for s,t,R in rows):
   cnt[0]+=1
   if len(H)<=2:arg2.append(sorted(H))
   if not any(cross(a,b)for a,b in combinations(G,2)):cnt[1]+=1
 assert arg2==[sorted(U-M)]
 return cnt,arg2
cnt,arg2=rowcheck(M,A)
# Actual rational ε family controls independently, direct integer distances/determinants and interval sqrt.
banks=[]
for k in (10,20,50,100,1000,10000,100000):
 Q=4*k**3;Y=isqrt(3*k**4)*4*k;aa=(4*k*k,-Y);p3=(-aa[0]+4,Y)
 X=[(aa[0]+4*k,aa[1]-3*k),aa,(Q,0),p3,(p3[0]-4*k,p3[1]+3*k+4),(-Q,0),(1000*Q,1000*Q),(-1000*Q,-1000*Q+4)]
 DD={e:sum((X[e[0]][j]-X[e[1]][j])**2 for j in range(2))for e in ALL}
 assert sorted(DD,key=DD.get)==order
 for t in combinations(range(n),3):
  a,b,c=[X[i]for i in t];v=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);assert ((v>0)-(v<0))==sign(ori(*t))
 # scaled interval exact.
 S=10**8;ll={e:isqrt(DD[e]*S*S)for e in ALL};hh={e:ll[e]+int(ll[e]**2!=DD[e]*S*S)for e in ALL}
 def R(G):return [sum(ll[e]for e in G-M)-sum(hh[e]for e in T-M),sum(hh[e]for e in G-M)-sum(ll[e]for e in T-M)]
 a,b=R(U),R(C);assert a[0]>0 and b[0]>2*a[1]
 banks.append(dict(k=k,ratio_interval=[str(F(b[0],a[1])),str(F(b[1],a[0]))],residualU=[str(x)for x in a],residualC=[str(x)for x in b]))
print(json.dumps(dict(order=order,adjacent_distance_leading_terms=[lead(minus(D[f],D[e]))for e,f in zip(order,order[1:])],orientation_leads=[lead(ori(*t))for t in combinations(range(n),3)],M=sorted(M),T=sorted(T),U=sorted(U),C=sorted(C),residual_rows=[[s,t,sorted(R)]for s,t,R in RR],forbidden=sorted(CM),nav_count=cnt[0],plane_count=cnt[1],subsets=2**len(A),two_edge_solutions=arg2,limit_ratio=3,rational_controls=banks),indent=2,sort_keys=True))
