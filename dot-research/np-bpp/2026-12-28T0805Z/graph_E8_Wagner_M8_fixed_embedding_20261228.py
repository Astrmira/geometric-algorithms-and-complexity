import itertools,json,sys
import sympy as sp
# Exact fixed target: Wagner graph M8, 8-cycle + four opposite edges.
n=8
edges=sorted({tuple(sorted((i,(i+1)%n))) for i in range(n)}|{(i,i+4) for i in range(4)})
adj=[set() for _ in range(n)]
for u,v in edges:adj[u].add(v);adj[v].add(u)
# E8 roots doubled; exact integer dot=-4 means Gram -1.
roots=[]
for i,j in itertools.combinations(range(8),2):
 for a,b in itertools.product((-2,2),repeat=2):
  x=[0]*8;x[i]=a;x[j]=b;roots.append(tuple(x))
for a in itertools.product((-1,1),repeat=8):
 if a.count(-1)%2==0:roots.append(a)
roots=sorted(set(roots));assert len(roots)==240
rid={r:i for i,r in enumerate(roots)}
def dot(x,y):return sum(a*b for a,b in zip(x,y))
masks=[]
for x in roots:
 mask=0
 for j,y in enumerate(roots):
  if dot(x,y)==-4:mask|=1<<j
 masks.append(mask)
ALL=(1<<240)-1
fixed=rid[(2,2,0,0,0,0,0,0)]
# E8 Weyl transitivity proof in note: integer roots perm/sign orbit; half roots even sign orbit; reflection in all-half connects.
assign={0:fixed}; domains=[ALL]*8
for v in adj[0]:domains[v]&=masks[fixed]
checks=0;nodes=0;cap=1000000;capped=False
def ids(mask):
 while mask:
  bit=mask&-mask;yield bit.bit_length()-1;mask-=bit
def indep(new):
 # Fraction-free integer elimination on ≤8 rows, exact rational rank
 a=[list(roots[assign[i]]) for i in sorted(assign)]+[list(roots[new])]
 r=0
 for j in range(8):
  k=next((i for i in range(r,len(a)) if a[i][j]),None)
  if k is None:continue
  a[r],a[k]=a[k],a[r];p=a[r][j]
  for i in range(r+1,len(a)):
   q=a[i][j]
   if q:
    a[i]=[p*x-q*y for x,y in zip(a[i],a[r])]
    # primitive row normalization prevents coefficient growth
    import math,functools
    g=functools.reduce(math.gcd,(abs(z) for z in a[i]),0)
    if g>1:a[i]=[z//g for z in a[i]]
  r+=1
  if r==len(a):return True
 return False
def search(dom):
 global checks,nodes,capped
 nodes+=1
 if len(assign)==8:return [assign[i] for i in range(8)]
 u=min((i for i in range(8) if i not in assign),key=lambda i:(dom[i].bit_count(),i))
 for rr in ids(dom[u]):
  if checks>=cap:capped=True;return None
  checks+=1
  if not indep(rr):continue
  dd=list(dom);good=True
  for v in adj[u]:
   if v not in assign:
    dd[v]&=masks[rr]
    if not dd[v]:good=False;break
  if not good:continue
  assign[u]=rr
  sol=search(dd)
  if sol is not None:return sol
  del assign[u]
  if capped:return None
 return None
sol=search(domains)
out={'target':'Wagner M8 fixed, no retune','edges':edges,'cap':cap,'candidate_checks':checks,'search_nodes':nodes,'capped':capped,'solution':None}
if sol:
 R=sp.Matrix([roots[j] for j in sol])/2
 gram=R*R.T
 assert R.rank()==8
 assert all(gram[u,v]==-1 for u,v in edges)
 assert all(gram[i,i]==2 for i in range(8)) and all(x.is_Integer for x in gram)
 out['solution']={'doubled_root_rows':[roots[j] for j in sol],'gram':[[int(x) for x in row] for row in gram.tolist()],'det':int(gram.det())}
 # Verify no single deletion makes H bipartite by actual BFS.
 def bip(skip):
  c={}
  for v in range(8):
   if v==skip or v in c:continue
   c[v]=0;Q=[v]
   while Q:
    u=Q.pop()
    for w in adj[u]:
     if w==skip:continue
     if w not in c:c[w]=1-c[u];Q.append(w)
     elif c[w]==c[u]:return False
  return True
 assert all(not bip(v) for v in range(8))
 out['all_single_deletions_nonbipartite']=True
print(json.dumps(out,sort_keys=True))
open('/tmp/graph_E8_Wagner_M8_fixed_embedding_result_20261228.json','w').write(json.dumps(out,sort_keys=True))
