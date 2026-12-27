#!/usr/bin/env python3
"""Exact actual phase-dependent J component menus and terminal aggregate lower (b=0, H exact)."""
import json,collections,itertools,sys,numpy as np
X=json.load(open(sys.argv[1]));R=json.load(open(sys.argv[2]))['rows'];regions=json.load(open(sys.argv[3]));M={}
for line in open(sys.argv[4]):
 if line.startswith('REGION'):cur=int(line.split()[1]);M[cur]=set()
 elif line.strip():M[cur].add(int(line.split()[3],16).bit_count())
regpair={tuple(x['K_comp_ids']):x['start'] for x in regions};TL={v for r in X['terminal'] for v in R[r]}
C3={v:i for i,c in enumerate(X['graphs'][3]) for v in c['vertices']};D=collections.defaultdict(list)
for r,u,v,b in X['E3']:D[b].append(C3[u])
C1={v:i for i,c in enumerate(X['graphs'][1]) for v in c['vertices']};col={v:0 for c in X['graphs'][1] for v in c['shore0']};col.update({v:1 for c in X['graphs'][1] for v in c['shore1']})
C2={v:i for i,c in enumerate(X['graphs'][2]) for v in c['vertices']};mods=collections.defaultdict(list);JG=collections.defaultdict(list)
for r,u,v,c in X['E2']:
 if len(X['graphs'][2][C2[u]]['vertices'])==2:
  d,e=(u,v) if u in TL else (v,u);mods[D[d][0]].append((regpair[tuple(sorted(D[e]))],C1[c],c,d,e,r))
 else:JG[C2[u]].append((r,u,v,c))
groups=collections.defaultdict(list)
for t,rows in mods.items():groups[tuple(sorted(set(h for k,h,*_ in rows)))].append(t)
info={};weights=[];phase_keys=[];refs=[];Jgroups=[];allterm=set(h for hs in groups for h in hs)
for g,(hs,ts) in enumerate(sorted(groups.items())):
 t0=min(ts);r0=mods[t0];counts=collections.Counter(h for k,h,*_ in r0);ori={h:col[c] for k,h,c,*_ in r0}
 ws=[counts[h] for h in hs];assert sum(ws)==72;weights.append(ws);phase_keys.append(list(hs));refs.append(ori)
 Jg=[i for i,E in JG.items() if set(C1[c] for r,u,v,c in E)&set(hs)]
 assert len(Jg)==8 and all(set(C1[c] for r,u,v,c in JG[i])==set(hs) for i in Jg);Jgroups.append(Jg)
 for t in ts:
  rows=mods[t];assert collections.Counter(h for k,h,*_ in rows)==counts
  sign={col[c]^ori[h] for k,h,c,*_ in rows};assert len(sign)==1
  info[t]=(g,sign.pop(),rows[0][0])
# Precompute graph edge incidence local IDs, terminal phase bit readouts.
graphs=[]
for g,Jg in enumerate(Jgroups):
 ind={h:i for i,h in enumerate(phase_keys[g])};gg=[]
 for i in sorted(Jg):
  vs=sorted(X['graphs'][2][i]['vertices']);vi={v:j for j,v in enumerate(vs)};E=[(vi[u],vi[v],ind[C1[c]],col[c]^refs[g][C1[c]],r) for r,u,v,c in JG[i]]
  adj=[[] for _ in vs]
  for j,(u,v,h,s,r) in enumerate(E):adj[u].append((v,j));adj[v].append((u,j))
  # Exact spanning-tree phase readout for prescribed edge active signs.
  order=[0];par={0:(-1,-1)}
  for u in order:
   for v,j in adj[u]:
    if v not in par:par[v]=(u,j);order.append(v)
  assert len(order)==48
  gg.append((E,order,par))
 graphs.append(gg)
def feasible(phase,G):
 E,order,par=G;active=[1^((phase>>h)&1)^s for u,v,h,s,r in E]
 val=[0]*48
 for v in order[1:]:
  u,j=par[v];val[v]=val[u]^active[j]
 both0=both1=False
 for (u,v,h,s,r),a in zip(E,active):
  if val[u]^val[v]!=a:return False
  if not a:
   both0|=not val[u];both1|=bool(val[u])
   if both0 and both1:return False
 return True
H=[];hsumm=[]
for ws,gg in zip(weights,graphs):
 costs=[99]*73;tot=collections.Counter();zero=[]
 for p in range(1<<len(ws)):
  c=sum(w for j,w in enumerate(ws) if p>>j&1)
  b=sum(not feasible(p,G) for G in gg);costs[c]=min(costs[c],b);tot[b]+=1
  if not b:zero.append(c)
 assert max(costs)<99
 H.append(costs);hsumm.append(dict(phase_words=1<<len(ws),joint_exact_phase_words=len(zero),joint_exact_aggregates=sorted(set(zero)),bad_component_histogram=dict(sorted(tot.items())),half_aggregate_min_bad_components=costs[36]))
# terminal group L1 objective as previous aggregate, exact integer vectorization.
vals=np.arange(73,dtype=np.int32);V=np.meshgrid(vals,vals,vals,indexing='ij');T=np.zeros((73,73,73),dtype=np.int32)
for ts,rs in X['terminal_groups']:
 ts=sorted(ts,key=lambda t:info[t][0]);cs=[V[g] if s==0 else 72-V[g] for g,s,k in [info[t] for t in ts]]
 best=np.full_like(T,10000)
 for aa in itertools.product(*(M[info[t][2]] for t in ts)):
  d=[np.maximum(0,a-c) for a,c in zip(aa,cs)]
  v=sum(np.maximum(0,c-a) for a,c in zip(aa,cs))+np.abs(sum(d)-72)
  best=np.minimum(best,v)
 T+=best
assert T.min()==0 and np.count_nonzero(T==0)==6
# One bad component forces at least one actual physical L1 defect in its owned J rows.
total=T+np.array(H[0])[:,None,None]+np.array(H[1])[None,:,None]+np.array(H[2])[None,None,:]
mn=int(total.min());arg=np.argwhere(total==mn)
res=dict(group_count=3,cycle_phase_counts=[len(w) for w in weights],J_component_groups=[len(g) for g in graphs],conditional_b0_H_exact=True,actual_J_component_response_exact=True,groups=hsumm,terminal_aggregate_min=int(T.min()),combined_disjoint_J_terminal_L1_lower=mn,combined_min_count=len(arg),combined_min_examples=arg[:20].tolist(),actual_J_owned_rows=24*72,terminal_isolatedJ_owned_rows=576*4)
print(json.dumps(res,sort_keys=True,indent=2))
