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

from collections import Counter
from math import lcm
import random
rng=random.Random(72813)
def center(C):
 x=sum((F(p[0],p[2]) for p in C),F(0))/len(C)
 y=sum((F(p[1],p[2]) for p in C),F(0))/len(C)
 d=lcm(x.denominator,y.denominator);return norm(int(x*d),int(y*d),d)
def toward(a,d,t):
 return norm(a[0]*t+a[2]*d[0],a[1]*t+a[2]*d[1],a[2]*t)
def bank(P):
 n=len(P);G,order,faces,ci=graph(P);Q=[center(C) for C in faces]
 ears=[(P[i-1],P[(i+1)%n]) for i in range(n)]
 chords=[(a,b) for a,b in combinations(range(n),2) if not edge(a,b,n)]
 C=[(P[a],P[b]) for a,b in chords]
 def mask(p):return sum(1<<i for i,(a,b) in enumerate(C) if det(a,b,p)>0)
 masks=[mask(p) for p in Q];assert len(set(masks))==len(Q)
 index={M:j for j,M in enumerate(masks)}
 peripheral=[j for j,S in enumerate(faces) if any(v in P for v in S)]
 inside=lambda p:all(det(P[i-1],P[i],p)>0 for i in range(n))
 Tlist=[(P[i],P[j],P[k]) for i,j,k in combinations(range(n),3)]
 tri=[set(i for i,T in enumerate(Tlist) if all(det(a,b,q)>0 for a,b in zip(T,T[1:]+T[:1]))) for q in Q]
 unit={}
 # One explicitly constructed ordinary pebble set for each peripheral cell.
 for j in peripheral:
  u=next(v for v in faces[j] if v in P);v=direction(u,Q[j]);D0=1
  while True:
   d=(v[0]*D0+1,v[1]*D0) if v[1] else (v[0]*D0,v[1]*D0+1)
   if all(direction(a,b)[0]*d[1]!=direction(a,b)[1]*d[0] for a,b in combinations(P,2)):
    p=toward(u,d,2**128)
    if inside(p) and all(det(a,b,p)!=0 for a,b in combinations(P,2)) and mask(p)==masks[j]:break
   D0*=2
  S=[]
  for i,a in enumerate(P):
   for w in (d,(-d[0],-d[1])):
    q=toward(a,w,1)
    if det(P[i-1],a,q)<=0 or det(a,P[(i+1)%n],q)<=0:continue
    for z in range(1,512):
     q=toward(a,w,2**z)
     if inside(q) and all(det(b,c,q)!=0 for b,c in combinations(P,2)) and all(det(b,c,a)*det(b,c,q)>0 for b,c in combinations(P,2) if b!=a and c!=a):break
    else:raise AssertionError
    S.append(index[mask(q)])
  assert len(S)==n-2 and j in S
  # Ordinary pebble sets cannot select same chamber twice, exact all triangle loads.
  assert len(set(S))==len(S)
  T=Counter(t for x in S for t in tri[x])
  assert len(T)==len(Tlist) and set(T.values())=={1}
  unit[j]=S
 # Primitive peripheral signed basis pair for every diagonal.
 jump=[]
 for i,(a,b) in enumerate(chords):
  for j in peripheral:
   q=index.get(masks[j]^(1<<i))
   if q is not None and q in unit:
    jp,jm=(j,q) if masks[j]>>i&1 else (q,j)
    assert masks[jp]-masks[jm]==1<<i
    jump.append((jp,jm));break
  else:raise AssertionError
 # All cells become a k-fold pebble point by integer signed column formula.
 base=peripheral[0];levels=[];time_checks=0
 for j,M in enumerate(masks):
  plus=[base];minus=[]
  for i,(jp,jm) in enumerate(jump):
   s0=(M>>i&1)-(masks[base]>>i&1)
   if s0==1:plus.append(jp);minus.append(jm)
   if s0==-1:plus.append(jm);minus.append(jp)
  k=len(plus);assert k<=len(chords)+1
  Y=Counter(x for t in plus for x in unit[t])
  Y.subtract(plus);Y.update(minus);Y[j]+=1
  assert min(Y.values())>=0 and Y[j]>=1 and sum(Y.values())==k*(n-2)
  for i,(a,b) in enumerate(chords):
   assert sum(w for x,w in Y.items() if masks[x]>>i&1)==k*(n-(b-a)-1)
  assert all(sum(w for x,w in Y.items() if t in tri[x])==k for t in range(len(Tlist)))
  levels.append(k);time_checks+=len(chords)+len(Tlist)
 # Each neighboring-ear crossing yields actual nondecomposable 2-fold.
 sector={}
 for j,S in enumerate(faces):
  for i,x in enumerate(S):sector[x,S[(i+1)%len(S)],S[i-1]]=j
 nondecomp=0;earchecks=0
 for i in range(n):
  x=meet(line(*ears[i]),line(*ears[(i+1)%n]))
  U=order[x];S=[sector[x,U[t],U[(t+1)%4]] for t in range(4)]
  labels={(det(*ears[i],Q[j])<0,det(*ears[(i+1)%n],Q[j])<0):j for j in S}
  assert len(labels)==4
  c=labels[False,False];b=labels[True,True];p=labels[True,False];q=labels[False,True]
  assert all(det(a,d,Q[c])>0 for a,d in ears)
  assert p in unit and q in unit
  Y=Counter(unit[p]+unit[q]);Y[p]-=1;Y[q]-=1;Y[c]+=1;Y[b]+=1
  assert min(Y.values())>=0 and sum(Y.values())==2*(n-2) and Y[c]>=1
  for t in range(len(Tlist)):assert sum(w for j,w in Y.items() if t in tri[j])==2
  # Direct nonviability witness: two triangles cover ear_i and both include C.
  T1=tuple(P[j] for j in sorted(((i-1)%n,i,(i+2)%n)))
  T2=tuple(P[j] for j in sorted((i,(i+1)%n,(i+3)%n)))
  t1,t2=Tlist.index(T1),Tlist.index(T2)
  assert t1 in tri[c] and t2 in tri[c]
  for j,p0 in enumerate(Q):
   if det(*ears[i],p0)<0:
    assert t1 in tri[j] or t2 in tri[j]
    earchecks+=1
  nondecomp+=1
 return {'n':n,'cells':len(Q),'peripheral_cells':len(peripheral),'primitive_jump_pairs':len(jump),
  'all_cell_kfold_cases':len(levels),'max_constructed_k':max(levels),'kfold_cap_triangle_checks':time_checks,
  'twofold_nondecomp_cases':nondecomp,'direct_ear_cover_checks':earchecks}
D=json.loads(Path(__file__).with_name("certificate.json").read_text())
out=[bank([(*p,1) for p in D['points']])]
for n in range(5,13):
 for j in range(2):
  while True:
   xs=sorted(rng.sample(range(1,500000),n));P=[(x,x*x+rng.randrange(-5,6),1) for x in xs]
   if not all(det(*T)>0 for T in combinations(P,3)):continue
   X=[meet(line(P[a],P[c]),line(P[b],P[d])) for a,b,c,d in combinations(range(n),4)]
   if len(set(X))==len(X):break
  out.append(bank(P))
print(json.dumps({'stocks':len(out),'cases':out,'total':{k:sum(v[k] for v in out) for k in out[0] if k!='max_constructed_k'},
 'largest_constructed_k':max(v['max_constructed_k'] for v in out)},sort_keys=True))
