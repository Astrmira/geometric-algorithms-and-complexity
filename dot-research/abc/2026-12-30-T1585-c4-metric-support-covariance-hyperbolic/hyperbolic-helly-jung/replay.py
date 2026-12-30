from fractions import Fraction as F
from itertools import combinations
import random,math

def vdot(a,b):return sum(x*y for x,y in zip(a,b))
def Q(p):x,y=p;assert x*x+y*y<1;return ((1+x,y),(y,1-x))
def qmul(M,v):return (vdot(M[0],v),vdot(M[1],v))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def det(M):return M[0][0]*M[1][1]-M[0][1]*M[1][0]

def feature(P,i,j,k):
 a,b=P[i],P[j];v=(-(b[1]-a[1]),b[0]-a[0]);u=sub(P[k],a);w=sub(P[k],b)
 C=vdot(u,w);X=u[0]*w[0]-u[1]*w[1];Y=u[0]*w[1]+u[1]*w[0];H=2*vdot(v,u)
 return C,X,Y,H

def walls(P,i,j):
 L=[];U=[];D=[]
 for k in range(len(P)):
  if k in (i,j):continue
  C,X,Y,H=feature(P,i,j,k)
  if H==0:D.append((F(C),F(X),F(Y)))
  else:(U if H>0 else L).append((F(C,H),F(X,H),F(Y,H)))
 return D+[tuple(a-b for a,b in zip(u,l)) for u in U for l in L]

def allowed(W,p):x,y=p;return all(c+u*x+v*y>0 for c,u,v in W)

def physical(P,i,j,p):
 M=Q(p);a,b=P[i],P[j];v=(-(b[1]-a[1]),b[0]-a[0]);L=[];U=[]
 for k,q in enumerate(P):
  if k in (i,j):continue
  # Independent quadratic equal-power expansion with metric-center z0.
  qa=qmul(M,a);qq=qmul(M,q);z0=qmul(M,tuple(F(x+y,2) for x,y in zip(a,b)))
  C=vdot(q,qq)-vdot(a,qa)-2*vdot(z0,sub(q,a));H=2*vdot(v,sub(q,a))
  if H==0:
   if C<=0:return False,0
  else:(U if H>0 else L).append(C/H)
 lo=max(L,default=None);hi=min(U,default=None)
 if lo is not None and hi is not None and lo>=hi:return False,0
 t=(lo+hi)/2 if lo is not None and hi is not None else lo+1 if lo is not None else hi-1 if hi is not None else F(0)
 z0=qmul(M,tuple(F(x+y,2) for x,y in zip(a,b)));z=(z0[0]+t*v[0],z0[1]+t*v[1]);D=det(M)
 c=((M[1][1]*z[0]-M[0][1]*z[1])/D,(-M[1][0]*z[0]+M[0][0]*z[1])/D)
 power=lambda q:vdot(sub(q,c),qmul(M,sub(q,c)))
 R=power(a);assert R==power(b) and R>0
 S=[power(q)-R for k,q in enumerate(P) if k not in (i,j)]
 assert all(x>0 for x in S)
 return True,len(S)

rng=random.Random(724);banks=[];pairct=physct=mixct=emptyct=0
for t in range(42):
 n=4+t%5;P=sorted(set((rng.randrange(-8,9),rng.randrange(-8,9)) for _ in range(2*n)))[:n]
 bank=[(F(i,8),F(j,8)) for i,j in [(rng.randrange(-7,8),rng.randrange(-7,8)) for _ in range(28)] if i*i+j*j<64]
 bank=list(dict.fromkeys(bank));banks.extend(bank)
 for i,j in combinations(range(n),2):
    W=walls(P,i,j);goods=[]
    a,b=P[i],P[j];d=sub(b,a)
    blocked=any((q[0]-a[0])*d[1]==(q[1]-a[1])*d[0] and 0<vdot(sub(q,a),d)<vdot(d,d) for k,q in enumerate(P) if k not in (i,j))
    if blocked:emptyct+=1
    for p in bank:
       f=allowed(W,p);g,m=physical(P,i,j,p);assert f==g
       pairct+=1;physct+=m
       if f:assert not blocked;goods.append(p)
    # Convexity is tested in the literal projective coordinate chord.
    for p,q in list(combinations(goods,2))[:20]:
       for a in (F(1,3),F(1,2),F(4,5)):
          x=tuple(a*u+(1-a)*v for u,v in zip(p,q));assert x[0]**2+x[1]**2<1 and allowed(W,x)
          ok,m=physical(P,i,j,x);assert ok;mixct+=1;physct+=m
print('literal pair support comparisons',pairct,'strict physical outsider signs',physct,'convex metric-mix witnesses',mixct,'segment-blocked pairs',emptyct)
metricct=0
for i in range(1000):
 p,q=rng.choice(banks),rng.choice(banks);M,N=Q(p),Q(q);D,E=det(M),det(N)
 trAdj=M[1][1]*N[0][0]+M[0][0]*N[1][1]-2*M[0][1]*N[0][1]
 lor=1-vdot(p,q)
 assert trAdj==2*lor and lor>0
 assert trAdj**2/(4*D*E)==lor*lor/((1-vdot(p,p))*(1-vdot(q,q)))
 assert lor*lor>=D*E;metricct+=1
for rho,rr in [(F(1,100),F(100)),(F(1,3),F(7,3)),(F(1),F(1))]:
 p=((1-rho)/(1+rho),F(0));q=((1-rr)/(1+rr),F(0))
 lhs=(1-vdot(p,q))**2/((1-vdot(p,p))*(1-vdot(q,q)))
 assert lhs==(rho+rr)**2/(4*rho*rr)
for r in map(F,['1/1000','1/10','1/2','9/10','999/1000']):
 # Klein equilateral triple has squared norm r² and pair dot -r²/2.
 cosh_pair=(1+r*r/2)/(1-r*r);sinh_R2=r*r/(1-r*r)
 assert (cosh_pair-1)/2==F(3,4)*sinh_R2
print('exact Lorentz/metric squared identities',metricct,'coaxial',3,'equilateral Jung',5)
