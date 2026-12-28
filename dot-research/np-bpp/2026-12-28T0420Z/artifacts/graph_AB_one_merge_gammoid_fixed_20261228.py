# Existing two fixed physical N45 ownership stocks and fixed finite field labels.
import itertools,random,json
from collections import defaultdict
from graph_AB_dirty_block_legal_fixed_20261228 import raw,fine,types,LR,P,clean
MOD=1000003
def run(st,deck):
 role={v:tuple(r) for v,r in deck['role_map']};own=sorted({o for o,i in role.values()});rows=st['row_masks'];LRobs=defaultdict(set);cross=[]
 for r in rows:
  vs=[role[v] for v in role if r>>v&1];O={o for o,i in vs}
  if len(O)==1:LRobs[next(iter(O))].add(sum(1<<i for o,i in vs))
  else:cross.append(vs)
 T={o:next(t for t in types if LRobs[o]==set(LR[t])) for o in own};A=[o for o in own if T[o]=='A'];B=[o for o in own if T[o]!='A']
 E=[]
 for vs in cross:
  a=next(o for o,i in vs if o in A);b=next(o for o,i in vs if o in B)
  p=P['A'].index(sum(1<<i for o,i in vs if o==a));q=P[T[b]].index(sum(1<<i for o,i in vs if o==b));E.append((a,p,b,q))
 ES=[e for e in E if e[3] in clean[T[e[2]]]]
 def valid(M):return len({v for a,p,b,q in M for v in (a,b)})==2*len(M)
 M=max((M for z in range(4) for M in itertools.combinations(ES,z) if valid(M)),key=len)
 k=3-len(M);S=sorted(set(A)-{a for a,p,b,q in M});R=sorted(set(B)-{b for a,p,b,q in M})
 arcs=[(b,a) if e in M else (a,b) for e in ES for a,p,b,q in [e]]
 def reach(X,ar):
  X=set(X);T=list(X)
  for v in T:
   for a,b in ar:
    if a==v and b not in X:X.add(b);T.append(b)
  return X
 U=reach(S,arcs);F=reach(R,[(b,a) for a,b in arcs]);assert not U&F
 rng=random.Random(20261228)
 def gammoid(V,S,arcs):
  V=sorted(V);n=len(V);I={v:i for i,v in enumerate(V)}
  C=[[int(i==j) for j in range(n)] for i in range(n)]
  for a,b in arcs:
   if a in I and b in I:C[I[a]][I[b]]=(C[I[a]][I[b]]-rng.randrange(1,MOD))%MOD
  C=[row+[int(i==j) for j in range(n)] for i,row in enumerate(C)]
  for j in range(n):
   i=next(i for i in range(j,n) if C[i][j]);C[i],C[j]=C[j],C[i];v=pow(C[j][j],-1,MOD);C[j]=[x*v%MOD for x in C[j]]
   for i in range(n):
    if i==j:continue
    v=C[i][j];C[i]=[(x-v*y)%MOD for x,y in zip(C[i],C[j])]
  return {v:[C[I[s]][n+I[v]] for s in S] for v in V}
 GU=gammoid(U,S,arcs);GF=gammoid(F,R,[(b,a) for a,b in arcs])
 groups=[]
 for b in B:
  if T[b]!='Bf' or b not in F:continue
  aa=[a for a,p,bb,q in E if bb==b and q in (1,2)]
  if len(set(aa))!=2 or not set(aa)<=U:continue
  groups.append((b,aa,[GU[aa[0]]+[0]*k,GU[aa[1]]+[0]*k,[0]*k+GF[b]]))
 r=2*k
 def wedge(f,v):
  g=defaultdict(int)
  for m,c in f.items():
   for j,x in enumerate(v):
    if not(m>>j&1):g[m|1<<j]=(g[m|1<<j]+c*x*(-1)**((m>>(j+1)).bit_count()))%MOD
  return {m:c for m,c in g.items() if c}
 def eval_groups(G):
  f={0:1};hist=[f.copy()]
  for b,aa,vs in G:
   g=f
   for v in vs:g=wedge(g,v)
   # all tests use globally fixed per-owner labels.
   for m,c in g.items():f[m]=(f.get(m,0)+alpha[b]*c)%MOD
   f={m:c for m,c in f.items() if c};hist.append(f.copy())
  return f,hist
 alpha={b:rng.randrange(1,MOD) for b,aa,vs in groups}
 f,hist=eval_groups(groups);p=max(m.bit_count()//3 for m,c in f.items() if c)
 target=min(m for m,c in f.items() if c and m.bit_count()==3*p);L={target:1};chosen=[]
 def dot(L,f):return sum(c*f.get(m,0) for m,c in L.items())%MOD
 for i in range(len(groups)-1,-1,-1):
  if dot(L,hist[i]):continue
  b,aa,vs=groups[i];K={}
  for m in range(1<<r):
   g={m:1}
   for v in vs:g=wedge(g,v)
   c=alpha[b]*dot(L,g)%MOD
   if c:K[m]=c
  assert dot(K,hist[i]);L=K;chosen.append(i)
 assert L.get(0,0) and len(chosen)==p
 chosen=sorted(chosen)
 def paths(s,t,V,ar):
  def rec(u,path):
   if u==t:yield tuple(path);return
   for a,b in ar:
    if a==u and b in V and b not in path:yield from rec(b,path+[b])
  return rec(s,[s])
 def linkage(X,Y,V,ar):
  # free pairing; fixed finite control only, exact exhaustive paths.
  if not Y:return []
  for s in X:
   for path in paths(s,Y[0],V,ar):
    z=linkage([x for x in X if x!=s],Y[1:],V-set(path),ar)
    if z is not None:return [path]+z
  return None
 best=-1;witness=None;tests=0
 for z in range(len(groups)+1):
  for G in itertools.combinations(groups,z):
   inp=[a for b,aa,vs in G for a in aa];out=[b for b,aa,vs in G]
   x=linkage(S,inp,U,arcs) if len(set(inp))==len(inp) else None
   y=linkage(R,out,F,[(b,a) for a,b in arcs])
   g={0:1}
   for b,aa,vs in G:
    for v in vs:g=wedge(g,v)
   assert bool(g)==(x is not None and y is not None)
   tests+=1
   if x is not None and y is not None and z>best:best=z;witness=(G,x,y)
 assert p==best==st['s']-st['s0']
 G=[groups[i] for i in chosen];inp=[a for b,aa,vs in G for a in aa];out=[b for b,aa,vs in G]
 x=linkage(S,inp,U,arcs);y=linkage(R,out,F,[(b,a) for a,b in arcs]);assert x is not None and y is not None
 new=set();old=set()
 for path in x+[tuple(reversed(z)) for z in y]:
  for a,b in zip(path,path[1:]):
   if a in A:
    e=next(e for e in ES if e[0]==a and e[2]==b and e not in M);new.add(e)
   else:
    e=next(e for e in M if e[0]==b and e[2]==a);old.add(e)
 for b,aa,vs in G:
  new.update(e for e in E if e[2]==b and e[3] in (1,2))
 out=(set(M)-old)|new
 assert len({e[0] for e in out})==len(out)
 br={b:sum(1<<q for a,p,bb,q in out if b==bb) for b in B}
 assert all(l in ([0,1,6] if T[b]=='Bf' else [0,1,2,4]) for b,l in br.items())
 assert sum(bool(l) for l in br.values())==len(M)+p
 return dict(k=k,M0=M,U=sorted(U),F=sorted(F),candidates=[(b,aa,vs) for b,aa,vs in groups],group_checks=tests,one_merge=p,chosen=chosen,degree_coordinate=target,up_paths=x,down_paths=y,actual_request=br)
res=[run(st,d) for st,d in zip(raw['controls'],fine)]
json.dump(res,open('graph_AB_one_merge_gammoid_fixed_20261228_result.json','w'),sort_keys=True,separators=(',',':'));print(res)
