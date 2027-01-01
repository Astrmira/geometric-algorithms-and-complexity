from fractions import Fraction as Q
from itertools import combinations
from math import isqrt
import json
# exact Q(sqrt(3)) field and polynomial signs
def A(a=0,b=0):return (Q(a),Q(b))
def ad(a,b):return a[0]+b[0],a[1]+b[1]
def ng(a):return -a[0],-a[1]
def sb(a,b):return ad(a,ng(b))
def ml(a,b):return a[0]*b[0]+3*a[1]*b[1],a[0]*b[1]+a[1]*b[0]
def sg(a):
 x,y=a
 if not x:return (y>0)-(y<0)
 if not y:return (x>0)-(x<0)
 if x*y>0:return (x>0)-(x<0)
 z=x*x-3*y*y
 return ((z>0)-(z<0))*((x>0)-(x<0))
def pd(a,b):return [sb(x,y)for x,y in zip(a,b)]
def pm(a,b):
 o=[A()for _ in range(len(a)+len(b)-1)]
 for i,x in enumerate(a):
  for j,y in enumerate(b):o[i+j]=ad(o[i+j],ml(x,y))
 return o
def pa(a,b):return [ad(x,y)for x,y in zip(a,b)]
def ps(a):
 for i,x in enumerate(a):
  z=sg(x)
  if z:return z
 return 0
mac=[(A(0),A(0,-1)),(A(0),A(0,-1)),(A(1),A(0)),(A(0),A(0,1)),(A(0),A(0,1)),(A(-1),A(0)),(A(1000),A(1000)),(A(-1000),A(-1000)),(A(0),A(0,1)),(A(0),A(0,1))]
D=[(1000,150),(1064,107),(-96,-18),(-1123,-5),(-1091,-33),(-146,-195),(0,0),(0,1),(-1090,-28),(-1134,-4)]
P=[([m[0],A(d[0])],[m[1],A(d[1])])for m,d in zip(mac,D)]
n=len(P);E=list(combinations(range(n),2));ix={e:i for i,e in enumerate(E)}
def d2(i,j):
 x=pd(P[i][0],P[j][0]);y=pd(P[i][1],P[j][1]);return pa(pm(x,x),pm(y,y))
def orient(i,j,k):
 x=pd(P[j][0],P[i][0]);y=pd(P[j][1],P[i][1]);u=pd(P[k][0],P[i][0]);v=pd(P[k][1],P[i][1]);return pd(pm(x,v),pm(y,u))
D2={e:d2(*e)for e in E}
from functools import cmp_to_key
order=sorted(E,key=cmp_to_key(lambda e,f:ps(pd(D2[e],D2[f]))))
assert all(ps(pd(D2[a],D2[b]))<0 for a,b in zip(order,order[1:]))
assert all(ps(orient(*T))for T in combinations(range(n),3))
ranks={e:k for k,e in enumerate(order)}
def ds(i,j):return -1 if i==j else ranks[tuple(sorted((i,j)))]
M={tuple(sorted((i,min((j for j in range(n)if j!=i),key=lambda j:ds(i,j)))))for i in range(n)}

# T complete
par=list(range(n))
def root(i):
 while par[i]!=i:i=par[i]
 return i
T=[]
for a,b in order:
 x,y=root(a),root(b)
 if x!=y:par[x]=y;T.append((a,b))

R={}
for i in range(n):
 for j in range(n):
  if i==j:continue
  cand={tuple(sorted((i,k)))for k in range(n)if k!=i and ds(k,j)<ds(i,j)}
  if cand&M:continue
  R[i,j]=cand

opt=[e for e in E if e not in M and max(e)not in (6,7) and min(e)not in (6,7)]
O={e:i for i,e in enumerate(opt)}
rows={k:sum(1<<O[e]for e in v if e in O)for k,v in R.items()}
assert all(rows.values());patterns=sorted(set(rows.values()),key=int.bit_count);patterns=[x for x in patterns if not any(y!=x and y&x==y for y in patterns)]

def cross(a,b):
 if len(set(a+b))!=4:return False
 i,j=a;k,l=b
 return ps(orient(i,j,k))*ps(orient(i,j,l))<0 and ps(orient(k,l,i))*ps(orient(k,l,j))<0
allow=sum(1<<O[e]for e in opt if not any(cross(e,f)for f in M))
X=[sum(1<<O[f]for f in opt if cross(e,f))for e in opt]
# leading length coeff exact, first-order as sum rational sqrt terms; interval compare later

expected_order="48 39 38 34 89 49 01 02 12 45 59 58 35 25 05 15 24 28 23 29 04 08 03 09 14 18 13 19 68 46 36 69 07 17 57 26 27 56 16 06 79 37 47 78 67"
def parse(s):return {tuple(map(int,x))for x in s.split()}
def es(a):return ["".join(map(str,e))for e in sorted(a)]
assert order==[tuple(map(int,x))for x in expected_order.split()]
assert M==parse("01 02 07 39 45 48 68") and set(T)==M|parse("38 25")
expected_row_strings=[("16","12 13 14 15 16 18 19"),("23 24 25 28 29","23 24 25 28 29"),("26","23 24 26 28 29"),("30 31 32","03 13 23 34 35 38"),("34 38","34 38"),("36","34 36 38"),("50 51 52","05 15 25"),("57","05 15 57"),("83 89","38 89"),("95","49 59"),("97","09 19 29 59 79")]
ER={}
for keys,values in expected_row_strings:
 for k in keys.split():ER[tuple(map(int,k))]=parse(values)
assert ER==R
minimal_expected=[parse(x)for x in ["34 38","05 15","38 89","49 59","23 24 28 29","09 19 29 59","12 13 14 15 18 19"]]
assert {frozenset(e for i,e in enumerate(opt)if x>>i&1)for x in patterns}=={frozenset(x)for x in minimal_expected}
assert {e for i,e in enumerate(opt)if allow>>i&1}==parse("04 05 08 12 24 25 28 34 35 38 49 58 59 89")
GU=M|parse("15 29 38 49");GC=M|parse("05 12 24 38 59")
def nav(G):return all(any(tuple(sorted((s,k)))in G and ds(k,t)<ds(s,t)for k in range(n)if k!=s)for s in range(n)for t in range(n)if s!=t)
assert nav(GU)and nav(GC)
assert not any(cross(a,b)for a,b in combinations(GC,2))
paths=[[4,9],[4,8,3,9],[4,5,1,0,2,9]]
th={tuple(sorted((a,b)))for p in paths for a,b in zip(p,p[1:])}
assert GU==th|parse("07 68") and len(th)==9 and len(GU)==n+1
# Aggregate macro coefficient counts.
for e in opt:
 a=D2[e][0]
 assert a in [A(),A(4),A(12)]
assert D2[3,8][2]==A(1618)and D2[3,4][2]==A(1808)
assert ranks[(2,4)]<ranks[(2,8)]
assert all(D2[e][0]==A(4)for e in parse("15 29 25 05 12 24 59"))
assert D2[4,9][0]==A()
def enumerate_leaves(plane):
 seen=set();sol=set()
 def dfs(S,U):
  if S in seen:return
  seen.add(S)
  unsat=[z&U for z in patterns if z&S==0]
  if not unsat:sol.add(S);return
  if any(z==0 for z in unsat):return
  z=min(unsat,key=int.bit_count)
  while z:
   q=z&-z;z-=q;i=q.bit_length()-1
   dfs(S|q,U&~X[i]if plane else U)
 dfs(0,allow if plane else (1<<len(opt))-1)
 return sorted(sol),len(seen)
uf,uv=enumerate_leaves(False);cf,cv=enumerate_leaves(True)
uMask=sum(1<<O[e]for e in GU-M);cMask=sum(1<<O[e]for e in GC-M)
assert uMask in uf and cMask in cf
def symbolic_coeff(S):
 a=A();micro=[]
 for i in range(len(opt)):
  if S>>i&1:
   e=opt[i];D=D2[e]
   if D[0]==A():micro.append(D[2][0])
   elif D[0]==A(4):a=ad(a,A(2))
   else:a=ad(a,A(0,2))
 return a
assert all(sg(sb(symbolic_coeff(S),A(4)))>=0 for S in uf)
assert all(sg(sb(symbolic_coeff(S),A(8)))>=0 for S in cf)
# Finite true integer stocks, compare exact rank, orientation, certificate rows and all leaf prices.
def integer_stock(K):
 R=isqrt(3*K**4)
 Z=[]
 for m,d in zip(mac,D):
  p=[]
  for h,x in enumerate(m):
   assert x[0].denominator==x[1].denominator==1
   p.append(int(x[0])*K*K+int(x[1])*R+d[h]*K)
  Z.append(tuple(p))
 return Z,R
def check(K):
 Z,Ri=integer_stock(K)
 D={e:sum((Z[e[0]][i]-Z[e[1]][i])**2 for i in range(2))for e in E}
 assert [e for e in sorted(E,key=lambda x:D[x])]==order and all(D[a]<D[b]for a,b in zip(order,order[1:]))
 def ori(a,b,c):return ((Z[b][0]-Z[a][0])*(Z[c][1]-Z[a][1])-(Z[b][1]-Z[a][1])*(Z[c][0]-Z[a][0]))
 for abc in combinations(range(n),3):assert ((ori(*abc)>0)-(ori(*abc)<0))==ps(orient(*abc))
 Dall=lambda i,j:0 if i==j else D[tuple(sorted((i,j)))]
 assert M=={tuple(sorted((i,min((j for j in range(n)if j!=i),key=lambda j:Dall(i,j)))))for i in range(n)}
 for i in range(n):
  for j in range(n):
   if i==j:continue
   cand={tuple(sorted((i,k)))for k in range(n)if k!=i and Dall(k,j)<Dall(i,j)}
   if cand&M:assert (i,j)not in ER
   else:assert cand==ER[i,j]
 # Outward sqrt cost brackets in common integer units.
 den=10**30
 lo={e:isqrt(D[e]*den*den)for e in E}
 hi={e:lo[e]+int(lo[e]*lo[e]!=D[e]*den*den)for e in E}
 def cost(S):return sum(lo[e]for e in S),sum(hi[e]for e in S)
 assert min(lo[e]for e in E if e not in M and ({6,7}&set(e)))>cost(GC-M)[1]
 for leaves,chosen in ((uf,uMask),(cf,cMask)):
  chosenE={e for i,e in enumerate(opt)if chosen>>i&1}
  ch=cost(chosenE)[1]
  for S in leaves:
   if S==chosen:continue
   assert cost({e for i,e in enumerate(opt)if S>>i&1})[0]>ch
 # Signed residual bounds using integer square-root intervals.
 def difference(G,H):
  a,b=cost(G-H);c,d=cost(H-G);return a-d,b-c
 u=difference(GU,set(T));c=difference(GC,set(T));assert u[0]>0 and c[0]>0
 from fractions import Fraction
 return dict(K=str(K),sqrtR=str(Ri),rankChecks=44,orientationChecks=120,rows=n*(n-1),freeLeafChecks=len(uf),planeLeafChecks=len(cf),ratioLow=str(Fraction(c[0],u[1])),ratioHigh=str(Fraction(c[1],u[0])))
res=dict(symbolic=dict(order=expected_order,mandatory=es(M),mst=es(set(T)),U=es(GU),C=es(GC),thetaPaths=paths,rankChecks=44,orientationChecks=120,rows=n*(n-1),uncovered=len(ER),optional=len(opt),freeDFS=uv,planeDFS=cv,freeLeaves=len(uf),planeLeaves=len(cf)),actual=[check(K)for K in [100000,300000,1000000,10000000,100000000,1000000000]])
print(json.dumps(res,indent=2,sort_keys=True))
