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

def scaled_shift(P,c,D):
 out={}
 for t,a in P.items():
  q={():a*D**(4-len(t))}
  for i in t:q=pmul(q,{():c[i],(i,):1})
  out=padd(out,q)
 return out

def verify_box(PK,STOCK):
 D=int(PK['scale']);ci=list(map(int,PK['center_integer']));W=list(map(int,PK['weights']));r=F(PK['radius']);G=F(PK['G'])
 assert D>0 and len(ci)==12 and len(W)==16 and min(W)>0 and r>0 and G==F(199,5)
 p=[F(x,D)for x in ci];old=[[F(t)for t in x]for x in STOCK['P']];p0=[old[i][0]for i in XFREE]+[old[i][1]for i in YFREE];bank=make_wall_banks(p0)
 S={q:tuple(scaled_shift(a[0],ci,D)for a in ab)for q,ab in bank.items()if q in ACTIVE};P={};k=0
 for h in ACTIVE_HIGH:
  for l in ACTIVE_LOW:
   Ah,Bh=S[h];Al,Bl=S[l];P=padd(P,pscale(pmul(Ah,Bl),G.denominator**2*W[k]));P=padd(P,pscale(pmul(Bh,Al),-G.numerator**2*W[k]));k+=1
 assert len(P)==PK['term_count']==21495 and P[()]>0
 # For even monomials with positive coefficient the contribution is nonnegative.
 # Every other nonconstant term is bounded below by minus its absolute coefficient times the radius power.
 U=D*r;s=defaultdict(int)
 for t,a in P.items():
  if not t or(a>0 and all(t.count(i)%2==0 for i in set(t))):continue
  s[len(t)]+=abs(a)
 err=sum(v*U**d for d,v in s.items());assert err<P[()]
 print('POLY BOX MATCH',len(P),'G',str(G),'radius',r,'negative ratio upper',str(err/P[()]),'display',float(err/P[()]),flush=True)
 return err/P[()]

if __name__=='__main__':
 import sys,hashlib
 from pathlib import Path
 if not __debug__:raise RuntimeError('assertions required')
 p=Path(sys.argv[1]);M=json.loads(p.read_bytes());assert M['format']=='C4 class4 order123 local polynomial G39.8 box v1'
 def read(r):
  assert Path(r['file']).name==r['file'];b=(p.parent/r['file']).read_bytes();assert len(b)==r['bytes'] and hashlib.sha256(b).hexdigest()==r['sha256'];return json.loads(b)
 verify_box(read(M['packet']),read(M['stock']))
