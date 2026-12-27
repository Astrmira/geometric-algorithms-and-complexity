#!/usr/bin/env python3
"""Actual twin-menu affine boundary + external pair/H-cycle parity projection, no source labels."""
import json,collections,sys
R=json.load(open(sys.argv[1]))['rows'];a=json.load(open(sys.argv[2]))['read'];regions=json.load(open(sys.argv[3]));byid={x['start']:x for x in regions}
menus={};cur=None
for line in open(sys.argv[4]):
 if line.startswith('REGION'):cur=int(line.split()[1]);menus[cur]=[]
 elif line.strip():menus[cur].append(int(line.split()[3],16))
def basis(xs):
 piv={}
 for x in xs:
  y=x
  while y:
   k=y.bit_length()-1
   if k in piv:y^=piv[k]
   else:piv[k]=y;break
 return list(piv.values())
Z=[];AZ={};menu_rank=[];offset=0;menu_coords=[]
for x in regions:
 bs=basis(menus[x['start']]);menu_rank.append(len(bs))
 for j,z in enumerate(x['zero_ids']):
  AZ[z]=sum(((b>>j)&1)<<(offset+i) for i,b in enumerate(bs));Z.append(z)
 coords=[]
 for v in menus[x["start"]]:
  q=next(q for q in range(1<<len(bs)) if v==__import__("functools").reduce(int.__xor__,[b for i,b in enumerate(bs) if q>>i&1],0))
  coords.append((q<<offset,v.bit_count()))
 menu_coords.append(coords);offset+=len(bs)
K={z:i for i,z in enumerate(Z)};dim=offset;assert len(K)==3456
deg=collections.Counter(v for row in R if any(a[w][0]<0 for w in row) for v in row if a[v][0]>=0)
B={v for v,d in deg.items() if d==1};BF={};BM={};BP={}
for rid,row in enumerate(R):
 zz=[v for v in row if a[v][0]<0]
 if zz:
  z=zz[0];u,v=sorted(v for v in row if v!=z)
  if u in B:
   assert v in B;BF[u]=1<<K[z];BF[v]=(1<<K[z])|(AZ[z]<<len(K));BM[u]=BM[v]=z;BP[u]=0;BP[v]=1<<rid
assert len(BF)==len(B)==6912
H=collections.defaultdict(list)
for r,row in enumerate(R):
 if any(a[v][0]<0 for v in row):continue
 bb=[v for v in row if v in B]
 if bb:
  assert len(bb)==1;b=bb[0];u,v=[v for v in row if v!=b];H[u].append((v,b,r));H[v].append((u,b,r))
# Build phase path readouts via actual spanning forest, then each non-tree edge gives parity row.
path={};pr={};color={};tree=set();cyc=[];comp=[]
for root in sorted(H):
 if root in path:continue
 path[root]=0;pr[root]=0;color[root]=0;q=[root]
 for u in q:
  for v,b,r in H[u]:
   if v not in path:path[v]=path[u]^BF[b];pr[v]=pr[u]^BP[b]^(1<<r);color[v]=color[u]^1;tree.add(r);q.append(v)
   else:assert color[u]^color[v]==1
 comp.append(q)
for u in H:
 for v,b,r in H[u]:
  if u<v and r not in tree:cyc.append((path[u]^path[v]^BF[b],pr[u]^pr[v]^BP[b]^(1<<r)))
# Eliminate k variables first, obtain exact projected t-space equations.
piv={};proj=[]
for x,w in cyc:
 while x & ((1<<len(K))-1):
  k=(x&-x).bit_length()-1
  if k in piv:y,z=piv[k];x^=y;w^=z
  else:piv[k]=(x,w);break
 else:proj.append((x>>len(K),w))
# Keep independent projected menu equations plus exact physical error provenance.
# Zero-coefficient equations are separately valid consistency checks; do not discard for global feasibility.
pp={};zero_proofs=[]
for x,w in proj:
 while x:
  k=x.bit_length()-1
  if k in pp:y,z=pp[k];x^=y;w^=z
  else:pp[k]=(x,w);break
 else:
  if w:zero_proofs.append(w)
pb=list(pp.values());d=len(pb)
def sig(t):return sum(((t&x).bit_count()%2)<<i for i,(x,w) in enumerate(pb))
physical_sigs=[sum(((w>>r)&1)<<i for i,(x,w) in enumerate(pb)) for r in range(len(R))]
# Independently derive original equations over physical x and menu t for each projected proof.
# For each active-mask coefficient row, actual XOR of H/external pair rows cancels every ordinary material.
for x,w in pb:
 odd=set();ts=0;zpar=0
 z=w
 while z:
  bit=z&-z;r=bit.bit_length()-1;z^=bit
  for v in R[r]:
   if v in AZ:ts^=AZ[v];zpar^=1
   elif v in odd:odd.remove(v)
   else:odd.add(v)
 assert not odd and ts==x and zpar==w.bit_count()%2
# Pure consistency witnesses have zero menu coefficients. Verify physical row support
# cancels every ordinary material and every active-menu coefficient; affine constant zero.
for w in zero_proofs:
 odd=set();t=0;zpar=0;z=w
 while z:
  bit=z&-z;r=bit.bit_length()-1;z^=bit
  for v in R[r]:
   if v in AZ:t^=AZ[v];zpar^=1
   elif v in odd:odd.remove(v)
   else:odd.add(v)
 assert not odd and not t and zpar==w.bit_count()%2
pure=[sum(((w>>r)&1)<<j for j,w in enumerate(zero_proofs)) for r in range(len(R))]
# Exact reachability of full projection with at most two distinct physical error rows.
# For two rows pure signatures must coincide; count group types and combine their 8-bit parts.
groups=collections.defaultdict(collections.Counter)
for r in range(len(R)):groups[pure[r]][physical_sigs[r]]+=1
D2={0:0}
for s,n in groups.get(0,{}).items():
 if s:D2[s]=1
for g in groups.values():
 for s in g:
  for t in g:
   if s!=t:D2.setdefault(s^t,2)
full_low_hist=dict(sorted(collections.Counter(D2.values()).items()))
# Meet in the middle for full consistency through weight four. Distinct physical
# signatures suffice for minimum nonzero syndrome; duplicates cancel. Any overlap
# of pair+pair or singleton+pair implies a shorter valid syndrome already recorded.
fullsig=sorted({(g,s) for g,C in groups.items() for s in C if g or s})
pairs=collections.defaultdict(set)
for i,(g,s) in enumerate(fullsig):
 for h,t in fullsig[i+1:]:pairs[g^h].add(s^t)
D4=D2.copy()
for g,s in fullsig:
 for t in pairs.get(g,()):D4.setdefault(s^t,3)
for ss in pairs.values():
 for s in ss:
  for t in ss:D4.setdefault(s^t,4)
full_le4_hist=dict(sorted(collections.Counter(D4.values()).items()))
# Matroid components of full error signatures: independent support spans give additive
# exact syndrome costs. Check whether each of eight projected unit targets lies in
# a different direct component and whether any other components are involved.
V=[(g<<d)|s for g,s in fullsig];vbas=[];vp={};rep={}
for v in V:
 x=v;r=0
 while x:
  k=x.bit_length()-1
  if k in vp:y,z=vp[k];x^=y;r^=z
  else:
   j=len(vbas);vbas.append(v);vp[k]=(x,r^(1<<j));r=1<<j;break
 rep[v]=r
parent=list(range(len(vbas)))
def find(x):
 while parent[x]!=x:parent[x]=parent[parent[x]];x=parent[x]
 return x
for r in rep.values():
 b=(r&-r).bit_length()-1
 while r:
  j=(r&-r).bit_length()-1;r&=r-1;parent[find(j)]=find(b)
target_components=[]
for i in range(d):
 x=1<<i;r=0
 while x:
  k=x.bit_length()-1;assert k in vp;y,z=vp[k];x^=y;r^=z
 cs={find(j) for j in range(len(vbas)) if r>>j&1};target_components.append(sorted(cs))
distinct_unit_components=all(len(c)==1 for c in target_components) and len({c[0] for c in target_components})==d


# Exact tuple count over projected syndrome; these are menu choices only, not original exact word counts.
dp={0:1};weightdp={(0,0):1}
for mc in menu_coords:
 nxt={};nw={}
 for s,c in dp.items():
  for t,a in mc:
   u=s^sig(t);nxt[u]=nxt.get(u,0)+c
 for (s,w),c in weightdp.items():
  for t,a in mc:
   u=s^sig(t);key=(u,w+a);nw[key]=nw.get(key,0)+c
 dp=nxt;weightdp=nw
# shortest physical syndrome using the nonzero actual error signatures (no row reuse needed: any repeated label cancels).
from collections import deque
D={0:0};q=deque([0]);S=set(physical_sigs)-{0}
while q:
 u=q.popleft()
 for s in S:
  v=u^s
  if v not in D:D[v]=D[u]+1;q.append(v)
active_min={}
for (s,w),n in weightdp.items():
 if s in D:active_min[w]=min(active_min.get(w,10**9),D[s])
res=dict(menu_rank_histogram=dict(sorted(collections.Counter(menu_rank).items())),menu_total_dim=dim,external_bpair_variables=len(K),H_materials=len(H),H_components=len(comp),H_rows=sum(len(z) for z in H.values())//2,H_cycle_equations=len(cyc),rank_in_pair_variables=len(piv),projected_menu_equations=len(pb),remaining_menu_affine_dim=dim-len(pb),zero_menu_always_valid=True,exact_H_parity_projection=True,zero_coefficient_error_proofs=len(zero_proofs),pure_error_signature_groups=len(groups),full_projection_syndromes_weight_le2=full_low_hist,full_projection_distinct_nonzero_signatures=len(fullsig),full_projection_syndromes_weight_le4=full_le4_hist,full_error_signature_rank=len(vbas),full_error_components=len(set(find(i) for i in range(len(vbas)))),one_distinct_component_per_menu_unit=distinct_unit_components,target_component_sizes=[len(c) for c in target_components],projected_proof_lengths=[w.bit_count() for x,w in pb],distinct_nonzero_physical_error_signatures=len(S),all_projected_proofs_actual_row_verified=True,total_menu_tuples=sum(dp.values()),syndrome_zero_menu_tuples=dp.get(0,0),projected_reachable_syndromes=len(D),projected_syndrome_distance_histogram=dict(sorted(collections.Counter(D.values()).items())),active_count_reachable=len(active_min),active_count_min_error_histogram=dict(sorted(collections.Counter(active_min.values()).items())),positive_error_count_exceptions=[[k,v] for k,v in active_min.items() if v!=int(k%6!=0)],all_nonzero_error_signatures_unit=all(s.bit_count()==1 for s in S),projected_physical_row_support_union=sum(s!=0 for s in physical_sigs))
print(json.dumps(res,sort_keys=True,indent=2))
