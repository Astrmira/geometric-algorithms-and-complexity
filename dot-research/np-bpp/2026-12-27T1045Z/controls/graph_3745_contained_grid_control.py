import collections,itertools,json,hashlib
from pathlib import Path
exec(Path('graph_3741_native_kappa_families.py').read_text().split('\nout=[]')[0])
m=5
R,links=high(m)
for t in range(2):links.append(swap(R,t*m+t,2,1,2,(t+1)*m+t+1,2,0,2))
verify_rows(R);n=len(R);A=[sum(1<<v for v in r) for r in R];e,norm,K,x0=evaluate(R,A,(1<<n)-1)
D=set(norm);T=[h for h in D for h in [h^min(D)] if {f^h for f in D}==D]
types=collections.Counter(tuple(sorted(norm[v] for v in row)) for row in R);assert all(len(set(r))==3 for r in types)
F={v:{r for r in types if v in r} for v in D}; L={v for v in D if len(F[v])<=2}
# The low bank footprints themselves are pairwise disjoint, so exact contained matching has no competing edges on this fixture.
assert all(not(F[u]&F[v]) for u,v in itertools.combinations(L,2))
delta={v:sum(types[r] for r in F[v]-set().union(*(F[u] for u in L if F[u]<=F[v]))) for v in D-L}
sel={v for v in range(n) if norm[v] in L};counts=[len(set(r)&sel) for r in R]
assert max(counts)==1
uncovered=sum(c==0 for c in counts)
assert len(sel)*3==n-uncovered
# enumerate every raw odd word, check all exact losses and a rational dual (9 special rowtypes witness).
exact=[]
for t in range(1<<len(K)):
 x=((1<<n)-1)
 for j,k in enumerate(K):
  if t>>j&1:x^=k
 c=[(x&a).bit_count() for a in A]
 if all(q==1 for q in c):
  exact.append(sum(d for v,d in delta.items() if ((x>>norm.index(v))&1)))
# derive dual row set from all positive contained deficits: actual disjoint low packing rejected per high footprint.
paid=set().union(*(F[v]-set().union(*(F[u] for u in L if F[u]<=F[v])) for v,d in delta.items() if d))
assert all(sum(types[r] for r in F[v]&paid)>=d for v,d in delta.items())
out=dict(m=m,n=n,links=len(links),rank=e['rank'],dim=e['dim'],exact=e['exact'],exact_hull_dim=e['exact_hull_dim'],row_checks=e['actual_row_checks'],classes=len(D),stabilizer=T,rowtypes=len(types),degree_hist=dict(collections.Counter(map(len,F.values()))),low_classes=len(L),delta_hist=dict(collections.Counter(delta.values())),physical_W=len(sel),physical_D=uncovered,exact_loss_hist=dict(collections.Counter(exact)),dual_rows=len(paid),dual_mass=sum(types[r] for r in paid))
json.dump(dict(n=n,rows=R),open('graph_3745_contained_grid_raw.json','w'))
json.dump(out,open('graph_3745_contained_grid_result.json','w'),indent=2)
print(out)
