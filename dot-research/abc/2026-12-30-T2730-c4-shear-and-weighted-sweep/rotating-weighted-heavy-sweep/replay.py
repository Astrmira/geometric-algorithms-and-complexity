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
def weighted(mask,ww):return sum(w for i,w in enumerate(ww) if mask>>i&1)
def wblocks(S,ww,r):
 W=sum(ww);H=[x for x in S if weighted(x,ww)>=r]
 if not H:return 0,[],[],H
 ds=[weighted(x^y,ww) for x,y in zip(H,H[1:])];D=sum(ds);B=[];a=0;c=0
 for i,z in enumerate(ds):
  if c+z>r/2:B.append((a,i));a=i+1;c=0
  else:c+=z
 B.append((a,len(H)-1));assert len(B)<=1+2*D/r
 C=[]
 for a,b in B:
  x=H[a]
  for y in H[a+1:b+1]:x&=y
  assert weighted(x,ww)>=r/2 and sum(weighted(y^z,ww) for y,z in zip(H[a:b+1],H[a+1:b+1]))<=r/2;C.append(x)
 return D,B,C,H
def opt(C,N):
 if not C:return 0,0
 for k in range(N+1):
  for X in combinations(range(N),k):
   mask=sum(1<<i for i in X)
   if all(mask&c for c in C):return k,mask
 raise AssertionError
caps=[(7,9),(13,17),(19,21),(23,31)]
P=[200*j+2*i for j in range(4) for i in range(4)];N=len(P);ww=[1,3,7,12,2,11,5,4,13,6,8,3,15,2,4,9];W=sum(ww);assert W==105
events=sorted(set(p-a for p in P for cap0 in caps for a in cap0));assert len(events)==64
ts=[events[0]-2]+[q for i,a in enumerate(events) for q in ([a,(a+events[i+1])//2] if i+1<len(events) else [a,a+2])]
S=[sum(1<<i for i,p in enumerate(P) if qsign(caps,p-t)>=0) for t in ts];assert len(S)==129
Dfull=sum(weighted(x^y,ww) for x,y in zip(S,S[1:]));assert Dfull==840==2*4*W
for i in range(N):assert sum(((a>>i)^(b>>i))&1 for a,b in zip(S,S[1:]))<=8
nest=0;prevD=0;nn=[];ctrls=0;Hrecords=[];Dy={}
for j in range(9):
 r=F(W,2**j);D,B,C,H=wblocks(S,ww,r);assert D>=prevD;prevD=D
 k,x=opt(C,N);kt,xt=opt(H,N);assert kt<=k
 nest|=x;assert all(nest&h for h in H);Hrecords.append((r,nest));Dy[r]=D
 ctrls+=len(H)
 print('actual chord weighted threshold',r,'heavy states',len(H),'D_r',D,'blocks',len(B),'core optimum',k,'actual heavy optimum',kt,'nested size',nest.bit_count(),flush=True)
# Check every distinct actual mass threshold and monotonicity, with appropriate dyadic rounding.
Dprev=0;allscales=0
for r in sorted(set(weighted(x,ww) for x in S if x),reverse=True):
 D,B,C,H=wblocks(S,ww,F(r));assert Dprev<=D<=Dfull;Dprev=D;allscales+=1
 dy=[(q,mask) for q,mask in Hrecords if q<=r];q,mask=dy[0];assert q<=r<2*q and all(mask&h for h in H)
print('weighted actual chord sweep states',len(S),'actual rational chord memberships',len(S)*N,'full D',Dfull,'heavy states across dyadic banks',ctrls,'all distinct mass thresholds',allscales,'PASS',flush=True)
# Separate analytical radial stock rho=1+δ cos φ with genuine actual rational angles.
def real_relative(e,sector,t):
 x,y,d=w(e-t);sector%=4;return F([x,y,-x,-y][sector],d)
delta=F(1,100);P=[(2*i,t) for i,t in product(range(40),[-1,0,1])];N=len(P);ww=[1+(i*17%47) for i in range(N)];W=sum(ww)
events=set()
for e,t in P:
 if t==1:events.add((0,e))
 if t==0:events.add((1,e));events.add((3,e))
 if t==-1:events.add((2,e))
events=sorted(events);ts=[]
for i,(j,e) in enumerate(events):
 ts.append((j,e));j1,e1=events[(i+1)%len(events)];ts.append((j,(e+e1)//2 if j==j1 and i+1<len(events) else e+2))
for closed in (True,False):
 S=[sum(1<<i for i,(p,t) in enumerate(P) if (real_relative(p,j,e)>=t if closed else real_relative(p,j,e)>t)) for j,e in ts]
 r=F(W,4);D,B,C,H=wblocks(S,ww,r);Cweights=[weighted(c,ww) for c in C]
 # Rational exact draw count sufficient for the analytic exponential theorem.
 t=0;pr=1
 while pr>1/(4+4*F(D,W)):
  pr*=1-r/(2*W);t+=1
 assert t<N
 # Conditional miss objective for each subsequent genuine weighted draw.
 hit=0;E0=sum((1-F(c,W))**t for c in Cweights);E=E0
 for rem in range(t,0,-1):
  outcomes=[sum((1-F(cw,W))**(rem-1) for c,cw in zip(C,Cweights) if not c&(hit|1<<i)) for i in range(N)]
  assert sum(F(ww[i],W)*outcomes[i] for i in range(N))==E
  best=min(range(N),key=lambda i:outcomes[i]);hit|=1<<best;E=outcomes[best]
 assert E==sum(not c&hit for c in C)
 for c in C:
  if not c&hit:hit|=c&-c
 assert hit.bit_count()<=t+E<=t+E0 and all(hit&s for s in H)
 print('actual weighted cosine',closed,'N',N,'W',W,'states',len(S),'heavy',len(H),'D_r',D,'blocks',len(B),'draws',t,'final distinct net',hit.bit_count(),'PASS',flush=True)
# Actual light-only variation: add one max-radius label at angle zero with weight greater than all light labels.
P=[(0,1)]+[(2*i+2,0) for i in range(25)];ww=[100]+[1]*25;W=sum(ww)
ev=set()
for e,t in P:
 if t==1:ev.add((0,e))
 else:ev.add((1,e));ev.add((3,e))
ev=sorted(ev);ts=[]
for i,(j,e) in enumerate(ev):
 ts.append((j,e));j1,e1=ev[(i+1)%len(ev)];ts.append((j,(e+e1)//2 if j==j1 and i+1<len(ev) else e+1))
S=[sum(1<<i for i,(p,t) in enumerate(P) if real_relative(p,j,e)>=t) for j,e in ts]
r=F(100);D,B,C,H=wblocks(S,ww,r)
assert len(H)==1 and D==0 and sum(weighted(x^y,ww) for x,y in zip(S,S[1:]))>0
print('light-only oscillation actual cosine W',W,'r',r,'heavy states',len(H),'D_r',D,'full linear D',sum(weighted(x^y,ww) for x,y in zip(S,S[1:])), 'PASS')
