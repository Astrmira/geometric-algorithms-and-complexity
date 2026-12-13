from fractions import Fraction as F
from math import ceil
def dot(u,v): return sum(a*b for a,b in zip(u,v))
def solve(M,y):
 A=[list(map(F,r))+[F(v)] for r,v in zip(M,y)];n=len(y)
 for j in range(n):
  i=next(i for i in range(j,n) if A[i][j]);A[i],A[j]=A[j],A[i]
  q=A[j][j];A[j]=[v/q for v in A[j]]
  for i in range(n):
   if i!=j and A[i][j]:
    q=A[i][j];A[i]=[u-q*v for u,v in zip(A[i],A[j])]
 return [r[-1] for r in A]
for s,d in [(2,9),(3,14)]:
 Z=range(1,d+1); x=lambda z:tuple(z**e for e in (2,10,40)[:s])
 dirs=[tuple(range(1,s+1)),tuple(range(3,s+3))]
 M=1+max(dot(j,x(z)) for j in dirs for z in Z);planes=list(zip(dirs,[0,2*M]));t=F(1,16*d)
 P=[(z,x(z),dot(j,x(z))+c) for j,c in planes for z in Z]
 def features(z,x,y):
  Y=y+t*z
  return (Y,*x,*(x[i]*x[j] for i in range(s) for j in range(i,s)),*(w*Y for w in x))
 U=[features(*p) for p in P];assert all(len(v)==d-1 for v in U)
 W=[(F(1),*u) for u in U];G=[dot(u[1:],u[1:]) for u in U];err=[];F0=[]
 for i,(j,c) in enumerate(planes):
  target=range(i*d,(i+1)*d)
  gc=solve([W[k] for k in target],[G[k] for k in target])
  out=[(u[0]-dot(j,p[1])-c)**2-t*t*p[1][0] for p,u in zip(P,U)]
  e=[g-dot(gc,v) for g,v in zip(G,W)];err.append(e);F0.append(out)
  assert all((v==0 if k in target else v>F(1,2)) for k,v in enumerate(out))
 K=2+ceil(4*max(abs(v) for row in err for v in row));scale=[F(1)]+[F(1,K)]*(d-2)
 X=[tuple(z*a for z,a in zip(u,scale)) for u in U]
 PP=[tuple([*(2*c/(1+dot(v,v)) for c in v),(dot(v,v)-1)/(1+dot(v,v))]) for v in X]
 assert all(dot(v,v)==1 for v in PP)
 for i in range(2):
  target=range(i*d,(i+1)*d);w=[(F(1),*v) for v in X]
  coef=solve([w[k] for k in target],[dot(X[k],X[k]) for k in target])
  center=[v/2 for v in coef[1:]];assert dot(center,center)+coef[0]>0
  for k,v in enumerate(X):
   res=dot(v,v)-dot(coef,w[k]);assert res==F0[i][k]+err[i][k]/K**2
   assert (res==0 if k in target else res>F(1,4))
   h=(1+PP[k][-1])-coef[0]*(1-PP[k][-1])-dot(coef[1:],PP[k][:-1])
   assert h==(1-PP[k][-1])*res
 print(s,d,len(X),K.bit_length(),'two verified strict facets')
