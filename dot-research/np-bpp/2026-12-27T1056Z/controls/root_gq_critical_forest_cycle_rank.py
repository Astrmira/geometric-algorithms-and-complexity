"""Fixed GQ g4 incumbent from the previously published source-phase control.
Exact partition/graphic matroid intersection and independent one-per-row enumeration.
No source selection or parameter retuning.
"""
import json,glob,collections,itertools
raw=json.load(open(glob.glob('*GQ*g4*raw.json')[0])); obs=json.load(open(glob.glob('*GQ*g4*result.json')[0])); n=raw['n']; rows=raw['rows']; w=obs['word'];g=obs['gB']
cnt=[sum(w[v]==b for v,b in r) for r in rows]; bad=[i for i,k in enumerate(cnt) if k==0]; crit=[i for i,k in enumerate(cnt) if k==1]
cand=[]
for i in crit:
    r=rows[i]; o=next(v for v,b in r if w[v]==b); cand.extend((i,o,v) for v,b in r if w[v]!=b)
E=set(range(len(cand))); q=len(crit)
def graph_rank(S):
    p=list(range(n));rank=0
    def f(x):
        while p[x]!=x:x=p[x]
        return x
    for k in S:
        _,a,b=cand[k];a=f(a);b=f(b)
        if a!=b:p[a]=b;rank+=1
    return rank
def m1(S):return len({cand[e][0] for e in S})==len(S)
def m2(S):return graph_rank(S)==len(S)
I=set(); rounds=0
while True:
    O=sorted(E-I); inside=sorted(I); starts=[e for e in O if m1(I|{e})]; end=set(e for e in O if m2(I|{e}));prev={s:None for s in starts};Q=collections.deque(starts);target=None
    while Q:
        v=Q.popleft()
        if v in end:target=v;break
        nb=[f for f in inside if m2((I-{f})|{v})] if v not in I else [e for e in O if m1((I-{v})|{e})]
        for u in nb:
            if u not in prev:prev[u]=v;Q.append(u)
    if target is None:break
    path=[];v=target
    while v is not None:path.append(v);v=prev[v]
    I^=set(path);assert m1(I) and m2(I);rounds+=1
selected=set(I)
for i in crit:
    if i not in {cand[e][0] for e in selected}:selected.add(next(e for e in sorted(E) if cand[e][0]==i))
beta=q-graph_rank(selected);assert beta==q-len(I)
# Independent dual check via intersection theorem's actual row subset enumeration.
# A full choice always has rank<=q; if the matching forest covers every row this establishes beta=0.
brute_beta=q; choices_checked=0
for bits in range(1<<q):
    S=[2*i+((bits>>i)&1) for i in range(q)]
    b=q-graph_rank(S);brute_beta=min(brute_beta,b);choices_checked+=1
    if brute_beta==0:break
assert brute_beta==beta
# Independent actual small-connected-tree gain check.
adj=[set() for _ in range(n)];out=[0]*n;binc=[0]*n
for e in selected:
    _,a,b=cand[e];adj[a].add(b);adj[b].add(a);out[a]+=1
for i in bad:
    for v,b in rows[i]:binc[v]+=1
Ec=0
for v in range(n):
    f=[i for i,r in enumerate(rows) if any(x==v and w[x]!=b for x,b in r)]
    if len(f)==3 and all(cnt[i]==1 for i in f):Ec+=1
best=None;checks=0
for size in range(1,g):
    for T in itertools.combinations(range(n),size):
        T=set(T);seen={min(T)};Q=[min(T)]
        for u in Q:
            for v in (adj[u]&T)-seen:seen.add(v);Q.append(v)
        if seen!=T:continue
        ww=[b^int(i in T) for i,b in enumerate(w)]
        gain=len(bad)-sum(not any(ww[v]==b for v,b in r) for r in rows)
        lb=sum(1+binc[v]-out[v] for v in T)-1;assert gain>=lb,(T,gain,lb)
        checks+=1
        choose=dict(tree=sorted(T),gain=gain,certificate_lower_bound=lb)
        if best is None or (gain,lb)>(best['gain'],best['certificate_lower_bound']):best=choose
print(json.dumps(dict(n=n,m=len(rows),girth=g,initial_bad=len(bad),critical_rows=q,E_c=Ec,maximum_independent_rows=len(I),augmentation_rounds=rounds,min_cycle_rank=beta,independent_one_choice_checks=choices_checked,exhaustion_stopped_on_zero_beta=brute_beta==0,small_connected_tree_checks=checks,best=best),indent=1))
