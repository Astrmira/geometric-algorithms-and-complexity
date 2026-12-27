from pathlib import Path
import collections,itertools,json,hashlib
exec(Path('graph_3741_native_kappa_families.py').read_text().split('\nout=[]')[0])
t=3
# Modules 5 per region: U1,U2,V1,V2,V3.
R=fresh(5*t);spec=[]
for i in range(t):
 k=5*i
 # Forest path V1-U1-V2-U2-V3, type0. U_i slot j-1; V_j slot i-1.
 for a,b,j in [(0,2,0),(0,3,1),(1,3,1),(1,4,2)]:
  spec.append((k+a,j,k+b,a,0))
 # Remaining two links on type1.
 for a,b,j in [(1,2,0),(0,4,2)]:spec.append((k+a,j,k+b,a,1))
for i in range(t-1):spec.append((5*i+2,2,5*(i+1)+2,2,0))
used=collections.Counter();links=[]
for a,p,b,q,j in spec:
 i=used[a,j];l=used[b,j];assert i<3 and l<3
 used[a,j]+=1;used[b,j]+=1
 links.append(swap(R,a,j,i,p,b,j,l,q))
verify_rows(R);N=len(R)
E=[sum(1<<v for v in r) for r in R];stats,norm,K,x0=evaluate(R,E,(1<<N)-1);assert stats['dim']==1+3*t and stats['exact']==4**t+2**t and stats['exact_hull_dim']==1+3*t
D=set(norm);stab=[h for h in {min(D)^x for x in D} if {x^h for x in D}==D];assert stab==[0]
types=collections.Counter(tuple(sorted(norm[v] for v in r)) for r in R);F=collections.defaultdict(set)
for r in types:
 for v in r:F[v].add(r)
H={v for v in F if len(F[v])>=3};L=set(F)-H;assert len(H)==1
# All low graph comps are bipartite K2,3, one mixed boundary and no private singleton there.
adj={r:set() for r in types}
for v in L:
 if len(F[v])==2:a,b=F[v];adj[a].add(b);adj[b].add(a)
seen={};regions=[];allmatched=True
for a in sorted(adj):
 if a in seen:continue
 seen[a]=0;q=[a]
 for r in q:
  for s in adj[r]:
   if s not in seen:seen[s]=1-seen[r];q.append(s)
   else:assert seen[s]!=seen[r]
 B=[r for r in q if set(r)&H];assert len(q)==5 and len(B)==1 and all(len(F[v])==2 for v in B[0] if v in L)
 private={r for r in q if any(v in L and len(F[v])==1 for v in r)}
 assert len(private)==2
 # Enumerate exact low matching at each activation as independent small control.
 banks=[v for v in L if F[v]<=set(q)];tables={};shore=[]
 for active_boundary in [False,True]:
  allowed=set(q) if active_boundary else set(q)-set(B)
  witnesses=[]
  for s in range(1<<len(banks)):
   sel=[v for j,v in enumerate(banks) if s>>j&1];u=set().union(*(F[v] for v in sel))
   if u==allowed and len(u)==sum(len(F[v]) for v in sel):witnesses.append(sel)
  assert witnesses
  tables[active_boundary]=witnesses[0]
  shore.append(len(witnesses))
 regions.append(dict(rows=len(q),boundary=len(B),private=len(private),active_matches=shore))
# Actual quotient blind choose h=0 and witness exact full packing, no prior solution.
chosen=set()
for a in sorted(adj):
 if a not in seen:raise AssertionError
# use generic deterministic matching over distinct components with h=0.
unseen=set(adj)
while unseen:
 r=min(unseen);q=[r];unseen.remove(r)
 for a in q:
  for b in sorted(adj[a]&unseen):unseen.remove(b);q.append(b)
 banks=sorted(v for v in L if F[v]<=set(q))
 for s in range(1<<len(banks)):
  sel=[v for j,v in enumerate(banks) if s>>j&1];u=set().union(*(F[v] for v in sel))
  if u==set(q) and len(u)==sum(len(F[v]) for v in sel):chosen.update(sel);break
 else:raise AssertionError
x=bytes(int(v in chosen) for v in norm);assert sum(x)==N//3 and all(sum(x[v] for v in r)==1 for r in R)
out=dict(t=t,N=N,links=len(links),rank=stats['rank'],dim=stats['dim'],exact=stats['exact'],exact_hull_dim=stats['exact_hull_dim'],parity_words=stats['affine_words'],row_checks=stats['actual_row_checks'],classes=len(D),rowtypes=len(types),stabilizer=stab,high=len(H),low=len(L),regions=regions,W=sum(x),D=0,word_sha=hashlib.sha256(x).hexdigest())
json.dump(dict(N=N,rows=R),open('graph_3749_two_extreme_region_raw.json','w'))
json.dump(out,open('graph_3749_two_extreme_region_result.json','w'),indent=2)
print(out)
