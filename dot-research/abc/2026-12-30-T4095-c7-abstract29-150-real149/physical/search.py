import json,sys,itertools,math
import numpy as np
from scipy.optimize import linprog,brentq
from scipy import sparse
from pathlib import Path
bank=json.loads(Path('/tmp/c7base28.json').read_text())
w0=bank['word'];D=int(bank['D']);t0=np.array([int(s)/D for s in bank['times']]);C0=np.array([[int(z)/D for z in c] for c in bank['coeff']]);n0=len(C0);n=n0+1
targets=sorted({l.split()[1] for l in Path('/tmp/c7_known149.txt').read_text().splitlines()});assert len(targets)==523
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
 L=len(w);winner=np.array([ord(c)-65 for c in w]);B=basis(t);olds=B@P0.T;A=[];b=[]
 dt=np.minimum(np.r_[np.inf,np.diff(t)],np.r_[np.diff(t),np.inf]);scale=1/np.maximum(1e-7,dt)
 for i,x in enumerate(winner):
  row=np.zeros(5);row[4]=1/scale[i]
  if x<n0:row[:4]=B[i];A.append(row);b.append(olds[i,x])
  else:row[:4]=-B[i];A.append(row);b.append(-olds[i].max())
 r=linprog(np.r_[np.zeros(4),-1.],A_ub=np.array(A),b_ub=b,bounds=[(-10,10)]*4+[(None,None)],method='highs-ds',options={'dual_feasibility_tolerance':1e-10,'primal_feasibility_tolerance':1e-10})
 if not r.success:return None
 P=np.vstack([P0,r.x[:4]]);return float(r.x[-1]),P
def exact(w,t,P):
 C=mono(P);labels=list(dict.fromkeys(w));ind=[ord(c)-65 for c in labels];w=canon(w);C=C[ind]
 for bits in [12,15,18,21]:
  DD=10**bits;tt=[int(round(x*DD)) for x in t];cc=[[int(round(float(v)*DD)) for v in q] for q in C]
  if any(a>=b for a,b in zip(tt,tt[1:])):continue
  def ev(q,u):return sum(q[k]*u**k*DD**(3-k) for k in range(4))
  gap=min(ev(cc[ord(c)-65],u)-ev(q,u) for c,u in zip(w,tt) for k,q in enumerate(cc) if k!=ord(c)-65)
  if gap>0:return dict(word=w,D=str(DD),times=[str(z) for z in tt],coeff=[[str(v) for v in q] for q in cc],min_gap=str(gap))
 return None
rank=[]
for i,W in enumerate(targets):
 for new in itertools.combinations(list(dict.fromkeys(W)),1):
  w=renamed(W,new)
  if w is None:continue
  for f in [.1,.2,.3,.4,.45]:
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
