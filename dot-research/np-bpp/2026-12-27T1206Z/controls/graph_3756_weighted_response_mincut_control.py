#!/usr/bin/env python3
import collections,itertools,json,sys
class Cut:
 def __init__(self):self.n={};self.c=0;self.u=collections.Counter();self.p=collections.Counter();self.h=[]
 def var(self,v):
  if v not in self.n:self.n[v]=len(self.n)
  return self.n[v]
 def add(self,a,b,w):
  # a,b affine at most one variable: (constant, coefficient, key).
  c,d,z=a;e,f,t=b;self.c+=w*c*e
  if z is not None:self.u[self.var(z)]+=w*d*e
  if t is not None:self.u[self.var(t)]+=w*c*f
  if z is not None and t is not None:
   i,j=self.var(z),self.var(t)
   if i==j:self.u[i]+=w*d*f
   else:self.p[tuple(sorted((i,j)))]+=w*d*f
 def hard(self,s,t):self.h.append((self.var(s),self.var(t)))
 def solve(self):
  edges=[];n=len(self.n);S=n;T=n+1
  for (i,j),a in self.p.items():
   assert a<=0
   if a:edges.append((i,j,-a));self.u[i]+=a
  for i,a in self.u.items():
   if a>=0:edges.append((i,T,a))
   else:self.c+=a;edges.append((S,i,-a))
  inf=1+sum(w for a,b,w in edges);edges.extend((a,b,inf) for a,b in self.h)
  adj=[[] for _ in range(n+2)]
  for a,b,w in edges:
   if not w:continue
   adj[a].append([b,w,len(adj[b])]);adj[b].append([a,0,len(adj[a])-1])
  flow=0
  while True:
   lev=[-1]*(n+2);lev[S]=0;q=[S]
   for a in q:
    for b,w,j in adj[a]:
     if w and lev[b]<0:lev[b]=lev[a]+1;q.append(b)
   if lev[T]<0:break
   at=[0]*(n+2)
   def dfs(a,f):
    if a==T:return f
    while at[a]<len(adj[a]):
     e=adj[a][at[a]];b,w,j=e
     if w and lev[b]==lev[a]+1:
      t=dfs(b,min(f,w))
      if t:e[1]-=t;adj[b][j][1]+=t;return t
     at[a]+=1
    return 0
   while True:
    f=dfs(S,10**18)
    if not f:break
    flow+=f
  assert flow<inf
  return self.c+flow,{v:int(lev[i]>=0) for v,i in self.n.items()}
def graph_oracle(U,V,E,H,private,w,fixed):
 # H row -> controlling actual high label, unique; fixed physical selected bits.
 adj=collections.defaultdict(set)
 for a,b in E:adj[a].add(b);adj[b].add(a)
 shore={}
 for r in U:shore[r]=0
 for r in V:shore[r]=1
 loc=collections.defaultdict(set)
 for r,h in H.items():
  if h not in fixed:loc[h].add(shore[r])
 cross=sorted(h for h,s in loc.items() if len(s)>1);ans=(-1,None)
 for code in range(1<<len(cross)):
  phase=dict(fixed);phase.update({h:code>>j&1 for j,h in enumerate(cross)})
  def act(r):
   if r not in H:return(1,0,None)
   h=H[r]
   if h in phase:return(1-phase[h],0,None)
   assert len(loc[h])==1
   # U-only gauge activity, V-only gauge inactive.
   return((0,1,('phase',h)) if shore[r]==0 else (1,-1,('phase',h)))
  C=Cut()
  for h in loc:
   if h not in phase:C.var(('phase',h))
  for side,X,Y in [(0,U,V),(1,V,U)]:
   levels=sorted({w[r] for r in X if r not in private});old=0
   for i,l in enumerate(levels):
    delta=l-old;old=l;dem=[r for r in X if r not in private and w[r]>=l]
    # U witness variables normal, V witness flipped.
    for r in dem:C.add(act(r),(side,1-2*side,('s',side,i,r)),-delta)
    for r in Y:C.add(act(r),(side,1-2*side,('t',side,i,r)),delta)
    for r in dem:
     for v in adj[r]:
      s=('s',side,i,r);t=('t',side,i,v)
      C.hard(s,t) if side==0 else C.hard(t,s)
  value,vals=C.solve()
  for h in loc:
   if h not in phase:phase[h]=1-vals['phase',h] if loc[h]=={0} else vals['phase',h]
  if -value>ans[0]:ans=(-value,phase)
 return ans
def exact_loss(rows,E,H,private,w,phase):
 act={r for r in rows if r not in H or phase[H[r]]==0};edges=[(a,b) for a,b in E if a in act and b in act];best=0
 for mask in range(1<<len(edges)):
  S=set();val=0
  for i,(a,b) in enumerate(edges):
   if mask>>i&1:
    if a in S or b in S:break
    S|={a,b};val+=(w[a] if a not in private else 0)+(w[b] if b not in private else 0)
  else:best=max(best,val)
 return sum(w[r] for r in act if r not in private)-best
def verify(U,V,E,H,pri,w):
 allh=sorted(set(H.values()));out=[]
 # all pin-zero subsets, exact max and actual maximizer independently enumerate remaining phases.
 for mask in range(1<<len(allh)):
  fixed={h:0 for i,h in enumerate(allh) if mask>>i&1};rest=[h for h in allh if h not in fixed]
  a,phase=graph_oracle(U,V,E,H,pri,w,fixed)
  best=max(exact_loss(U+V,E,H,pri,w,dict(fixed,**{} )|{h:code>>i&1 for i,h in enumerate(rest)}) for code in range(1<<len(rest)))
  assert a==best and exact_loss(U+V,E,H,pri,w,phase)==best,(a,best,phase)
  out.append(a)
 return out
# Actual semantic K4 subdivision region of previous raw base; physical owner weight9.
U=list(range(6));V=list(range(6,10));ed=list(itertools.combinations(range(4),2));E=[(i,6+j) for i,e in enumerate(ed) for j in e];H={i:0 if e in ((0,1),(2,3)) else 1 for i,e in enumerate(ed)};pri=set();w={r:9 for r in U+V}
# 2 labels all same shore. Exact max36 vs independent extreme sum54.
a=verify(U,V,E,H,pri,w);assert a==[36,18,18,18];print('K4',a)
# Actual semantic six-cycle zero-pool region, high h controls two opposite-shore vertices.
U=[0,2,4];V=[1,3,5];E=[(a,b) for a in U for b in V if (a-b)%6 in (1,5)];H=dict(enumerate([0,1,2,0,3,4]));w={r:9 for r in U+V}
a=verify(U,V,E,H,set(),w);print('cycle6',a)
# Fixed deterministic small weighted graphs; all actual row arity<=3 if add at most one high and one private.
import random
rng=random.Random(3756);cases=0;tests=0
for j in range(100):
 U=list(range(3));V=list(range(3,6));E=[(a,b) for a in U for b in V if rng.randrange(2)];deg=collections.Counter(v for e in E for v in e)
 H={r:rng.randrange(3) for r in U+V if deg[r]<3 and rng.randrange(2)};P={r for r in U+V if deg[r]+(r in H)<3 and rng.randrange(2)};w={r:rng.randrange(1,8) for r in U+V}
 a=verify(U,V,E,H,P,w);cases+=1;tests+=len(a)
print('abstract weighted finite controls',cases,tests)
