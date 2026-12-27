from pathlib import Path
import collections,itertools,json,hashlib
exec(Path('graph_3741_native_kappa_families.py').read_text().split('\nout=[]')[0])
m=3
# Per group modules0..3 original K4 vertices; 4..9 original edge-rowtypes 01,02,03,12,13,23.
edges=list(itertools.combinations(range(4),2));Eid={e:4+i for i,e in enumerate(edges)};ori={(0,1):0,(2,3):2,(0,2):0,(0,3):3,(1,2):2,(1,3):1}
R=fresh(10*m);spec=[];xmods=[]
for i in range(m):
 k=10*i
 for a,b in edges:
  v=Eid[a,b];othersa=[e for e in edges if a in e];othersb=[e for e in edges if b in e]
  spec.append((k+a,othersa.index((a,b)),k+v,0,0 if ori[a,b]==a else 1))
  spec.append((k+b,othersb.index((a,b)),k+v,1,0 if ori[a,b]==b else 1))
 xmods.extend([k+Eid[0,1],k+Eid[2,3]])
 ymods=[k+Eid[e] for e in edges if e not in ((0,1),(2,3))]
 for a,b in zip(ymods,ymods[1:]):spec.append((a,2,b,2,0))
for a,b in zip(xmods,xmods[1:]):spec.append((a,2,b,2,1))
used=collections.Counter();links=[]
for a,p,b,q,j in spec:
 i=used[a,j];k=used[b,j];assert i<3 and k<3
 used[a,j]+=1;used[b,j]+=1;links.append(swap(R,a,j,i,p,b,j,k,q))
verify_rows(R);N=len(R);A=[sum(1<<v for v in r) for r in R];x0,K=affine(A,(1<<N)-1,N);assert len(K)==4*m+1
norm=[sum(((x>>v)&1)<<i for i,x in enumerate(K)) for v in range(N)];D=set(norm);stab=[h for h in {min(D)^x for x in D} if {x^h for x in D}==D];assert stab==[0]
types=collections.Counter(tuple(sorted(norm[v] for v in r)) for r in R);F=collections.defaultdict(set)
for r in types:
 assert len(set(r))==3
 for v in r:F[v].add(r)
H={v for v in F if len(F[v])>=3};L=set(F)-H;assert len(H)==m+1 and rank(H)==m+1 and len(L)==12*m and all(len(F[v])==2 for v in L)
adj={r:set() for r in types}
for v in L:a,b=F[v];adj[a].add(b);adj[b].add(a)
unseen=set(adj);regions=[]
while unseen:
 a=min(unseen);S=[a];unseen.remove(a)
 for r in S:
  for s in sorted(adj[r]&unseen):unseen.remove(s);S.append(s)
 B=sorted(set().union(*map(set,S))&H);assert len(S)==10 and len(B)==2 and all(len(H.intersection(r))<=1 for r in S)
 banks=sorted(v for v in L if F[v]<=set(S));assert len(banks)==12;tab={}
 for mask in range(1<<12):
  chosen=[v for i,v in enumerate(banks) if mask>>i&1];U=set().union(*(F[v] for v in chosen))
  if len(U)==sum(len(F[v]) for v in chosen):tab.setdefault(frozenset(U),chosen)
 # Candidate whole high pool P. Singleton relation local, fixed zero demonstrably impossible.
 allowed=[]
 for code in range(4):
  chosen={v for i,v in enumerate(B) if code>>i&1};need=frozenset(r for r in S if not chosen.intersection(r))
  if need in tab:allowed.append(code)
 assert len(allowed)==1 and allowed[0]!=0
 regions.append((S,B,tab,allowed))
# Mechanical conjunction of local singleton constraints.
pin={}
for S,B,tab,C in regions:
 for i,v in enumerate(B):
  b=C[0]>>i&1;assert v not in pin or pin[v]==b;pin[v]=b
assert set(pin)==H
chosen={v for v,b in pin.items() if b}
for S,B,tab,C in regions:
 need=frozenset(r for r in S if not chosen.intersection(r));chosen.update(tab[need])
x=bytes(int(v in chosen) for v in norm);assert sum(x)==N//3 and all(sum(x[v] for v in r)==1 for r in R)
out=dict(m=m,N=N,links=len(links),rank=N-len(K),dim=len(K),classes=len(D),rowtypes=len(types),high=len(H),high_rank=rank(H),low=len(L),fixed_zero_final_pool=0,default_pool=len(H),default_ones=sum(pin.values()),region_count=len(regions),region_allowed=[C for S,B,t,C in regions],physical_W=sum(x),physical_D=0,row_checks=N,stabilizer=stab,word_sha=hashlib.sha256(x).hexdigest())
json.dump(dict(N=N,rows=R),open('graph_3755_free_default_K4_raw.json','w'))
json.dump(out,open('graph_3755_free_default_K4_result.json','w'),indent=2)
print(out)
