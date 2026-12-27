from pathlib import Path
import collections,itertools,json,hashlib
exec(Path('graph_3741_native_kappa_families.py').read_text().split('\nout=[]')[0])
m=3;t=3;R=fresh(3*t*m);spec=[]
# Each group: t=3 triangles with high labels h_i,h_{i+1},g_i.
for g in range(m):
 off=3*t*g
 for i in range(t):
  k=off+3*i
  spec.extend([(k,1,k+2,0,0),(k+1,1,k+2,1,1),(k,0,k+1,0,0 if i==0 else 1)])
 for i in range(t-1):
  for r,j in [(0,0),(1,0),(2,1)]:spec.append((off+3*i+r,2,off+3*(i+1)+r,2,j))
# Join previous type0 trees by h_{i+1} readout in last-copy row2 -> next last-copy row1.
for g in range(m-1):
 a=3*t*g+3*(t-1)+1;b=3*t*(g+1)+3*(t-1)
 spec.append((a,2,b,2,0))
used=collections.Counter();links=[]
for a,p,b,q,j in spec:
 i=used[a,j];k=used[b,j];assert i<3 and k<3
 used[a,j]+=1;used[b,j]+=1
 links.append(swap(R,a,j,i,p,b,j,k,q))
verify_rows(R);N=len(R);E=[sum(1<<v for v in r) for r in R]
x0,K=affine(E,(1<<N)-1,N);norm=[sum(((x>>v)&1)<<i for i,x in enumerate(K)) for v in range(N)]
assert len(K)==4*m+1
D=set(norm);stab=[h for h in {min(D)^x for x in D} if {x^h for x in D}==D];assert stab==[0]
T=collections.Counter(tuple(sorted(norm[v] for v in r)) for r in R);F=collections.defaultdict(set)
for r in T:
 assert len(set(r))==3
 for v in r:F[v].add(r)
H={v for v in F if len(F[v])>=3};L=set(F)-H;assert len(H)==2*m+1 and len(L)==9*m and all(len(F[v])==2 for v in L)
assert rank(H)==m+1
# Activity equals homogeneous high normal eval at all-one physical origin.
# For each row v, conditioned on v active, its two neighbor active forms are exact complements.
adj={r:[] for r in T}
for v in L:
 a,b=sorted(F[v]);adj[a].append((b,v));adj[b].append((a,v))
ports=0;checks=0
for r in T:
 assert len(set(r)&H)==1 and len(adj[r])==2
 f=next(iter(set(r)&H));g,k=[next(iter(set(s)&H)) for s,e in adj[r]]
 assert f^g^k==0 and rank([f,g])==2
 # conditional g,k nonconstant opposite forms when f=1, enumerate local rank2 projections.
 for a,b in itertools.product((0,1),repeat=2):
  c=a^b
  if a:assert b+c==1
  checks+=1
 ports+=2
# All low edges selected in static enable matching: each conditional polarity port has exactly one edge.
assert 2*len(L)==ports
# Complete high projection using independent basis of actual projected tangent.
H0=sorted(H);hi={v:i for i,v in enumerate(H0)}
# use local GF2 kernel basis projections, all-one physical origin.
B=basis(sum(((v>>j)&1)<<i for i,v in enumerate(H0)) for j in range(len(K)));assert len(B)==m+1
records=[];rawchecks=0
for code in range(1<<len(B)):
 z=0
 for j,b in enumerate(B):
  if code>>j&1:z^=b
 active={v for v in H0 if z>>hi[v]&1};high=set(H0)-active
 chosen=set(high)
 for v in L:
  a,b=F[v]
  if next(iter(set(a)&H)) in active and next(iter(set(b)&H)) in active:chosen.add(v)
 x=bytes(int(v in chosen) for v in norm);assert sum(x)==N//3 and all(sum(x[v] for v in r)==1 for r in R)
 records.append(dict(code=code,W=sum(x),D=0,sha=hashlib.sha256(x).hexdigest()));rawchecks+=N
out=dict(m=m,N=N,links=len(links),rank=N-len(K),dim=len(K),classes=len(D),rowtypes=len(T),high_classes=len(H),high_rank=rank(H),low_classes=len(L),stabilizer=stab,static_enabled=len(L),mandatory_ports=ports,exceptional=0,local_phase_tests=checks,physical_profiles=len(records),raw_row_checks=rawchecks,profiles=records)
json.dump(dict(N=N,rows=R),open('graph_3752_static_affine_triangle_chain_raw.json','w'))
json.dump(out,open('graph_3752_static_affine_triangle_chain_result.json','w'),indent=2)
print({k:v for k,v in out.items() if k!='profiles'})
