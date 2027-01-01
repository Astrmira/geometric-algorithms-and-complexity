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
def verify_kkt(PK,STOCK):
 c=list(map(F,PK['center']));R=[[I(F(t))for t in r]for r in PK['inverse']];r=F(PK['radius']);assert len(c)==22 and len(R)==22 and all(len(x)==22 for x in R)and r>0
 P=[[F(t)for t in p]for p in STOCK['P']];p0=[P[i][0]for i in XFREE]+[P[i][1]for i in YFREE]
 bank=make_wall_banks(p0);assert set(bank)==set(make_wall_banks(c[:N]));assert c[13]>c[12]>r
 C=[I(t)for t in c];Xb=[I(t-r,t+r)for t in c];radius=I(-r,r)
 f,_,_=system(C,bank);ff,J,data=system(Xb,bank);J=[[I(a)for a in rr]for rr in J]
 M=matmul(R,J);E=[[I(int(i==j))-M[i][j]for j in range(22)]for i in range(22)]
 rf=matvec(R,f);K=[-rf[i]+sum(e*radius for e in E[i])for i in range(22)]
 # Krawczyk image lies strictly inside the box; infinity derivative norm <1.
 assert all(F(z.absmax(),SCALE)<r for z in K)
 contraction=max(sum(e.absmax()for e in row)for row in E);assert contraction<SCALE
 print('KRAWCZYK MATCH','radius',r,'contraction-upper',F(contraction,SCALE),'relative-box-image',max(F(z.absmax(),SCALE)/r for z in K),flush=True)
 # The actual positive root multipliers, all determinants, and nonactive walls.
 assert all(w.pos()for w in Xb[14:]) and Xb[12].pos() and (Xb[13]-Xb[12]).pos()
 orient=0;rankchecks=0
 for bank0 in (X,Y):
  for i,j in combinations(range(8),2):
   a=ev(bank0[j],p0)-ev(bank0[i],p0);z=I(ev(bank0[j],Xb[:N]))-I(ev(bank0[i],Xb[:N]));assert a and (z.pos()if a>0 else z.neg())
 for k,q in enumerate(sorted(combinations(range(8),3),key=lambda t:(t[2],t[0]))):
  A=area(q);s=ev(A,p0);v=I(ev(A,Xb[:N]));assert s and (v.pos()if s>0 else v.neg());orient|=int(s>0)<<k
 for q in QUADS:
  for ax in(0,1):
   A=minor(q,ax);s=ev(A,p0);v=I(ev(A,Xb[:N]));assert s and (v.pos()if s>0 else v.neg());rankchecks+=1
 assert orient==int(STOCK['orientation_code'])
 for q,(P,Q)in bank.items():
  a=I(ev(P[0],Xb[:N]));b=I(ev(Q[0],Xb[:N]));assert a.pos() and b.pos()
  if q not in ACTIVE:
   v=a/b;assert (v-Xb[12]).pos()and (Xb[13]-v).pos()
 # Every nonactive wall has a strict margin. Active equality manifold rank and SOSC.
 D=[[data[k][4][j]-data[a][4][j]for j in range(N)]for a,ks in ((0,range(1,4)),(4,range(5,8)))for k in ks]
 gram=[[sum(D[i][k]*D[j][k]for k in range(N))for j in range(6)]for i in range(6)]
 dg=positive_ldl(gram);assert dg is not None
 Hess=[[J[8+i][j]for j in range(N)]for i in range(N)]
 cross=[[sum(D[k][i]*D[k][j]for k in range(6))for j in range(N)]for i in range(N)]
 for t in (1,10,100,1000,10000,100000):
  H=[[Hess[i][j]+t*cross[i][j]for j in range(N)]for i in range(N)];dd=positive_ldl(H)
  if dd is not None:break
 assert dd is not None
 print('LICQ/SOSC MATCH','rank',len(dg),'Gram minimum pivot lower',min(a.low()for a in dg),'H+penalty D^TD',t,'minimum pivot lower',min(a.low()for a in dd),flush=True)
 g2=Xb[13]/Xb[12];lo=F('39.8014705967588398852416461277368721994523');hi=F('39.8014705967588398852416461277368721994525');assert (g2-lo*lo).pos()and (hi*hi-g2).pos()
 print('SIGN AND WALL MATCH',56,rankchecks,len(bank)-len(ACTIVE),'inactive walls','strict multipliers',8,'g interval',str(lo),str(hi),flush=True)
 return True
from fractions import Fraction as F
from itertools import combinations
from pathlib import Path
import json
E=list(combinations(range(8),2));T=sorted(combinations(range(8),3),key=lambda t:(t[2],t[0]));Q=list(combinations(range(8),4));sub=lambda a,b:(a[0]-b[0],a[1]-b[1]);cr=lambda a,b:a[0]*b[1]-a[1]*b[0]

def traces(P,rho):
 # Independent physical center parameterization. n is Q-orthogonal to chord d,
 # so c=(a+b)/2+t*n gives exact equal power for a,b.
 B0={};checks=0;slacks=[]
 for i,j in E:
    a,b=P[i],P[j];d=sub(b,a);n=(-rho*d[1],d[0]);m=tuple((x+y)/2 for x,y in zip(a,b));qm=lambda u,v:u[0]*v[0]+rho*u[1]*v[1];assert qm(d,n)==0 and n!=(0,0)
    lower=[];upper=[]
    for k,p in enumerate(P):
       if k in (i,j):continue
       h=2*qm(sub(p,a),n);g=qm(sub(p,a),sub(p,b));assert h!=0
       (upper if h>0 else lower).append(g/h)
    lo=max(lower,default=None);hi=min(upper,default=None)
    if lo is not None and hi is not None and lo>=hi:continue
    t=(lo+hi)/2 if lo is not None and hi is not None else lo+1 if lo is not None else hi-1 if hi is not None else F(0);center=(m[0]+t*n[0],m[1]+t*n[1]);power=lambda p:qm(sub(p,center),sub(p,center));R=power(a);assert R==power(b)>0
    ds=[power(p)-R for k,p in enumerate(P) if k not in(i,j)];assert all(x>0 for x in ds);checks+=len(ds);slacks.extend(ds)
    # A rational radius-square expansion gives strict interior for exactly the chosen pair.
    R0=R+min(ds)/2;assert all((power(p)<R0)==(k in(i,j)) for k,p in enumerate(P));B0[i,j]=(center,R0)
 return B0,checks,min(slacks)


def stock_p(P):return [P[i][0]for i in XFREE]+[P[i][1]for i in YFREE]
def physical_wall_values(P):
 x=stock_p(P);B=make_wall_banks(x);ratio={}
 for e,f in combinations(E,2):
  if set(e)&set(f):continue
  a,b=[P[i]for i in e];c,d=[P[i]for i in f];u=sub(b,a);v=sub(d,c);D=cr(u,v)
  if not D:continue
  t=cr(sub(c,a),v)/D;s=cr(sub(c,a),u)/D
  if not(0<t<1 and 0<s<1):continue
  a0=t*(1-t)*u[0]**2;b0=t*(1-t)*u[1]**2;c0=s*(1-s)*v[0]**2;h0=s*(1-s)*v[1]**2
  assert (a0-c0)*(b0-h0)<0
  rr=(c0-a0)/(b0-h0);q=tuple(sorted(e+f));assert rr>0 and q not in ratio and q in B
  assert rr==ev(B[q][0][0],x)/ev(B[q][1][0],x)
  ratio[q]=rr
 assert set(ratio)==set(B)and len(ratio)==30
 return ratio
def verify_physical(STOCK,PK,NEW):
 old=[tuple(map(F,p))for p in STOCK['P']];p=list(map(F,PK['center']))[:12];P=[(F(ev(X[i],p)),F(ev(Y[i],p)))for i in range(8)]
 assert P==[tuple(map(F,x))for x in NEW['P']]
 E0=physical_wall_values(old);E1=physical_wall_values(P);assert set(E0)==set(E1)
 l0,h0=F(STOCK['rho_low']),F(STOCK['rho_high']);lo,hi=F(NEW['rho_low']),F(NEW['rho_high']);assert l0<min(E0.values())<=max(E0.values())<h0
 ep=F(1,10**40);assert lo==min(E1.values())*(1-ep) and hi==max(E1.values())*(1+ep)
 up=F(NEW['claimed_upper']);assert hi/lo<up*up
 A0,c0,_=traces(old,l0);B0,d0,_=traces(old,h0);A,c,_=traces(P,lo);B,d,_=traces(P,hi)
 assert set(A0)==set(A)and set(B0)==set(B)and len(set(A)|set(B))==28
 assert NEW['counts']==[len(A),len(B),len(set(A)|set(B)),c+d,len(E1)]
 print('PHYSICAL UPPER MATCH',len(A),len(B),'union',len(set(A)|set(B)),'strict outsider powers',c+d,'exact crossing thresholds',len(E1),'g upper',str(up),flush=True)


def boundary_witness(PK,STOCK):
 x=list(map(F,PK['center'][:11]));p=list(x[:7])+[x[6]]+list(x[7:]);ep=F(1,10**14);p[6]-=ep;p[7]+=ep
 P=[(F(ev(X[i],p)),F(ev(Y[i],p)))for i in range(8)];old=[tuple(map(F,p))for p in STOCK['P']]
 assert tuple(sorted(range(8),key=lambda i:P[i][0]))==(2,4,6,3,5,7,0,1)
 assert tuple(sorted(range(8),key=lambda i:P[i][1]))==tuple(range(8))
 E=physical_wall_values(P);E0=physical_wall_values(old);assert set(E)==set(E0)
 d=F(1,10**20);lo=min(E.values())*(1-d);hi=max(E.values())*(1+d);G=F('39.893650')
 assert hi/lo<G*G
 A,c,_=traces(P,lo);B,f,_=traces(P,hi);A0,_,_=traces(old,F(STOCK['rho_low']));B0,_,_=traces(old,F(STOCK['rho_high']))
 assert set(A)==set(A0) and set(B)==set(B0) and len(set(A)|set(B))==28
 Q={'class':4,'origin':117,'P':[[str(t)for t in p]for p in P],'rho_low':str(lo),'rho_high':str(hi),'claimed_upper':str(G),'perturbation':str(ep),'counts':[len(A),len(B),len(set(A)|set(B)),c+f,len(E)]}
 print('BOUNDARY WITNESS MATCH',Q['counts'],'upper',str(G),flush=True)
 print('BOUNDARY WITNESS PACKET',json.dumps(Q,separators=(',',':')),flush=True)
 return Q
