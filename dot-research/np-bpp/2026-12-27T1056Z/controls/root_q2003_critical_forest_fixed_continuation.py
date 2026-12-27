"""Fixed Q2003 source initial word; deterministic greedy critical forest and exact
bounded-cardinality connected-subtree DP on that chosen forest. Not an optimal
matroid-intersection certificate; cycle rank here is an upper bound. One batch
only, no retuning; do not read the other algorithm's repaired word.
"""
import glob,json,collections
a=json.load(open(glob.glob('*Q2003*recipe*json')[0])); Q=a['Q'];n=a['n'];m=a['m'];g=a['source_incidence_girth']//2;L=g-1;shifts=a['shifts'];w=a['initial_word']
rows=[[] for _ in range(m)];occ=[[] for _ in range(n)]
for v in range(n):
    i,x=divmod(v,Q)
    z=(((v+1)^0x9e3779b9)*0x85ebca6b)&0xffffffff;z^=z>>16;z=(z*0xc2b2ae35)&0xffffffff;z^=z>>13
    p=z%5;q=(z>>16)%4
    if q>=p:q+=1
    for j in range(5):
        r=j*Q+((x+shifts[5*i+j])%Q);b=int(j==p or j==q);rows[r].append((v,b));occ[v].append((r,b))
assert all(len(r)==3 for r in rows) and all(len(o)==5 for o in occ)

# Fixed continuation: rebuild the same deterministic forest and DP at every current word.
def step(w):
    cnt=[sum(w[v]==b for v,b in r) for r in rows];bad=[i for i,c in enumerate(cnt) if c==0]
    P=list(range(n));sz=[1]*n
    def f(v):
        while P[v]!=v:P[v]=P[P[v]];v=P[v]
        return v
    def union(a,b):
        a=f(a);b=f(b)
        if a==b:return False
        if sz[a]<sz[b]:a,b=b,a
        P[b]=a;sz[a]+=sz[b];return True
    adj=[[] for _ in range(n)];out=[0]*n;binc=[0]*n;beta=0;crit=0
    for i,row in enumerate(rows):
        if cnt[i]==0:
            for v,b in row:binc[v]+=1
        if cnt[i]!=1:continue
        crit+=1;o=next(v for v,b in row if w[v]==b);heads=sorted(v for v,b in row if w[v]!=b)
        v=next((v for v in heads if f(o)!=f(v)),heads[0]);out[o]+=1
        if union(o,v):adj[o].append(v);adj[v].append(o)
        else:beta+=1
    weights=[1+binc[v]-out[v] for v in range(n)]
    Ec=sum(len([r for r,b in occ[v] if w[v]!=b])==3 and all(cnt[r]==1 for r,b in occ[v] if w[v]!=b) for v in range(n))
    paren=[-2]*n;children=[[] for _ in range(n)];order=[]
    for s in range(n):
        if paren[s]!=-2:continue
        paren[s]=-1;q=[s]
        for v in q:
            order.append(v)
            for u in adj[v]:
                if paren[u]==-2:paren[u]=v;children[v].append(u);q.append(u)
    dp={};trials=[]
    for v in reversed(order):
        cur={1:(weights[v],(v,))}
        for u in sorted(children[v]):
            nxt=cur.copy()
            for i,(x,s) in cur.items():
                for j,(y,t) in dp[u].items():
                    if i+j>L:continue
                    cand=(x+y,tuple(sorted(s+t)));old=nxt.get(i+j)
                    if old is None or cand[0]>old[0] or (cand[0]==old[0] and cand[1]<old[1]):nxt[i+j]=cand
            cur=nxt
        dp[v]=cur
        for size,(z,vs) in cur.items():
            if z<=1:continue
            S=set(vs);touched={r for x in S for r,_ in occ[x]}
            gain=sum((cnt[r]==0)-(not any((w[i]^int(i in S))==b for i,b in rows[r])) for r in touched)
            assert gain>=z-1,(vs,gain,z)
            trials.append((gain,z-1,vs,touched))
    used=set();chosen=[];new=w.copy()
    for gain,lb,vs,T in sorted(trials,key=lambda x:(-x[0],-x[1],x[2])):
        if used&T:continue
        used|=T;chosen.append((gain,lb,vs))
        for v in vs:new[v]^=1
    after=sum(not any(new[v]==b for v,b in row) for row in rows)
    assert len(bad)-after==sum(t[0] for t in chosen)
    return dict(n=n,m=m,girth=g,L=L,before=len(bad),critical_rows=crit,greedy_cycle_rank_upper=beta,E_c=Ec,positive_trials=len(trials),best_trial_gain=max((t[0] for t in trials),default=0),batch_trees=len(chosen),claimed_gain=sum(t[0] for t in chosen),after=after,all_actual_rows_checked=m,selected=[dict(gain=x,lower=y,variables=z) for x,y,z in chosen],word=new)

first=json.load(open('root_q2003_critical_forest_small_tree_result.json'))
history=[]; current=w
for iteration in range(m+1):
    result=step(current)
    assert result['before']==sum(not any(current[v]==b for v,b in row) for row in rows)
    if iteration==0:
        assert json.loads(json.dumps(result))==first
    compact={k:v for k,v in result.items() if k not in ('word','selected')}
    history.append(compact)
    current=result['word']
    if result['after']==0 or result['claimed_gain']==0:break
    assert result['after']<result['before']
else:raise AssertionError('strict integer descent exceeds m rounds')
print(json.dumps(dict(start_bad=history[0]['before'],final_bad=history[-1]['after'],rounds=len(history),stop='exact' if history[-1]['after']==0 else 'no_positive_certified_tree_in_selected_forest',trajectory=history,final_word=current,actual_rows_final_checked=m)))
