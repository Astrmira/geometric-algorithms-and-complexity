
import itertools as it,collections,time,hashlib,json
K=10;t0=time.time();surv=[];cnt=collections.Counter()
def bits(x):return tuple(i for i in range(16)if x>>i&1)
def check(F):
 adj=[{j for j in range(K)if (F[i]&F[j]).bit_count()==3}for i in range(K)]
 if any(len(adj[i]&adj[j])>2 for i in range(K)for j in range(i)if j not in adj[i]):return
 ts=[F[i]^(F[i-1]&F[i]&F[(i+1)%K]) for i in range(K)]
 assert all(t.bit_count()==2 for t in ts)
 for i in range(K):
  for j in range(i):
   if (ts[i]&F[j]==ts[i] or ts[j]&F[i]==ts[j] or (j in adj[i] and (i-j)%K not in (1,K-1))) and ts[i]!=ts[j]:return
   if ts[i]==ts[j] and ((F[i]|F[j])^ts[i]).bit_count()>3:return
 for t in set(ts):
  U=0
  for f,s in zip(F,ts):
   if t==s:U|=f^t
  if U.bit_count()>3:return
 surv.append(F)
def partial(F,ts):
 # ts contains t_i for i=1..len(F)-2. F0 and last unknown.
 z=F[-1];j=len(F)-1
 for i,t in enumerate(ts,1):
  if i>=j:break
  if t&z==t:
   # If t lies in z then exactly this t must be z's sole tight edge.
   if any((s&z)==s and s!=t for s in ts):return False
 for i,t in enumerate(ts,1):
  U=0
  for k,f in enumerate(F):
   if f&t==t:
    if 1<=k<len(F)-1 and ts[k-1]!=t:return False
    U|=f^t
  if U.bit_count()>3:return False
 # every chord between two known t owners requires equality
 for i,t in enumerate(ts,1):
  for k,s in enumerate(ts,1):
   if k>=i-1:continue
   if (F[i]&F[k]).bit_count()==3 and t!=s:return False
 return True
def rec(F,n,ts):
 cnt[len(F)]+=1
 # enough remaining moves to close to F0
 if (F[0]^F[-1]).bit_count()//2>K-len(F)+1:return
 if len(F)==K:
  if (F[-1]&F[0]).bit_count()!=3:return
  if any((F[i]&F[(i+2)%K]).bit_count()==3 for i in range(K)):return
  check(F);return
 for a in bits(F[-1]):
  for b in range(n+1):
   if F[-1]>>b&1:continue
   z=F[-1]^(1<<a)^(1<<b)
   if z in F:continue
   if (F[-2]&z).bit_count()==3:continue
   if len(F)==K-1 and (F[1]&z).bit_count()==3:continue
   if len(F)==K-2 and (F[0]&z).bit_count()==3:continue
   tt=F[-1]^(F[-2]&F[-1]&z);assert tt.bit_count()==2
   N=F+[z];SS=ts+[tt]
   if partial(N,SS):rec(N,max(n,b+1),SS)
F=[15,23,54]; assert bits(F[1])==(0,1,2,4) and bits(F[2])==(1,2,4,5)
rec(F,6,[F[1]^(F[0]&F[1]&F[2])])
print('PRUNED_VISITS',sorted(cnt.items()),len(surv),round(time.time()-t0,2),flush=True)
from itertools import combinations as C,permutations as perm
from functools import lru_cache
from collections import Counter
@lru_cache(None)
def triangulations(V):
 V=tuple(V);n=len(V);S=set()
 if n==4:return (tuple(C(V,3)),)
 assert 5<=n<=7
 # All degree-three cases, inverse stellar subdivision of one face.
 for v in V:
  W=tuple(x for x in V if x!=v)
  for O in triangulations(W):
   st=set(O)
   for F in O:
    O2=st-{F}
    O2.update(tuple(sorted((v,*e)))for e in C(F,2))
    S.add(tuple(sorted(O2)))
 # All degree≥4 irreducibles, complete at n<=7 by Euler + K3,3/ear.
 if n==6:
  a=V[0]
  for b in V[1:]:
   U=[x for x in V if x not in (a,b)];c=U[0]
   for d in U[1:]:
    e,f=[x for x in U if x!=c and x!=d]
    sides=((a,b),(c,d),(e,f))
    O=tuple(sorted(tuple(sorted((x,y,z)))for x in sides[0]for y in sides[1]for z in sides[2]))
    S.add(O)
 if n==7:
  for apex in C(V,2):
   U=[x for x in V if x not in apex]
   a=U[0]
   for path in perm(U[1:]):
    if path[0]>path[-1]:continue
    cyc=(a,*path)
    O=tuple(sorted(tuple(sorted((v,cyc[i],cyc[(i+1)%5])))for v in apex for i in range(5)))
    S.add(O)
 # Independent exact check: sphere by connectivity, all edge degrees2,
 # every vertex link a simple cycle, Euler=2.
 for O in S:
  assert len(O)==2*n-4
  ed=Counter(e for t in O for e in C(t,2))
  assert len(ed)==3*n-6 and set(ed.values())=={2}
  for v in V:
   nv={x for e in ed if v in e for x in e if x!=v}
   lnk=[tuple(x for x in t if x!=v)for t in O if v in t]
   d=Counter(x for e in lnk for x in e)
   assert set(d)==nv and set(d.values())=={2}
   seen={min(nv)}
   while True:
    old=len(seen)
    for a,b in lnk:
     if a in seen or b in seen:seen.update((a,b))
    if len(seen)==old:break
   assert seen==nv
 return tuple(sorted(S))

@lru_cache(None)
def maximal_planar(n):
 if n<=3:return (2**(n*(n-1)//2)-1,)
 E=list(C(range(n),2));I={e:i for i,e in enumerate(E)}
 return tuple(sorted({sum(1<<I[e]for e in {e for t in T for e in C(t,2)})for T in triangulations(tuple(range(n)))}))
@lru_cache(None)
def planar_graph(n,m):return any(m&x==m for x in maximal_planar(n))
def comps(G):
 todo=set(G);R=[]
 while todo:
  v=todo.pop();S={v};Q=[v]
  while Q:
   x=Q.pop()
   for y in G[x]:
    if y in todo:todo.remove(y);S.add(y);Q.append(y)
  R.append(S)
 return R

def canon(F):
 all=[]
 for rev in (False,True):
  fs=F[::-1]if rev else F
  for i in range(K):
   G=fs[i:]+fs[:i]
   for p in it.permutations(bits(G[0])):
    d={x:j for j,x in enumerate(p)}
    N=[]
    for f in G:
     for x in bits(f):
      if x not in d:d[x]=len(d)
     N.append(sum(1<<d[x]for x in bits(f)))
    all.append(tuple(N))
 return min(all)
def canon_fast(F):
 opts=[]
 for fs in (F,F[::-1]):
  for i in range(K):
   G=fs[i:]+fs[:i];x=next(v for v in bits(G[0])if not(G[1]>>v&1));y=next(v for v in bits(G[1])if not(G[2]>>v&1));R=[v for v in bits(G[0])if v not in (x,y)]
   assert y in bits(G[0]) and len(R)==2
   for a,b in (R,R[::-1]):
    d={x:3,y:0,a:1,b:2};Z=[]
    for f in G:
     for v in bits(f):
      if v not in d:d[v]=len(d)
     Z.append(sum(1<<d[v]for v in bits(f)))
    opts.append(tuple(Z))
 return min(opts)

def orient(F):
 fs=[bits(x)for x in F];adj=collections.defaultdict(list)
 for i,j in it.combinations(range(len(F)),2):
  if (F[i]&F[j]).bit_count()!=3:continue
  v=next(x for x in fs[i]if x not in fs[j]);w=next(x for x in fs[j]if x not in fs[i])
  c=1^(fs[i].index(v)&1)^(fs[j].index(w)&1)
  adj[i].append((j,c));adj[j].append((i,c))
 d={}
 for i in range(len(F)):
  if i in d:continue
  d[i]=0;Q=[i]
  while Q:
   v=Q.pop()
   for w,c in adj[v]:
    if w in d:
     if d[w]!=d[v]^c:return False
    else:d[w]=d[v]^c;Q.append(w)
 return True
def logical(F):
 if not orient(F):return "whole_nonorientable"
 ff=[bits(x)for x in F];U=set(x for f in ff for x in f);T=collections.Counter(t for f in ff for t in it.combinations(f,3))
 if max(T.values())>2:return "three_facets_ridge"
 ts=[F[i]^(F[i-1]&F[i]&F[(i+1)%K])for i in range(K)]
 HH=set(ts)
 for e in it.combinations(sorted(U),2):
  E=sum(1<<x for x in e);edges=[x^E for x in F if x&E==E]
  G=collections.defaultdict(set)
  for x in edges:
   a,b=bits(x);G[a].add(b);G[b].add(a)
  if max(map(len,G.values()),default=0)>2:return "edge_link_degree"
  cycles=[k for k in comps(G)if all(len(G[v])==2 for v in k)]
  if cycles:
   if len(cycles)!=1 or len(cycles[0])!=len(G):return "edge_link_closed_component"
   if len(cycles[0])==3 and E not in HH:return "forced_other_tight"
 for v in U:
  ed={e for f in ff if v in f for e in it.combinations([x for x in f if x!=v],2)};vs=sorted({x for e in ed for x in e});I={e:i for i,e in enumerate(C(vs,2))};m=sum(1<<I[e]for e in ed)
  if len(vs)<=7 and not planar_graph(len(vs),m):return "nonplanar_vertex_link"
 return "remain"
classes=collections.defaultdict(list);re=collections.Counter()
for F in surv:
 co=F[0]
 for f in F:co&=f
 if co:continue
 z=logical(F);re[(co.bit_count(),z)]+=1
 if z=="remain":classes[canon_fast(F)].append(F)
classes={canon(list(k)):v for k,v in classes.items()}
print("RECHECK",re,"CLASSES",len(classes),flush=True)
print('COUNTS',Counter((len(set.intersection(*(set(bits(f))for f in g))),len(set.union(*(set(bits(f))for f in g)))) for g in classes),flush=True)
raw=(json.dumps([(list(k),len(vals))for k,vals in sorted(classes.items())],separators=(',',':'))+'\n').encode();print("CLASS_SHA",len(raw),hashlib.sha256(raw).hexdigest())


import gzip,base64;print('RAW_B64',base64.b64encode(gzip.compress(raw,mtime=0)).decode(),flush=True)
