from fractions import Fraction as F
from itertools import combinations
from math import factorial,isqrt
import json
checks=0
def ck(v):
 global checks
 checks+=1
 assert v
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def d2(a,b):return sum((x-y)**2 for x,y in zip(a,b))
def peval(c,s):
 v=F(0)
 for x in reversed(c):v=v*s+x
 return v
def mul_linear(p,a):
 q=[F(0)]*(len(p)+1)
 for i,c in enumerate(p):q[i]-=a*c;q[i+1]+=c
 return q
def interp(xs,ys):
 dd=list(ys);p=[F(0)]*len(xs);b=[F(1)]
 for k in range(len(xs)):
  for i,c in enumerate(b):p[i]+=dd[0]*c
  if k==len(xs)-1:break
  dd=[(dd[i+1]-dd[i])/(xs[i+k+1]-xs[i]) for i in range(len(dd)-1)]
  b=mul_linear(b,xs[k])
 return p
stats=dict(banks=0,ordered_pair_witnesses=0,physical_squared_distances=0,exact_polynomial_interpolations=0,derivative_order_bounds=0,site_separation_tests=0,max_degree=0)
for n in range(2,9):
 r=[F(i,n) for i in range(1,n+1)];eta=F(1,8*n**4);Q=[];tar=[]
 for i,j in combinations(range(n),2):
  a,b=r[i],r[j]
  for sig in (-1,1):
   x=(-2*a*b*(a+b)+sig*eta,a*a+4*a*b+b*b,-2*(a+b));Q.append(x)
   vals=[p**4+x[0]*p+x[1]*p*p+x[2]*p**3 for p in r];o=sorted(range(n),key=vals.__getitem__)
   ck(o[:2]==([i,j] if sig>0 else [j,i]));ck(vals[o[1]]-vals[o[0]]>=eta/n)
   if n>2:ck(vals[o[2]]-vals[o[1]]>=eta/n)
   tar.append(tuple(o[:2]))
 N=len(Q);ss=[F(i+1,N+1) for i in range(N)];C=[interp(ss,[q[j] for q in Q]) for j in range(3)]
 for s,q in zip(ss,Q):
  ck(tuple(peval(c,s) for c in C)==q);stats['exact_polynomial_interpolations']+=3
 D=[sum(abs(c[l])*F(factorial(l),factorial(l-k)) for c in C for l in range(k,len(c))) for k in range(N)]
 bound=max([F(1)]+D);stats['max_degree']=max(stats['max_degree'],N-1)
 for ε in [F(1,10),F(1,1000),F(1,10**9)]:
  κ=min(F(1),ε/(bound+1));ck(κ>0)
  for v in D:ck(κ*v<ε);stats['derivative_order_bounds']+=1
  V=[];E=[];errmax=κ*eta/(8*n);M=int(F(100)/errmax)+1
  for p in r:
   z2=2+κ*p**4-(p*p+p**4+p**6)/4;Z=z2*M*M;z=F(isqrt(Z.numerator//Z.denominator),M)
   er=z2-z*z;ck(F(5,4)<=z2<=3);ck(0<=er<errmax)
   v=(F(0),-p/2,-p*p/2,-p**3/2,z);V.append(v);E.append(er);ck(dot(v,v)<=3)
  for a,b in combinations(V,2):ck(d2(a,b)>=F(1,4*n*n));stats['site_separation_tests']+=1
  edges=set()
  for s,x,want in zip(ss,Q,tar):
   q=(s,)+tuple(κ*peval(c,s) for c in C)+(F(0),);ds=[d2(v,q) for v in V];o=sorted(range(n),key=ds.__getitem__)
   ck(tuple(o[:2])==want);ck(ds[o[1]]>ds[o[0]])
   if n>2:ck(ds[o[2]]>ds[o[1]])
   for j,p in enumerate(r):ck(ds[j]==dot(q,q)+2+κ*(p**4+x[0]*p+x[1]*p*p+x[2]*p**3)-E[j])
   stats['physical_squared_distances']+=n;stats['ordered_pair_witnesses']+=1;edges.add((o[1],o[0]))
  ck(len(edges)==n*(n-1));stats['banks']+=1
print(json.dumps(dict(checks=checks,stats=stats),sort_keys=True))
