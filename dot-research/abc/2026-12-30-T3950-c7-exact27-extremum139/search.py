import numpy as np, scipy.optimize as so, json,sys,itertools,math
from fractions import Fraction as F
from scipy import sparse
from pathlib import Path
S=json.loads(sys.argv[1]) if len(sys.argv)>1 else json.loads(Path(__file__).with_name('seed.json').read_text());rng=np.random.default_rng(9071)
def cheb(C):
 P=np.zeros_like(C);P[:,0]=C[:,0]+C[:,2]/2;P[:,1]=C[:,1]+3*C[:,3]/4;P[:,2]=C[:,2]/2;P[:,3]=C[:,3]/4;return P
def mono(P):
 C=np.zeros_like(P);C[:,0]=P[:,0]-P[:,2];C[:,1]=P[:,1]-3*P[:,3];C[:,2]=2*P[:,2];C[:,3]=4*P[:,3];return C
def basis(t):return np.column_stack([np.ones(len(t)),t,2*t*t-1,4*t**3-3*t])
def deriv(t):return np.column_stack([np.zeros(len(t)),np.ones(len(t)),4*t,12*t*t-3])
def exact(full,w,t,P,ed,don,ti,delta):
 C=mono(P);x=t[ti]
 for bits in [10,12,15,17]:
  D=10**bits;T=[F(int(round(u*D)),D) for u in t];Q=[[F(int(round(x*D)),D) for x in p] for p in C]
  if any(a>=b for a,b in zip(T,T[1:])):continue
  x=T[ti];d=F(int(round(delta*D)),D)
  if d<=0:continue
  R=[-x**3,3*x*x,-3*x,F(1)];Q[ed]=[Q[don][k]-d*R[k] for k in range(4)]
  def val(q,t):return sum(q[k]*t**k for k in range(4))
  mg=None;ok=True
  for i,(c,u) in enumerate(zip(w,T)):
   j=ord(c)-65
   for k,q in enumerate(Q):
    if k==j or i==ti and k==don:continue
    g=val(Q[j],u)-val(q,u)
    if g<=0:ok=False;break
    mg=g if mg is None else min(mg,g)
   if not ok:break
  if not ok:continue
  for j in range(35):
   e=min(x-T[ti-1],T[ti+1]-x)/4/(2**j);r=[x-e,x,x+e];M=[-math.prod(r),r[0]*r[1]+r[0]*r[2]+r[1]*r[2],-sum(r),F(1)]
   PP=[q[:] for q in Q];PP[ed]=[Q[don][k]-d*M[k] for k in range(4)]
   TT=T[:ti]+[x-2*e,x-e/2,x+e/2,x+2*e]+T[ti+1:]
   DD=math.lcm(*(u.denominator for u in TT),*(v.denominator for q in PP for v in q));tt=[int(u*DD) for u in TT];cc=[[int(v*DD) for v in q] for q in PP]
   def ev(q,u):return sum(q[k]*u**k*DD**(3-k) for k in range(4))
   gap=min(ev(cc[ord(c)-65],u)-ev(q,u) for c,u in zip(full,tt) for k,q in enumerate(cc) if k!=ord(c)-65)
   if gap>0:return dict(word=full,D=str(DD),times=[str(u) for u in tt],coeff=[[str(v) for v in q] for q in cc],min_gap=str(gap),construction=dict(triple_time=str(x),split_radius=str(e),forcepair=chr(ed+65)+chr(don+65),collapsed_min_gap=str(mg)))
 return None
def solve(full,t0,C0,pair,mode=0):
 ed,don=[ord(c)-65 for c in pair];ti=full.index(pair*2);w=full[:ti]+pair[0]+full[ti+4:];t=np.r_[t0[:ti],t0[ti:ti+4].mean(),t0[ti+4:]]
 x=t[ti];delta=C0[don,3]-C0[ed,3];assert delta>0
 n=len(C0);L=len(t);m=4*n+L+1;P=cheb(C0)
 # At all times evaluate E exactly by U-delta(t-t0)^3.
 own=[];other=[];ks=[];sc=[]
 for a,b in itertools.combinations(range(n),2):
  if {a,b}=={ed,don}:continue
  g=[]
  for k,c in enumerate(w):
   if ord(c)-65 not in (a,b):continue
   if g and w[g[-1][-1]]==c:g[-1].append(k)
   else:g.append([k])
  if not g:continue
  roots=np.array([(t[g[i][-1]]+t[g[i+1][0]])/2 for i in range(len(g)-1)])
  da=max(abs(C0[a,3]-C0[b,3]),1e-5)
  for G in g:
   for k in G:
    j=ord(w[k])-65;h=b if j==a else a
    own.append(j);other.append(h);ks.append(k);p=np.prod(np.maximum(np.abs(t[k]-roots),1e-5))
    sc.append(1/max(da*np.sqrt(p),1e-8) if mode==0 else 1/max(da,1e-5) if mode==1 else 1.)
 own=np.array(own);other=np.array(other);ks=np.array(ks);S=np.array(sc);N=len(ks)
 a=np.where(own==ed,don,own);b=np.where(other==ed,don,other);es=(own==ed).astype(float)-(other==ed).astype(float)
 # Include tie-point E versus all outsiders; since E=U, sufficient.
 cs=.025;ts=.05;ds=.025
 rows=np.tile(np.arange(N),11);cols=np.concatenate([4*a+k for k in range(4)]+[4*b+k for k in range(4)]+[4*n+ks,np.full(N,4*n+ti),np.full(N,m-1)])
 Trows=np.r_[np.arange(L-1),np.arange(L-1)];Tcols=np.r_[4*n+np.arange(L-1),4*n+np.arange(1,L)]
 AT=sparse.coo_matrix((np.r_[np.full(L-1,ts),np.full(L-1,-ts)],(Trows,Tcols)),shape=(L-1,m)).tocsr()
 mindiff=.05*np.diff(t);first=ord(w[0])-65;last=ord(w[-1])-65
 def gap(P,t,delta):
  B=basis(t);s=t[ks]-t[ti];return S*(np.sum((P[a]-P[b])*B[ks],axis=1)-es*delta*s**3)
 trust=1.;best=-float(np.min(gap(P,t,delta)));bestdata=(P.copy(),t.copy(),delta)
 for j in range(450):
  B=basis(t);D=deriv(t);s=t[ks]-t[ti];G=gap(P,t,delta);der=S*(np.sum((P[a]-P[b])*D[ks],axis=1)-es*3*delta*s*s);dx=S*es*3*delta*s*s;dd=-S*es*s**3
  val=np.concatenate([-cs*S*B[ks,k] for k in range(4)]+[cs*S*B[ks,k] for k in range(4)]+[-ts*der,-ts*dx,-ds*dd])
  A=sparse.coo_matrix((val,(rows,cols)),shape=(N,m)).tocsr();A1=sparse.hstack([A,np.ones((N,1))]);A2=sparse.hstack([AT,np.zeros((L-1,1))])
  bnd=[(-trust,trust)]*m
  for k in range(4):bnd[4*first+k]=(0,0);bnd[4*ed+k]=(0,0)
  bnd[4*last+3]=(0,0);bnd[4*n]=(0,0);bnd[4*n+L-1]=(0,0);bnd[-1]=(max(-trust,-.5*delta/ds),trust)
  res=so.linprog(np.r_[np.zeros(m),-1.],A_ub=sparse.vstack([A1,A2]),b_ub=np.r_[G,np.diff(t)-mindiff],bounds=bnd+[(None,None)],method='highs-ds',options=dict(dual_feasibility_tolerance=1e-10,primal_feasibility_tolerance=1e-10,time_limit=8))
  if not res.success:trust*=.5;continue
  v=res.x[:m];PP=P+cs*v[:4*n].reshape(n,4);tt=t+ts*v[4*n:4*n+L];d=delta+ds*v[-1];ng=gap(PP,tt,d);loss=-float(np.min(ng))
  if loss>=-float(np.min(G))-1e-13:
   for h in [.5,.25,.125,.0625,.03125,.015625]:
    pp=P+cs*h*v[:4*n].reshape(n,4);u=t+ts*h*v[4*n:4*n+L];dd0=delta+ds*h*v[-1];gg=gap(pp,u,dd0);ll=-float(np.min(gg))
    if ll<loss:PP,tt,d,ng,loss=pp,u,dd0,gg,ll
  if loss<-float(np.min(G))-1e-13:
   P,t,delta=PP,tt,d;trust=min(2.,trust*1.15)
   if np.min(ng)>0:
    got=exact(full,w,t,P,ed,don,ti,delta)
    if got:return got,loss
   if loss<best:
    best=loss;bestdata=(P.copy(),t.copy(),delta)
    if j%10==0 or loss<1e-4:print(json.dumps(dict(stage='improve',mode=mode,j=j,loss=loss,min=float(np.min(ng)),violations=int(np.sum(ng<=0)),trust=trust,delta=delta)),flush=True)
  else:
   trust*=.3
   if trust<1e-8:break
  if j%25==24:trust=max(trust,1e-4)
 return None,best
for i,d in enumerate(S):
 full=d['word'];t=np.array(d['t']);C=np.array(d['C']);a=(t[-1]-t[0])/2;b=(t[-1]+t[0])/2
 rr=[np.polynomial.Polynomial(q)(np.polynomial.Polynomial([b,a])).coef for q in C];C=np.array([np.pad(q,(0,4-len(q))) for q in rr]);t=(t-b)/a
 for mode in [0,1,2]:
  print(json.dumps(dict(i=i,stage='start',mode=mode)),flush=True)
  got,b=solve(full,t,C,'EU',mode)
  print(json.dumps(dict(i=i,stage='end',mode=mode,best=b,found=bool(got))),flush=True)
  if got:print(json.dumps(dict(i=i,stage='witness',**got)),flush=True);break
