from fractions import Fraction as F
from itertools import combinations,permutations
from collections import defaultdict
import json,math
N=12
QUADS=list(combinations(range(8),4))
# x min=site2 max=site1; y min=site0 max=site7. These gauges agree with T2300 stock.
XFREE=(0,3,4,5,6,7);YFREE=(1,2,3,4,5,6)
def padd(A,B,sg=1):
 d=defaultdict(int,A)
 for k,v in B.items():d[k]+=sg*v
 return {k:v for k,v in d.items()if v}
def pmul(A,B):
 d=defaultdict(int)
 for a,u in A.items():
  for b,v in B.items():d[tuple(sorted(a+b))]+=u*v
 return {k:v for k,v in d.items()if v}
def pscale(A,s):return {k:s*v for k,v in A.items()if s*v}
def diff(P,j):
 d={}
 for t,c in P.items():
  n=t.count(j)
  if n:
   a=list(t);a.remove(j);d[tuple(a)]=c*n
 return d
def point_vars():
 X=[];Y=[]
 for i in range(8):
  X.append({():0}if i==2 else {():1}if i==1 else {(XFREE.index(i),):1})
  Y.append({():0}if i==0 else {():1}if i==7 else {(6+YFREE.index(i),):1})
 return X,Y
X,Y=point_vars()
def det(P):
 d={}
 for p in permutations(range(len(P))):
  q={():1}
  for i,j in enumerate(p):q=pmul(q,P[i][j])
  s=(-1)**sum(a>b for a,b in combinations(p,2));d=padd(d,q,s)
 return d
def area(q):return det([[{():1},X[i],Y[i]]for i in q])
def minor(q,ax):
 Z=X if ax==0 else Y
 return det([[{():1},X[i],Y[i],pmul(Z[i],Z[i])]for i in q])
def ev(P,x):
 v=0
 for t,c in P.items():
  w=c
  for i in t:w=w*x[i]
  v=v+w
 return v
def rawjet(P):
 g=[diff(P,j)for j in range(N)];h=[[diff(g[i],j)for j in range(N)]for i in range(N)]
 return P,g,h
def jet(P,x):
 p,g,h=P
 return ev(p,x),[ev(a,x)for a in g],[[ev(a,x)for a in r]for r in h]
def walljet(P,Q,x):
 a,ga,ha=jet(P,x);b,gb,hb=jet(Q,x)
 w=[ga[i]/a-gb[i]/b for i in range(N)]
 H=[[ha[i][j]/a-ga[i]*ga[j]/(a*a)-hb[i][j]/b+gb[i]*gb[j]/(b*b)for j in range(N)]for i in range(N)]
 return a,b,ga,gb,w,H
ACTIVE_LOW=[(0,1,5,7),(0,3,4,6),(2,4,6,7),(3,5,6,7)]
ACTIVE_HIGH=[(0,1,2,3),(1,3,4,5),(1,5,6,7),(2,4,5,6)]
ACTIVE=ACTIVE_LOW+ACTIVE_HIGH
def make_wall_banks(p):
 # Signs derive at the rational T2300 stock. Interval checker independently fixes them on its box.
 bank={}
 for q in QUADS:
  U=minor(q,0);V=minor(q,1);a,b=ev(U,p),ev(V,p)
  assert a and b
  if a*b<0:bank[q]=(rawjet(pscale(U,1 if a>0 else -1)),rawjet(pscale(V,1 if b>0 else -1)))
 assert len(bank)==30 and all(q in bank for q in ACTIVE)
 return bank

N0=11;GROUPS=[(i,)for i in range(6)]+[(6,7)]+[(i,)for i in range(8,12)]
def expand(p):assert len(p)==11;return list(p[:7])+[p[6]]+list(p[7:])
def reducep(p):assert len(p)==12;return list(p[:7])+list(p[8:])
def boundary_system(x,bank,want_jac=True):
 p=expand(x[:N0]);rho=x[N0:N0+2];w=x[N0+2:];assert len(w)==8
 D=[walljet(*bank[q],p)for q in ACTIVE];f=[];J=[[0 for j in range(21)]for i in range(21)]
 for k,(a,b,ga,gb,g,H)in enumerate(D):
  t=k//4;f.append(a-rho[t]*b)
  if want_jac:
   for j,I in enumerate(GROUPS):J[k][j]=sum(ga[i]-rho[t]*gb[i]for i in I)
   J[k][N0+t]=-b
 for j,I in enumerate(GROUPS):
  f.append(sum((1 if k>=4 else -1)*w[k]*sum(D[k][4][i]for i in I)for k in range(8)))
  if want_jac:
   for l,K in enumerate(GROUPS):J[8+j][l]=sum((1 if k>=4 else -1)*w[k]*sum(D[k][5][i][h]for i in I for h in K)for k in range(8))
   for k in range(8):J[8+j][N0+2+k]=(1 if k>=4 else -1)*sum(D[k][4][i]for i in I)
 f.append(sum(w[:4])-1);f.append(sum(w[4:])-1)
 if want_jac:
  for k in range(8):J[19+k//4][N0+2+k]=1
 assert len(f)==21
 return f,J,D
def boundary_mu(x,D):
 w=x[N0+2:];return -sum((1 if k>=4 else -1)*w[k]*D[k][4][6]for k in range(8))


# Outward-rounded fixed-point rational intervals; no float arithmetic is used in verification.
SCALE=10**70
class I:
 def __init__(self,a=0,b=None):
  if isinstance(a,I) and b is None:self.l,self.h=a.l,a.h;return
  a=F(a);b=a if b is None else F(b);assert a<=b
  self.l=(a.numerator*SCALE)//a.denominator
  self.h=-((-b.numerator*SCALE)//b.denominator)
 @classmethod
 def raw(cls,l,h):
  z=object.__new__(cls);assert l<=h;z.l=l;z.h=h;return z
 def __add__(a,b):
  b=I(b);return I.raw(a.l+b.l,a.h+b.h)
 __radd__=__add__
 def __neg__(a):return I.raw(-a.h,-a.l)
 def __sub__(a,b):return a+(-I(b))
 def __rsub__(a,b):return I(b)+(-a)
 def __mul__(a,b):
  b=I(b);z=[x*y for x in (a.l,a.h)for y in (b.l,b.h)]
  return I.raw(min(z)//SCALE,-((-max(z))//SCALE))
 __rmul__=__mul__
 def __truediv__(a,b):
  b=I(b);assert b.h<0 or b.l>0,('zero denominator',b.l,b.h)
  z=[(x*SCALE,y)for x in(a.l,a.h)for y in(b.l,b.h)]
  return I.raw(min(n//d for n,d in z),max(-((-n)//d)for n,d in z))
 def __rtruediv__(a,b):return I(b)/a
 def pos(a):return a.l>0
 def neg(a):return a.h<0
 def absmax(a):return max(abs(a.l),abs(a.h))
 def contains(a,x):
  x=F(x);return F(a.l,SCALE)<=x<=F(a.h,SCALE)
 def low(a):return F(a.l,SCALE)
 def high(a):return F(a.h,SCALE)
 def __str__(a):return str(a.low())+'..'+str(a.high())
def sym(A):
 n=len(A);return [[I.raw(min(I(A[i][j]).l,I(A[j][i]).l),max(I(A[i][j]).h,I(A[j][i]).h))for j in range(n)]for i in range(n)]
def matmul(A,B):
 return [[sum(A[i][k]*B[k][j]for k in range(len(B)))for j in range(len(B[0]))]for i in range(len(A))]
def matvec(A,b):
 return [sum(x*y for x,y in zip(r,b))for r in A]
def positive_ldl(A):
 A=sym(A);n=len(A);L=[[I(0)for j in range(n)]for i in range(n)];d=[]
 for i in range(n):
  q=A[i][i]-sum(L[i][k]*L[i][k]*d[k]for k in range(i))
  if not q.pos():return None
  d.append(q);L[i][i]=I(1)
  for j in range(i+1,n):L[j][i]=(A[j][i]-sum(L[j][k]*L[i][k]*d[k]for k in range(i)))/q
 return d

def minor5(q):return det([[{():1},X[i],Y[i],pmul(X[i],X[i]),pmul(Y[i],Y[i])]for i in q])
def verify_boundary(PK,STOCK):
 c=list(map(F,PK['center']));R=[[I(F(t))for t in r]for r in PK['inverse']];rad=F(PK['radius']);assert len(c)==21 and len(R)==21 and all(len(x)==21 for x in R)and rad>0
 P=[[F(t)for t in p]for p in STOCK['P']];p0=[P[i][0]for i in XFREE]+[P[i][1]for i in YFREE];bank=make_wall_banks(p0);assert set(bank)==set(make_wall_banks(expand(c[:N0])))
 C=[I(t)for t in c];Xb=[I(t-rad,t+rad)for t in c];radius=I(-rad,rad);p=expand(Xb[:N0]);f,_,_=boundary_system(C,bank);_,J,D=boundary_system(Xb,bank);J=[[I(a)for a in rr]for rr in J]
 M=matmul(R,J);E=[[I(int(i==j))-M[i][j]for j in range(21)]for i in range(21)];rf=matvec(R,f);K=[-rf[i]+sum(e*radius for e in E[i])for i in range(21)];assert all(F(z.absmax(),SCALE)<rad for z in K)
 con=max(sum(e.absmax()for e in rr)for rr in E);assert con<SCALE;print('BOUNDARY KRAWCZYK MATCH',str(rad),'contraction',str(F(con,SCALE)),'image-ratio',str(max(F(z.absmax(),SCALE)/rad for z in K)),flush=True)
 mu=boundary_mu(Xb,D);assert mu.pos();assert all(x.pos()for x in Xb[N0+2:]) and Xb[N0].pos() and (Xb[N0+1]-Xb[N0]).pos()
 # Exact y1=y2 is by elimination, not inferred by subtracting dependent interval values.
 assert GROUPS[6]==(6,7)
 for bank0,order in ((X,(2,4,6,3,5,7,0,1)),(Y,tuple(range(8)))):
  for a,b in combinations(order,2):
   if bank0 is Y and (a,b)==(1,2):continue
   z=I(ev(bank0[b],p))-I(ev(bank0[a],p));assert z.pos(),(a,b,z)
 orient=0;rc=0;wc=0
 for k,q in enumerate(sorted(combinations(range(8),3),key=lambda t:(t[2],t[0]))):
  A=area(q);u=ev(A,p0);v=I(ev(A,p));assert u and (v.pos()if u>0 else v.neg());orient|=int(u>0)<<k
 assert orient==int(STOCK['orientation_code'])
 for q in QUADS:
  for ax in (0,1):
   A=minor(q,ax);u=ev(A,p0);v=I(ev(A,p));assert u and (v.pos()if u>0 else v.neg());rc+=1
 for q in combinations(range(8),5):
  A=minor5(q);u=ev(A,p0);v=I(ev(A,p));assert u and (v.pos()if u>0 else v.neg());wc+=1
 for q,(A,B) in bank.items():
  a=I(ev(A[0],p));b=I(ev(B[0],p));assert a.pos() and b.pos()
  if q not in ACTIVE:
   v=a/b;assert (v-Xb[N0]).pos()and (Xb[N0+1]-v).pos()
 # Critical cone: six wall spread equality differences and active boundary normal.
 J0=[[D[k][4][j]-D[a][4][j]for j in range(N)]for a,ks in ((0,range(1,4)),(4,range(5,8)))for k in ks];J0.append([I(1 if j==6 else -1 if j==7 else 0)for j in range(N)])
 gram=[[sum(J0[i][k]*J0[j][k]for k in range(N))for j in range(7)]for i in range(7)];dg=positive_ldl(gram);assert dg
 w=Xb[N0+2:];H=[[sum((1 if k>=4 else -1)*w[k]*D[k][5][i][j]for k in range(8))for j in range(N)]for i in range(N)];cross=[[sum(J0[k][i]*J0[k][j]for k in range(7))for j in range(N)]for i in range(N)]
 for t in (1,10,100,1000,10000,100000,1000000):
  A=[[H[i][j]+t*cross[i][j]for j in range(N)]for i in range(N)];d=positive_ldl(A)
  if d is not None:break
 assert d is not None
 print('BOUNDARY LICQ SOSC MATCH','rank',len(dg),'penalty',t,'gram min',str(min(a.low()for a in dg)),'hess min',str(min(a.low()for a in d)),flush=True)
 g2=Xb[N0+1]/Xb[N0];lo=F('39.8936491882174807504832806572913310399492');hi=F('39.8936491882174807504832806572913310399493');assert (g2-lo*lo).pos() and (hi*hi-g2).pos()
 print('BOUNDARY SIGN WALL MATCH',56,rc,wc,len(bank)-len(ACTIVE),'positive mu lower',str(mu.low()),'g interval',str(lo),str(hi),flush=True)
 return True
