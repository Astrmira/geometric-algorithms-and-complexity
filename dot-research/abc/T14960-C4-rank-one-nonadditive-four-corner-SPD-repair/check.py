from fractions import Fraction as F
from itertools import combinations
import json
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def point(t):
 t=F(t);x=(1-t*t)/(1+t*t);y=2*t/(1+t*t);r=1+F(1,100)*(4*x**3-3*x)
 return r*x,r*y
def transform(P,mode):
 p=point(0)
 if mode=='one':return [(y,p[0]-x)for x,y in P]
 q=point(1);U=sub(q,p);s=dot(U,U)
 return [(dot(sub(x,p),U)/s,det(U,sub(x,p))/s)for x in P]
def coeff(P,indices,mode,extra=F(0)):
 pts=[P[i]for i in indices];a,b,c,d=pts
 # Compare interpolation of quadratic heights on crossing diagonals a-c and b-d.
 U=sub(c,a);W=sub(d,b);D=sub(b,a);den=det(U,W);assert den
 t=det(D,W)/den;s=det(D,U)/den
 assert 0<t<1 and 0<s<1
 # variance difference U minus W, zero at tie. xi=y-z*x (z/2 for one-arc).
 a0=U[1];a1=-U[0]*(F(1,2)if mode=='one' else 1)
 b0=W[1];b1=-W[0]*(F(1,2)if mode=='one' else 1)
 x=t*(1-t);y=s*(1-s)
 return (x*a0*a0-y*b0*b0+extra*(x*U[0]**2-y*W[0]**2),2*(x*a0*a1-y*b0*b1),x*a1*a1-y*b1*b1)
def isolate(C):
 a,b,c=C
 def val(z):return a+b*z+c*z*z
 lo=-F(1,100);hi=F(1,100);assert val(lo)<0 and val(hi)>0,(C,val(lo),val(hi))
 # derivative positive throughout small chosen interval isolates exactly one zero
 assert b+2*c*lo>0 and b+2*c*hi>0
 for i in range(180):
  m=(lo+hi)/2;v=val(m)
  if v==0:return m,m
  if v<0:lo=m
  else:hi=m
 return lo,hi
def pair(P,Q,i,j):
 p,q=P[i],P[j];m=tuple((x+y)/2 for x,y in zip(p,q));u=tuple((x-y)/2 for x,y in zip(p,q));L=[];U=[]
 def g(x):return Q[0]*x[0]**2+2*Q[1]*x[0]*x[1]+Q[2]*x[1]**2
 for k,x in enumerate(P):
  if k in(i,j):continue
  X=sub(x,m);y=det(u,X);assert y
  z=(g(u)-g(X))/y;(L if y>0 else U).append(z)
 return not L or not U or max(L)<min(U)
def check(d):
 h=F(d['h']);eta=h**4;A=[F(0),eta,F(1)+F(269,2)*h**3,F(2)+F(4225,16)*h**3-eta,F(2)+F(4225,16)*h**3];B=[F(3),F(3)+eta,F(7,2),F(4)-eta,F(4)]
 T=[h*x for x in A+B];assert T==sorted(set(T));P=[(t,t*t+t**5)for t in T]
 Qs={}
 for extra in [F(0),h*h]:
  Z={}
  for i in range(4):
   for j in range(4):
    Z[i,j]=isolate(coeff(P,(i,i+1,5+j,5+j+1),'one',extra))
  Qs[extra]=Z
 R=Qs[0];S=Qs[h*h];cells=[(1,1),(1,3),(3,1),(3,3)]
 def win(Z,i,j):return Z[i-1,j-1],Z[i,j]
 V=[win(R,i,j)for i,j in cells];assert all(a[1][1]<b[0][0]for a,b in zip(V,V[1:]))
 g=0
 for (i,j),(l,u)in zip(cells,V):
  z=(l[1]+u[0])/2;b=-z/2;Q=(b*b,b,F(1));assert pair(P,Q,i,5+j);g+=len(P)-2
 X=win(S,1,1);Y=win(S,1,3);lo=max(X[0][1],Y[0][1]);hi=min(X[1][0],Y[1][0]);assert lo<hi;z=(lo+hi)/2;b=-z/2;Q=(b*b+h*h,b,F(1));assert Q[0]*Q[2]>Q[1]**2
 assert pair(P,Q,1,6) and pair(P,Q,1,8)
 return {'rank1_corner_requests':4,'rank1_pairwise_disjoint_windows':True,'rank1_full_outsiders':g,'shared_SPD_requests':[[1,6],[1,8]],'shared_SPD_full_outsiders':2*(len(P)-2),'strict_gaps_scaled_positive':all((b[0][0]-a[1][1])/h**4>F(1,10)for a,b in zip(V,V[1:]))}
if __name__=='__main__':
 from pathlib import Path
 print(json.dumps(check(json.loads(Path(__file__).with_name('stocks.json').read_text())),sort_keys=True))
