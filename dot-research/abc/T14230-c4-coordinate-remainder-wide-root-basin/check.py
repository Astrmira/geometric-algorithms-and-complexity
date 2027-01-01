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
def system(x,bank,want_jac=True):
 p=x[:N];rho=x[N:N+2];w=x[N+2:];assert len(w)==8
 data=[walljet(*bank[q],p)for q in ACTIVE];f=[];J=[[0 for j in range(22)]for i in range(22)]
 for k,(a,b,ga,gb,g,H)in enumerate(data):
  t=k//4;f.append(a-rho[t]*b)
  if want_jac:
   for i in range(N):J[k][i]=ga[i]-rho[t]*gb[i]
   J[k][N+t]=-b
 for i in range(N):
  f.append(sum((1 if k>=4 else -1)*w[k]*data[k][4][i]for k in range(8)))
  if want_jac:
   for j in range(N):J[8+i][j]=sum((1 if k>=4 else -1)*w[k]*data[k][5][i][j]for k in range(8))
   for k in range(8):J[8+i][N+2+k]=(1 if k>=4 else -1)*data[k][4][i]
 f.append(sum(w[:4])-1);f.append(sum(w[4:])-1)
 if want_jac:
  for k in range(8):J[20+k//4][N+2+k]=1
 assert len(f)==22
 return f,J,data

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
def shift_exact(P,L,p):
 V=[{():p[i],**{(j,):L[i][j]for j in range(N)if L[i][j]}}for i in range(N)];D={}
 for t,c in P.items():
  A={():F(c)}
  for i in t:A=pmul(A,V[i])
  D=padd(D,A)
 return D
def conv(A,B):
 C=[F(0)]*(len(A)+len(B)-1)
 for i,a in enumerate(A):
  for j,b in enumerate(B):C[i+j]+=a*b
 return C
def inverse(A):
 n=len(A);B=[list(r)+[F(i==j)for j in range(n)]for i,r in enumerate(A)]
 for i in range(n):
  k=next(k for k in range(i,n)if B[k][i]);B[i],B[k]=B[k],B[i];d=B[i][i];B[i]=[x/d for x in B[i]]
  for j in range(n):
   if j==i:continue
   s=B[j][i]
   if s:B[j]=[x-s*y for x,y in zip(B[j],B[i])]
 return [r[n:]for r in B]

def absbound(a):return F(I(a).absmax(),SCALE)
def check_algebraic_basin(P):
 z=list(map(F,P['kkt_center']));r=F(P['kkt_radius']);assert len(z)==22 and r>0;Z=[I(v-r,v+r)for v in z];p=Z[:N];w=Z[14:];assert all(x.pos()for x in w);assert sum(w[:4]).contains(1)and sum(w[4:]).contains(1)
 bank=make_wall_banks(z[:N]);assert Z[12].pos()and (Z[13]-Z[12]).pos()
 # The existence/uniqueness of an exact root in this box and exact stationary equations
 # are the previously verified Krawczyk dependency. Interval containment is an additional control.
 fs,_,_=system(Z,bank);assert all(I(x).contains(0)for x in fs)
 for rec in P['transforms']:
  L=[[F(int(x),int(P['matrix_scale']))for x in row]for row in rec['matrix']];assert len(L)==N and all(len(row)==N for row in L);LI=inverse(L)
  assert all(sum(L[i][k]*LI[k][j]for k in range(N))==F(i==j)for i in range(N)for j in range(N))
  R=F(rec['radius']);assert R>0;H=[{}for _ in range(5)];E=[F(0)for _ in range(N)];u_max=F(0)
  for k,q in enumerate(ACTIVE):
   for i,form in enumerate(bank[q]):
    D=shift_exact(form[0],L,p);v=I(D.pop(()));assert v.pos()
    D=pscale(D,1/v);d=[{}]+[{t:a for t,a in D.items()if len(t)==j}for j in range(1,5)];assert sum(len(x)for x in d)==len(D)
    a,b,c,e=d[1:];aa=pmul(a,a);aaa=pmul(aa,a);sg=w[k]*(1 if k>=4 else -1)*(1 if i==0 else -1)
    l=[{},a,padd(b,pscale(aa,F(-1,2))),padd(padd(c,pmul(a,b),-1),pscale(aaa,F(1,3))),padd(padd(padd(padd(e,pmul(a,c),-1),pscale(pmul(b,b),F(-1,2))),pmul(aa,b)),pscale(pmul(aa,aa),F(-1,4)))]
    for j in range(1,5):H[j]=padd(H[j],pscale(l[j],sg))
    a=[F(0)]+[sum(absbound(v)for v in d[j].values())*R**j for j in range(1,5)];u=sum(a);assert u<1;u_max=max(u_max,u)
    for j0 in range(N):
     ai=[F(0)]+[sum(absbound(v)*t.count(j0)for t,v in d[j].items())*R**j for j in range(1,5)]
     power=[F(1)]
     for k0 in range(1,5):
      v=conv(ai,power);E[j0]+=absbound(sg)*sum(v[j]/j for j in range(5,len(v)))/R**2;power=conv(power,a)
     E[j0]+=absbound(sg)*sum(ai)*u**4/(5*(1-u)*R**2)
  assert all(I(v).contains(0)for v in H[1].values())
  diag=[I(H[2].get((i,i),0)).low()-F(1,2)*sum(absbound(H[2].get(tuple(sorted((i,j))),0))for j in range(N)if i!=j)for i in range(N)]
  C={d:[sum(absbound(v)*t.count(i)for t,v in H[d].items())/d for i in range(N)]for d in (3,4)}
  remaining=[diag[i]-R*C[3][i]-R**2*C[4][i]-E[i]for i in range(N)]
  den=10**20;lo=min(remaining);L0=F(lo.numerator*den//lo.denominator,den);assert L0>0
  print('COORDINATE BASIN EXACT',rec['name'],'radius',str(R),'c lower',str(L0),'diag',float(min(diag)),'cubquart',float(max(R*C[3][i]+R**2*C[4][i]for i in range(N))),'higher',float(max(E)),'critical coordinate',remaining.index(lo),'u max',float(u_max),flush=True)

def algebraic_inverse_packet(P):
 p=list(map(F,P['kkt_center'][:N]));r=F(P['kkt_radius']);A=[]
 for rec in P['transforms']:
  L=[[F(int(x),int(P['matrix_scale']))for x in row]for row in rec['matrix']];A.append((rec['name'],F(rec['radius']),inverse(L),p,r))
 return A
def algebraic_basin_include(H,J,XP,YP,E):
 X0=(2,4,6,3,5,7,0,1);Y0=(0,2,1,3,4,5,6,7);XY=[]
 for rays,P,base,labels in [(H,tuple(XP),X0,XFREE),(J,tuple(YP),Y0,YFREE)]:
  assert P==base or P==base[::-1];rev=P==base[::-1];V=[]
  for r in rays:
   assert len(r)==7 and all(type(x)==int and x>=0 for x in r)and sum(r)>0
   V.append([F(sum(r[P.index(i):])if rev else sum(r[:P.index(i)]),sum(r))for i in labels])
  assert V;XY.append(V)
 for name,R,I,p,r in E:
  ok=True
  for row in I:
   center=sum(x*y for x,y in zip(row,p));unc=r*sum(abs(a)for a in row);A=[]
   for ax,V in enumerate(XY):
    k=6*ax;u=[sum(row[k+j]*v[j]for j in range(6))for v in V];A.append((min(u),max(u)))
   lo=A[0][0]+A[1][0]-center-unc;hi=A[0][1]+A[1][1]-center+unc
   if lo<-R or hi>R:ok=False;break
  if ok:return name
 return None

if __name__=='__main__':
 import sys
 from pathlib import Path
 f=Path(sys.argv[1])if len(sys.argv)>1 else Path(__file__).with_name('packet.json');P=json.loads(f.read_text());root=json.loads(f.with_name('root-center.json').read_text());assert root['center']==P['kkt_center'] and root['radius']==P['kkt_radius'];check_algebraic_basin(P)
 p=list(map(F,P['kkt_center'][:N]));den=math.lcm(*(x.denominator for x in p));v=[int(x*den)for x in p];X=[v[0],den,0,v[1],v[2],v[3],v[4],v[5]];Y=[0,v[6],v[7],v[8],v[9],v[10],v[11],den];PX=(1,0,7,5,3,6,4,2);PY=(7,6,5,4,3,1,2,0);H=tuple(abs(X[PX[i+1]]-X[PX[i]])for i in range(7));J=tuple(abs(Y[PY[i+1]]-Y[PY[i]])for i in range(7));H1=list(H);H1[0]+=max(1,den//10**10);J1=list(J);J1[2]+=max(1,den//10**10)
 A=algebraic_inverse_packet(P);assert algebraic_basin_include([H,tuple(H1)],[J,tuple(J1)],PX,PY,A)is not None
 assert algebraic_basin_include([H,(0,0,0,0,0,0,1)],[J],PX,PY,A)is None
 print('ALGEBRAIC BASIN CONE INCLUSION EXACT MATCH',flush=True)
