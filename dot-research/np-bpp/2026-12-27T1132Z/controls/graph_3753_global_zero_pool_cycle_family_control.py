from pathlib import Path
import collections,itertools,json,hashlib
exec(Path('graph_3741_native_kappa_families.py').read_text().split('\nout=[]')[0])
import sys
m=int(sys.argv[1]) if len(sys.argv)>1 else 1;assert m==1 or m>=5;g=3*m
# m root core copies followed by groups of 3 six-cycles; group h index=i//m.
R=fresh(m+18*g);spec=[]
for i in range(m-1):spec.append((i,0,i+1,0,0))
order=list(range(0,m,2))+list(range(1,m,2))
for a,b in zip(order,order[1:]):
 assert abs(a-b)>1;spec.append((a,1,b,1,1))
for i in range(g):
 base=m+18*i
 for c in range(3):
  k=base+6*c
  for j in range(6):spec.append((k+j,1,k+(j+1)%6,0,0 if j<5 else 1))
 for c in range(2):
  for j in (1,2,4,5):spec.append((base+6*c+j,2,base+6*(c+1)+j,2,0 if j==5 else 1))
for h in range(3):
 # choose separate root attachment for h2 when several core copies.
 prev=(order[-1] if h==1 else 0);slot=h
 for i in range(h*m,(h+1)*m):
  for c in range(3):
   for j in (0,3):
    u=m+18*i+6*c+j;spec.append((prev,slot,u,2,1));prev=u;slot=2
used=collections.Counter();links=[]
for a,p,b,q,j in spec:
 i=used[a,j];k=used[b,j];assert i<3 and k<3
 used[a,j]+=1;used[b,j]+=1
 links.append(swap(R,a,j,i,p,b,j,k,q))
verify_rows(R);N=len(R);E=[sum(1<<v for v in r) for r in R];x0,K=affine(E,(1<<N)-1,N);assert len(K)==2+6*g
NM=[sum(((x>>v)&1)<<i for i,x in enumerate(K)) for v in range(N)];D=set(NM);stab=[h for h in {min(D)^x for x in D} if {x^h for x in D}==D];assert stab==[0]
T=collections.Counter(tuple(sorted(NM[v] for v in r)) for r in R);F=collections.defaultdict(set)
for r in T:
 assert len(set(r))==3
 for v in r:F[v].add(r)
H={v for v in F if len(F[v])>=3};L=set(F)-H;assert len(H)==3+4*g and len(L)==18*g and all(len(F[v])==2 for v in L)
core=[r for r in T if set(r)<=H];assert len(core)==1 and T[core[0]]==9*m
protected=set().union(*map(set,core));pool=H-protected;assert rank(H)==2+3*g
# All individual free labels have no contained low edge, despite eventual exact simultaneous zero.
assert all(not any(F[v]<=F[h] for v in L) for h in pool)
adj={r:set() for r in T if r not in core}
for v in L:
 a,b=F[v];adj[a].add(b);adj[b].add(a)
unseen=set(adj);regions=[]
while unseen:
 a=min(unseen);S=[a];unseen.remove(a)
 for r in S:
  for n in sorted(adj[r]&unseen):unseen.remove(n);S.append(n)
 assert len(S)==6 and all(len(adj[r])==2 for r in S)
 B=sorted(set().union(*(set(r) for r in S))&H);assert len(B)==5 and len(set(B)&protected)==1
 banks=sorted(v for v in L if F[v]<=set(S));assert len(banks)==6
 table={}
 for code in range(1<<len(banks)):
  sel=[v for i,v in enumerate(banks) if code>>i&1];U=set().union(*(F[v] for v in sel))
  if len(U)==sum(len(F[v]) for v in sel):table.setdefault(frozenset(U),sel)
 regions.append((S,B,table))
# Exact full universal response cube tester; pool starts all unprotected high labels.
def universal(S,B,table,pins):
 rest=[v for v in B if v not in pins]
 for code in range(1<<len(rest)):
  chosen={v for i,v in enumerate(rest) if code>>i&1}
  need=frozenset(r for r in S if not set(r)&chosen)
  if need not in table:return False
 return True
before=sum(universal(S,B,table,set()) for S,B,table in regions);assert before==0
Z=set(pool);rounds=0;tests=0
while True:
 restore=set()
 for S,B,table in regions:
  if not Z.intersection(B):continue
  tests+=1
  if not universal(S,B,table,Z):restore.update(Z.intersection(B))
 if not restore:break
 Z-=restore;rounds+=1
assert Z==pool
# Backfill after choosing one protected class; no prior target read.
chosen={min(protected)}
for S,B,table in regions:
 need=frozenset(r for r in S if not set(r)&chosen);chosen.update(table[need])
x=bytes(int(v in chosen) for v in NM);assert sum(x)==N//3 and all(sum(x[v] for v in r)==1 for r in R)
# Recheck universal response certificates for every retained core assignment.
checks=0
for h in protected:
 Y={h}
 for S,B,table in regions:
  need=frozenset(r for r in S if not set(r)&Y);Y.update(table[need])
 x=bytes(int(v in Y) for v in NM);assert sum(x)==N//3 and all(sum(x[v] for v in r)==1 for r in R);checks+=N
out=dict(m=m,N=N,links=len(links),dim=len(K),rank=N-len(K),classes=len(D),rowtypes=len(T),high=len(H),high_rank=rank(H),protected=len(protected),pool=len(pool),pool_rank=rank(pool),remaining_rank=rank(protected),regions=len(regions),universal_before=before,universal_after=len(regions),restoration_rounds=rounds,universal_tests=tests,individual_contained_deficit_hist=dict(collections.Counter(sum(T[r] for r in F[v]) for v in pool)),pure_low_D=T[core[0]],pure_low_W=(N-T[core[0]])//3,physical_profiles=3,raw_row_checks=checks,physical_W=N//3,physical_D=0,stabilizer=stab)
json.dump(dict(N=N,rows=R),open(f'graph_3753_global_zero_pool_cycle_m{m}_raw.json','w'))
json.dump(out,open(f'graph_3753_global_zero_pool_cycle_m{m}_result.json','w'),indent=2)
print(out)
