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

from fractions import Fraction
import random
rng=random.Random(682843)
def add(Q,R,t):
 x=(1-t)*F(Q[0],Q[2])+t*F(R[0],R[2])
 y=(1-t)*F(Q[1],Q[2])+t*F(R[1],R[2])
 from math import lcm
 d=lcm(x.denominator,y.denominator)
 return norm(int(x*d),int(y*d),d)
def average(S,w=None):
 if w is None:w=[1]*len(S)
 x=sum((F(q[0],q[2])*v for q,v in zip(S,w)),F(0))/sum(w)
 y=sum((F(q[1],q[2])*v for q,v in zip(S,w)),F(0))/sum(w)
 from math import lcm
 d=lcm(x.denominator,y.denominator)
 return norm(int(x*d),int(y*d),d)
def bank(P):
 m=len(P);ch=list(combinations(P,2));H=[(P[i-1],P[(i+2)%m]) for i in range(m)]
 ears=[(P[i-1],P[(i+1)%m]) for i in range(m)]
 hull=[(P[i-1],P[i]) for i in range(m)]
 assert all(det(*T)>0 for T in combinations(P,3))
 X=[meet(line(P[i],P[k]),line(P[j],P[l])) for i,j,k,l in combinations(range(m),4)]
 assert len(X)==len(set(X))
 KS=set()
 for E,G in combinations(H,2):
  L,R=line(*E),line(*G);d=L[0]*R[1]-L[1]*R[0]
  if not d:continue
  q=meet(L,R)
  if all(det(a,b,q)>=0 for a,b in H+hull):KS.add(q)
 KS=sorted(KS);assert len(KS)>=3
 for t in range(128):
  q=average(KS, [1+(i+1)*t+(i+2)**2*t*t for i in range(len(KS))])
  assert all(det(a,b,q)>0 for a,b in H+ears+hull)
  if all(det(a,b,q)!=0 for a,b in ch):break
 else:
  while True:
   q=average(KS,[rng.randrange(1,1234) for _ in KS])
   if all(det(a,b,q)!=0 for a,b in ch):break
 Z=[];stats={'vertices':m,'K3_vertices':len(KS),'ear_fan_points':0,'chord_nonzero_checks':0,
            'cap_membership_checks':0,'exact_cap_loads':0}
 for i,u in enumerate(P):
  E=ears[i];x=meet(line(*E),line(u,P[(i+3)%m]))
  y=meet(line(*E),line(P[(i-3)%m],u))
  Q=average([x,y])
  assert all(det(a,b,Q)>0 for a,b in ears if (a,b)!=E)
  hit={j for j,(a,b) in enumerate(H) if det(a,b,Q)<0}
  assert hit=={(i-1)%m,i}
  for k in range(1,256):
   R=add(Q,q,F(1,2**k))
   if all(det(a,b,R)!=0 for a,b in ch) and all(det(a,b,R)>0 for a,b in ears) and \
      {j for j,(a,b) in enumerate(H) if det(a,b,R)<0}==hit:break
  else:raise AssertionError('no safe perturb')
  Z.append((R,F(1,2)));stats['ear_fan_points']+=1
 assert all(det(a,b,q)!=0 for a,b in ch)
 if m>8:Z.append((q,F(m,2)-4))
 assert sum(w for R,w in Z)==m-4
 for R,w in Z:
  assert all(det(a,b,R)!=0 for a,b in ch)
  assert all(det(a,b,R)>0 for a,b in ears)
  stats['chord_nonzero_checks']+=len(ch)
 for a,b in H:
  assert sum(w for R,w in Z if det(a,b,R)<0)==1
  stats['exact_cap_loads']+=1;stats['cap_membership_checks']+=len(Z)
 return stats
S=[]
D=json.loads(Path(__file__).with_name("certificate.json").read_text())
S.append(bank([(*q,1) for q in D["points"]]))
for m in range(8,23):
 for j in range(4):
  while True:
   x=sorted(rng.sample(range(1,500000),m))
   P=[(a,a*a+rng.randrange(-10,11),1) for a in x]
   if not all(det(*T)>0 for T in combinations(P,3)):continue
   X=[meet(line(P[i],P[k]),line(P[j],P[l])) for i,j,k,l in combinations(range(m),4)]
   if len(X)==len(set(X)):break
  S.append(bank(P))
keys=S[0].keys()
print(json.dumps({'stocks':len(S),'min_n':min(x['vertices'] for x in S),'max_n':max(x['vertices'] for x in S),
                  **{k:sum(x[k] for x in S) for k in keys}},sort_keys=True))
