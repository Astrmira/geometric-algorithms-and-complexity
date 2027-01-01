from fractions import Fraction as F
from math import lcm
import json
checks=0
def eq(a,b):global checks;assert a==b,(a,b);checks+=1
def ge(a,b):global checks;assert a>=b,(a,b);checks+=1
def gt(a,b):global checks;assert a>b,(a,b);checks+=1
def E(a):
 i=a.numerator//a.denominator;b=a-i
 return i+(b**3*E(1/b) if b else 0)
def mix(X,Y,w):return [[w*X[i][j]+(1-w)*Y[i][j] for j in range(3)] for i in range(3)]
def setup(n,s,lam,h,P,k,extra=1):
 a0=F(1,n);c=2*a0*(n-1);C0=a0*(1-a0);f=(n-1)*lam
 p=P/k;o=1-s-p;delta=p/k;A=P*(1-h)/s;g0=c*lam*P*A;x0=(1-s)*g0/(c*s)
 dO=2*x0/k**3;dS=(delta-p*h/k-o*dO)/s
 if dS<=0 or p<=0 or o<=0:return None
 cHS=f*p;cHO=(1-f)*p;cSO=s-cHS;cOO=(1-n*s-n*(1-f)*p)/n
 if min(cHS,cHO,cSO,cOO)<=0:return None
 T=extra*lcm((p/(2*k)).denominator,cHS.denominator,cHO.denominator,cSO.denominator,cOO.denominator,s.denominator)
 N=int(delta*T);eq(F(N,T),delta);eq(cHS+cHO+cSO+cOO,a0);eq((n-2)*cHS+(n-1)*(cHO+cSO)+n*cOO,o)
 rs=[a0+h/k,a0+dS,a0+dO];pi=[p,s,o];eq(sum(pi[i]*rs[i] for i in range(3)),a0+delta)
 zS=a0-dS-(n-2)*dO;zO=a0-(n-1)*dO
 return dict(n=n,s=s,lam=lam,h=h,P=P,k=k,p=p,o=o,delta=delta,a0=a0,c=c,C0=C0,f=f,A=A,g0=g0,x0=x0,dO=dO,dS=dS,cHS=cHS,cHO=cHO,cSO=cSO,cOO=cOO,T=T,N=N,rs=rs,pi=pi,zS=zS,zO=zO)
def variant(b,x,split,q=1):
 n=b['n'];s=b['s'];lam=b['lam'];h=b['h'];P=b['P'];k=b['k'];p=b['p'];o=b['o'];delta=b['delta'];a0=b['a0'];dO=b['dO'];dS=b['dS'];cHS=b['cHS'];cHO=b['cHO'];cSO=b['cSO'];cOO=b['cOO'];N=b['N'];rs=b['rs'];pi=b['pi'];zS=b['zS'];zO=b['zO'];f=b['f']
 prim=[(cHS,[zS,a0+dS,(n-2)*(a0+dO)]),(cHO,[zO,F(0),(n-1)*(a0+dO)]),(cSO,[F(0),a0-(n-1)*x,(n-1)*(a0+x)]),(cOO,[F(0),F(0),F(1)])]
 YH=h+k*(f*(dS+(n-2)*dO)+(1-f)*(n-1)*dO)
 YS=cSO*(dS+(n-1)*x)/delta;YO=((n-1)*cSO*(dO-x)+n*cOO*dO)/delta
 if not (0<YH<1 and 0<=YS<=1 and 0<=YO<=1):return None
 eq(YH+YS+YO,1)
 tails=[YH,YS,YO];B=[[q*pi[i] if i==j else F(0) for j in range(3)] for i in range(3)]
 for count,row in prim+[(delta,tails)]:
  eq(sum(row),1);ge(min(row),0)
  for i in range(3):
   for j in range(3):B[i][j]+=count*row[i]*row[j]
 for i in range(3):eq(sum(B[i]),pi[i]*(q+rs[i]))
 EH=f*(zS*zS+(h/k+dS+(n-2)*dO)**2/split)+(1-f)*(zO*zO+(h/k+(n-1)*dO)**2/split)
 ES=(cHS*(a0+dS)**2+cSO*((a0-(n-1)*x)**2+(dS+(n-1)*x)**2/N))/s
 EO=(((n-2)*cHS+(n-1)*cHO)*(a0+dO)**2+(n-1)*cSO*((a0+x)**2+(dO-x)**2/N)+n*cOO*(a0*a0+dO*dO/N))/o
 return dict(e=[EH,ES,EO],B=B,x=x,split=split,tails=tails,prim=prim)
def feasible(b,q=1):
 x0=b['x0'];k=b['k'];V=[]
 for split in [1,2]:
  vv=[variant(b,x0*a/k**3,split,q) for a in [F(1,2),F(3,2)]]
  if None in vv:return None
  D=[v['e'][1]-v['e'][2] for v in vv]
  if not D[0]>0>D[1]:return None
  w=-D[1]/(D[0]-D[1]);gt(w,0);gt(1,w)
  e=[w*vv[0]['e'][i]+(1-w)*vv[1]['e'][i] for i in range(3)];eq(e[1],e[2]);B=mix(vv[0]['B'],vv[1]['B'],w)
  V.append(dict(vv=vv,e=e,B=B,w=w))
 D=[v['e'][0]-v['e'][1] for v in V]
 if not D[0]>0>D[1]:return None
 w=-D[1]/(D[0]-D[1]);gt(w,0);gt(1,w)
 es=[w*V[0]['e'][i]+(1-w)*V[1]['e'][i] for i in range(3)];eq(es[0],es[1]);eq(es[1],es[2]);e=es[0]
 B=mix(V[0]['B'],V[1]['B'],w);pi=b['pi'];rs=b['rs'];mu=q+b['a0']+b['delta'];m=[pi[i]*(q+rs[i]) for i in range(3)]
 C=[[m[i]*m[j]/mu+(q+e)*(pi[i]*(i==j)-pi[i]*pi[j])-B[i][j] for j in range(3)] for i in range(3)]
 for i in range(3):eq(sum(C[i]),0)
 det=C[0][0]*C[1][1]-C[0][1]**2
 if min(C[0][0],C[1][1],det)<=0:return None
 return dict(V=V,w=w,e=e,B=B,C=C,det=det)

from random import Random
stats=dict(banks=0,psd_scores=0,bilinear=0,profile_banks=0,profile_cutoffs=0,finite_tail_controls=0)
for n in range(2,17):
 a0=F(1,n);c=2*a0*(n-1);C0=a0*(1-a0);t=F(1,2*n);s=F(1,3*n);lam=s*(1+t);f=(n-1)*lam
 h=1-(1-t)/(2*n)+F(1,1000*n*n);r=(c*(1+t)*(1-h)+C0*(1-t*t))/2;P=h*h/r
 k=10000*f.denominator*1000
 b=setup(n,s,lam,h,P,k);assert b
 for q in [1,2,10000]:
  rr=feasible(b,q);assert rr
  B=rr['B'];ef=q+rr['e'];pi=b['pi'];rs=b['rs'];m=[pi[i]*(q+rs[i]) for i in range(3)];mu=q+a0+b['delta']
  ds=[r0-a0 for r0 in rs]
  # Physical weighted distinct-column cross and disjoint row-mass products.
  def M(v):return sum(m[i]*v[i] for i in range(3))
  def cross(v):
   R=sum(B[i][j]*v[i]*v[j] for i in range(3) for j in range(3))-ef*sum(pi[i]*v[i]*v[i] for i in range(3))
   ge(R,0);ge(M(v)**2/mu-ef*sum(pi[i]*v[i] for i in range(3))**2,R)
   stats['psd_scores']+=1
   return R
  for cut in [min(ds)/2, min(ds),ds[1],ds[0]/2,ds[0],1]:
   v=[d if d<=cut else F(0) for d in ds];w=[F(d>cut) for d in ds]
   Z=sum(B[i][j]*v[i]*w[j] for i in range(3) for j in range(3));ge(Z,0)
   if M(v) and M(w):
    a,b1=1/M(v),1/M(w)
    left=cross([a*v[i]+b1*w[i] for i in range(3)])
    eq(left,a*a*cross(v)+2*a*b1*Z+b1*b1*cross(w))
    ge(2*M(v)*M(w)/mu,Z)
   else:eq(Z,0)
   dl=sum(pi[i]*ds[i] for i in range(3) if ds[i]<=cut);dh=b['delta']-dl
   ph=sum(pi[i] for i in range(3) if ds[i]>cut)
   ge((q+a0+cut)*dl,M(v));eq(M(w),(q+a0)*ph+dh)
   stats['bilinear']+=1
  stats['banks']+=1
# Arbitrary exact margin-budget laws with disparate low and high type scales.
rng=Random(1881)
for k in [10,100,1000,10000,1000000]:
 delta=F(1,k*k)
 for trial in range(20):
  u=[F(rng.randint(2,8),k), F(1,2),F(1),F(4),F(k),F(k*k)]
  weights=[rng.randint(1,50) for _ in u];w=[F(v,sum(weights)) for v in weights]
  ds=[v/k for v in u];pi=[v*delta/d for v,d in zip(w,ds)]
  ge(1,sum(pi));pi.append(1-sum(pi));ds.append(F(0))
  eq(sum(pi),1);eq(sum(p*d for p,d in zip(pi,ds)),delta)
  for cut in [u[0]/2,u[0],F(1,4),F(1,2),F(1),F(2),F(10),F(k)]:
   t=cut/k;dl=sum(p*d for p,d in zip(pi,ds) if d<=t);ph=sum(p for p,d in zip(pi,ds) if d>t)
   mass=sum(v for v,b in zip(w,u) if b<=cut);inverse=sum(v/b for v,b in zip(w,u) if b>cut)
   eq(dl/delta,mass);eq(ph*k,inverse);ge(1-ph,1-F(1,k)/cut)
   stats['profile_cutoffs']+=1
  stats['profile_banks']+=1
# Exact dyadic toy tails F(u)=u^alpha (alpha=1/2,1,2) via u=2^-2j:
# controls the necessary profile-product decay for alpha>1/2, never sufficiency.
for alpha2 in [1,2,4]:
 for J in [8,16,32]:
  for j in range(1,J):
   u=F(1,2**(2*j));F_u=F(1,2**(alpha2*j));inverse=F(0)
   for k in range(j):
    v0=F(1,2**(2*k));mass=F(1,2**(alpha2*k))-F(1,2**(alpha2*(k+1)))
    inverse+=mass/v0
   if alpha2==1:ge(2,F_u*inverse)
   elif alpha2==2:ge(F(1,j+1),F_u*inverse)
   else:ge(2*F_u,F_u*inverse)
   stats['finite_tail_controls']+=1
print(json.dumps(dict(stats=stats,checks=checks),separators=(',',':')))
