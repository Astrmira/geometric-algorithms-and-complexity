import numpy as np, hashlib, json,itertools
from math import comb,factorial,exp
p=.52;q=.48;tt=q/p
f=np.array([0,25/13,25/169,3925/2197]);QQ=np.array([comb(3,j)*p**j*q**(3-j) for j in range(4)]);P=QQ*f
def p_req(r):
 a=p*q;z0=np.array([q*q,a,a,p*p]);z=z0+a*r*np.array([1,-1,-1,1]);H=-p*np.log(p)-q*np.log(q)
 return (H-np.dot(z,np.log(z/z0)))/np.dot(P[1:],np.log(f[1:]/(1+r**3*(f[1:]-1))))
def vf(U):
 m=q*U[...,0,:]+p*U[...,1,:];x=U[...,1,:]/np.maximum(m,1e-100)-1
 Y=[]
 for i,j in itertools.combinations_with_replacement(range(m.shape[-1]),2):
  a=m[...,i]*m[...,j]*(2-(i==j));z=x[...,i]*x[...,j]
  Y.append(np.stack([a*(1-z),a*(1+tt*z)],axis=-1))
 return np.stack(Y,axis=-1)
def Hf(U):
 v=vf(U);return np.sum(np.sqrt(np.maximum(0,v[...,0,:]*v[...,1,:])),axis=-1)
def score(U,L,T=25,R=32):
 V=np.maximum(vf(U),1e-200)
 js=np.clip(np.rint(np.log(V[1]/V[0])*R),-512,512).astype(int)
 a0,a1=min(0,js.min()),max(0,js.max());span=a1-a0
 A=np.zeros((2,T*span+1));P=np.zeros((2,span+1));A[:,T*(-a0)]=np.exp(-L)
 for j,k in enumerate(js):P[:,k-a0]+=V[:,j]
 R=np.ones((2,1))
 for n in range(1,T+1):
  R=np.stack([np.convolve(p,r) for p,r in zip(P,R)])
  a=(T-n)*(-a0);A[:,a:a+R.shape[1]]+=np.exp(-L)*L**n/factorial(n)*R
 xs=np.arange(T*a0,T*a1+1)
 return A,xs,js

def summarize(A,xs,S,M):
 # DP over ~91 boundaries, minimizing single channel affinity.
 L=A.shape[1]
 ix=np.unique(np.array([0,L]+[int(i) for i in np.searchsorted(xs,np.linspace(-9,9,145)*S).clip(1,L-1)]))
 E=np.array([A[:,left:right].sum(1) for left,right in zip(ix[:-1],ix[1:])]).T
 n=len(ix)
 C=np.full((n,n),np.inf)
 for i in range(n-1):
  D=np.cumsum(E[:,i:],axis=1)
  C[i,i+1:]=np.sqrt(D[0]*D[1])
 R=np.full(n,np.inf);R[0]=0;back=[]
 for k in range(M):
  X=R[:,None]+C
  ix0=X.argmin(axis=0);R=X.min(axis=0);back.append(ix0)
 j=n-1;Z=[j]
 for k in reversed(range(M)):j=back[k][j];Z.append(j)
 Z=np.sort(Z);U=np.array([E[:,i:j].sum(1) for i,j in zip(Z,Z[1:])]).T;U[:,0]+=1-U.sum(1)
 return U,xs[ix[Z[1:-1]]]
import sys, itertools
import numpy as np
from math import factorial
from pathlib import Path
import sys
helper=Path(sys.argv[1]).read_text()
exec(helper.split('c=F(149,125)')[0])
raw_lg=lg
@functools.cache
def lg(x):
 D=10**20; j=x*D//1
 if j<1:return raw_lg(x)
 return raw_lg(F(j,D))[0],raw_lg(F(j+1,D))[1]
Hu=-p*lg(p)[0]-q*lg(q)[0]
trip=[]
for v in itertools.combinations_with_replacement(range(4),3):
 i=sum(x//2 for x in v);j=sum(x%2 for x in v)
 if i*j:trip.append((v,i,j,w[i]*F(math.factorial(3),math.prod(math.factorial(v.count(k)) for k in set(v)))))
def moments(r,s):
 z=probabilities(r);A=[F(0)]*4
 for v,i,j,k in trip:A[i]+=k*s[j]*z[v[0]]*z[v[1]]*z[v[2]]
 return [A[i]/P[i] for i in (1,2,3)]

def exp_up(x,N=12):
 return sum(x**j/math.factorial(j) for j in range(N))+x**N/math.factorial(N)/(1-x/(N+1))
def exp_neg_upper(x):
 return 1/sum(x**j/math.factorial(j) for j in range(70))


RR=tuple(map(F,('1.917428','2.156197','1.832801','2.048085','1.817493')))
CC=tuple(map(F,('.416395','1.435305','.291038','.159212','1.649425')))
XY=tuple(map(F,('8.269697','4.314149','1.991954','4.292630','.185995','.351444','.682245','.332295','2.176594','3.946068')))
SS=tuple(map(F,('1.764675','1.599781','1.846795','1.967676','1.202442','1.215500','1.207377','1.174500','1.622212','1.683608')))
IG=[(i,g) for i in (1,2,3) for g in range(4) if i<3 or g>=2]
def lo(x,D=10**18):return F((x*D)//1,D)
def hi(x,D=10**18):return -lo(-x,D)
b={};Jb=[F(0)]*4
for k,((i,g),x,s0) in enumerate(zip(IG,XY,SS)):
 R=RR[k//2];C=CC[k//2]
 T=50
 ph=sum(x**j/(math.factorial(j)*(1+C*R**j)) for j in range(T))
 ph1=sum(x**j/(math.factorial(j)*(1+C*R**(j+1))) for j in range(T))
 er=x**T/math.factorial(T)/(1-x/(T+1))
 v=lo(ph1)/hi(ph+er)
 b[i,g]=lo(1+lg(s0)[0]-s0*hi(ph1+er)/lo(ph),10**11)
 Jb[g]+=lo(x*v-lg(hi(ph+er))[1],10**11)
assert min(b.values())>0 and max(b.values())<1
tripe=[(v,i,j,c*hi(1/sum(sum(b[i,k] for k in v)**a/math.factorial(a) for a in range(20)),10**12)) for v,i,j,c in trip]
def EB(u,v,s,tbl):
 def row(r):
  z=probabilities(r);A=[F(0)]*4
  for V,i,j,c in tbl:A[i]+=c*s[j]*z[V[0]]*z[V[1]]*z[V[2]]
  return [A[i]/P[i] for i in (1,2,3)]
 h=(v-u)/3;lim=[]
 for b0,x,y,b3 in zip(*(row(u+j*h) for j in range(4))):
  X=27*x-8*b0-b3;Y=27*y-b0-8*b3
  lim.append(max(b0,b3,(2*X-Y)/18,(2*Y-X)/18))
 return sum(P[j]*(lg(s[j])[0]-lg(lim[j-1])[1]) for j in (1,2,3))
def run(c,overlap):
 phi=F(0);T=40
 for k,(i,g) in enumerate(IG):
  if g%2:continue
  R=RR[k//2];C=CC[k//2]
  w0=q if g<2 else p
  lam=c*P[i]*(3-i if g<2 else i)/w0
  def tail(N):return lam**N/math.factorial(N)/(1-lam/(N+1))
  G=sum(lam**j/math.factorial(j)*lg(1+C*R**j)[1] for j in range(T))
  G+=lg(1+C)[1]*tail(T)+lg(R)[1]*lam*tail(T-1)
  phi-=w0*exp_neg_upper(lam)*G
 def tile(u,v):
  r=(u+v)/2
  s=[F(0)]+[mult*w[j]/(1+r**3*(w[j]-1)) for j,mult in enumerate([F(127,125),F(973,1000),F(1)],1)]
  low0=c*EB(u,v,s,trip)+I(u)-Hu
  if low0>0:return low0
  K=phi+min(sum(z*h for z,h in zip(probabilities(j),Jb)) for j in (u,v))
  s1=[F(0),F('1.121402'),F('.122261'),F(1)]
  return max(low0,c*EB(u,v,s,tripe)+I(u)-Hu+K,c*EB(u,v,s1,tripe)+I(u)-Hu+K)
 assert c*sum(P[j]*lg(w[j])[0] for j in (1,2,3))>Hu
 n,d,e=certify(F(0),overlap,tile)
 print('LOGIT',c,overlap,n,d,int(e*10**10),flush=True)

from math import isqrt
c=F(14977,10000);r0=F(639,1000);la=3*c
run(c,r0)
p0,q0=p,q
p0,q0=p,q
p,q=float(p),float(q)
c_float=1.4977;r=.639;L=3*c_float;M=40
U=np.array([[1-p*(1-r),p*(1-r)],[1-p-q*r,p+q*r]])
schedule=[]
for j in range(28):
 A,xs,js=score(U,L,R=32)
 U,K=summarize(A,xs,32,M)
 schedule.append((js.tolist(),K.tolist()))
Cfloat=.999*U+.001/M
_,_,js=score(Cfloat,L,R=32)
j_invar=js.tolist()
print('SCHEDULE-LENGTH',sum(len(x)+len(y) for x,y in schedule),'SHA256',hashlib.sha256(json.dumps([schedule,j_invar],separators=(',',':')).encode()).hexdigest(),flush=True)
p,q=p0,q0
Q=10**50;T=25
p,q=p0,q0
Ev=sum(la**k/factorial(k) for k in range(111))
Ei=1/(Ev+la**111/factorial(111)/(1-la/112))
assert 1/(Ei*Ev)-1<1/F(Q)
def Vex(U):
 U=[[F(i,Q) for i in row] for row in U]
 m=[q*a+p*b for a,b in zip(*U)];x=[b/a-1 for a,b in zip(m,U[1])]
 return [[(2-(i==j))*m[i]*m[j]*(1+z*x[i]*x[j]) for i,j in itertools.combinations_with_replacement(range(len(m)),2)] for z in [-1,q/p]]
def Sex(U,js):
 assert max(map(abs,js))<=512
 h=min(0,min(js));k=max(0,max(js));s=k-h
 W=Vex(U);assert len(W[0])==len(js) and all(sum(r)==1 and min(r)>=0 for r in W)
 ret=[]
 for u in range(2):
  P=[0]*(s+1)
  for j,v in zip(js,W[u]):P[j-h]+=Q*v.numerator//v.denominator
  width=48
  assert Q**2<2**(8*width) and sum(P)<=Q
  def pack(X):return int.from_bytes(b''.join(int(x).to_bytes(width,'little') for x in X),'little')
  Kp=pack(P)
  X=np.array([Q],dtype=object)
  A=np.zeros(T*s+1,dtype=object)
  for n in range(T+1):
   wt=Ei*la**n/factorial(n)
   start=-(T-n)*h
   A[start:start+len(X)]+= (X*wt.numerator)//wt.denominator
   if n<T:
    B=(pack(X)*Kp).to_bytes(width*(len(X)+s),'little')
    X=np.array([int.from_bytes(B[i:i+width],'little')//Q for i in range(0,len(B),width)],dtype=object)
  assert sum(A)<=Q
  A[0]+=Q-sum(A)
  ret.append(A.tolist())
 return ret,T*h
def coarse(U,js,cs):
 X,o=Sex(U,js);Y=[]
 for r in X:
  L=[0]+[j-o for j in cs]+[len(r)];Y.append([sum(r[a:b]) for a,b in zip(L,L[1:])])
 return Y
def H(U):
 A,B=Vex(U);Q=10**9
 return sum(F(1+isqrt(Q*Q*(x*y).numerator//(x*y).denominator),Q) for x,y in zip(A,B))
def cmp(Ar,Br):
 def cut(U):
  return sorted([(F(13*b,12*a+13*b),12*a+13*b,13*b) for a,b in zip(*U) if a or b])
 A=cut(Ar);B=cut(Br);lo,hi=B[0][0],B[-1][0]
 X=sorted({lo,hi,*[t for t,_,_ in A if lo<=t<=hi]})
 sa=sum(w for _,w,_ in A);ra=sum(r for _,_,r in A);j=0;ans=F(1)
 for t in X:
  while j<len(A) and A[j][0]<=t:
   sa-=A[j][1];ra-=A[j][2];j+=1
  diff=(ra-t*sa-sum(max(0,r-t*w) for _,w,r in B))/(25*Q)
  ans=min(ans,diff)
 return ans
a=p*(1-r0);b=p+q*r0
U=[[int(Q*i) for i in row] for row in [[1-a,a],[1-b,b]]];delta=F(0)
for d,(j,k) in enumerate(schedule,1):
 U=coarse(U,j,k);assert all(sum(r)==Q and min(r)>0 for r in U)
 delta=2*la*delta+F(10**8,Q)
 print('STAGE',d,float(H(U)),flush=True)
C=[[int((F(999,1000)*i+F(Q,40000))) for i in r[:-1]] for r in U]
for r in C:r.append(Q-sum(r))
assert cmp(U,C)>2*delta
print('REACH',float(cmp(U,C)),float(delta),flush=True)
j=j_invar
W,_=Sex(C,j)
assert cmp(W,C)>F(2*10**8,Q)
print('INVARIANT',len(j),float(cmp(W,C)),flush=True)
assert H(C)<F(53,100)
t=q/p
def roots(x):
 Q=10**10;a=isqrt(Q*Q*x.numerator//x.denominator)
 return F(a,Q),F(a+1,Q)
a,b=roots((1+t)*(1+t**3));B=1-t*t
M=roots(p*q)[1]*(q*(1+t)+p*(b-B)**2/(a+B))
assert M<F(839,1000)
assert 2*F(839,1000)*la/sum((la*F(47,100))**k/factorial(k) for k in range(30))<F(19,20)
print('c=1.4977 typed exact high-basin bootstrap; C SHA256',hashlib.sha256(json.dumps(C,separators=(',',':')).encode()).hexdigest(),flush=True)
