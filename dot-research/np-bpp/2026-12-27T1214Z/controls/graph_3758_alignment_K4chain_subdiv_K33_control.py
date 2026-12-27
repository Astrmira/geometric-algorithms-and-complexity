from pathlib import Path
import collections,itertools,json,hashlib
exec(Path(__file__).with_name('graph_3741_native_kappa_families.py').read_text().split('\nout=[]')[0])
m=2
macro=[(4*i+a,4*i+b) for i in range(m) for a,b in itertools.combinations(range(4),2)]+[(4*i+3,4*(i+1)) for i in range(m-1)]
R=fresh(10*len(macro));spec=[];shared=collections.defaultdict(list)
# Actual semantic low graph per region: subdivide disjoint edges (0,3) and (1,4).
orig=[(a,b) for a in range(3) for b in range(3,6) if (a,b) not in ((0,3),(1,4))]
# deterministic tree of remaining original graph.
S={0};tree=[]
while len(S)<6:
 a,b=next((a,b) for a,b in orig if (a in S)!=(b in S));tree.append((a,b));S|={a,b}
low_edges=orig+[(0,6),(6,7),(7,3),(1,8),(8,9),(9,4)]
typ0={frozenset(e) for e in tree+[(1,8)]}
for i,(u,v) in enumerate(macro):
 k=10*i
 for a,b in low_edges:
  na=sorted(x for e in low_edges if a in e for x in e if x!=a);nb=sorted(x for e in low_edges if b in e for x in e if x!=b)
  spec.append((k+a,na.index(b),k+b,nb.index(a),0 if frozenset((a,b)) in typ0 else 1))
 shared[u].append(k+6);shared[v].append(k+7);shared['z'].append(k+9)
for name,vs in shared.items():
 for a,b in zip(vs,vs[1:]):spec.append((a,2,b,2,0))
used=collections.Counter();links=[]
for a,p,b,q,j in spec:
 i=used[a,j];k=used[b,j];assert i<3 and k<3;used[a,j]+=1;used[b,j]+=1
 links.append(swap(R,a,j,i,p,b,j,k,q))
verify_rows(R);N=len(R);A=[sum(1<<v for v in r) for r in R];x0,K=affine(A,(1<<N)-1,N);assert len(K)==4*len(macro)+4*m+1
norm=[sum(((x>>v)&1)<<i for i,x in enumerate(K)) for v in range(N)];D=set(norm);stab=[h for h in {min(D)^x for x in D} if {x^h for x in D}==D];assert stab==[0]
T=collections.Counter(tuple(sorted(norm[v] for v in r)) for r in R);F=collections.defaultdict(set)
for r in T:
 assert len(set(r))==3
 for v in r:F[v].add(r)
H={v for v in F if len(F[v])>=3};L=set(F)-H;assert len(H)==4*m+1 and rank(H)==len(H)
z=next(v for v in H if len(F[v])==len(macro));other=sorted(H-{z})
adj={r:set() for r in T}
for v in L:
 if len(F[v])==2:a,b=F[v];adj[a].add(b);adj[b].add(a)
seen={};regions=[];G=collections.defaultdict(set);cost=[]
for r in sorted(T):
 if r in seen:continue
 seen[r]=0;S=[r]
 for a in S:
  for b in sorted(adj[a]):
   if b not in seen:seen[b]=1-seen[a];S.append(b)
   else:assert seen[b]!=seen[a]
 B=sorted(set().union(*map(set,S))&H);assert len(S)==10 and len(B)==3 and z in B
 u,v=[h for h in B if h!=z];ru=next(a for a in S if u in a);rv=next(a for a in S if v in a);assert seen[ru]!=seen[rv];G[u].add(v);G[v].add(u)
 banks=sorted(h for h in L if F[h]<=set(S));assert len(banks)==14 # 13 edge labels + 1 private singleton
 tab={}
 for code in range(1<<len(banks)):
  p=[h for j,h in enumerate(banks) if code>>j&1];U=set().union(*(F[h] for h in p))
  if len(U)==sum(len(F[h]) for h in p):tab.setdefault(frozenset(U),p)
 # fixed physical z=0, measure exact worst owner loss for all4 u/v phases.
 vals=[]
 for bits in itertools.product((0,1),repeat=2):
  chosen={h for h,b in zip((u,v),bits) if b};need={r for r in S if not chosen.intersection(r)}
  vals.append(sum(T[a] for a in need)-max(sum(T[a] for a in cov) for cov in tab if cov<=need))
 assert vals[0]==0 and max(vals)>=9;cost.append(vals)
 regions.append((S,B,tab))
# Recover exact full alignment obstruction from actual graph G.
def bip(removed):
 col={}
 for v in other:
  if v in removed or v in col:continue
  col[v]=0;Q=[v]
  for a in Q:
   for b in G[a]-removed:
    if b not in col:col[b]=1-col[a];Q.append(b)
    elif col[b]==col[a]:return False
 return True
k=next(k for k in range(len(other)+1) if any(bip(set(s)) for s in itertools.combinations(other,k)))
# Macro graph actual labels independent, so rank modulator equals count.
assert k==2*m
# All high physical0: exact backfill independently verified.
selected=set()
for S,B,tab in regions:assert frozenset(S) in tab;selected.update(tab[frozenset(S)])
x=bytes(int(v in selected) for v in norm);assert sum(x)==N//3 and all(sum(x[v] for v in r)==1 for r in R)
out=dict(m=m,macro_edges=len(macro),N=N,links=len(links),rank=N-len(K),dim=len(K),classes=len(D),rowtypes=len(T),high=len(H),high_rank=rank(H),stabilizer=stab,regions=len(regions),local_response_hist=[(list(k),v) for k,v in collections.Counter(map(tuple,cost)).items()],alignment_min_fixed_high=k,alignment_min_fixed_rank=k,physical_W=sum(x),physical_D=0,row_checks=N,word_sha=hashlib.sha256(x).hexdigest())
json.dump(dict(N=N,rows=R),open(Path(__file__).with_name('graph_3758_alignment_K4chain_subdiv_K33_raw.json'),'w'))
json.dump(out,open(Path(__file__).with_name('graph_3758_alignment_K4chain_subdiv_K33_result.json'),'w'),indent=2)
print(out)
