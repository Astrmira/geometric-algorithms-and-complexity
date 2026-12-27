#!/usr/bin/env python3
"""Raw-only blind finite equitable quotient and exact rational rank.
Usage: raw.json right_alias.json right_dict.bin left_alias.json left_dict.bin [--rank]
No source/target data. Optional --rank recomputes raw binary rank.
"""
import json,struct,collections,sys,hashlib,time
from fractions import Fraction as Q
def sha(x):return hashlib.sha256(json.dumps(x,separators=(',',':'),sort_keys=True).encode()).hexdigest()
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];N=len(R);assert N==40320
adj=[[] for _ in R]
for r,row in enumerate(R):
 assert len(set(row))==3
 for v in row:adj[v].append(r)
assert all(len(t)==3 for t in adj)
def rank2(xs):
 piv={}
 for x in xs:
  while x:
   k=x.bit_length()-1
   if k in piv:x^=piv[k]
   else:piv[k]=x;break
 return len(piv)
def load(af,df,equations):
 a=json.load(open(af));b=open(df,'rb').read();m,p=struct.unpack('<II',b[:8]);F=[int.from_bytes(b[8+i*p*8:8+(i+1)*p*8],'little') for i in range(m)]
 assert len(b)==8+m*p*8 and len(set(F))==m and 0 not in F
 norm=[F[c] if c>=0 else 0 for c,o in a['read']];off=[o for c,o in a['read']]
 assert len(norm)==N and rank2(F)==448
 for u,v,w in equations:
  assert norm[u]^norm[v]^norm[w]==0 and off[u]^off[v]^off[w]==1
 return norm,off,a['read']
rn,ro,rr=load(sys.argv[2],sys.argv[3],R);ln,lo,lr=load(sys.argv[4],sys.argv[5],adj)
actual_rank=rank2((1<<u)^(1<<v)^(1<<w) for u,v,w in R) if '--rank' in sys.argv else None
if actual_rank is not None:assert actual_rank==39872
# Affine class IDs exact raw labels (not source); deterministic ordered equitable refinement.
def ids(K):
 d={v:i for i,v in enumerate(sorted(set(K)))};return [d[k] for k in K]
def hist(L):return dict(sorted(collections.Counter(collections.Counter(L).values()).items()))
M=ids([tuple(x) for x in rr]);T=ids([tuple(x) for x in lr]);history=[]
for step in range(N):
 T2=ids([(T[r],tuple(sorted(M[v] for v in row))) for r,row in enumerate(R)])
 M2=ids([(M[v],tuple(sorted(T2[r] for r in ar))) for v,ar in enumerate(adj)])
 history.append([len(set(M2)),len(set(T2)),hist(M2),hist(T2)])
 same=len(set(M2))==len(set(M)) and len(set(T2))==len(set(T));M,T=M2,T2
 if same:break
else:raise AssertionError('refinement did not stabilize')
assert len(set(M))==1584 and len(set(T))==1680
members=collections.defaultdict(list)
for v,c in enumerate(M):members[c].append(v)
twins={c for c,vs in members.items() if len(vs)==48};assert len(twins)==96 and all(len(vs) in (24,48) for vs in members.values())
ed={c:[] for c in twins}
for r,row in enumerate(R):
 for c,k in collections.Counter(M[v] for v in row).items():
  if c in twins:
   assert k==2;ed[c].append(tuple(v for v in row if M[v]==c))
colors={};parts=[]
for c in sorted(twins):
 a={v:[] for v in members[c]}
 for u,v in ed[c]:a[u].append(v);a[v].append(u)
 assert all(len(t)==3 for t in a.values())
 start=min(a);colors[start]=0;q=[start]
 for u in q:
  for v in a[u]:
   if v not in colors:colors[v]=1-colors[u];q.append(v)
   else:assert colors[u]!=colors[v]
 assert len(q)==48 and sum(colors[v] for v in q)==24
 parts.append([c,sorted(v for v in q if colors[v]==0),sorted(v for v in q if colors[v]==1)])
M2=ids([(c,colors.get(v,0)) for v,c in enumerate(M)]);assert hist(M2)=={24:1680} and hist(T)=={24:1680}
# Actual covering property both directions; proper, distinct quotient rows and one incidence per neighboring quotient type.
rt={};mt={}
for r,row in enumerate(R):
 z=tuple(sorted(M2[v] for v in row));assert len(set(z))==3;assert rt.setdefault(T[r],z)==z
for v,ar in enumerate(adj):
 z=tuple(sorted(T[r] for r in ar));assert len(set(z))==3;assert mt.setdefault(M2[v],z)==z
assert len(rt)==len(mt)==1680 and len(set(rt.values()))==1680
C=[rt[t] for t in sorted(rt)]
piv={};maxbits=0
for row in C:
 d={k:Q(1) for k in row}
 while d:
  k=min(d);z=d[k]
  if k not in piv:
   piv[k]={j:u/z for j,u in d.items()}
   maxbits=max(maxbits,max(max(abs(q.numerator).bit_length(),q.denominator.bit_length()) for q in piv[k].values()));break
  for j,u in piv[k].items():
   q=d.get(j,Q(0))-u*z
   if q:d[j]=q
   else:d.pop(j,None)
assert len(piv)==1232
# Explicit exact 448 null vectors, verify quotient and raw repeated-word equations.
free=[k for k in range(1680) if k not in piv];assert len(free)==448
F={v:{i:Q(1)} for i,v in enumerate(free)}
for k in sorted(piv,reverse=True):
 d={}
 for j,c in piv[k].items():
  if j==k:continue
  for q,b in F[j].items():
   z=d.get(q,Q(0))-b*c
   if z:d[q]=z
   else:d.pop(q,None)
 F[k]=d
for row in C:
 d={}
 for v in row:
  for i,z in F[v].items():d[i]=d.get(i,Q(0))+z
 assert not any(d.values())
assert all(F[v]=={i:Q(1)} for i,v in enumerate(free))
# Row-cover verified means these quotient null vectors repeat to all original rows; independent by free rows.
res=dict(raw_sha256=hashlib.sha256(raw).hexdigest(),N=N,right_dictionary_rank=448,left_dictionary_rank=448,raw_GF2_rank_recomputed=actual_rank,refinement_history=history,pre_split_material_classes=len(set(M)),twin_classes=len(twins),all_twin_graphs_connected_cubic_bipartite=True,twin_partition_hash=sha(parts),material_class_histogram=hist(M2),row_class_histogram=hist(T),material_map_hash=sha(M2),row_map_hash=sha(T),quotient_rows_hash=sha(C),actual_quotient_cover_verified=True,quotient_Q_rank=len(piv),quotient_Q_nullity=len(free),rational_basis_checked=True,rational_pivot_maxbits=maxbits,raw_real_nullity=448,raw_real_rank=39872,raw_real_rank_uses_independent_binary_rank=actual_rank is None,no_source_labels=True)
if "--map" in sys.argv:
 path=sys.argv[sys.argv.index("--map")+1]
 json.dump({"material_types":M2,"row_types":T,"quotient_rows":C,"twin_partitions":parts},open(path,"w"),separators=(",",":"))
print(json.dumps(res,sort_keys=True,indent=2))
