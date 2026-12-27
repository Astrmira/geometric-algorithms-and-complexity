from pathlib import Path
import collections,itertools,json,hashlib
exec(Path('graph_3741_native_kappa_families.py').read_text().split('\nout=[]')[0])
t=3;R=fresh(3*t);spec=[]
for i in range(t):
 k=3*i
 # r1=(a,b,h1), r2=(a,c,h2), r3=(b,c,h3)
 spec.extend([(k,1,k+2,0,0),(k+1,1,k+2,1,1),(k,0,k+1,0,0 if i==0 else 1)])
for i in range(t-1):
 for r,j in [(0,0),(1,0),(2,1)]:spec.append((3*i+r,2,3*(i+1)+r,2,j))
used=collections.Counter();links=[]
for a,p,b,q,j in spec:
 i=used[a,j];k=used[b,j];assert i<3 and k<3
 used[a,j]+=1;used[b,j]+=1
 links.append(swap(R,a,j,i,p,b,j,k,q))
verify_rows(R);N=len(R);E=[sum(1<<v for v in r) for r in R];stats,NM,K,x0=evaluate(R,E,(1<<N)-1);assert stats['dim']==t+2 and stats['exact']==4
D=set(NM);stab=[h for h in {min(D)^x for x in D} if {x^h for x in D}==D];assert stab==[0]
types=collections.Counter(tuple(sorted(NM[v] for v in r)) for r in R);F=collections.defaultdict(set)
for r in types:
 for v in r:F[v].add(r)
H=set(v for v in F if len(F[v])>=3);L=set(F)-H;assert len(H)==3 and len(L)==3*t and all(len(F[v])==2 for v in L)
H0=sorted(H);assert rank(H0)==2 and H0[0]^H0[1]^H0[2]==0
adj={r:set() for r in types}
for v in L:
 a,b=F[v];adj[a].add(b);adj[b].add(a)
unseen=set(adj);regions=[]
while unseen:
 a=min(unseen);S=[a];unseen.remove(a)
 for r in S:
  for s in sorted(adj[r]&unseen):unseen.remove(s);S.append(s)
 assert len(S)==3 and all(len(adj[r])==2 for r in S) and all(len(H.intersection(r))==1 for r in S)
 banks=sorted(v for v in L if F[v]<=set(S));assert len(banks)==3
 regions.append((S,banks))
# All four affine high phases and actual matching completion.
records=[];allrowchecks=0
for w in range(8):
 if w.bit_count()%2!=1:continue
 high={v for j,v in enumerate(H0) if w>>j&1};chosen=set(high);mandatory_edges=[]
 for S,banks in regions:
  active={r for r in S if not high.intersection(r)};witnesses=[]
  for code in range(1<<len(banks)):
   sel=[v for j,v in enumerate(banks) if code>>j&1];U=set().union(*(F[v] for v in sel))
   if len(U)==sum(len(F[v]) for v in sel) and U==active:witnesses.append(sel)
  assert len(witnesses)==1
  chosen.update(witnesses[0]);mandatory_edges.append(witnesses[0])
 x=bytes(int(v in chosen) for v in NM);assert sum(x)==N//3 and all(sum(x[v] for v in r)==1 for r in R);allrowchecks+=N
 records.append(dict(high_bits=w,physical_W=sum(x),physical_D=0,word_sha=hashlib.sha256(x).hexdigest(),region_edges=mandatory_edges))
for i,(S,banks) in enumerate(regions):assert {v for r in records for v in r['region_edges'][i]}==set(banks)
out=dict(t=t,N=N,links=len(links),rank=stats['rank'],dim=stats['dim'],exact=stats['exact'],exact_hull_dim=stats['exact_hull_dim'],parity_words=stats['affine_words'],row_checks=stats['actual_row_checks'],classes=len(D),rowtypes=len(types),stabilizer=stab,high_rank=rank(H0),high_count=len(H),low_count=len(L),regions=len(regions),all_three_edges_necessary=True,physical_high_phase_checks=allrowchecks,profiles=records)
json.dump(dict(N=N,rows=R),open('graph_3750_nonbip_triangle_phase_raw.json','w'))
json.dump(out,open('graph_3750_nonbip_triangle_phase_result.json','w'),indent=2)
print({k:v for k,v in out.items() if k!='profiles'})
