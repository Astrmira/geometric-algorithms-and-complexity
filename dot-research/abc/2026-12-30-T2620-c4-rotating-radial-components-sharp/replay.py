from fractions import Fraction as F
from itertools import product,combinations
from functools import lru_cache
# Actual unit complex w=(999999+2000 i)/1000001; use homogeneous powers to avoid rational normalization blowup.
X,Y,D=999999,2000,1000001;assert X*X+Y*Y==D*D
@lru_cache(None)
def w(k):
 if k<0:
  x,y,d=w(-k);return x,-y,d
 if k==0:return 1,0,1
 if k%2==0:
  x,y,d=w(k//2);return x*x-y*y,2*x*y,d*d
 x,y,d=w(k-1);return x*X-y*Y,x*Y+y*X,d*D
def sgn(x):return (x>0)-(x<0)
def cap(l,r,z):
 # Positive on the minor ccw arc: negative oriented chord determinant.
 x1,y1,d1=w(l);x2,y2,d2=w(r);x,y,d=w(z)
 det=x1*(y2*d-d2*y)-y1*(x2*d-d2*x)+d1*(x2*y-y2*x)
 return -sgn(det)
def debruijn(d):
 N=1<<(d-1);mask=N-1;adj=[[1,0] for _ in range(N)];stack=[(0,None)];path=[]
 while stack:
  v,b=stack[-1]
  if adj[v]:
   c=adj[v].pop();stack.append(((v*2+c)&mask,c))
  else:
   v,b=stack.pop()
   if b is not None:path.append(b)
 C=list(reversed(path));assert len(C)==2**d
 j=next(i for i in range(len(C)) if all(C[(i+k)%len(C)]==0 for k in range(d)))
 C=C[j:]+C[:j];W=C+C[:d-1]
 assert len({tuple(W[i:i+d]) for i in range(2**d)})==2**d
 return W
def runs(W):
 out=[];i=0
 while i<len(W):
  if not W[i]:i+=1;continue
  j=i
  while j+1<len(W) and W[j+1]:j+=1
  out.append((i,j));i=j+1
 return out
def qsign(caps,z):
 s=(-1)**(len(caps)-1)
 for a,b in caps:
  s*=cap(a,b,z)
  if not s:return 0
 return s
def blocks(states,k,m,N):
 ds=[(x^y).bit_count() for x,y in zip(states,states[1:])]
 D0=sum(ds);assert D0<=2*m*N
 B=[];start=0;cost=0
 for i,c in enumerate(ds):
  if cost+c>k//2:B.append((start,i));start=i+1;cost=0
  else:cost+=c
 B.append((start,len(states)-1));assert len(B)<=1+4*m*N/F(k)
 cores=[]
 for a,b in B:
  seg=states[a:b+1]
  assert sum((x^y).bit_count() for x,y in zip(seg,seg[1:]))<=k//2
  if max(x.bit_count() for x in seg)>=k:
   c=seg[0]
   for x in seg[1:]:c&=x
   assert c.bit_count()>=(k+1)//2;cores.append(c)
 return D0,B,cores
g=4;membership=0;exactsweep=0;totalblocks=0;totcores=0;closedties=0;runchecks=0;bankopt=[]
for d in range(2,7):
 W=debruijn(d);R=runs(W);assert len(R)==2**(d-2);m=len(R);runchecks+=m
 caps=[(2*a-1,2*b+1) for a,b in R];P=[200*j+2*i for j in range(g) for i in range(d)];rows=[]
 for j in range(g):
  for s in range(2**d):
   t=200*j-2*s;mask=0
   for i,p in enumerate(P):
    z=qsign(caps,p-t);want= W[s+i%d] if i//d==j else 0
    assert z!=0 and (z>0)==bool(want)
    if z>0:mask|=1<<i
    membership+=1
   rows.append(mask)
 k=(d+1)//2 # epsilon=1/8 and N=4d yields ceil(d/2)
 # Independent exact restricted-family hitting check inside each actual cluster.
 best=d+1
 base=[x&((1<<d)-1) for x in rows[:2**d] if x.bit_count()>=k]
 for h in range(d+1):
  if any(all((mask&sum(1<<i for i in X))!=0 for mask in base) for X in combinations(range(d),h)):
   best=h;break
 assert best==d-k+1;bankopt.append(g*best)
 # Events are integer exponent differences; all in a nonwrapping angle range (max |k|<800).
 # The rational w angle <1/400, by elementary tan bound, so all relevant angles lie inside (-pi,pi).
 events=sorted(set(p-a for p in P for cap0 in caps for a in cap0))
 # endpoints are odd powers, so at least two exponent steps apart.
 assert all((b-a)>=2 for a,b in zip(events,events[1:]))
 ts=[events[0]-2]+[q for i,a in enumerate(events) for q in ([a,(a+events[i+1])//2] if i+1<len(events) else [a,a+2])]
 states=[[],[]];per=[[0]*len(P) for _ in range(2)]
 for t in ts:
  zz=[qsign(caps,p-t) for p in P];closedties+=sum(z==0 for z in zz)
  for K in (0,1):states[K].append(sum(1<<i for i,z in enumerate(zz) if (z>=0 if K==0 else z>0)))
  exactsweep+=len(P)
 for st in states:
  for a,b in zip(st,st[1:]):
   for i in range(len(P)):per[0][i]+=0 # total and per-label independently below
  for i in range(len(P)):assert sum(((a>>i)^(b>>i))&1 for a,b in zip(st,st[1:]))<=2*m
  D0,B,C=blocks(st,k,m,len(P));totalblocks+=len(B);totcores+=len(C)
 print('Euler order',d,'actual one-runs',m,'restricted exact optimum',g*best,'endpoint events',len(events),'states per closed/open',len(ts),flush=True)
print('DEBRUIJN actual membership',membership,'run count checks',runchecks,'bank optima',bankopt,'actual sweep membership',exactsweep,'closed/open boundary ties',closedties,'blocks',totalblocks,'heavy cores',totcores,'PASS',flush=True)
# Separately true analytic radial profile rho=1+delta*cos(phi); choose center angles w^(2i), i=0..29.
# Actual stock r=1-delta (full weak, open missing a singleton), r=1 (arcs), r=1+delta (weak singleton).
# delta=1/100 is small enough for strict polar curvature: rho>=.99 and |rho''|<=.01.
delta=F(1,100);P=[(2*i,t) for i,t in product(range(30),[-1,0,1])];N=len(P);m=1;k=36
# Every boundary angle equals w^(2i) times i^sector for the relevant profile/radius.
events=set()
for e,t in P:
 if t==1:events.add((0,e))
 if t==0:events.add((1,e));events.add((3,e))
 if t==-1:events.add((2,e))
events=sorted(events)
ts=[]
for i,(j,e) in enumerate(events):
 ts.append((j,e))
 j1,e1=events[(i+1)%len(events)]
 ts.append((j,(e+e1)//2 if j==j1 and i+1<len(events) else e+2))
def real_relative(e,sector,t):
 x,y,d=w(e-t);sector%=4
 return F([x,y,-x,-y][sector],d)
for closed in (True,False):
 S=[]
 for j,e in ts:
  S.append(sum(1<<i for i,(p,t) in enumerate(P) if (real_relative(p,j,e)>=t if closed else real_relative(p,j,e)>t)))
 for i in range(N):
  assert sum(((a>>i)^(b>>i))&1 for a,b in zip(S,S[1:]+S[:1]))<=2*m
 D0,B,C=blocks(S,k,m,N);p=F(1,4);assert (1-p)**((k+1)//2)<=F(1,16)
 # Derandomize actual sample-and-repair objective by exact conditional expectations.
 def E(chosen,unassigned):
  z=F(chosen.bit_count())+p*unassigned.bit_count()
  for c in C:
   if c&chosen==0:z+=(1-p)**((c&unassigned).bit_count())
  return z
 chosen=0;unassigned=(1<<N)-1;E0=E(chosen,unassigned)
 for i in range(N):
  bit=1<<i;before=E(chosen,unassigned);unassigned^=bit
  Y=E(chosen|bit,unassigned);No=E(chosen,unassigned);assert p*Y+(1-p)*No==before
  if Y<=No:chosen|=bit
  assert E(chosen,unassigned)<=before
 before=E(chosen,0)
 for c in C:
  if not c&chosen:chosen|=c&-c
 assert chosen.bit_count()<=before<=E0
 assert all(chosen&x for x in S if x.bit_count()>=k)
 # Actual peak-level singleton closed memberships, and open trough singleton misses.
 for i,(e,t) in enumerate(P):
  if t==1:assert sum(bool(x>>i&1) for x in S)==(1 if closed else 0)
  if t==-1:assert sum(not bool(x>>i&1) for x in S)==(0 if closed else 1)
 print('analytic cosine actual',('closed' if closed else 'open'),'N',N,'states',len(S),'D',D0,'blocks',len(B),'cores',len(C),'conditional-net',chosen.bit_count(),'initial exact expectation',E0,'PASS',flush=True)
