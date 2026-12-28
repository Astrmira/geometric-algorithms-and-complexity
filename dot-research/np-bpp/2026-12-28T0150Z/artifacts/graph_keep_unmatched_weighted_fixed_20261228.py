import itertools,json,hashlib,sys
from collections import Counter,defaultdict
source=sys.argv[1] if len(sys.argv)>1 else 'graph_keep_release_fixed_20261228_result.json'
stocks=json.load(open(source))['details'];stats=Counter();details=[]
for stock in stocks:
 rows=stock['rows'];m=stock['m'];n=3*m;rb=[tuple(r for r,R in enumerate(rows) if t in R) for t in range(n)];w=[1+r%3 for r in range(n)];chosen=0;local=Counter()
 for sel in itertools.product(*(rows[r] for r in range(2*m))):
  old=[set() for _ in range(n)]
  for r,t in enumerate(sel):old[t].add(r)
  counts=[len(x) for x in old]
  if any(sum(counts[t] for t in R)!=2 for R in rows[2*m:]):continue
  chosen+=1;stats['baselines']+=1
  H={t for t in range(n) if counts[t]==1};even={t:counts[t]//2 for t in range(n) if t not in H}
  pairs=[tuple(t for t in R if t in H) for R in rows[2*m:]];pairs=[p for p in pairs if p];assert all(len(p)==2 for p in pairs)
  selected={t:next(iter(old[t])) for t in H};missing={t:next(r for r in rb[t][:2] if r not in old[t]) for t in H};oldsel={r:t for r,t in enumerate(sel)}
  edges=[(t,oldsel[missing[t]]) for t in sorted(H) if oldsel[missing[t]] in H]
  def actual(roles):
   f=even|roles;assert sum(f.values())==m and all(sum(f[t] for t in R)==1 for R in rows[2*m:]);d=[abs(sum(f[t] for t in R)-1) for R in rows[:2*m]];return sum(d),sum(a*b for a,b in zip(d,w))
  truth=[]
  for bits in itertools.product((0,1),repeat=len(pairs)):
   roles={}
   for (u,v),b in zip(pairs,bits):roles[u]=b;roles[v]=1-b
   truth.append(actual(roles))
  opt0=min(x[0] for x in truth);optw=min(x[1] for x in truth);stats['role_profiles']+=len(truth)
  best0=len(H)+1;bestw=10**9
  for k in range(len(H)+1):
   for U0 in itertools.combinations(sorted(H),k):
    U=set(U0);V=H-U;inc=defaultdict(list)
    for a,b in edges:
     if a in V and b in V:inc[a].append((a,b));inc[b].append((a,b))
    unseen=set(V);menus=[]
    while unseen:
     stack=[min(unseen)];comp=set(stack)
     while stack:
      u=stack.pop()
      for a,b in inc[u]:
       v=b if a==u else a
       if v not in comp:comp.add(v);stack.append(v)
     unseen-=comp
     def match(left):
      if not left:yield {};return
      u=min(left)
      for a,b in inc[u]:
       v=b if a==u else a
       if v in left:
        for rr in match(left-{u,v}):yield rr|{a:1,b:0}
     mm=list(match(comp));assert len(mm)<=2;menus.append(mm)
    stats['unmatched_subsets']+=1
    for comb in itertools.product(*menus):
     roles={}
     for z in comb:roles.update(z)
     if any(u in V and v in V and roles[u]==roles[v] for u,v in pairs):continue
     for u,v in pairs:
      if u in U and v in U:
       a=w[missing[u]]+w[selected[v]];b=w[selected[u]]+w[missing[v]];roles[u]=int(a<=b);roles[v]=1-roles[u]
      elif u in U:roles[u]=1-roles[v]
      elif v in U:roles[v]=1-roles[u]
     cost=sum(w[missing[t] if roles[t] else selected[t]] for t in U)
     d,dw=actual(roles);assert d<=k and dw<=cost
     best0=min(best0,k);bestw=min(bestw,cost);stats['feasible_matching_backfills']+=1
  assert best0==opt0 and bestw==optw,(stock,sel,best0,opt0,bestw,optw)
  stats['max_opt_abs']=max(stats['max_opt_abs'],opt0);stats['max_opt_weighted']=max(stats['max_opt_weighted'],optw);local['opt_abs_sum']+=opt0;local['opt_weighted_sum']+=optw
  if chosen>=20:break
 details.append(dict(m=m,trial=stock['trial'],baselines=chosen,**local))
print(json.dumps(dict(stats=dict(stats),details=details),sort_keys=True,separators=(',',':')))
