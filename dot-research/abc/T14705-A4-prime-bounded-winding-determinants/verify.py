import json
from math import gcd
from fractions import Fraction as F
from itertools import combinations
from collections import defaultdict,Counter
from functools import cmp_to_key
from pathlib import Path
def norm(X,Y,D):
 if D<0:X,Y,D=-X,-Y,-D
 g=gcd(gcd(abs(X),abs(Y)),D)
 return X//g,Y//g,D//g
def det(a,b,c):
 x,y,z=a;u,v,w=b;r,s,t=c
 return x*(v*t-w*s)-y*(u*t-w*r)+z*(u*s-v*r)
def line(a,b):
 x,y,z=a;u,v,w=b
 return y*w-z*v,z*u-x*w,x*v-y*u
def meet(p,q):
 a,b,c=p;u,v,w=q
 return norm(b*w-c*v,c*u-a*w,a*v-b*u)
def direction(a,b):
 return b[0]*a[2]-a[0]*b[2],b[1]*a[2]-a[1]*b[2]
def half(v):return 0 if v[1]>0 or (v[1]==0 and v[0]>0) else 1
def polarcmp(a,b):
 h,k=half(a),half(b)
 if h!=k:return -1 if h<k else 1
 c=a[0]*b[1]-a[1]*b[0]
 return -1 if c>0 else 1 if c<0 else 0
def graph(P):
 n=len(P);ch={(i,j):{P[i],P[j]} for i,j in combinations(range(n),2)}
 crossinfo={}
 for i,j,k,l in combinations(range(n),4):
  q=meet(line(P[i],P[k]),line(P[j],P[l]))
  crossinfo.setdefault(q,[]).append((i,j,k,l))
  ch[i,k].add(q);ch[j,l].add(q)
 G=defaultdict(set)
 for (i,j),S in ch.items():
  axis=0 if P[i][0]*P[j][2]!=P[j][0]*P[i][2] else 1
  path=sorted(S,key=lambda q:F(q[axis],q[2]))
  for a,b in zip(path,path[1:]):G[a].add(b);G[b].add(a)
 order={p:sorted(S,key=cmp_to_key(lambda a,b:polarcmp(direction(p,a),direction(p,b)))) for p,S in G.items()}
 seen=set();faces=[];outside=0
 for p,S in order.items():
  for q in S:
   if (p,q) in seen:continue
   a,b=p,q;C=[]
   while (a,b) not in seen:
    seen.add((a,b));C.append(a)
    N=order[b];r=N[(N.index(a)-1)%len(N)]
    a,b=b,r
   assert (a,b)==(p,q)
   if det(C[0],C[1],C[2])>0:
    assert all(det(C[i-1],C[i],C[(i+1)%len(C)])>0 for i in range(len(C)))
    faces.append(C)
   else:outside+=1
 assert outside==1
 return G,order,faces,crossinfo
def mass(Z,C):
 return sum((w for Q,w in Z if all(det(a,b,Q)>0 for a,b in zip(C,C[1:]+C[:1]))),F(0))
def edge(i,j,n):return (i-j)%n in (1,n-1)

from math import lcm

from math import lcm
def center(C):
 x=sum((F(p[0],p[2]) for p in C),F(0))/len(C)
 y=sum((F(p[1],p[2]) for p in C),F(0))/len(C)
 d=lcm(x.denominator,y.denominator);return norm(int(x*d),int(y*d),d)
def inside(T,q):return all(det(a,b,q)>0 for a,b in zip(T,T[1:]+T[:1]))
def check(D):
 P=[(*p,1) for p in D['points']];n=len(P)
 assert all(det(*T)>0 for T in combinations(P,3))
 _,_,C,X=graph(P);Q=sorted(center(c) for c in C)
 V=list(combinations(range(n),2));iv={p:j for j,p in enumerate(V)}
 def chain(E):
  z=[0]*len(V)
  for a,b in E:z[iv[min(a,b),max(a,b)]]+=1 if a<b else -1
  return z
 def ES(q):
  return tuple(j for j in range(n) if any(inside([P[r] for r in sorted((i,j,(j+1)%n))],q) for i in range(n) if i not in (j,(j+1)%n)))
 S=[ES(q) for q in Q];assert len(set(S))==len(Q)
 assert all(len(T)%2 and len(T)>=3 for T in S)
 def star(T):
  d=(len(T)-1)//2
  return chain([(a,T[(j+d)%len(T)]) for j,a in enumerate(T)])
 I=[j for j,w in D['support']];w=[F(v) for j,v in D['support']]
 assert len(set(I))==len(I) and all(v>0 for v in w)
 k=lcm(*(v.denominator for v in w));assert k==D['degree']
 y=[int(v*k) for v in w];assert all(F(x,k)==t for x,t in zip(y,w))
 A=list(zip(*(star(S[i]) for i in I)))
 b=chain([(i,(i+1)%n) for i in range(n)])
 assert all(sum(x*z for x,z in zip(a,y))==k*r for a,r in zip(A,b))
 assert sum(y)==k*(n-2)
 # Independently check all *physical* original triangle loads and line-null.
 assert all(all(det(a,b,Q[i])!=0 for a,b in combinations(P,2)) and inside(P,Q[i]) for i in I)
 for T in combinations(P,3):
  assert sum(v for i,v in zip(I,y) if inside(list(T),Q[i]))==k
 # Exact full-rank elimination, choosing a literal nonsingular row minor.
 L=[list(map(F,row)) for row in A];J=list(range(len(L)));detminor=F(1)
 for j in range(len(I)):
  p=next(r for r in range(j,len(L)) if L[r][j])
  L[j],L[p]=L[p],L[j];J[j],J[p]=J[p],J[j]
  u=L[j][j];detminor*=u
  for r in range(j+1,len(L)):
   t=L[r][j]/u
   if t:
    for c in range(j,len(I)):L[r][c]-=t*L[j][c]
 assert detminor and detminor.denominator==1
 maxd=max((len(T)-1)//2 for T in S);assert maxd==D['maxd']
 assert max((len(S[i])-1)//2 for i in I)==2
 return dict(n=n,cells=len(Q),degree=k,physical_points=sum(y),support=len(I),max_star_winding=maxd,
  selected_max_winding=max((len(S[i])-1)//2 for i in I),rank=len(I),minor_rows=[list(V[j]) for j in J[:len(I)]],minor_absdet=int(abs(detminor)),
  direct_triangle_tests=len(I)*len(list(combinations(P,3))))
D=json.loads(Path(__file__).with_name("certificate.json").read_text())
print(json.dumps([check(d) for d in D['stocks']],sort_keys=True))
