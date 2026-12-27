import collections,itertools,json,hashlib,sys
from pathlib import Path
exec(Path(__file__).with_name('graph_3756_weighted_response_mincut_control.py').read_text().split('# Actual semantic K4')[0])
# Replace Cut.solve with exact mincut with optional algorithmic required/excluded pins.
def solve_pinned(self,req=(),exc=()):
 if set(req)&set(exc):return None
 u=self.u.copy();const=self.c;edges=[];n=len(self.n);S=n;T=n+1
 for (i,j),a in self.p.items():
  assert a<=0
  if a:edges.append((i,j,-a));u[i]+=a
 for i,a in u.items():
  if a>=0:edges.append((i,T,a))
  else:const+=a;edges.append((S,i,-a))
 inf=1+sum(w for _,_,w in edges);edges.extend((a,b,inf) for a,b in self.h);edges.extend((S,a,inf) for a in req);edges.extend((a,T,inf) for a in exc)
 adj=[[] for _ in range(n+2)]
 for a,b,w in edges:
  if w:adj[a].append([b,w,len(adj[b])]);adj[b].append([a,0,len(adj[a])-1])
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
   x=dfs(S,10**18)
   if not x:break
   flow+=x
 if flow>=inf:return None
 # Reachable source side is inclusion-minimal optimal cut.
 return const+flow,{v:int(lev[i]>=0) for v,i in self.n.items()}
Cut.solve=solve_pinned
# Build exact aligned graph cut with affine gauge high labels.
def network(U,V,E,H,pri,w,fixed):
 adj=collections.defaultdict(set)
 for a,b in E:adj[a].add(b);adj[b].add(a)
 shore={r:0 for r in U}|{r:1 for r in V};loc=collections.defaultdict(set)
 for r,h in H.items():
  if h not in fixed:loc[h].add(shore[r])
 assert all(len(s)==1 for s in loc.values())
 def act(r):
  if r not in H:return(1,0,None)
  h=H[r]
  if h in fixed:return(1-fixed[h],0,None)
  return((0,1,('phase',h)) if shore[r]==0 else (1,-1,('phase',h)))
 C=Cut()
 for h in loc:C.var(('phase',h))
 for side,X,Y in [(0,U,V),(1,V,U)]:
  levels=sorted({w[r] for r in X if r not in pri});old=0
  for i,l in enumerate(levels):
   delta=l-old;old=l;dem=[r for r in X if r not in pri and w[r]>=l]
   for r in dem:C.add(act(r),(side,1-2*side,('s',side,i,r)),-delta)
   for r in Y:C.add(act(r),(side,1-2*side,('t',side,i,r)),delta)
   for r in dem:
    for v in adj[r]:
     s=('s',side,i,r);t=('t',side,i,v)
     C.hard(s,t) if side==0 else C.hard(t,s)
 return C,loc
def phase_of(vals,loc,fixed):
 return dict(fixed)|{h:1-vals['phase',h] if s=={0} else vals['phase',h] for h,s in loc.items()}
def constrained(C,loc,fixed,valid,codim):
 best=None;calls=0;ns=len(C.n);allnode=range(ns)
 for i in range(codim+1):
  for A in itertools.combinations(allnode,i):
   for j in range(codim+1):
    for B in itertools.combinations([x for x in allnode if x not in A],j):
     calls+=1;ans=C.solve(A,B)
     if ans is None:continue
     val,zz=ans;p=phase_of(zz,loc,fixed)
     if valid(p) and (best is None or val<best[0]):best=(val,p)
 return (-best[0],best[1],calls) if best is not None else (None,None,calls)
# Actual previously generated K4-subdivision raw base: blindly recover rowtype graph from physical normal forms.
def global_K4(raw):
 # reuse exact normal acquisition, not any source labels.
 exec(Path(__file__).with_name('graph_3741_native_kappa_families.py').read_text().split('\nout=[]')[0],globals())
 R=json.load(open(raw))['rows'];N=len(R);A=[sum(1<<v for v in r) for r in R];x0,K=affine(A,(1<<N)-1,N)
 nrm=[sum(((x>>v)&1)<<j for j,x in enumerate(K)) for v in range(N)];T=collections.Counter(tuple(sorted(nrm[v] for v in r)) for r in R);F=collections.defaultdict(set)
 for r in T:
  for v in r:F[v].add(r)
 H={v for v in F if len(F[v])>=3};L=set(F)-H
 q=sorted(T);idx={r:i for i,r in enumerate(q)};weights={idx[r]:T[r] for r in q}
 U=[idx[r] for r in q if set(r)&H];V=[idx[r] for r in q if not set(r)&H];hh={idx[r]:next(iter(set(r)&H)) for r in q if set(r)&H}
 E=[]
 for v in L:
  a,b=sorted(map(idx.get,F[v]));E.append((a,b) if a in U else (b,a))
 assert all(a in U and b in V for a,b in E)
 # x is unique degree6, y_i degree4; retain the first y by actual ID, fix other two y bits0.
 x=next(v for v in H if len(F[v])==6);ys=sorted(H-{x});fixed={v:0 for v in ys[1:]};net,loc=network(U,V,E,hh,set(),weights,fixed);val,z=net.solve();ph=phase_of(z,loc,fixed)
 # compare region-by-region exhaustive matching with global same phase.
 adj=collections.defaultdict(set)
 for a,b in E:adj[a].add(b);adj[b].add(a)
 seen=set();regions=[]
 for r in U+V:
  if r in seen:continue
  S=[r];seen.add(r)
  for a in S:
   for b in adj[a]-seen:S.append(b);seen.add(b)
  er=[e for e in E if e[0] in S];hr={a:h for a,h in hh.items() if a in S};regions.append((S,er,hr))
 def score(p):return sum(exact_loss(S,e,h,set(),weights,p) for S,e,h in regions)
 phases=[fixed|{x:i,ys[0]:j} for i,j in itertools.product((0,1),repeat=2)]
 assert -val==max(map(score,phases))==score(ph)
 sep=sum(max(exact_loss(S,e,h,set(),weights,p) for p in phases) for S,e,h in regions)
 print('actual global K4',N,'joint',-val,'sum',sep,'phase_scores',[score(p) for p in phases])
 return dict(N=N,joint=-val,independent_sum=sep,phase_scores=[score(p) for p in phases],fixed=sorted(fixed.items()),phase=sorted(ph.items()),raw_sha=hashlib.sha256(open(raw,'rb').read()).hexdigest())
def actual_components(path,profiles_path):
 C=json.load(open(path));P=json.load(open(profiles_path));R=[tuple(r) for r,w in C['residual_rows'] if set(r)<=set(C['high'])];F=collections.defaultdict(set);w=dict((tuple(r),w) for r,w in C['residual_rows'])
 for r in R:
  for v in r:F[v].add(r)
 L={v for v in F if len(F[v])<=2};H=set(F)-L;hist=collections.Counter();calls=0
 for rec in P['records']:
  rows=[tuple(r) for r in rec['rows']];B=rec['boundary'];bi={v:i for i,v in enumerate(B)}
  if any(len(set(r)&H)>1 for r in rows) or not any(set(r)&L for r in rows):continue
  hh={r:next(iter(set(r)&H)) for r in rows if set(r)&H};pri={r for r in rows if any(v in L and len(F[v])==1 for v in r)}
  lo=[v for v in L if len(F[v])==2 and F[v]<=set(rows)];adj=collections.defaultdict(set)
  for v in lo:a,b=F[v];adj[a].add(b);adj[b].add(a)
  color={rows[0]:0};q=[rows[0]]
  for a in q:
   for b in adj[a]:
    if b not in color:color[b]=1-color[a];q.append(b)
    else:assert color[b]!=color[a]
  assert len(color)==len(rows)
  U=[r for r in rows if color[r]==0];V=[r for r in rows if color[r]==1];E=[(a,b) for a in U for b in adj[a]]
  net,loc=network(U,V,E,hh,pri,w,{})
  # Exact necessary affine boundary projection from prior profile parser.
  allowed=set()
  for code in range(1<<rec['rank']):
   z=rec['origin']
   for j,b in enumerate(rec['basis']):
    if code>>j&1:z^=b
   allowed.add(z)
  codim=len(B)-rec['rank'];valid=lambda p:sum(p[v]<<i for i,v in enumerate(B)) in allowed
  exact=max(exact_loss(rows,E,hh,pri,w,{v:b>>i&1 for i,v in enumerate(B)}) for b in allowed)
  ans,phase,n=constrained(net,loc,{},valid,codim);calls+=n
  assert ans==exact and valid(phase) and exact_loss(rows,E,hh,pri,w,phase)==exact
  whole=-net.solve()[0];hist[(len(B),codim,whole,ans)]+=1
 print(C['name'],'calls',calls,'hist',sorted(hist.items()))
 return dict(name=C['name'],calls=calls,hist=[[list(k),v] for k,v in sorted(hist.items())])
if __name__=='__main__':
 out=[actual_components(sys.argv[i],sys.argv[i+1]) for i in range(2,len(sys.argv),2)];g=global_K4(sys.argv[1]);json.dump(dict(actual=out,global_K4=g),open(Path(__file__).with_name('graph_3757_congruency_global_response_result.json'),'w'),indent=2)
