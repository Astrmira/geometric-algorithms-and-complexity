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


# The new coordinates are x-free6, mean y12, y3..6, and u=(y2-y1)/2.
X=[]
for i in range(8):X.append({():0}if i==2 else {():1}if i==1 else {(XFREE.index(i),):1})
Y=[{():0},{(6,):1,(11,):-1},{(6,):1,(11,):1},{(7,):1},{(8,):1},{(9,):1},{(10,):1},{():1}]
def zold(P):
 return [P[i][0]for i in XFREE]+[(P[1][1]+P[2][1])/2]+[P[i][1]for i in range(3,7)]+[(P[2][1]-P[1][1])/2]
def scaled_shift(P,c,D):
 out={}
 for t,a in P.items():
  q={():a*D**(4-len(t))}
  for i in t:q=pmul(q,{():c[i],(i,):1})
  out=padd(out,q)
 return out

def verify_halfbox(PK,STOCK):
 D=int(PK['scale']);ci=list(map(int,PK['center_integer']));W=list(map(int,PK['weights']));R=F(PK['radius']);G=F(PK['threshold']);assert D>0 and len(ci)==12 and ci[-1]==0 and len(W)==16 and min(W)>0 and R>0 and G==F(19901,500)
 P0=[[F(t)for t in p]for p in STOCK['P']];bank=make_wall_banks(zold(P0));S={q:tuple(scaled_shift(a[0],ci,D)for a in ab)for q,ab in bank.items()if q in ACTIVE};P={};k=0
 for h in ACTIVE_HIGH:
  for l in ACTIVE_LOW:
   Ah,Bh=S[h];Al,Bl=S[l];P=padd(P,pscale(pmul(Ah,Bl),G.denominator**2*W[k]));P=padd(P,pscale(pmul(Bh,Al),-G.numerator**2*W[k]));k+=1
 assert len(P)==PK['term_count'] and P[()]>0 and P.get((11,),0)>0
 by=defaultdict(int)
 for t,a in P.items():
  if not t or (a>0 and all(t.count(i)%2==0 for i in set(t)if i!=11)):continue
  by[len(t)]+=abs(a)
 er=sum(v*(D*R)**d for d,v in by.items());assert er<P[()] and er/P[()]==F(PK['ratio'])
 print('BOUNDARY HALFBOX EXACT MATCH',len(P),'threshold',str(G),'radius',str(R),'negative ratio',str(er/P[()]),'display',float(er/P[()]),flush=True)
 M=F(P[()]-er,D**8);delta=min(F(1,2),M/(2*G.denominator**2*(2*G+1)*576*sum(W)));assert delta>0
 print('HALFBOX UNIFORM GAP DELTA',str(delta),flush=True)
 return er/P[()],delta
