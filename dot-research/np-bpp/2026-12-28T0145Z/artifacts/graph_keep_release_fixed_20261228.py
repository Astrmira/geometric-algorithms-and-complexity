import random,itertools,json,hashlib
from collections import Counter,defaultdict
rng=random.Random(20261228)

def words(n,rows):
    return {bits for bits in range(1<<n) if all(sum((bits>>t)&1 for t in r)==1 for r in rows)}
def backfills(rows,rb,old,release):
    n=len(rb); half={t for t in range(n) if old[t]==1}; even=set(range(n))-half
    ev={t:(old[t]//2)^int(t in release) for t in even}
    affected={r for t in release for r in rb[t]}
    fixedh=sorted({t for r in affected for t in rows[r] if t in half})
    oldsel={r:next(t for t in rows[r] if r in old[t+ n]) for r in range(2*(n//3))}
    # old is [count[t], ...] then sets of selected AB row IDs per t
    missing={t:next(r for r in rb[t][:2] if r not in old[t+n]) for t in half}
    selected={t:next(iter(old[t+n])) for t in half}
    out=set(); maxmodes=0; maxfixed=0
    for bits in itertools.product((0,1),repeat=len(fixedh)):
        pinned=dict(zip(fixedh,bits)); known=ev|pinned
        if any(sum(known[t] for t in rows[r])!=1 for r in affected):continue
        removed={t for t,b in pinned.items() if (missing[t] if b else selected[t]) in affected}
        rem=half-removed
        edges=[(t,oldsel[missing[t]],missing[t]) for t in sorted(rem) if missing[t] not in affected and oldsel[missing[t]] in rem]
        inc=defaultdict(list)
        for i,(u,v,r) in enumerate(edges):inc[u].append(i);inc[v].append(i)
        unseen=set(rem); menus=[]
        while unseen:
            q=[min(unseen)]; comp=set(q)
            while q:
                t=q.pop()
                for i in inc[t]:
                    u,v,_=edges[i]; z=v if u==t else u
                    if z not in comp:comp.add(z);q.append(z)
            unseen-=comp
            def match(left):
                if not left:yield {};return
                u=min(left)
                for i in inc[u]:
                    a,b,_=edges[i];v=b if a==u else a
                    if v not in left:continue
                    for m in match(left-{u,v}):yield m|{a:1,b:0}
            menu=list(match(comp));assert len(menu)<=2
            maxmodes=max(maxmodes,len(menu));menus.append(menu)
        for selection in itertools.product(*menus):
            roles={t:pinned[t] for t in removed}
            for m in selection:roles.update(m)
            if any(roles[t]!=b for t,b in pinned.items()):continue
            final=ev|roles
            # explicit C pair checks on unaffected rows plus all-row verify as independent safety
            if any(sum(final[t] for t in rows[r])!=1 for r in range(2*(n//3),n) if r not in affected):continue
            assert all(sum(final[t] for t in rr)==1 for rr in rows)
            out.add(sum(b<<t for t,b in final.items()))
        maxfixed=max(maxfixed,len(fixedh))
    return out,maxmodes,maxfixed

def objective_check(rows,rb,old):
    n=len(rb);m=n//3; half={t for t in range(n) if old[t]==1}; ev={t:old[t]//2 for t in range(n) if t not in half}
    pairs=[tuple(t for t in rows[r] if t in half) for r in range(2*m,n)]
    pairs=[p for p in pairs if p];assert all(len(p)==2 for p in pairs)
    oldsel={r:next(t for t in rows[r] if r in old[t+n]) for r in range(2*m)}
    missing={t:next(r for r in rb[t][:2] if r not in old[t+n]) for t in half}
    cnt=0;maxdef=0
    for bits in itertools.product((0,1),repeat=len(pairs)):
        roles={}
        for (u,v),b in zip(pairs,bits):roles[u]=b;roles[v]=1-b
        final=ev|roles; assert sum(final.values())==m
        assert all(sum(final[t] for t in rows[r])==1 for r in range(2*m,n))
        absdef=sum(abs(sum(final[t] for t in rows[r])-1) for r in range(2*m))
        candidates=[(t,oldsel[missing[t]]) for t in half if roles[t] and oldsel[missing[t]] in half and not roles[oldsel[missing[t]]]]
        # exhaustive compatible matching size, independent of receiver grouping formula
        maxmat=0
        for take in itertools.product((0,1),repeat=len(candidates)):
            flat=[v for e,b in zip(candidates,take) if b for v in e]
            if len(flat)==len(set(flat)):maxmat=max(maxmat,len(flat)//2)
        assert absdef==len(half)-2*maxmat
        cnt+=1;maxdef=max(maxdef,absdef)
    return cnt,maxdef

stats=Counter(); details=[]
for m in (2,3,4):
  n=3*m
  for trial in range(8):
    rows=[]
    for _ in range(3):
      p=list(range(n));rng.shuffle(p);rows.extend(tuple(sorted(p[i:i+3])) for i in range(0,n,3))
    if len(set(rows))!=n:stats['skipped_repeated_rows']+=1;continue
    rb=[tuple(r for r,R in enumerate(rows) if t in R) for t in range(n)]
    exact=words(n,rows);stats['stocks']+=1;stats['exact_words']+=len(exact)
    local=Counter(); chosen=0
    for sel in itertools.product(*(rows[r] for r in range(2*m))):
      os=[set() for _ in range(n)]
      for r,t in enumerate(sel):os[t].add(r)
      counts=[len(x) for x in os]
      if any(sum(counts[t] for t in rows[r])!=2 for r in range(2*m,n)):continue
      old=counts+os;chosen+=1;stats['baselines']+=1
      h={t for t in range(n) if old[t]==1};e=sorted(set(range(n))-h)
      stats['half_total']+=len(h)
      oc,md=objective_check(rows,rb,old);stats['objective_profiles']+=oc;stats['max_absdef']=max(stats['max_absdef'],md)
      for k in range(3):
        for release in itertools.combinations(e,k):
          target={x for x in exact if {t for t in e if ((x>>t)&1)!=old[t]//2}==set(release)}
          actual,mm,mf=backfills(rows,rb,old,set(release))
          assert actual==target,(m,trial,sel,release,actual,target)
          stats[f'release_cases_k{k}']+=1;stats[f'feasible_k{k}']+=bool(target);stats[f'words_k{k}']+=len(actual)
          stats['max_component_modes']=max(stats['max_component_modes'],mm);stats['max_fixed_half']=max(stats['max_fixed_half'],mf)
          local['cases']+=1
      if chosen>=20:break
    details.append(dict(m=m,trial=trial,rows=rows,exact=len(exact),baselines=chosen,cases=local['cases']))
print(json.dumps(dict(seed=20261228,stats=dict(stats),details=details),sort_keys=True,separators=(',',':')))
