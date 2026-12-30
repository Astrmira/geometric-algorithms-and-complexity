from fractions import Fraction as F
from itertools import product
from math import ceil
def sgn(x):return (x>0)-(x<0)
def ceilr(x):return -((-x).numerator//(-x).denominator)
def runs(W):return int(bool(W[0]))+sum(a==0 and b==1 for a,b in zip(W,W[1:]))
def rising(W,H,l,r,delta):
 N=len(W);t0=l+(r-l)/4;ts=[t0+i*delta for i in range(N)]
 P=[(l,F(H)),((l+ts[0])/2,F(H)+F(3,4))]
 P += [(t,F(H+3 if bit else H+1)+F(i,8*N)) for i,(t,bit) in enumerate(zip(ts,W))]
 if not W[-1]:P.append(((ts[-1]+r)/2,F(H)+F(3,2)))
 P.append((r,F(H+4)));return P,ts
def patch(W,H,l,r,delta,typ):
 N=len(W);t0=l+(r-l)/4;ts=[t0+i*delta for i in range(N)]
 if typ=='up':return rising(W,H,l,r,delta)
 if typ=='down':
  P,ss=rising(tuple(reversed(W)),H,l,r,delta)
  # Reflection moves the sample block toward the later part of this patch. Return the true coordinates.
  return [(l+r-x,y) for x,y in reversed(P)],[l+r-x for x in reversed(ss)]
 high=F(H+4) if typ=='low_special' else F(H)
 return [(l,high)]+[(t,F(H+3 if bit else H+1)) for t,bit in zip(ts,W)]+[(r,high)],ts
def cdf(u):assert -1<=u<=1;return F(15,16)*(u-F(2,3)*u**3+u**5/5+F(8,15))
def G(t):return t^(t>>1)
def rotatebits(x,s,k):
 s%=k;return ((x<<s)|(x>>(k-s)))&((1<<k)-1) if s else x
def split(d):
 ell=min(d//2,(d*d-1).bit_length());return ell,d-ell
def path(d):
 ell,k=split(d);B=1<<ell;out=[];offset=0
 for b in range(B):
  for t in range(1<<k):out.append((G(b)<<k)|(offset^rotatebits(G(t),b,k)))
  offset^=rotatebits(G((1<<k)-1),b,k)
 return out
def count_formula(d):
 ell,k=split(d);B=1<<ell;t,r=divmod(B,k);weights=[1<<(k-j-1) for j in range(k)]
 return [t*((1<<k)-1)+sum(weights[(h-j)%k] for j in range(r)) for h in range(k)]+[1<<(ell-j-1) for j in range(ell)]
count=0
for d in range(3,17):
 A=path(d);T=1<<d;assert len(A)==T and len(set(A))==T and all((a^b).bit_count()==1 for a,b in zip(A,A[1:]))
 f=[sum(bool((a^b)>>i&1) for a,b in zip(A,A[1:])) for i in range(d)]
 assert f==count_formula(d) and sum(f)==T-1;count+=T
 print('actual Hamilton d',d,'words',T,'flip max',max(f),'exact formula equality PASS',flush=True)
for d in (32,64,128,256,512,1024):
 ell,k=split(d);B=1<<ell;assert B>=d*d and B<2*d*d and k*2>=d
 f=count_formula(d);assert sum(f)==(1<<d)-1
 assert max(f)<=max(B,F(1<<d,k)*(1+F(k,B)))
 ratio=F(d*(max(f)//2+2),1<<(d-1))
 print('large exact count d',d,'control bits',ell,'certified budget/necessary',float(ratio),flush=True)
def actual(d):
 A=path(d);T=len(A);runs=[int(bool(A[0]>>j&1))+sum(not bool(x>>j&1) and bool(y>>j&1) for x,y in zip(A,A[1:])) for j in range(d)];b=max(runs)
 # Actual distinct planar angular sample patches along the rising arc.
 delta=F(1,10*(d+1)*T);nodes=[(F(0),F(0))];tests=[];C=[]
 for j in range(d):
  H=1+5*j;l=F(j+1,2*(d+1));r=l+F(1,3*(d+1));x0=l+F(1,20*(d+1));ts=[x0+t*delta for t in range(T)]
  assert nodes[-1][0]<l<x0 and ts[-1]<r
  P=[(l,F(H)),((l+x0)/2,F(H)+F(3,4))]
  for t,x in enumerate(ts):
   want=bool(A[t]>>j&1);v=F(H+3 if want else H+1)+F(t,8*T);P.append((x,v))
   # actual label direction φ=x0 and actual rotation θ_t=−tδ; exact turns.
   assert x0-(-t*delta)==x
   tests.append((len(nodes)+len(P)-1,H+2,want,j,t))
  P.append(((ts[-1]+r)/2,F(H)+F(3,2)));P.append((r,F(H+4)))
  S=[sgn(v-u) for (x,u),(y,v) in zip(P,P[1:])];assert all(S)
  for i,(x,y) in enumerate(zip(S,S[1:])):
   if x!=y:C.append((len(nodes)+i+1,H))
  assert sum(a!=c for a,c in zip(S,S[1:]))==2*runs[j]
  nodes.extend(P)
 M=F(1+5*(d-1)+5);nodes.append((F(9,10),M));P=nodes+[(F(1),F(0))]
 C.extend([(0,None),(len(nodes)-1,None)])
 slopes=[(v-u)/(y-x) for (x,u),(y,v) in zip(P,P[1:])]
 assert all(slopes) and len(C)==sum(x*y<0 for x,y in zip(slopes,slopes[1:]+slopes[:1]))
 L=max(map(abs,slopes));sep=min(y-x for (x,_),(y,_) in zip(P,P[1:]));r=min(sep/5,1/(64*L));assert 4*r<sep and L*r<=F(1,64)
 V=[y+(slopes[i]-slopes[i-1])*5*r/32 for i,(x,y) in enumerate(nodes)]
 assert all(abs(v-y)<=L*r for v,(x,y) in zip(V,nodes))
 code=[0]*T
 for i,H,want,j,t in tests:
  assert (V[i]-F(1,8)>H if want else V[i]+F(1,8)<H)
  if want:code[t]|=1<<j
 assert code==A and len(set(code))==T
 # Independent grouped exact circular activation of all PL levels.
 groups={};VV=[y for x,y in nodes];NN=len(VV)
 for i,v in enumerate(VV):groups.setdefault(v,[]).append(i)
 live=[False]*NN;count=0;border=0;maxc=0
 for height,ds in sorted(groups.items(),reverse=True):
  before=1 if count==NN else border
  for i in ds:
   border+=int(not live[(i-1)%NN])-int(live[(i+1)%NN]);live[i]=True;count+=1
  after=1 if count==NN else border
  assert 0<=before<=b+1 and 0<=after<=b+1;maxc=max(maxc,before,after)
 assert count==NN and border==0 and maxc==b+1
 # Actual unique simple kernel-smoothed derivative root brackets.
 g1=min(map(abs,slopes));g2=None
 for i,H in C:
  p,q=slopes[i-1],slopes[i];assert p*q<0
  def dv(u):return p+(q-p)*cdf(u)
  e=F(1,2)
  while sgn(dv(-1+e))!=sgn(p):e/=2
  u=-1+e;e=F(1,2)
  while sgn(dv(1-e))!=sgn(q):e/=2
  v=1-e;assert u<v and dv(u)*dv(v)<0
  g1=min(g1,abs(dv(u)),abs(dv(v)));t=abs(q-p)*F(15,16)/r*min((1-u*u)**2,(1-v*v)**2);g2=t if g2 is None else min(g2,t)
  if H is not None:assert H-F(1,8)<nodes[i][1]-2*L*r and nodes[i][1]+2*L*r<H+4+F(1,8)
 tol=min(F(1,16),g1/4,g2/4);MM=max(M,L,2*L/r,1);KK=max(L,2*L/r,8*L/(r*r),1)
 aa=min(F(1,4),tol/(4*KK));n=ceilr(2*MM/(tol*aa*aa))+1;assert KK*aa+MM/(2*n*aa*aa)<tol/2
 print('actual direct circle d',d,'rotations',T,'physical strict signs',len(tests),'true PL level checks',2*len(groups),'Morse brackets',len(C),'Fejer degree bits',n.bit_length(),'component budget',b+1,'PASS',flush=True)
 return len(tests),2*len(groups),len(C)
tot=lev=crit=0
for d in (4,6,8,9,10):
 a,b,c=actual(d);tot+=a;lev+=b;crit+=c
print('DIRECT CIRCULAR physical code banks 5 strict membership certificates',tot,'real level comparisons',lev,'exact simple critical brackets',crit,'PASS')
