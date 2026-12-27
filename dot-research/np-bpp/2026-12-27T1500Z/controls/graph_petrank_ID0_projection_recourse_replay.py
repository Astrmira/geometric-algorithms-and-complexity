import json,hashlib,itertools,sys,collections
import numpy as np
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import maximum_bipartite_matching,connected_components
CAP=5_000_000
REGION_CAP=24
# Actual source only; do not read any solution or other label.
from pathlib import Path
source_path=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).with_name('graph_petrank_ID0_source_rows.json')
source_data=json.load(open(source_path))
src=next(x for x in source_data if x['id']==0) if isinstance(source_data,list) else source_data
assert src['id']==0
n=int(src['n']);rows=src['rows'];q=len(rows);assert q==src['m']
assert all(len(r)==3 and len({v for v,b in r})==3 and all(b in (0,1) for v,b in r) for r in rows)
occ=[[] for _ in range(n)];oc=[]
for j,row in enumerate(rows):
 for v,b in row:
  i=len(oc);oc.append((j,v,b));occ[v].append(i)
o=len(oc);sizes=[o+q,o+q,2*o]
# Pre-garbage W/Y truth cycle; phase b consumes Z(1-b).
pre=[]
for vs in occ:
 for i,k in enumerate(vs):
  pre.append((k,k,2*k+1))
  pre.append((k,vs[(i+1)%len(vs)],2*k))
for k,(j,v,b) in enumerate(oc):pre.append((o+j,o+j,2*k+b))
# Three cyclic copies with disjoint actual part ID blocks.
offset={};m=[0,0,0]
for cp in range(3):
 for old in range(3):
  new=(old+cp)%3;offset[cp,old]=(new,m[new]);m[new]+=sizes[old]
assert len(set(m))==1;m=m[0]
def idx(cp,old,i):p,a=offset[cp,old];return p,a+i
E=[]
for cp in range(3):
 for tr in pre:
  e=[None]*3
  for old,i in enumerate(tr):p,j=idx(cp,old,i);e[p]=j
  E.append(tuple(e))
for z in range(2*o):
 e=[None]*3
 for cp in range(3):p,j=idx(cp,2,z);e[p]=j
 E.append(tuple(e))
assert len(set(E))==len(E)
deg=[[0]*m for _ in range(3)]
for e in E:
 for k,j in enumerate(e):deg[k][j]+=1
assert all(1<=d<=3 for ds in deg for d in ds)
# Actual source connectivity, ignore hidden copy labels.
D=3*m;srcadj=[[] for _ in range(D)]
for a,b,c in E:
 u=a;v=m+b;w=2*m+c
 srcadj[u].extend([v,w]);srcadj[v].extend([u,w]);srcadj[w].extend([u,v])
seen={0};Q=[0]
for u in Q:
 for v in srcadj[u]:
  if v not in seen:seen.add(v);Q.append(v)
assert len(seen)==D
# One projected PM, actual edge IDs, allowed SCC.
mat=csr_matrix((np.ones(len(E),dtype=np.int16),([e[0] for e in E],[e[1] for e in E])),shape=(m,m))
P=maximum_bipartite_matching(mat,perm_type='column')
assert len(P)==m
if min(P)<0:
 print(json.dumps({'status':'NO_PROJECTED_PM','source_id':0,'m':m,'triples':len(E)}));sys.exit(0)
inv=[None]*m
for a,b in enumerate(P):inv[int(b)]=a
matched={}
for i,(a,b,c) in enumerate(E):
 if b==P[a] and a not in matched:matched[a]=i
assert len(matched)==m
arcs=csr_matrix((np.ones(len(E),dtype=np.int16),([e[0] for e in E],[inv[e[1]] for e in E])),shape=(m,m))
_,lab=connected_components(arcs,directed=True,connection='strong')
allowed=[i for i,(a,b,c) in enumerate(E) if lab[a]==lab[inv[b]]]
assert set(matched.values())<=set(allowed)
# Actual allowed graph, connected components and parity variation cycle basis.
adj=[[] for _ in range(2*m)]
for i in allowed:
 a,b,c=E[i];u=a;v=m+b;adj[u].append((v,i));adj[v].append((u,i))
for a in adj:a.sort()
def insert(B,x):
 while x:
  j=x.bit_length()-1
  if j in B:x^=B[j]
  else:B[j]=x;return True
 return False
def contains(B,x):
 while x:
  j=x.bit_length()-1
  if j not in B:return False
  x^=B[j]
 return True
seen=set();comps=[];U={};cyc_count=0
for root in range(2*m):
 if root in seen:continue
 seen.add(root);Q=[root];path={root:0};edges=set();tree=set()
 for u in Q:
  for v,i in adj[u]:
   edges.add(i)
   if v not in seen:
    seen.add(v);Q.append(v);path[v]=path[u]^(1<<E[i][2]);tree.add(i)
 for i in sorted(edges-tree):
  a,b,c=E[i];insert(U,path[a]^path[m+b]^(1<<c));cyc_count+=1
 comps.append(frozenset(Q))
assert cyc_count==len(allowed)-2*m+len(comps)
p0=0
for i in matched.values():p0^=1<<E[i][2]
target=(1<<m)-1
# Predeclared fixed candidate bank: whole allowed components size<=24, radius1/2 balls <=24.
bank=set(S for S in comps if len(S)<=REGION_CAP)
full_count=len(bank)
for u in range(2*m):
 S={u};front={u}
 for rad in (1,2):
  nxt={v for x in front for v,i in adj[x]}-S;S|=nxt;front=nxt
  if len(S)<=REGION_CAP:bank.add(frozenset(S))
bank=sorted(bank,key=lambda S:(len(S),tuple(sorted(S))))
states=0;tested=0;positive=0;W={};by_size=collections.Counter();positive_size=collections.Counter();max_menu=0;max_F=0
class Budget(Exception):pass
def region(S):
 global states
 menus={}
 def rec(rem,used,F,p):
  global states
  states+=1
  if states>CAP:raise Budget()
  if not rem:menus.setdefault(F,set()).add(p);return
  u=min(rem,key=lambda v:(len(adj[v]),v))
  for v,i in adj[u]:
   if v in S:
    if v in rem:rec(rem-{u,v},used,F,p^(1<<E[i][2]))
   elif v not in used:rec(rem-{u},used|{v},F|(1<<i),p)
 rec(set(S),set(),0,0)
 assert menus # global PM exists
 Wloc=None
 for tab in menus.values():
  t=next(iter(tab))
  if Wloc is None:
   Wloc={p^t for p in tab if {q^p^t for q in tab}==tab}
  else:Wloc={v for v in Wloc if {q^v for q in tab}==tab}
  if Wloc=={0}:break
 return Wloc,max(map(len,menus.values())),len(menus)
partial=False
for S in bank:
 try:Ws,mm,ff=region(S)
 except Budget:partial=True;break
 tested+=1;by_size[len(S)]+=1;max_menu=max(max_menu,mm);max_F=max(max_F,ff)
 if len(Ws)>1:
  positive+=1;positive_size[len(S)]+=1
  for v in sorted(Ws):
   assert contains(U,v);insert(W,v)
res={'source_id':0,'source_n':n,'source_clauses':q,'source_occurrences':o,'source_rows_sha256':hashlib.sha256(json.dumps(rows,separators=(',',':')).encode()).hexdigest(),'source_3DM_part_size':m,'source_3DM_triples':len(E),'source_3DM_sha256':hashlib.sha256(json.dumps(E,separators=(',',':')).encode()).hexdigest(),'actual_part_degree_hist':[dict(collections.Counter(ds)) for ds in deg],'status':'PARTIAL_CAP' if partial else 'COMPLETE_FIXED_BANK','projected_PM_exists':True,'allowed_edges':len(allowed),'pruned_edges':len(E)-len(allowed),'allowed_components':len(comps),'component_size_hist':dict(collections.Counter(map(len,comps))),'cycle_basis_count':cyc_count,'full_color_variation_rank':len(U),'target_in_full_affine_hull':contains(U,target^p0),'candidate_regions':len(bank),'small_full_components':full_count,'regions_tested':tested,'region_recursion_states':states,'positive_regions':positive,'positive_size_hist':dict(positive_size),'tested_size_hist':dict(by_size),'max_local_menu_size':max_menu,'max_local_boundary_patterns':max_F,'stabilizer_span_rank':len(W),'quotient_variation_rank':len(U)-len(W),'no_full_solve':True}
print(json.dumps(res,sort_keys=True))
