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

def log_bounds_ratio(x,N=48):
 x=F(x);assert x>0
 a=x.numerator;b=x.denominator;k=a.bit_length()-b.bit_length()
 y=x/F(2)**k
 while y<1:k-=1;y*=2
 while y>=2:k+=1;y/=2
 def atanh(v):
  r=(v-1)/(v+1);s=F(0);p=r
  for j in range(N):s+=2*p/(2*j+1);p*=r*r
  return s,s+2*p/((2*N+1)*(1-r*r))
 l,h=atanh(y);a,b=atanh(F(2));l+=k*(a if k>=0 else b);h+=k*(b if k>=0 else a);M=10**30
 return F(l.numerator*M//l.denominator,M),F(-((-h.numerator*M)//h.denominator),M)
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
def check_packet(P):
 p=[F(int(v),int(P['center_scale']))for v in P['center_integer']];w=list(map(int,P['weights_integer']));assert len(w)==8 and min(w)>0;w=[F(a,sum(w[:4]if i<4 else w[4:]))for i,a in enumerate(w)];assert sum(w[:4])==sum(w[4:])==1
 B=make_wall_banks(p);G=F(P['threshold']);target=2*log_bounds_ratio(G)[1]
 for rec in P['transforms']:
  L=[[F(int(x),int(P['matrix_scale']))for x in row]for row in rec['matrix']];assert len(L)==N and all(len(r)==N for r in L);I=inverse(L)
  assert all(sum(L[i][k]*I[k][j]for k in range(N))==F(i==j)for i in range(N)for j in range(N));R=F(rec['radius']);assert R>0
  H=[{}for _ in range(5)];C0=F(0);E=F(0);u_max=F(0)
  for k,q in enumerate(ACTIVE):
   for i,form in enumerate(B[q]):
    D=shift_exact(form[0],L,p);v=D.pop(());assert v>0;D=pscale(D,1/v);d=[{}]+[{t:a for t,a in D.items()if len(t)==j}for j in range(1,5)];assert sum(len(x)for x in d)==len(D)
    sg=w[k]*(1 if k>=4 else -1)*(1 if i==0 else -1);a,b,c,e=d[1:];aa=pmul(a,a);aaa=pmul(aa,a)
    l=[{},a,padd(b,pscale(aa,F(-1,2))),padd(padd(c,pmul(a,b),-1),pscale(aaa,F(1,3))),padd(padd(padd(padd(e,pmul(a,c),-1),pscale(pmul(b,b),F(-1,2))),pmul(aa,b)),pscale(pmul(aa,aa),F(-1,4)))]
    for j in range(1,5):H[j]=padd(H[j],pscale(l[j],sg))
    lo,hi=log_bounds_ratio(v);C0+=sg*(lo if sg>0 else hi)
    a=[F(0)]+[sum(abs(v)for v in d[j].values())*R**j for j in range(1,5)];u=sum(a);assert u<1;u_max=max(u_max,u)
    z=[F(1)]
    for k0 in range(1,5):
     z=conv(z,a);E+=abs(sg)*sum(z[5:])/k0
    E+=abs(sg)*u**5/(5*(1-u))
  C=[sum(abs(v)for v in Q.values())for Q in H]
  diag=min(H[2].get((i,i),F(0))-F(1,2)*sum(abs(H[2].get(tuple(sorted((i,j))),F(0)))for j in range(N)if i!=j)for i in range(N));assert diag>0
  LR=C[3]*R+C[4]*R**2;loss=C[1]*R+E+max(F(0),LR-diag)*N*R**2;gap=C0-target;assert gap>loss
  print('TAYLOR ELLIPSOID EXACT',rec['name'],'radius',str(R),'margin',float(gap),'loss',float(loss),'positive remainder',float(gap-loss),'quad',float(diag),'max normalized determinant perturb',float(u_max),flush=True)
  lower=gap-loss;den=10**24;L0=F(lower.numerator*den//lower.denominator,den);assert L0>0;print('EXACT BOUND',rec['name'],str(L0),flush=True)

def ellipsoid_inverse_packet(P):
 p=[F(int(v),int(P['center_scale']))for v in P['center_integer']];out=[]
 for rec in P['transforms']:
  L=[[F(int(x),int(P['matrix_scale']))for x in row]for row in rec['matrix']];out.append((rec['name'],F(rec['radius']),inverse(L),p))
 return out
def ellipsoid_include(H,J,XP,YP,prepared):
 # Normalize both independent axes by their full spans, in the T2300 stock gauge.
 X0=(2,4,6,3,5,7,0,1);Y0=(0,2,1,3,4,5,6,7);XY=[]
 for rays,P,base,labels in [(H,tuple(XP),X0,XFREE),(J,tuple(YP),Y0,YFREE)]:
  assert P==base or P==base[::-1];rev=P==base[::-1];V=[]
  for r in rays:
   assert len(r)==7 and all(type(x)==int and x>=0 for x in r)and sum(r)>0
   V.append([F(sum(r[P.index(i):])if rev else sum(r[:P.index(i)]),sum(r))for i in labels])
  assert V;XY.append(V)
 for name,R,I,p in prepared:
  ok=True
  for row in I:
   center=sum(x*y for x,y in zip(row,p));ranges=[]
   for ax,V in enumerate(XY):
    k=6*ax;u=[sum(row[k+j]*v[j]for j in range(6))for v in V];ranges.append((min(u),max(u)))
   lo=ranges[0][0]+ranges[1][0]-center;hi=ranges[0][1]+ranges[1][1]-center
   if lo<-R or hi>R:ok=False;break
  if ok:return name
 return None

if __name__=='__main__':
 import sys
 from pathlib import Path
 f=Path(sys.argv[1])if len(sys.argv)>1 else Path(__file__).with_name('packet.json')
 P=json.loads(f.read_text());check_packet(P)
 # Exact nontrivial cone-inclusion control: central stock and tiny rational coordinate perturbations.
 x0=list(map(int,P['center_integer']));s=int(P['center_scale']);X=[x0[0],s,0,x0[1],x0[2],x0[3],x0[4],x0[5]];Y=[0,x0[6],x0[7],x0[8],x0[9],x0[10],x0[11],s];PX=(1,0,7,5,3,6,4,2);PY=(7,6,5,4,3,1,2,0)
 H=tuple(abs(X[PX[i+1]]-X[PX[i]])for i in range(7));J=tuple(abs(Y[PY[i+1]]-Y[PY[i]])for i in range(7));H1=list(H);H1[0]+=10**8;J1=list(J);J1[2]+=10**8
 assert ellipsoid_include([H,tuple(H1)],[J,tuple(J1)],PX,PY,ellipsoid_inverse_packet(P)) is not None
 bad=(0,0,0,0,0,0,1);assert ellipsoid_include([H,bad],[J],PX,PY,ellipsoid_inverse_packet(P)) is None
 print('ELLIPSOID CONE INCLUSION EXACT MATCH',flush=True)
