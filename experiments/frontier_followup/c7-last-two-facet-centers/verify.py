from fractions import Fraction as F
from itertools import combinations
import json,sys
R=json.load(open(sys.argv[1]));P=[tuple(map(int,p))for p in R['P']];assert len(P)==135
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def d2(a,b):return dot(sub(a,b),sub(a,b))
def det(x):
 (a,b,c),(d,e,f),(g,h,i)=x;return a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g)
anchors=(0,26,108,134);E=[sub(P[i],P[anchors[0]])for i in anchors[1:]];V=det(E);assert V
O4=tuple(sum(P[i][j]for i in anchors)for j in range(3));X=[tuple(4*x-o for x,o in zip(p,O4))for p in P]
A=[]
for p in P:
 x=sub(p,P[anchors[0]]);q=[F(det(E[:j]+[x]+E[j+1:]),V)for j in range(3)];c=[1-sum(q)]+q
 assert all(sum(a*P[i][j]for a,i in zip(c,anchors))==p[j]for j in range(3))
 A.append(tuple(c[j]-c[3]for j in range(3)))
chosen=(0,26,53,55,56,57,58,59,62,64,71,73,79,80,82,83,105,107,108,109,134)
def vertex(U):
 M=[A[i]for i in U];d=det(M)
 if not d:return None
 return tuple(det([tuple(-1 if j==k else a for j,a in enumerate(r))for r in M])/d for k in range(3))
vs=sorted({b for T in combinations(chosen,3)if (b:=vertex(T))is not None and all(1+dot(A[i],b)>=0 for i in chosen)})
assert len(vs)==36 and all(1+dot(a,b)>=0 for a in A for b in vs)

def cdata(S,T,sg):
 v=[P[i]for i in S];c=[]
 for j in range(5):
  q=v[:j]+v[j+1:];c.append((-1)**j*det([sub(b,q[0])for b in q[1:]]))
 if ((c[0]>0)!=(S[0]in T))==(sg>0):c=[-x for x in c]
 assert all(q and (q>0)==((i in T)==(sg>0))for i,q in zip(S,c))
 assert sum(c)==0 and all(sum(z*P[i][h]for i,z in zip(S,c))==0 for h in range(3))
 return tuple(q*dot(X[i],X[i])for i,q in zip(S,c))

T=(12,81,108)
C0=tuple(map(int,('74276402357122816493947453440','37138201178561408246973726720','173311605499953238485877391360')))
D=d2
p0=[D(p,C0)for p in P]
assert max(p0[i]for i in T)<min(p0[i]for i in range(135)if i not in T)
E0=(0,12,56,81,107)
for pole,E1 in [(107,(6,12,54,55,81)),(134,(12,48,54,55,81))]:
 V0=[v for v in vs if 1+dot(A[pole],v)==0];assert len(V0)>=3
 c=[sum(x)/len(V0)for x in zip(*V0)]
 assert max(map(abs,c))<=3
 D0=[1+dot(a,c)for a in A];assert [i for i,x in enumerate(D0)if not x]==[pole]
 Z=[sum(map(abs,a))for a in A];W=[(E1,cdata(E1,T,1)),(E0,cdata(E0,T,-1))]
 def valid(e):
  for S,b in W:
   if pole not in S:
    if any(D0[i]<=2*e*Z[i] for i in S):return False
    if sum(q/D0[i]for i,q in zip(S,b))<=2*e*sum(abs(q)*Z[i]/D0[i]**2 for i,q in zip(S,b)):return False
   else:
    q=b[S.index(pole)];assert q>0 and Z[pole]>0
    neg=[(i,z)for i,z in zip(S,b)if z<0]
    if any(D0[i]<=2*e*Z[i]for i,z in neg):return False
    if q/(e*Z[pole])<=2*sum(abs(z)/D0[i]for i,z in neg):return False
  return True
 k=next(j for j in range(1,192)if valid(F(1,2**j)))
 print('face',pole,'old',T,'both sides obstructed; exact box radius 2^-'+str(k),'radial d cap 2^-'+str(k+2),
       'inside support',E1,'outside support',E0,'pole dominant' if pole in E0 else 'pole omitted')
