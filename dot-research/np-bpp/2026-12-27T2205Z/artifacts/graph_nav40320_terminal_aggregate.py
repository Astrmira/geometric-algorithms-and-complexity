#!/usr/bin/env python3
"""Actual H-cycle shore aggregate / terminal group L1 lower, conditional b=0 and clean H & K-pair menus."""
import json,collections,itertools,sys
X=json.load(open(sys.argv[1]));R=json.load(open(sys.argv[2]))['rows'];regions=json.load(open(sys.argv[3]));M={}
for line in open(sys.argv[4]):
 if line.startswith('REGION'):cur=int(line.split()[1]);M[cur]=set()
 elif line.strip():M[cur].add(int(line.split()[3],16).bit_count())
regpair={tuple(x['K_comp_ids']):x['start'] for x in regions}
TL={v for r in X['terminal'] for v in R[r]};C3={v:i for i,c in enumerate(X['graphs'][3]) for v in c['vertices']};D=collections.defaultdict(list)
for r,u,v,b in X['E3']:D[b].append(C3[u])
C1={v:i for i,c in enumerate(X['graphs'][1]) for v in c['vertices']};col={v:0 for c in X['graphs'][1] for v in c['shore0']};col.update({v:1 for c in X['graphs'][1] for v in c['shore1']})
J=collections.Counter(v for r,u,w,b in X['E2'] for v in (u,w));mods=collections.defaultdict(list)
for r,u,v,c in X['E2']:
 if J[u]==1:
  d,e=(u,v) if u in TL else (v,u)
  assert len(D[d])==1 and len(D[e])==2
  mods[D[d][0]].append((regpair[tuple(sorted(D[e]))],C1[c],c,d,e,r))
assert len(mods)==24 and all(len(x)==72 for x in mods.values())
groups=collections.defaultdict(list)
for t,rows in mods.items():groups[tuple(sorted(set(h for k,h,*_ in rows)))].append(t)
assert sorted(map(len,groups))==[9,10,13] and all(len(ts)==8 for ts in groups.values())
info={};weights=[];options=[];phase_keys=[]
for g,(hs,ts) in enumerate(sorted(groups.items())):
 t0=min(ts);r0=mods[t0];counts=collections.Counter(h for k,h,*_ in r0);ori={h:col[c] for k,h,c,*_ in r0}
 ws=[counts[h] for h in hs];assert sum(ws)==72;weights.append(ws);phase_keys.append(list(hs))
 subset={0}
 for w in ws:subset|={s+w for s in list(subset)}
 options.append(sorted(subset))
 for t in ts:
  rows=mods[t];assert len({k for k,*_ in rows})==1 and collections.Counter(h for k,h,*_ in rows)==counts
  sign={col[c]^ori[h] for k,h,c,*_ in rows};assert len(sign)==1
  info[t]=(g,sign.pop(),next(k for k,*_ in rows))
tg=[]
for ids,rs in X['terminal_groups']:
 assert len(rs)==72 and len(set(info[t][0] for t in ids))==3
 tg.append(sorted(ids,key=lambda t:info[t][0]))
# actual exact menu count lower for a given aggregate triple: disjoint owned
# isolated J rows + terminal group rows, no overlap across groups.
def group_cost(cs,ts):
 best=10**9
 for aa in itertools.product(*(M[info[t][2]] for t in ts)):
  d=[max(0,a-c) for a,c in zip(aa,cs)]
  v=sum(max(0,c-a) for a,c in zip(aa,cs))+abs(sum(d)-72)
  best=min(best,v)
 return best
# precompute 3d tables or directly evaluate; 73^3 * 8 * <=64 options
# Cache by group and cs.
from functools import lru_cache
@lru_cache(None)
def gc(i,cs):return group_cost(cs,tg[i])
best=10**9;minwords=[];hist=collections.Counter();zero=0
for vals in itertools.product(*options):
 cost=0
 for i,ts in enumerate(tg):
  cs=tuple(vals[info[t][0]] if info[t][1]==0 else 72-vals[info[t][0]] for t in ts)
  cost+=gc(i,cs)
 hist[cost]+=1
 if cost<best:best=cost;minwords=[vals]
 elif cost==best:minwords.append(vals)
 if cost==0:zero+=1
res=dict(H_phase_group_cycle_counts=[len(x) for x in phase_keys],cycle_weights=weights,reachable_aggregate_counts=[len(x) for x in options],terminal_groups=[[list(info[t]) for t in ts] for ts in tg],terminal_sign_patterns=[tuple(info[t][1] for t in ts) for ts in tg],total_aggregate_triples=sum(hist.values()),minimum_disjoint_J_terminal_L1_lower=best,minimum_aggregate_examples=minwords[:20],minimum_aggregate_count=len(minwords),zero_aggregate_count=zero,conditional_b_zero_clean_H_cycles_and_exact_K_pair_menus=True,actual_row_ownership_disjoint=True)
print(json.dumps(res,indent=2,sort_keys=True))
