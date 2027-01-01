from fractions import Fraction
from itertools import combinations
from math import gcd
import json
from pathlib import Path
def line(a,b):
 dx=b[0]-a[0];dy=b[1]-a[1]
 return -dy,dx,dx*a[1]-dy*a[0]
def val(L,Q):a,b,c=L;X,Y,D=Q;return a*X+b*Y-c*D
def cross(a,b,c):return val(line(a,b),(c[0],c[1],1))
def meet(A,B):
 a,b,c=A;u,v,w=B
 D=a*v-b*u;assert D
 X=c*v-b*w;Y=a*w-c*u
 if D<0:X,Y,D=-X,-Y,-D
 return X,Y,D
def caps(P):
 n=len(P)
 return [(line(P[(j-1)%n],P[(j+L)%n]),L,j) for L in range(1,n-2) for j in range(n)]
def strict(P):
 return all(cross(P[i],P[j],P[k])>0 for i,j,k in combinations(range(len(P)),3))
def generic(P):
 S=set()
 for i,j,k,l in combinations(range(len(P)),4):
  q=meet(line(P[i],P[k]),line(P[j],P[l]))
  g=gcd(gcd(abs(q[0]),abs(q[1])),q[2]);a=tuple(x//g for x in q)
  if a in S:return False
  S.add(a)
 return True
def check(P,Z):
 C=caps(P);Lh=[line(P[i],P[(i+1)%len(P)]) for i in range(len(P))]
 assert sum(w for Q,w in Z)==len(P)-4 and all(w>0 for Q,w in Z)
 assert all(Q[2]>0 and all(val(A,Q)>0 for A in Lh) and all(val(A,Q)!=0 for A,b,j in C) for Q,w in Z)
 assert all(sum(w for Q,w in Z if val(A,Q)<0)==L-1 for A,L,j in C)
stat={'banks':0,'splits':0,'old_support_instances':0,'new_support_instances':0,'new_cap_equalities':0,'strict_sign_checks':0,'max_base_exponent':0,'max_corner_base_exponent':0,'simple_new':0,'removed_ear_mass_checks':0}
def split(P,Z,i):
 n=len(P);m=n+1
 ux,uy=P[i];wx,wy=P[(i+1)%n];dx,dy=wx-ux,wy-uy
 # Require integer genericity only if old stock is simple; off-line old points will survive every chord anyway.
 D=2**256
 simple=generic(P)
 while True:
  W=[(D*D*x,D*D*y) for x,y in P]
  v=(D*D*ux+D*dx+dy,D*D*uy+D*dy-dx)
  W.insert(i+1,v)
  old=[((X*D*D,Y*D*D,K),w) for (X,Y,K),w in Z]
  if not strict(W):D*=2;continue
  C=caps(W)
  if simple and not generic(W):D*=2;continue
  if any(val(A,Q)==0 for A,L,j in C for Q,w in old):D*=2;continue
  want=[]
  for A,L,j in C:
   inc=False if L==1 else True if L>=m-3 else ((i-j)%m<L or (i+1-j)%m<L)
   want.append(inc)
  if any(sum(w for Q,w in old if val(A,Q)<0)+int(inc)!=L-1 for (A,L,j),inc in zip(C,want)):
   D*=2;continue
  break
 x=meet(line(W[(i-1)%m],W[(i+1)%m]),line(W[i],W[(i+2)%m]))
 X,Y,K=x;A,B,L=old[0][0]
 Lh=[line(W[k],W[(k+1)%m]) for k in range(m)]
 T=2**768
 while True:
  q=((T-1)*X*L+A*K,(T-1)*Y*L+B*K,T*K*L)
  if all(val(H,q)>0 for H in Lh) and all(val(H,q)!=0 and (val(H,q)<0)==inc for (H,L,j),inc in zip(C,want)):break
  T*=2
 new=old+[(q,Fraction(1))]
 check(W,new)
 # the new mass in open two-vertex ear is exactly the new added unit; removal recovers the old certificate
 H=line(W[(i-1)%m],W[(i+2)%m])
 inside=[(Q,w) for Q,w in new if val(H,Q)<0]
 assert len(inside)==1 and inside[0][0]==q and inside[0][1]==1
 stat['removed_ear_mass_checks']+=1
 stat['splits']+=1;stat['old_support_instances']+=len(Z);stat['new_support_instances']+=len(new)
 stat['new_cap_equalities']+=len(C);stat['strict_sign_checks']+=len(new)*(len(C)+m)
 stat['max_base_exponent']=max(stat['max_base_exponent'],D.bit_length()-1);stat['max_corner_base_exponent']=max(stat['max_corner_base_exponent'],T.bit_length()-1);stat['simple_new']+=generic(W)
 return W,new
for data in json.loads(Path(__file__).with_name("certificate.json").read_text()):
 P=data["points"];Z=[(tuple(Q),Fraction(w)) for Q,w in data["cert"]]
 assert strict(P);check(P,Z);stat['banks']+=1
 for i in range(len(P)):split(P,Z,i)
print(json.dumps(stat,sort_keys=True))
