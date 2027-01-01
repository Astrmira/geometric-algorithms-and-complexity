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

P=[tuple(v)+(1,) for v in [[0,0],[75,2925],[148,7232],[156,7744],[228,14800],[310,23574],[343,30141]]];n=len(P)
G,O,faces,X=graph(P)
Cen=[]
for C in faces:
 x=sum(F(p[0],p[2]) for p in C)/len(C);y=sum(F(p[1],p[2]) for p in C)/len(C)
 Cen.append((x,y,1))
elig=[j for j,Q in enumerate(Cen) if all(det(P[(i-1)%n],P[(i+1)%n],Q)>0 for i in range(n))]
colors={j:sum(det(P[a],P[b],Cen[j])>0 for a,b in combinations(range(n),2) if not edge(a,b,n))%2 for j in elig}
sector={}
for j,C in enumerate(faces):
 for i,x in enumerate(C):sector[x,C[(i+1)%len(C)],C[i-1]]=j
tri={j for j in elig if len(faces[j])==3}
cols=[]
for x in X:
 S=[sector[x,O[x][i],O[x][(i+1)%4]] for i in range(4)]
 if not all(j in colors for j in S):continue
 ti=[i for i,z in enumerate(S) if z in tri]
 if not ti:continue
 assert all((i-ti[0])%2==0 for i in ti)
 coeff={z:(1 if (i-ti[0])%2==0 else -1) for i,z in enumerate(S)}
 cols.append(coeff)

Y={17,18,19,28,29,30,32,48};assert Y<=set(elig)
allcols=[];non=[];tris=[]
for x in X:
 S=[sector[x,O[x][i],O[x][(i+1)%4]] for i in range(4)]
 if not all(z in colors for z in S):continue
 c={z:(1 if i%2==0 else -1) for i,z in enumerate(S)}
 j=len(allcols);allcols.append(c)
 (tris if any(z in tri for z in S) else non).append(j)
R=sum(4-len(faces[i]) for i in Y)
sums=[sum(c.get(i,0) for i in Y) for c in allcols]
assert R==1 and all(sums[i]==0 for i in tris) and all(abs(sums[i])==1 for i in non)
# an actual all-cell feasible angle witness, equality of required movement
y=[1,1,1,0,0,0,0,0,0,0,0,0,0,1];assert len(y)==len(allcols)
mass={i:len(faces[i])-4+sum(z*c.get(i,0) for z,c in zip(y,allcols)) for i in elig}
assert all(z>=0 for z in mass.values()) and sum(mass.values())==n-4
assert sum(abs(y[i]) for i in non)==1
# direct maximal cap masses of the angle witness; integer cell centroids physically realize it
for L in range(1,n-2):
 for j in range(n):
  assert sum(mass[i] for i in elig if det(P[(j-1)%n],P[(j+L)%n],Cen[i])<0)==L-1
print(json.dumps({"cells_K2":len(elig),"inner_crossings":len(allcols),"triangular_cells":len(tri),"triangle_incident":len(tris),"nontriangle_incident":len(non),"certificate_faces":len(Y),"rhs":R,"tri_column_sums":[sums[i] for i in tris],"nontri_column_sums":[sums[i] for i in non],"sharp_nontri_deviation":"1/2","positive_faces":sum(v>0 for v in mass.values()),"cap_equalities":n*(n-3),"mass":sum(mass.values())},sort_keys=True))
