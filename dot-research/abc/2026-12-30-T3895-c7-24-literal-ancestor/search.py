import numpy as np, scipy.optimize as so,json,sys,itertools
from scipy import sparse
from pathlib import Path
S=json.loads(sys.argv[1]) if len(sys.argv)>1 else json.loads(Path(__file__).with_name('seed.json').read_text());rng=np.random.default_rng(9071)
def cheb(C):
 P=np.zeros_like(C);P[:,0]=C[:,0]+C[:,2]/2;P[:,1]=C[:,1]+3*C[:,3]/4;P[:,2]=C[:,2]/2;P[:,3]=C[:,3]/4;return P
def mono(P):
 C=np.zeros_like(P);C[:,0]=P[:,0]-P[:,2];C[:,1]=P[:,1]-3*P[:,3];C[:,2]=2*P[:,2];C[:,3]=4*P[:,3];return C
def basis(t):return np.column_stack([np.ones(len(t)),t,2*t*t-1,4*t**3-3*t])
def deriv(t):return np.column_stack([np.zeros(len(t)),np.ones(len(t)),4*t,12*t*t-3])
def exact(w,t,P):
 C=mono(P);N=len(P);owner=[ord(c)-65 for c in w]
 for b in [10,12,15,17,19]:
  D=10**b;T=[int(round(x*D)) for x in t];Q=[[int(round(x*D)) for x in q] for q in C]
  if len(set(T))!=len(T):continue
  def ev(q,u):return sum(q[k]*u**k*D**(3-k) for k in range(4))
  gap=min(ev(Q[v],T[i])-ev(p,T[i]) for i,v in enumerate(owner) for j,p in enumerate(Q) if j!=v)
  if gap>0:return dict(word=w,D=str(D),times=[str(x) for x in T],coeff=[[str(x) for x in q] for q in Q],min_gap=str(gap))
 return None
def setup(w,t,C,mode):
 n=len(C);L=len(t);os=[];js=[];ks=[];sc=[]
 for a,b in itertools.combinations(range(n),2):
  g=[]
  for k,c in enumerate(w):
   if ord(c)-65 not in (a,b):continue
   if g and w[g[-1][-1]]==c:g[-1].append(k)
   else:g.append([k])
  roots=np.array([(t[g[i][-1]]+t[g[i+1][0]])/2 for i in range(len(g)-1)])
  da=max(abs(C[a,3]-C[b,3]),1e-5)
  for G in g:
   for k in G:
    own=ord(w[k])-65;oth=b if own==a else a
    os.append(own);js.append(oth);ks.append(k)
    p=np.prod(np.maximum(np.abs(t[k]-roots),1e-5))
    if mode==0:wgt=1/max(da*np.sqrt(p),1e-8)
    elif mode==1:wgt=1/max(da,1e-5)
    elif mode==2:wgt=1/max(da*p,1e-8)
    else:wgt=1.
    sc.append(wgt)
 return np.array(os),np.array(js),np.array(ks),np.array(sc)
def solve(w,t0,C0,mode,style):
 n=len(C0);L=len(w);m=4*n+L;P=cheb(C0);t=t0.copy();own,other,ks,S=setup(w,t,C0,mode);N=len(ks)
 # Uniform coordinate scale: perturb each coefficient by common scale;
 # sample-time moves use actual absolute time units. Gauge fixed by
 # first polynomial and last leading coefficient.
 cs=.025;ts=.05
 # Matrix sparse layout: 4 coeff for each of two labels, one time var.
 cols=np.concatenate([4*own+h for h in range(4)]+[4*other+h for h in range(4)]+[4*n+ks]);rows=np.tile(np.arange(N),9)
 Trows=np.r_[np.arange(L-1),np.arange(L-1)];Tcols=np.r_[4*n+np.arange(L-1),4*n+np.arange(1,L)]
 AT=sparse.coo_matrix((np.r_[np.full(L-1,ts),np.full(L-1,-ts)],(Trows,Tcols)),shape=(L-1,m)).tocsr()
 mindiff=.03*np.diff(t0)
 first=ord(w[0])-65;last=ord(w[-1])-65
 def gap(P,t):
  B=basis(t);g=np.sum((P[own]-P[other])*B[ks],axis=1);return g*S
 def loss(g):
  if style==0:return -float(np.min(g))
  return float(np.linalg.norm(np.minimum(g-1e-5,0)))
 trust=1.;best=loss(gap(P,t));bestdata=(P.copy(),t.copy());calls=0
 for j in range(350):
  B=basis(t);D=deriv(t);G=np.sum((P[own]-P[other])*B[ks],axis=1)*S;der=np.sum((P[own]-P[other])*D[ks],axis=1)*S
  val=np.concatenate([-cs*S*B[ks,h] for h in range(4)]+[cs*S*B[ks,h] for h in range(4)]+[-ts*der])
  A=sparse.coo_matrix((val,(rows,cols)),shape=(N,m)).tocsr()
  # Use active subset for hinge LP; retain all positive comparison
  # constraints that can be crossed by this trust-region move.
  bnd=[(-trust,trust)]*m
  for k in range(4):bnd[4*first+k]=(0,0)
  bnd[4*last+3]=(0,0);bnd[4*n]=(0,0);bnd[-1]=(0,0)
  if style==0:
   A1=sparse.hstack([A,np.ones((N,1))]).tocsr();A2=sparse.hstack([AT,np.zeros((L-1,1))]).tocsr()
   res=so.linprog(np.r_[np.zeros(m),-1.],A_ub=sparse.vstack([A1,A2]),b_ub=np.r_[G,np.diff(t)-mindiff],bounds=bnd+[(None,None)],method='highs-ds',options=dict(dual_feasibility_tolerance=1e-10,primal_feasibility_tolerance=1e-10,time_limit=5))
  else:
   # Hinge constraints with individual nonnegative slacks.
   A1=sparse.hstack([A,-sparse.eye(N)]).tocsr();A2=sparse.hstack([AT,sparse.csr_matrix((L-1,N))]).tocsr()
   # Use weight 1 if near/violated, smaller otherwise to reduce jitter.
   res=so.linprog(np.r_[np.zeros(m),np.ones(N)],A_ub=sparse.vstack([A1,A2]),b_ub=np.r_[G-1e-5,np.diff(t)-mindiff],bounds=bnd+[(0,None)]*N,method='highs-ds',options=dict(dual_feasibility_tolerance=1e-10,primal_feasibility_tolerance=1e-10,time_limit=5))
  if not res.success:trust*=.5;continue
  v=res.x[:m];PP=P+cs*v[:4*n].reshape(n,4);tt=t+ts*v[4*n:];ng=gap(PP,tt);l=loss(ng)
  if np.min(ng)>0:
   got=exact(w,tt,PP)
   if got:return got,l,tt,PP
  # accept step if normalized max/hinge improves, or use line search
  # along linear-program increment.
  if l>=loss(G)-1e-13:
   for h in [.5,.25,.125,.0625,.03125,.015625]:
    pp=P+cs*h*v[:4*n].reshape(n,4);u=t+ts*h*v[4*n:];gg=gap(pp,u);ll=loss(gg)
    if ll<l:PP,tt,ng,l=pp,u,gg,ll
  if l<loss(G)-1e-13:
   P,t=PP,tt;trust=min(2.,trust*1.15);calls+=1
   if np.min(ng)>0:
    got=exact(w,t,P)
    if got:return got,l,t,P
    print(json.dumps(dict(stage='positive_debug',min=float(np.min(ng)),mindiff=float(np.min(np.diff(t))),monomax=float(np.max(np.abs(mono(P)))),actual_min=float(np.min(ng/S)),t=t.tolist(),C=mono(P).tolist())),flush=True)
    return None,l,t,P
   if l<best:
    best=l;bestdata=(P.copy(),t.copy())
    if j%10==0 or l<1e-4:print(json.dumps(dict(stage='improve',mode=mode,style=style,j=j,loss=l,min=float(np.min(ng)),violations=int(np.sum(ng<=0)),trust=trust)),flush=True)
  else:
   trust*=.3
   if trust<1e-8:break
  if j%25==24:
   trust=max(trust,1e-4)
 return None,best,bestdata[1],bestdata[0]
for ii,d in enumerate(S):
 w=d['word'];t=np.array(d['t']);C=np.array(d['C']);tt=2*(t-t[0])/(t[-1]-t[0])-1
 # Transform actual monomial scores if normalized time changes.
 a=(t[-1]-t[0])/2;b=(t[-1]+t[0])/2
 rr=[np.polynomial.Polynomial(q)(np.polynomial.Polynomial([b,a])).coef for q in C]
 C=np.array([np.pad(q,(0,4-len(q))) for q in rr])
 if C.shape[1]<4:C=np.pad(C,((0,0),(0,4-C.shape[1])))
 t=tt;found=None
 for mode in [0,1,2,3]:
  for sty in [0,1]:
   print(json.dumps(dict(i=ii,stage='start',mode=mode,style=sty)),flush=True)
   got,b,tt,PP=solve(w,t,C,mode,sty)
   print(json.dumps(dict(i=ii,stage='end',mode=mode,style=sty,best=b,found=bool(got))),flush=True)
   if got:found=got;break
  if found:break
 if found:print(json.dumps(dict(i=ii,stage='witness',**found)),flush=True)
