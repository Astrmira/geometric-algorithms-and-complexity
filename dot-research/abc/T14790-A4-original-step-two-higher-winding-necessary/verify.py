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
P=[(*p,1) for p in D['points']];n=len(P);assert n==15
assert all(det(*T)>0 for T in combinations(P,3))
_,_,C,_=graph(P);Q=[center(c) for c in C]
K=[q for q in Q if all(det(P[i-1],P[(i+1)%n],q)>0 for i in range(n))]
V=list(combinations(range(n),2));iv={p:j for j,p in enumerate(V)}
def chain(E):
 z=[0]*len(V)
 for a,b in E:z[iv[min(a,b),max(a,b)]]+=1 if a<b else -1
 return z
def es(q):return tuple(i for i in range(n) if any(inside([P[v] for v in sorted((i,(i+1)%n,j))],q) for j in range(n) if j not in (i,(i+1)%n)))
def star(T):
 d=(len(T)-1)//2
 return [(a,T[(i+d)%len(T)]) for i,a in enumerate(T)]
def rot(T,k):return tuple(sorted((x+k)%n for x in T))
W={es(q):q for q in K};assert len(W)==len(K)==1276
assert all(inside(P,q) and all(det(a,b,q)!=0 for a,b in combinations(P,2)) for q in K)
assert all(len(T)%2 and len(T)>=3 for T in W)
L=dict(zip(range(2,8),D['dual']))
def lam(l):
 return L.get(l,0) if l<n/2 else -L.get(n-l,0)
def val(E):return sum(lam((b-a)%n) for a,b in E)
target=[(i,(i+2)%n) for i in range(n)]
assert val(target)==-30
hist=defaultdict(Counter)
for T in W:
 z=val(star(T));hist[len(T)][z]+=1
 if len(T)<=5:assert z>=0
 else:assert z>=-105
assert sum(sum(C.values()) for s,C in hist.items() if s<=5)==300
# Verify two explicit rotational orbit witnesses with physical representatives.
out={}
for key in ['small_winding_witness','min_high_witness']:
 X=defaultdict(F)
 for T,x in D[key]:
  for i in range(n):X[rot(T,i)]+=F(x)
 assert all(T in W and w>0 for T,w in X.items())
 A=[F(0)]*len(V)
 for T,w in X.items():
  for i,z in enumerate(chain(star(T))):A[i]+=w*z
 assert A==chain(target) and sum(X.values())==n-4
 H=sum(w for T,w in X.items() if len(T)>5);d=max((len(T)-1)//2 for T in X)
 if key=='small_winding_witness':assert d==3
 else:assert H==F(2,7)
 T=[list(T) for T in combinations(P,3)];ct=0
 for t in T:
  e=sum(t[(i+1)%3]==P[(P.index(t[i])+1)%n] or t[i]==P[(P.index(t[(i+1)%3])+1)%n] for i in range(3))
  assert sum(w for R,w in X.items() if inside(t,W[R]))==2-e
  ct+=len(X)
 out[key]={'support':len(X),'high_mass':str(H),'max_winding':d,'triangle_tests':ct}
print(json.dumps({'n':n,'full_cells':len(Q),'K_cells':len(K),'target_lambda':val(target),'hist':{s:dict(v) for s,v in hist.items()},'witnesses':out},sort_keys=True))
