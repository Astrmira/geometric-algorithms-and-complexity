from fractions import Fraction as F
from itertools import combinations
from math import gcd,hypot
import random
def df(a,b):return (a[0]-b[0],a[1]-b[1])
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def dirs(P):return {(i,j):df(P[j],P[i]) for i,j in combinations(range(len(P)),2)}
def ed(B,i,j):return B[tuple(sorted((i,j)))]
def align(v,u):
 s,t=v;x,y=u;return t*x-s*y,s*x+t*y
def intersect(A,B,r,s):
 d=det(r,s);assert d
 v=F(det(df(B,A),s),d);return A[0]+v*r[0],A[1]+v*r[1]
def rec(X,Y,Z,n):
 try:
  j=next((i for i in range(2,n) if det(ed(X,0,1),ed(X,0,i))),None)
  if j is None:
   if all(all(det(ed(V,0,1),w)==0 for w in V.values()) for V in (X,Y,Z)):return 'collinear'
   return None
  if not det(ed(X,0,1),ed(X,1,j)) or not det(ed(X,0,j),ed(X,1,j)):return None
  XX,YY,ZZ=[{e:align(ed(V,0,1),v) for e,v in V.items()} for V in (X,Y,Z)]
  A=(0,1,j);P={0:(F(0),F(0)),1:(F(0),F(1))}
  P[j]=intersect(P[0],P[1],ed(XX,0,j),ed(XX,1,j))
  for v in range(n):
   if v in P:continue
   ij=next(((i,k) for i,k in combinations(A,2) if det(ed(XX,i,v),ed(XX,k,v))),None)
   if ij is None:return None
   i,k=ij;P[v]=intersect(P[i],P[k],ed(XX,i,v),ed(XX,k,v))
  ss=dirs([P[i] for i in range(n)])
  if any(p==(0,0) or det(p,XX[e]) for e,p in ss.items()):return None
  def xy(B,i):u,v=ed(B,i,j);return -F(v,u)
  x0,x1=xy(XX,0),xy(XX,1);y0,y1=xy(YY,0),xy(YY,1)
  c=(y1-y0)/(x1-x0);b=c*x0-y0
  if c<=0:return None
  a=(1+b*b)/c
  if any(det((u,b*u+c*v),YY[e]) or det((u,-b*u+a*v),ZZ[e]) for e,(u,v) in ss.items()):return None
  return (a,b,c)
 except (ZeroDivisionError,AssertionError):return None
def randomframe(P,r):
 s,t=r;return [(t*x-s*y,s*x+t*y) for x,y in P]
grids=[[(i,j) for i in range(n) for j in range(n)] for n in (2,3,4,5)]
grids += [[(i,0) for i in range(9)]+[(0,2),(3,2),(6,2)],[(0,0),(2,0),(0,2),(1,0),(0,1),(1,1)]]
ok=bad=col=collisions=0
for P in grids+[[(i,2*i+1) for i in range(9)]]:
 n=len(P);S=dirs(P);u=next(iter(S.values()))
 repeated=sum(1 for e,f in combinations(S,2) if det(S[e],S[f])==0);collisions+=repeated
 for c,b in [(F(1),F(0)),(F(7,5),F(2,3)),(F(2,3),F(-7,9))]:
  a=(1+b*b)/c;XX=dirs(randomframe(P,(3,7)));YY=dirs(randomframe([(x,b*x+c*y) for x,y in P],(-2,5)));ZZ=dirs(randomframe([(x,-b*x+a*y) for x,y in P],(4,3)))
  r=rec(XX,YY,ZZ,n);assert r is not None
  if r=='collinear':col+=1
  else:assert r[0]+r[2]==a+c
  ok+=1
  for B in (XX,YY,ZZ):
   for edge in list(B)[::max(1,len(B)//12)]:
    v=B[edge];B[edge]=(v[0]-F(1,77)*v[1],v[1]+F(1,77)*v[0])
    assert rec(XX,YY,ZZ,n) is None;B[edge]=v;bad+=1
rng=random.Random(907);st=0;zero=0
for h in range(1000):
 A=[(0.,0.),(0.,1.),(1.5,-.5)]
 P=(0.,.05+h%10/11) if h<100 else (rng.uniform(-2,2),rng.uniform(-2,2))
 W=[df(P,a) for a in A];D=max(hypot(*w) for w in W);V=abs(det(df(A[1],A[0]),df(A[2],A[0])));sig=V/(3*D*D)
 unit=[tuple(u/hypot(*w) for u in w) for w in W];delta=1e-5
 from math import cos,sin
 new=[]
 for x,y in unit:
  t=rng.uniform(-delta,delta);new.append((x*cos(t)-y*sin(t),x*sin(t)+y*cos(t)))
 rho=1e-6;anc=[(x+rng.uniform(-rho/2,rho/2),y+rng.uniform(-rho/2,rho/2)) for x,y in A]
 i,j=max(combinations(range(3),2),key=lambda e:abs(det(new[e[0]],new[e[1]])))
 assert abs(det(new[i],new[j]))>=sig-2*delta
 t=det(df(anc[j],anc[i]),new[j])/det(new[i],new[j]);p=(anc[i][0]+t*new[i][0],anc[i][1]+t*new[i][1])
 assert hypot(*df(p,P))<=2*(D*delta+rho)/(sig-2*delta)
 st+=1;zero+=any(abs(det(unit[i],unit[j]))<1e-14 for i,j in combinations(range(3),2))
print('actual three-frame positive banks',ok,'all-collinear banks',col,'parallel-direction pairs in base stocks',collisions,'single altered-chord negatives',bad,'noisy-anchor intersections',st,'exactly collinear with an anchor pair',zero)
