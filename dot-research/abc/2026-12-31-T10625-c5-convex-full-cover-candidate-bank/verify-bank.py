
from itertools import combinations as C
from hashlib import sha256
import json
n=10;a,c=0,5
def mask(T):return sum(1<<i for i in T)
T=list(map(mask,C(range(n),3)));F=list(map(mask,C(range(n),5)))
e=mask((a,c));U=mask(range(1,5));L=mask(range(6,10))
allowed=T[:]
cyc={mask((i,(i+1)%n,(i+2)%n))for i in range(n)}
assert cyc<=set(allowed)
def weak(x,y):
 # A and B are disjoint signed differences. Alternating four labels
 # in cyclic order have exactly the two possible A/B sign strings.
 A=x&~y;B=y&~x
 return not any(((A>>i)&1 and (B>>j)&1 and (A>>k)&1 and (B>>l)&1)or
   ((B>>i)&1 and (A>>j)&1 and (B>>k)&1 and (A>>l)&1)for i,j,k,l in C(range(n),4))
assert all(weak(x,y)for x in cyc for y in allowed)
V=[t for t in allowed if t not in cyc]
# Sort by numeric mask for deterministic cross-language bank.
V=sorted(V);m=len(V);ALL=(1<<m)-1
adj=[sum(1<<j for j,v in enumerate(V)if i!=j and weak(w,v))for i,w in enumerate(V)]
# Enumerate via Bron-Kerbosch with the least available pivot, independently
# from the discovery implementation's maximum-degree pivot.
cl=[]
def bk(R,P,X):
 if not P|X:
  cl.append(R);return
 pivot=((P|X)&-(P|X)).bit_length()-1
 cand=P&~adj[pivot]
 while cand:
  b=cand&-cand;cand^=b;i=b.bit_length()-1
  bk(R|b,P&adj[i],X&adj[i])
  P^=b;X|=b
bk(0,ALL,0);cl.sort()
assert len(cl)==len(set(cl)) and all(x.bit_count()==12 for x in cl)
for x in cl:
 # Explicit maximality and clique validity independent of search state.
 ext=ALL
 z=x
 while z:
  b=z&-z;z^=b;i=b.bit_length()-1
  assert x&~(adj[i]|b)==0
  ext&=adj[i]
 assert not ext
print('ENUM',len(cl),flush=True)
bank=sha256(b''.join(x.to_bytes((m+7)//8,'little')for x in cl)).hexdigest()
# Each clique plus all ten cyclic intervals yields a family of allowed triples.
# For each clique compute its exact five-set safety mask; then invert it.
def covered(t):
 return sum(1<<j for j,s in enumerate(F)if s&t==t)
cov=[covered(t)for t in V]
cc=0
for t in cyc:cc|=covered(t)
NF=(1<<len(F))-1;safe=[]
inv=[0]*len(F)
for i,x in enumerate(cl):
 z=x;v=cc
 while z:
  b=z&-z;z^=b;v|=cov[b.bit_length()-1]
 S=NF^v;safe.append(S)
 z=S
 while z:
  b=z&-z;z^=b;inv[b.bit_length()-1]|=1<<i
safe_sha=sha256(b''.join(x.to_bytes(32,'little')for x in safe)).hexdigest()

# Exact full-cover family pairs; early union completion.
N=(1<<len(cl))-1;badpairs=[];bad=0
for ii,S in enumerate(safe):
 z=S;seen=0
 while z and seen!=N:
  b=z&-z;z^=b;seen|=inv[b.bit_length()-1]
 absent=N^seen;bad+=absent.bit_count()
 while absent:
  b=absent&-absent;absent^=b;jj=b.bit_length()-1
  if ii<=jj:badpairs.append((ii,jj))
assert len(badpairs)==245 and bad==490
print('CANDIDATE_FAMILIES',len({i for pair in badpairs for i in pair}),flush=True)
# For each weak-separation family, independently filter every polygon
# triangulation as an actual lower-hull exact-pair candidate.
T=sorted(T);Tid={t:i for i,t in enumerate(T)}
P2=[mask(p)for p in C(range(n),2)];Pid={p:i for i,p in enumerate(P2)}
def edge(i,j):return 1<<Pid[(1<<i)|(1<<j)]
from functools import lru_cache
@lru_cache(None)
def tri(i,j):
 if j==i+1:return (edge(i,j),)
 if i==j:return (0,)
 return tuple(x|y|edge(i,j)for m in range(i+1,j)for x in tri(i,m)for y in tri(m,j))
G=sorted(set(tri(0,n-1)));assert len(G)==1430
boundary=0
for i in range(n):boundary|=edge(i,(i+1)%n)
te=[]
for t in T:
 s=[i for i in range(n)if t>>i&1]
 te.append(sum(edge(i,j)for i,j in C(s,2)))
notweak=[sum(1<<i for i,t in enumerate(T)if not weak(p,t))for p in P2]
meta=[]
for E in G:
 face=0;connected=0;forb=0
 for i,m in enumerate(te):
  num=(E&m).bit_count()
  if num==3:face|=1<<i
  if num>=2:connected|=1<<i
 assert face.bit_count()==n-2 and E.bit_count()==2*n-3 and E&boundary==boundary
 z=E
 while z:
  b=z&-z;z^=b;forb|=notweak[b.bit_length()-1]
 meta.append((face,connected,forb))
candidate_ids=sorted({i for p in badpairs for i in p})
fam={};choices={};forced={}
for i in candidate_ids:
 F=cyc|{V[j]for j in range(len(V))if cl[i]>>j&1}
 ff=sum(1<<Tid[t]for t in F);fam[i]=sorted(F)
 choices[i]=[j for j,(face,conn,forb)in enumerate(meta)if face&~ff==0 and ff&~conn==0 and ff&forb==0]
 # White clique forcing: any pair with >=3 triple extensions is necessarily
 # a lower pair because a crossing triangulation edge would contradict
 # weak separation with at least one of the three extensions.
 force=0
 for j,p in enumerate(P2):
  if sum(t&p==p for t in F)>=3:force|=1<<j
 forced[i]=force
 assert all(G[j]&force==force for j in choices[i])
proper=~boundary
survivors=[];combinations=0;gone_empty=0;gone_shared=0
for i,j in badpairs:
 if not choices[i] or not choices[j]:gone_empty+=1;continue
 alt=[(x,y)for x in choices[i]for y in choices[j]if G[x]&G[y]&proper==0]
 combinations+=len(alt)
 if alt:survivors.append((i,j,alt))
 else:gone_shared+=1
print('FILTER',json.dumps(dict(candidate_families=len(candidate_ids),empty_family=sum(not choices[i]for i in candidate_ids),unrealizable_pair_filter=gone_empty,shared_only_pair_filter=gone_shared,remaining_pairs=len(survivors),remaining_tri_combinations=combinations,triang_choice_hist={str(k):sum(len(choices[i])==k for i in candidate_ids)for k in sorted(set(map(len,choices.values())))})),flush=True)

# Rank-one common-circuit projection necessary condition for convex PD+ND.
Q4=list(C(range(n),4));qm=[mask(q)for q in Q4];qd=[(mask((q[0],q[2])),mask((q[1],q[3])))for q in Q4]
orders=[]
for lo in range(n):
 for gap in range(n-1):
  hi=(lo+gap+1)%n
  a=[(lo+i)%n for i in range(1,gap+1)]
  b=[(lo-i)%n for i in range(1,9-gap)]
  assert sorted([lo,hi]+a+b)==list(range(n))
  for pos in C(range(8),len(a)):
   pp=set(pos);ia=iter(a);ib=iter(b)
   orders.append((lo,)+tuple(next(ia)if i in pp else next(ib)for i in range(8))+(hi,))
assert len(orders)==len(set(orders))==2560
ord_masks=[]
for o in orders:
 rank={v:i for i,v in enumerate(o)};m0=m1=0
 for qidx,q in enumerate(Q4):
  e=mask((min(q,key=lambda i:rank[i]),max(q,key=lambda i:rank[i])))
  if e==qd[qidx][0]:m0|=1<<qidx
  if e==qd[qidx][1]:m1|=1<<qidx
 ord_masks.append((m0,m1))
def force_triples(F):
 a=b=0
 for i,Q in enumerate(qm):
  d0,d1=qd[i]
  if any(t&Q==d0 for t in F):a|=1<<i
  if any(t&Q==d1 for t in F):b|=1<<i
 assert not a&b
 return a,b
def force_edges(E):
 a=b=0
 for i,(d0,d1)in enumerate(qd):
  if E>>Pid[d0]&1:a|=1<<i
  if E>>Pid[d1]&1:b|=1<<i
 assert not a&b
 return a,b
ft={i:force_triples(fam[i])for i in candidate_ids}
fe=[force_edges(E)for E in G]
@lru_cache(None)
def admissible(c0,c1):
 plus=minus=0
 for i,(d0,d1)in enumerate(ord_masks):
  if not (c0&d0 or c1&d1):plus|=1<<i
  if not (c0&d1 or c1&d0):minus|=1<<i
 return plus,minus
proj=[]
for i,j in badpairs:
 a0,a1=ft[i];b0,b1=ft[j];c0,c1=a0&b0,a1&b1;p,m=admissible(c0,c1)
 proj.append((i,j,c0,c1,p,m))
print('RANK1_TRIPLES',json.dumps(dict(no_common_sign=sum(not (c0|c1)for i,j,c0,c1,p,m in proj),remaining=sum(bool(p|m)for i,j,c0,c1,p,m in proj),plus_orders=sum(p.bit_count()for i,j,c0,c1,p,m in proj),minus_orders=sum(m.bit_count()for i,j,c0,c1,p,m in proj))),flush=True)
edge_proj=[]
for i,j,alt in survivors:
 a0,a1=ft[i];b0,b1=ft[j]
 for x,y in alt:
  x0,x1=fe[x];y0,y1=fe[y];A0,A1=a0|x0,a1|x1;B0,B1=b0|y0,b1|y1
  assert not (A0&A1 or B0&B1)
  c0,c1=A0&B0,A1&B1;p,m=admissible(c0,c1)
  if p|m:edge_proj.append((i,j,x,y,c0,c1,p,m))
print('RANK1_PAIR_TRI',json.dumps(dict(remaining_pairs=len({(i,j)for i,j,x,y,c0,c1,p,m in edge_proj}),remaining_combinations=len(edge_proj),plus_orders=sum(p.bit_count()for i,j,x,y,c0,c1,p,m in edge_proj),minus_orders=sum(m.bit_count()for i,j,x,y,c0,c1,p,m in edge_proj))),flush=True)

print('BOTH_RANK1',json.dumps(dict(triple_pairs=sum(bool(p and m)for i,j,c0,c1,p,m in proj),triangle_pairs=len({(i,j)for i,j,x,y,c0,c1,p,m in edge_proj if p and m}),tri_combos=sum(bool(p and m)for i,j,x,y,c0,c1,p,m in edge_proj))),flush=True)
# Compact raw bank only. All projections/tri choices replay from source.
print('CERT',json.dumps(dict(bank_sha256=bank,safety_sha256=safe_sha,badpairs=badpairs,families=[[i,fam[i],choices[i]]for i in candidate_ids],triangulations=G,boundary=boundary),separators=(',',':')))
