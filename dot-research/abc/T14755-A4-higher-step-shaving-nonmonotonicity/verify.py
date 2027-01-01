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
  assert q not in crossinfo
  crossinfo[q]=(i,j,k,l)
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
 D=lcm(x.denominator,y.denominator);return norm(int(x*D),int(y*D),D)
def inside(T,q):return all(det(a,b,q)>0 for a,b in zip(T,T[1:]+T[:1]))
D=json.loads(Path(__file__).with_name("certificate.json").read_text())
P=[(*p,1) for p in D['points']];n=len(P)
assert all(det(*T)>0 for T in combinations(P,3))
_,_,C,_=graph(P);Q=sorted(center(c) for c in C)
V=list(combinations(range(n),2));iv={p:j for j,p in enumerate(V)}
def chain(E):
 z=[0]*len(V)
 for a,b in E:z[iv[min(a,b),max(a,b)]]+=1 if a<b else -1
 return z
def es(q):return tuple(j for j in range(n) if any(inside([P[v] for v in sorted((i,j,(j+1)%n))],q) for i in range(n) if i not in (j,(j+1)%n)))
def star(S):
 d=(len(S)-1)//2
 return chain([(a,S[(i+d)%len(S)]) for i,a in enumerate(S)])
lam=dict((tuple(e),w) for e,w in D['dual'])
assert all(inside(P,q) and all(det(a,b,q)!=0 for a,b in combinations(P,2)) for q in Q)
out=[]
for r in [2,3,4]:
 K=[j for j,q in enumerate(Q) if all(det(P[i],P[(i+r)%n],q)>0 for i in range(n))]
 b=chain([(i,(i+r)%n) for i in range(n)])
 S=[es(Q[j]) for j in K];assert len(S)==len(set(S))
 H=Counter(sum(lam.get(e,0)*v for e,v in zip(V,star(T))) for T in S)
 bv=sum(lam.get(e,0)*v for e,v in zip(V,b))
 loads=[]
 for j in range(n):
  for i in range(n):
   if i in (j,(j+1)%n):continue
   T=[P[v] for v in sorted((i,j,(j+1)%n))]
   q=sum(inside(T,Q[t]) for t in K)
   desired=int(r+1<=(i-j)%n<=n-r)
   assert (q>0)==bool(desired)
   if desired:loads.append(q)
 z={'r':r,'K_cells':len(K),'positive_fan_labels':len(loads),'minimum_fan_cell_count':min(loads),
    'dual_eval_hist':dict(H),'target_dual':bv}
 if r==3:assert min(H)>=0 and bv==-1 and len(K)==27
 else:
  Z=[(i,F(w)) for i,w in D['r'+str(r)]]
  assert all(i in K and w>0 for i,w in Z) and sum(w for i,w in Z)==n-2*r
  A=[F(0)]*len(V)
  for i,w in Z:
   for j,v in enumerate(star(es(Q[i]))):A[j]+=w*v
  assert A==b
  # Physical fan loads and cap loads independent of star algebra.
  for j in range(n):
   for i in range(n):
    if i in (j,(j+1)%n):continue
    T=[P[v] for v in sorted((i,j,(j+1)%n))]
    assert sum(w for x,w in Z if inside(T,Q[x]))==int(r+1<=(i-j)%n<=n-r)
  for i in range(n):
   for t in range(1,n):
    j=(i+t)%n
    assert sum(w for x,w in Z if det(P[i],P[j],Q[x])<0)==max(0,min(t-r,n-2*r))
  z['positive_witness_support']=len(Z)
 out.append(z)
print(json.dumps({'n':n,'full_cells':len(Q),'banks':out},sort_keys=True))
