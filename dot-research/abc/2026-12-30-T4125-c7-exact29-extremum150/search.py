import json,sys,itertools,math
import numpy as np
from scipy.optimize import linprog,brentq
from scipy import sparse
from pathlib import Path
SEED=json.loads(Path(__file__).with_name('seed.json').read_text());bank=SEED['bank']
w0=bank['word'];D=int(bank['D']);t0=np.array([int(s)/D for s in bank['times']]);C0=np.array([[int(z)/D for z in c] for c in bank['coeff']]);n0=len(C0);n=n0+2
targets=SEED['targets'];assert len(targets)==142
def compress(s):return ''.join(c for i,c in enumerate(s) if i==0 or c!=s[i-1])
def canon(w):
 d={}
 return ''.join(d.setdefault(c,chr(65+len(d))) for c in w)
def renamed(w,new):
 old=''.join(c for c in w if c not in new);q=canon(compress(old))
 if q!=w0:return None
 a={c:chr(65+i) for i,c in enumerate(dict.fromkeys(old))}
 for i,c in enumerate(new):a[c]=chr(65+n0+i)
 return ''.join(a[c] for c in w)
def val(c,t):return ((c[3]*t+c[2])*t+c[1])*t+c[0]
bounds=np.array([t0[0]]+[brentq(lambda t:val(C0[ord(a)-65]-C0[ord(b)-65],t),x,y,xtol=1e-15) for a,b,x,y in zip(w0,w0[1:],t0,t0[1:])]+[t0[-1]])
assert np.all(np.diff(bounds)>0)
def times(w,frac=.3):
 # Assign each old symbol occurrence to original parent run. Partition
 # target into within-one-run blocks plus new-only transition blocks.
 indices=[i for i,c in enumerate(w) if ord(c)-65<n0];groups=[[]]
 for i in indices:
  if groups[-1] and w[groups[-1][-1]]!=w[i]:groups.append([])
  groups[-1].append(i)
 assert ''.join(w[g[0]] for g in groups)==w0
 L=len(w);t=np.empty(L);t.fill(np.nan)
 for j,G in enumerate(groups):
  a,b=bounds[j],bounds[j+1];lo,hi=G[0],G[-1]
  if j==0:a=t0[0]
  if j==len(groups)-1:b=t0[-1]
  if lo==hi:t[lo]=t0[j];continue
  t[lo:hi+1]=np.linspace(a+(b-a)*frac,b-(b-a)*frac,hi-lo+1)
 for j in range(len(groups)-1):
  lo=groups[j][-1];hi=groups[j+1][0]
  if hi>lo+1:
   x=bounds[j+1];eps=min(x-t[lo],t[hi]-x)*frac
   t[lo+1:hi]=np.linspace(x-eps,x+eps,hi-lo-1) if hi-lo-1>1 else [x]
 if groups[0][0]:
  h=groups[0][0];t[:h]=np.linspace(t[groups[0][0]]-.01,t[groups[0][0]]-.001,h)
 if groups[-1][-1]<L-1:
  h=L-1-groups[-1][-1];t[L-h:]=np.linspace(t[groups[-1][-1]]+.001,t[groups[-1][-1]]+.01,h)
 assert np.all(np.isfinite(t)) and np.all(np.diff(t)>0)
 return t
def cheb(C):
 P=np.zeros_like(C);P[:,0]=C[:,0]+C[:,2]/2;P[:,1]=C[:,1]+3*C[:,3]/4;P[:,2]=C[:,2]/2;P[:,3]=C[:,3]/4;return P
def mono(P):
 C=np.zeros_like(P);C[:,0]=P[:,0]-P[:,2];C[:,1]=P[:,1]-3*P[:,3];C[:,2]=2*P[:,2];C[:,3]=4*P[:,3];return C
def basis(t):return np.column_stack([np.ones(len(t)),t,2*t*t-1,4*t**3-3*t])
def deriv(t):return np.column_stack([np.zeros(len(t)),np.ones(len(t)),4*t,12*t*t-3])
P0=cheb(C0)
def seed(w,t):
 L=len(w);winner=np.array([ord(c)-65 for c in w]);B=basis(t);olds=B@P0.T;m=olds.max(axis=1);A=[];b=[]
 dt=np.minimum(np.r_[np.inf,np.diff(t)],np.r_[np.diff(t),np.inf]);scale=1/np.maximum(1e-7,dt)
 for i,x in enumerate(winner):
  if x<n0:
   for y in (n0,n0+1):
    row=np.zeros(9);row[4*(y-n0):4*(y-n0+1)]=B[i];row[8]=1/scale[i];A.append(row);b.append(olds[i,x])
  else:
   row=np.zeros(9);row[4*(x-n0):4*(x-n0+1)]=-B[i];row[8]=1/scale[i];A.append(row);b.append(-m[i])
   y=2*n0+1-x;row=row.copy();row[4*(y-n0):4*(y-n0+1)]=B[i];A.append(row);b.append(0)
 r=linprog(np.r_[np.zeros(8),-1.],A_ub=np.array(A),b_ub=b,bounds=[(-10,10)]*8+[(None,None)],method='highs-ds',options={'dual_feasibility_tolerance':1e-10,'primal_feasibility_tolerance':1e-10})
 if not r.success:return None
 P=np.vstack([P0,r.x[:8].reshape(2,4)]);return float(r.x[-1]),P
def exact(w,t,P):
 C=mono(P);labels=list(dict.fromkeys(w));ind=[ord(c)-65 for c in labels];w=canon(w);C=C[ind]
 for bits in [12,15,18,21]:
  DD=10**bits;tt=[int(round(x*DD)) for x in t];cc=[[int(round(float(v)*DD)) for v in q] for q in C]
  if any(a>=b for a,b in zip(tt,tt[1:])):continue
  def ev(q,u):return sum(q[k]*u**k*DD**(3-k) for k in range(4))
  gap=min(ev(cc[ord(c)-65],u)-ev(q,u) for c,u in zip(w,tt) for k,q in enumerate(cc) if k!=ord(c)-65)
  if gap>0:return dict(word=w,D=str(DD),times=[str(z) for z in tt],coeff=[[str(v) for v in q] for q in cc],min_gap=str(gap))
 return None

from fractions import Fraction as F
def exact_double(full,w,t,P,ed,don,ti,delta):
 C=mono(P);L=len(w)
 for bits in [10,12,15,17,19]:
  D=10**bits;T=[F(int(round(u*D)),D) for u in t];Q=[[F(int(round(x*D)),D) for x in p] for p in C]
  if any(a>=b for a,b in zip(T,T[1:])):continue
  dd=[F(int(round(d*D)),D) for d in delta]
  if min(dd)<=0:continue
  for z in range(2):
   x=T[ti[z]];d=dd[z];R=[-x**3,3*x*x,-3*x,F(1)]
   Q[ed[z]]=[Q[don[z]][k]-d*R[k] for k in range(4)]
  def val(q,t):return sum(q[k]*t**k for k in range(4))
  mg=None;ok=True
  for i,(c,u) in enumerate(zip(w,T)):
   j=ord(c)-65
   for k,q in enumerate(Q):
    if k==j or any(i==ti[z] and k==don[z] for z in range(2)):continue
    g=val(Q[j],u)-val(q,u)
    if g<=0:ok=False;break
    mg=g if mg is None else min(mg,g)
   if not ok:break
  if not ok:continue
  for j in range(45):
   PP=[q[:] for q in Q];windows={}
   for z in range(2):
    i=ti[z];x=T[i];d=dd[z];e=min(x-T[i-1],T[i+1]-x)/4/(2**j);r=[x-e,x,x+e];M=[-math.prod(r),r[0]*r[1]+r[0]*r[2]+r[1]*r[2],-sum(r),F(1)]
    PP[ed[z]]=[Q[don[z]][k]-d*M[k] for k in range(4)]
    windows[i]=[x-2*e,x-e/2,x+e/2,x+2*e]
   TT=[x for i,u in enumerate(T) for x in windows.get(i,[u])]
   if len(TT)!=len(full) or any(a>=b for a,b in zip(TT,TT[1:])):continue
   DD=math.lcm(*(u.denominator for u in TT),*(v.denominator for q in PP for v in q));tt=[int(u*DD) for u in TT];cc=[[int(v*DD) for v in q] for q in PP]
   def ev(q,u):return sum(q[k]*u**k*DD**(3-k) for k in range(4))
   gap=min(ev(cc[ord(c)-65],u)-ev(q,u) for c,u in zip(full,tt) for k,q in enumerate(cc) if k!=ord(c)-65)
   if gap>0:
    labels=list(dict.fromkeys(full))
    return dict(word=canon(full),D=str(DD),times=[str(u) for u in tt],coeff=[[str(v) for v in cc[ord(c)-65]] for c in labels],min_gap=str(gap),construction=dict(events=[dict(pair=chr(ed[z]+65)+chr(don[z]+65),time=str(T[ti[z]]),split=[str(v) for v in windows[ti[z]]]) for z in range(2)],collapsed_min_gap=str(mg)))
 return None
def solve_double(full,t0,P0,idx,mode=0):
 C0=mono(P0);pairs=['EU','\\]'] if '\\]\\]' in full else ['EU',']\\']
 ed=np.array([ord(p[0])-65 for p in pairs]);don=np.array([ord(p[1])-65 for p in pairs]);at=[full.index(p*2) for p in pairs]
 di={j:z for z,j in enumerate(at)};ti=[None,None];w='';t=[];i=0
 while i<len(full):
  if i in di:
   z=di[i];ti[z]=len(t);w+=full[i];t.append(float(np.mean(t0[i:i+4])));i+=4
  else:w+=full[i];t.append(float(t0[i]));i+=1
 t=np.array(t);ti=np.array(ti);delta=C0[don,3]-C0[ed,3];delta=np.maximum(delta,1e-4)
 n=len(C0);L=len(t);m=4*n+L+2;P=P0.copy()
 # Fit the common new donor and positive triple-contact coefficient directly,
 # rather than enforcing the relation on an independent two-cubic fit.
 BB=basis(t);old=BB@P[:n-2].T
 old[:,ed[0]]=old[:,don[0]]-delta[0]*(t-t[ti[0]])**3
 rows0=[];rhs0=[];dt=np.minimum(np.r_[np.inf,np.diff(t)],np.r_[np.diff(t),np.inf])
 for i,c in enumerate(w):
  j=ord(c)-65;v=(t[i]-t[ti[1]])**3;scale=max(1e-7,dt[i])
  if j<n-2:
   for z in (ed[1],don[1]):
    row=np.r_[BB[i],-v if z==ed[1] else 0.,scale];rows0.append(row);rhs0.append(old[i,j])
  else:
   row=np.r_[-BB[i],v if j==ed[1] else 0.,scale];rows0.append(row);rhs0.append(-old[i].max())
 lin=linprog([0,0,0,0,0,-1],A_ub=rows0,b_ub=rhs0,bounds=[(-10,10)]*4+[(1e-5,10),(None,None)],method='highs-ds',options={'dual_feasibility_tolerance':1e-10,'primal_feasibility_tolerance':1e-10})
 if lin.success:
  P[don[1]]=lin.x[:4];delta[1]=lin.x[4]
  x=t[ti[1]];C0=mono(P);C0[ed[1]]=C0[don[1]]-delta[1]*np.array([-x**3,3*x*x,-3*x,1]);P=cheb(C0)
  print(json.dumps(dict(stage='triple-fit',idx=idx,margin=float(lin.x[-1]),delta=float(delta[1]))),flush=True)
  hit=exact_double(full,w,t,P,ed,don,ti,delta)
  if hit:return hit,-float(lin.x[-1])
 own=[];other=[];ks=[];sc=[]
 for a,b in itertools.combinations(range(n),2):
  if any({a,b}=={ed[z],don[z]} for z in range(2)):continue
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
 a=own.copy();b=other.copy();es=np.zeros((N,2))
 for z in range(2):
  a[own==ed[z]]=don[z];b[other==ed[z]]=don[z]
  es[:,z]=(own==ed[z]).astype(float)-(other==ed[z]).astype(float)
 cs=.025;ts=.05;ds=.025
 rows=np.tile(np.arange(N),14);cols=np.concatenate([4*a+k for k in range(4)]+[4*b+k for k in range(4)]+[4*n+ks,np.full(N,4*n+ti[0]),np.full(N,4*n+ti[1]),np.full(N,m-2),np.full(N,m-1),np.full(N,m)])
 Trows=np.r_[np.arange(L-1),np.arange(L-1)];Tcols=np.r_[4*n+np.arange(L-1),4*n+np.arange(1,L)]
 AT=sparse.coo_matrix((np.r_[np.full(L-1,ts),np.full(L-1,-ts)],(Trows,Tcols)),shape=(L-1,m+1)).tocsr()
 mindiff=.035*np.diff(t);first=ord(w[0])-65;last=ord(w[-1])-65
 def gap(P,t,delta):
  B=basis(t);s=t[ks,None]-t[ti][None,:];return S*(np.sum((P[a]-P[b])*B[ks],axis=1)-np.sum(es*delta[None,:]*s**3,axis=1))
 trust=1.;best=-float(np.min(gap(P,t,delta)))
 for j in range(450):
  B=basis(t);D=deriv(t);s=t[ks,None]-t[ti][None,:];G=gap(P,t,delta)
  der=S*(np.sum((P[a]-P[b])*D[ks],axis=1)-np.sum(es*3*delta[None,:]*s*s,axis=1));dx=S[:,None]*es*3*delta[None,:]*s*s;dd=-S[:,None]*es*s**3
  vals=np.concatenate([-cs*S*B[ks,k] for k in range(4)]+[cs*S*B[ks,k] for k in range(4)]+[-ts*der,-ts*dx[:,0],-ts*dx[:,1],-ds*dd[:,0],-ds*dd[:,1],np.ones(N)])
  A=sparse.coo_matrix((vals,(rows,cols)),shape=(N,m+1)).tocsr()
  bnd=[(-trust,trust)]*m
  for k in range(4):
   bnd[4*first+k]=(0,0)
   for x in ed:bnd[4*x+k]=(0,0)
  bnd[4*last+3]=(0,0);bnd[4*n]=(0,0);bnd[4*n+L-1]=(0,0)
  for z in range(2):bnd[m-2+z]=(max(-trust,-.5*delta[z]/ds),trust)
  res=linprog(np.r_[np.zeros(m),-1.],A_ub=sparse.vstack([A,AT]),b_ub=np.r_[G,np.diff(t)-mindiff],bounds=bnd+[(None,None)],method='highs-ds',options=dict(dual_feasibility_tolerance=1e-10,primal_feasibility_tolerance=1e-10,time_limit=8))
  if not res.success:trust*=.5;continue
  v=res.x[:m];besttrial=None
  for h in [1.,.5,.25,.125,.0625,.03125,.015625]:
   pp=P+cs*h*v[:4*n].reshape(n,4);tt=t+ts*h*v[4*n:4*n+L];d=delta+ds*h*v[-2:];ng=gap(pp,tt,d);loss=-float(np.min(ng))
   if besttrial is None or loss<besttrial[0]:besttrial=(loss,pp,tt,d,ng)
   if loss<-float(np.min(G))-1e-13:break
  loss,PP,tt,d,ng=besttrial
  if loss<-float(np.min(G))-1e-13:
   P,t,delta=PP,tt,d;trust=min(2.,trust*1.15)
   if np.min(ng)>0:
    hit=exact_double(full,w,t,P,ed,don,ti,delta)
    if hit:return hit,loss
   if loss<best:
    best=loss
    if j%25==0:print(json.dumps(dict(stage='improve',idx=idx,mode=mode,j=j,loss=loss,violations=int(np.sum(ng<=0)),trust=trust,delta=delta.tolist())),flush=True)
    Path(__file__).with_name('double-best.json').write_text(json.dumps(dict(idx=idx,mode=mode,w=w,full=full,P=P.tolist(),t=t.tolist(),delta=delta.tolist(),loss=loss,ti=ti.tolist(),ed=ed.tolist(),don=don.tolist())))
  else:
   trust*=.3
   if trust<1e-9:break
  if j%25==24:trust=max(trust,1e-4)
 return None,best
rank=[]
for i,W in enumerate(targets):
 for new in itertools.combinations(list(dict.fromkeys(W)),2):
  w=renamed(W,new)
  if w is None:continue
  for f in [.15,.3,.45]:
   t=times(w,f);r=seed(w,t)
   if r is not None:
    score,P=r
    hit=exact(w,t,P)
    if hit:
     print(json.dumps(dict(stage='witness',idx=i,method='fixed-original',**hit)),flush=True);sys.exit()
    rank.append((score,i,w,t,P))
rank.sort(key=lambda x:x[0],reverse=True)
# Deduplicate target+mapping; retain greatest fixed-old margin.
R=[];seen=set()
for z in rank:
 if (z[1],z[2]) in seen:continue
 seen.add((z[1],z[2]));R.append(z)
print(json.dumps(dict(stage='rank',count=len(R),best=[(z[0],z[1]) for z in R[:20]])),flush=True)
for i,(score,idx,w,t,P) in enumerate(sorted([z for z in R if z[1] in [78,79,80,81,82,83,84,85,86,108,109,110,76,103]],key=lambda z:(z[1]==103,-z[0]))):
 print(json.dumps(dict(stage='start',i=i,idx=idx,score=score)),flush=True)
 for mode in [1,0,2]:
  got,b=solve_double(w,t.copy(),P.copy(),idx,mode)
  print(json.dumps(dict(stage='end',idx=idx,i=i,mode=mode,best=b,found=bool(got))),flush=True)
  if got:
   Path(__file__).with_name('witness.jsonl').write_text(json.dumps(got)+'\n')
   print(json.dumps(dict(stage='witness',idx=idx,method='double-triple-contact',**got)),flush=True);sys.exit()
