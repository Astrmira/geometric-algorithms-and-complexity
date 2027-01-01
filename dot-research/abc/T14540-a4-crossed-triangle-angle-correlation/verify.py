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

from collections import Counter,defaultdict
from functools import lru_cache
from math import lcm
def center(C):
 x=sum((F(p[0],p[2]) for p in C),F(0))/len(C)
 y=sum((F(p[1],p[2]) for p in C),F(0))/len(C)
 d=lcm(x.denominator,y.denominator);return norm(int(x*d),int(y*d),d)
def check(P,Z):
 n=len(P);assert sum(w for q,w in Z)==n-4
 assert all(det(*T)>0 for T in combinations(P,3))
 assert all(det(a,b,q)!=0 for a,b in combinations(P,2) for q,w in Z)
 assert all(det(P[i-1],P[i],q)>0 for i in range(n) for q,w in Z)
 for i in range(n):
  for r in range(1,n-2):
   a,b=P[i-1],P[(i+r)%n]
   assert sum((w for q,w in Z if det(a,b,q)<0),F(0))==r-1

from math import comb
from itertools import combinations
def C(n,k):return comb(n,k) if n>=k else 0
def calc(P,Z):
 n=len(P);check(P,Z)
 A={};W={};counts=defaultdict(lambda:[0,0]);deg=set();w2=0
 for a,b,c,d in combinations(range(n),4):
  key=((a,c),(b,d))
  x=meet(line(P[a],P[c]),line(P[b],P[d]))
  assert det(x,P[a],P[b])>0
  th=1-F(int(edge(a,b,n)),2)-mass(Z,[x,P[a],P[b]])/2
  assert 0<=th<=1
  t1=b-a-1;t2=c-b-1;t3=d-c-1;t4=n-(d-a)-1
  w=t1*t3-t2*t4
  inner=all(det(P[i-1],P[(i+1)%n],x)>0 for i in range(n))
  if not inner:assert w==0 and th==F(1,2)
  if inner and th in (0,1):deg.add(key)
  A[key]=(x,(a,b,c,d),th);W[key]=w
  w2+=w*w
 assert w2==F(n,2)*(C(n+1,7)+2*C(n,7))
 corr=sum((W[e]*(A[e][2]-F(1,2)) for e in A),F(0))
 def ray(x,y,ids):
  v=direction(x,y);out=[]
  for a in ids:
   w=direction(x,P[a])
   if w[0]*v[1]==w[1]*v[0] and w[0]*v[0]+w[1]*v[1]>0:out.append(a)
  assert len(out)==1
  return out[0]
 SM=F(0);checks=0;integer=all(w.denominator==1 for q,w in Z)
 for a,b,c,d,e,f in combinations(range(n),6):
  L=[(a,d),(b,e),(c,f)]
  keys=[tuple(sorted((L[i],L[j]))) for i,j in ((0,1),(0,2),(1,2))]
  T=[A[k][0] for k in keys]
  if det(*T)<0:T[1],T[2]=T[2],T[1];keys[1],keys[2]=keys[2],keys[1]
  assert det(*T)>0
  ths=[]
  for i,k in enumerate(keys):
   x,ids,th=A[k];u=ray(x,T[(i+1)%3],ids);v=ray(x,T[i-1],ids)
   ia,ib=ids.index(u),ids.index(v)
   assert (ia+1)%4==ib
   val=th if ia%2==0 else 1-th
   counts[k][ia%2]+=1;ths.append(val)
   assert all(det(P[j-1],P[(j+1)%n],x)>0 for j in range(n))
  M=mass(Z,T);assert M==2*(1-sum(ths)) and M>=0
  SM+=M;checks+=3
  if integer: assert any(z==0 for z in ths) and any(k in deg for k in keys)
 for k,(x,ids,th) in A.items():
  a,b,c,d=ids;t1=b-a-1;t2=c-b-1;t3=d-c-1;t4=n-(d-a)-1
  assert counts[k]==[t2*t4,t1*t3]
 assert corr==(C(n,6)+SM)/2
 E=sum((2*abs(A[e][2]-F(1,2)) for e in A),F(0))
 weighted=sum((2*abs(A[e][2]-F(1,2))*abs(W[e]) for e in A),F(0))
 assert weighted>=C(n,6)
 weights=sorted((abs(w) for w in W.values()),reverse=True)
 S=0;lb=0
 for w in weights:
  if S>=C(n,6):break
  S+=w;lb+=1
 assert S>=C(n,6)
 if integer:assert len(deg)>=lb
 return {'n':n,'integer':integer,'crossings_all':len(A),'triangles':C(n,6),'triangle_corner_checks':checks,'correlation':str(corr),
  'crossed_triangle_mass_sum':str(SM),'squared_gap_imbalance_sum':w2,'degenerate_inner':len(deg),
  'angle_deviation_twice':str(E),'weighted_absolute_deviation_twice':str(weighted),'pure_sort_integer_lb':lb}
def split(P,Z,i):
 n=len(P);m=n+1;D=2**256
 X,Y,_=P[i];U,V,_=P[(i+1)%n];dx,dy=U-X,V-Y
 while True:
  W=[(D*D*x,D*D*y,1) for x,y,k in P]
  W.insert(i+1,(D*D*X+D*dx+dy,D*D*Y+D*dy-dx,1))
  old=[(norm(q[0]*D*D,q[1]*D*D,q[2]),w) for q,w in Z]
  if not all(det(*T)>0 for T in combinations(W,3)):D*=2;continue
  C=[(W[j-1],W[(j+r)%m],r,j) for r in range(1,m-2) for j in range(m)]
  want=[False if r==1 else True if r>=m-3 else ((i-j)%m<r or (i+1-j)%m<r) for a,b,r,j in C]
  if any(det(a,b,q)==0 for a,b,r,j in C for q,w in old):D*=2;continue
  if any(sum((w for q,w in old if det(a,b,q)<0),F(0))+inc !=r-1 for (a,b,r,j),inc in zip(C,want)):D*=2;continue
  xx=[meet(line(W[a],W[c]),line(W[b],W[d])) for a,b,c,d in combinations(range(m),4)]
  if len(set(xx))!=len(xx):D*=2;continue
  break
 x=meet(line(W[i-1],W[i+1]),line(W[i],W[(i+2)%m]));p=old[0][0];T=2**768
 while True:
  q=norm((T-1)*x[0]*p[2]+p[0]*x[2],(T-1)*x[1]*p[2]+p[1]*x[2],T*x[2]*p[2])
  if all(det(a,b,q)!=0 and (det(a,b,q)<0)==inc for (a,b,r,j),inc in zip(C,want)) and all(det(W[j-1],W[j],q)>0 for j in range(m)):break
  T*=2
 return W,old+[(q,F(1))]

data=json.loads(Path(__file__).with_name("certificate.json").read_text())
out=[]
for I,D in enumerate(data):
 P=[(*p,1) for p in D['points']];Z=[(norm(*q),F(w)) for q,w in D['cert']]
 if len(P)==8:
  import random
  rng=random.Random(17029);D0=2**256
  orig=P[:];Zorig=Z[:]
  while True:
   W=[(D0*x+rng.randrange(-100,101),D0*y+rng.randrange(-100,101),1) for x,y,z in orig]
   Q=[(norm(q[0]*D0,q[1]*D0,q[2]),w) for q,w in Zorig]
   if not all(det(*T)>0 for T in combinations(W,3)):continue
   X=[meet(line(W[a],W[c]),line(W[b],W[d])) for a,b,c,d in combinations(range(len(W)),4)]
   if len(set(X))!=len(X):continue
   check(W,Q);P,Z=W,Q;break
 out.append(calc(P,Z))
 if len(P)==8:
  for i in (0,3):
   P,Z=split(P,Z,i);out.append(calc(P,Z))
# Pure exact weighted order lower bounds without physical input (composition histogram).
samples=[]
for m in [6,7,8,9,10,13,20,40,80,128]:
 H=Counter()
 for a in range(m-3):
  for b in range(m-3-a):
   for c in range(m-3-a-b):
    d=m-4-a-b-c
    H[abs(a*c-b*d)]+=1
 H={w:F(k*m,4) for w,k in H.items()};assert all(v.denominator==1 for v in H.values())
 assert sum(H.values())==C(m,4)
 assert sum(w*w*v for w,v in H.items())==F(m,2)*(C(m+1,7)+2*C(m,7))
 need=C(m,6);D=0;last=0
 for w,k in sorted(H.items(),reverse=True):
  if need<=0:break
  if not w:raise AssertionError
  take=min(int(k),(need+w-1)//w)
  D+=take;need-=w*take;last=w
 assert need<=0
 samples.append({'m':m,'crossings':C(m,4),'exact_sort_degenerate_lb':D,'last_gap_weight':last,
   'simple_count_lb':(C(m,6)+(m-4)**2//4-1)//((m-4)**2//4),
   'squared_sum':int(sum(w*w*v for w,v in H.items()))})
print(json.dumps({'physical':out,'gap_order_samples':samples},sort_keys=True))
