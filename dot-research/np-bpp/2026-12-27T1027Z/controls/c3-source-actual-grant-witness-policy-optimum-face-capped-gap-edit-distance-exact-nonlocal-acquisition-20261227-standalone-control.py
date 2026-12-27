import itertools,collections,json,hashlib
W=((0,1,2),(0,3,4))
def sha(x):
    return hashlib.sha256(json.dumps(x,separators=(',',':'),sort_keys=True).encode()).hexdigest()
def build():
    rows=[];roles=[];eligible=set();paid=[];bad=[]
    def var(role,act):
        i=len(roles);roles.append(role)
        if act:eligible.add(i)
        return i
    def row(*x):
        assert len(x)==3 and len({i for i,s in x})==3
        rows.append([list(z) for z in x]);return len(rows)-1
    roots=[var('root-%d'%g,True) for g in range(5)]
    for g,u in enumerate(roots):
        paid.append(row((u,0),(var('terminal-helper',False),1),(var('terminal-helper',False),1)))
    uses=[[] for _ in roots];leaf={}
    for b in range(4):
        for j,ws in enumerate(W):
            for g in ws:uses[g].append((b,j,g))
    def fanout(root,U):
        if len(U)==1:
            leaf[U[0]]=root;return
        k=len(U)//2
        for part in (U[:k],U[k:]):
            c=var('copy',True)
            row((c,0),(root,1),(var('copy-helper',False),1))
            fanout(c,part)
    for root,U in zip(roots,uses):fanout(root,U)
    for b in range(4):
        gate=[]
        for j,ws in enumerate(W):
            s=var('AND',True);gate.append(s)
            for g in ws:row((s,0),(leaf[(b,j,g)],1),(var('AND-helper',False),1))
        v=var('demand',True)
        row((v,0),(gate[0],1),(gate[1],1))
        bad.append(row((v,1),(var('bad-helper',False),1),(var('bad-helper',False),1)))
    assert len(roles)==135 and len(rows)==75 and len(eligible)==55
    deg=[0]*len(roles)
    for r in rows:
        for i,s in r:deg[i]+=1
    assert max(deg)<=5
    fill=[]
    for i,d in enumerate(deg):
        for _ in range(5-d):
            x,y=var('filler',False),var('filler',False)
            fill.extend((x,y));row((i,0),(x,0),(y,0))
    assert len(fill)==900
    t=len(fill)//3
    for i in range(t):
        for j in range(4):
            row((fill[i],0),(fill[t+(i+j)%t],0),(fill[2*t+(i+2*j)%t],0))
    n=len(roles);m=len(rows)
    assert (n,m)==(1035,1725)
    deg=[0]*n;adj=[set() for _ in range(n)];seenrow=set()
    for r in rows:
        vals=[i for i,s in r];assert len(set(vals))==3
        key=tuple(sorted(map(tuple,r)));assert key not in seenrow;seenrow.add(key)
        for i in vals:
            deg[i]+=1;adj[i].update(j for j in vals if i!=j)
    assert set(deg)=={5}
    reached={0};q=collections.deque([0])
    while q:
        i=q.popleft()
        for j in adj[i]-reached:reached.add(j);q.append(j)
    assert len(reached)==n
    return rows,eligible,paid,bad,roots
def check_actual(rows,E,paid,bad,roots):
    good=[i for i in range(len(rows)) if i not in bad]
    rules=[]
    for rid in good:
        true=[i for i,s in rows[rid] if s==0];assert true
        inactive=[i for i in true if i not in E]
        p=min(inactive) if inactive else min(true)
        Q={i for i,s in rows[rid] if s==1 and i in E}
        rules.append((rid,p,Q))
    cases=[]
    for mask in range(32):
        P={paid[i] for i in range(5) if mask>>i&1}
        flips=set(E)
        changed=True
        while changed:
            changed=False
            for rid,p,Q in rules:
                if rid not in P and p in flips and not Q&flips:flips.remove(p);changed=True
        word=[int(i in flips) for i in range(1035)]
        failures=[rid for rid,row in enumerate(rows) if not any(word[i]==s for i,s in row)]
        granted=any(all(mask>>g&1 for g in ws) for ws in W)
        expected=sorted(P|(set() if granted else set(bad)))
        assert failures==expected and all(word[u]==(paid[i] in P) for i,u in enumerate(roots))
        cases.append({'paid_mask':mask,'physical_paid_ids':sorted(P),'actual_granted_bad_count':4 if granted else 0,
                      'actual_U':len(failures),'failed_ids':failures,'word_sha256':sha(word),
                      'flip_count':len(flips)})
    return cases
def score(pol,mask,pinned=()):
    return sum(b not in pinned and all(mask>>g&1 for g in W[pol[b]]) for b in range(4))-mask.bit_count()
def flow(pol,pinned=(),required=()):
    # 4 reward nodes 0..3, 5 paid nodes 4..8, s=9,t=10.
    N=11;s=9;t=10;INF=100;cap=[[0]*N for _ in range(N)]
    def arc(a,b,c):cap[a][b]+=c
    for b in range(4):
        arc(s,b,1)
        for g in W[pol[b]]:arc(b,4+g,INF)
    for g in range(5):arc(4+g,t,1)
    for b in pinned:arc(b,t,INF)
    for g in required:arc(s,4+g,INF)
    total=0
    while True:
        prev=[-1]*N;prev[s]=s;q=collections.deque([s])
        while q and prev[t]<0:
            i=q.popleft()
            for j in range(N):
                if cap[i][j]>0 and prev[j]<0:prev[j]=i;q.append(j)
        if prev[t]<0:break
        d=INF;v=t
        while v!=s:d=min(d,cap[prev[v]][v]);v=prev[v]
        v=t
        while v!=s:u=prev[v];cap[u][v]-=d;cap[v][u]+=d;v=u
        total+=d
    reach={s};q=collections.deque([s])
    while q:
        i=q.popleft()
        for j in range(N):
            if cap[i][j]>0 and j not in reach:reach.add(j);q.append(j)
    P=sum(1<<g for g in range(5) if 4+g in reach)
    B={b for b in range(4) if b in reach}
    assert not B&set(pinned) and all(P>>g&1 for g in required)
    assert all(all(P>>g&1 for g in W[pol[b]]) for b in B)
    val=len(B)-P.bit_count()
    assert val==4-total and val==score(pol,P,pinned)
    return val,P,tuple(sorted(B))
def check_policy():
    policies=list(itertools.product((0,1),repeat=4));Psets=range(32)
    full=[score((0,0,0,0),p) for p in Psets]
    full=[4*int(any(all(p>>g&1 for g in w) for w in W))-p.bit_count() for p in Psets]
    assert max(full)==1
    vals={pol:max(score(pol,p) for p in Psets) for pol in policies}
    results=[];forced_checks=0
    for pol in policies:
        M=vals[pol];base=flow(pol);assert base[0]==M
        distances=[sum(a!=b for a,b in zip(pol,other)) for other in policies if vals[other]>M]
        dist=min(distances) if distances else None
        ds=[M-score(pol,p) for p in Psets if full[p]>M]
        rhs=1+min(ds) if ds else None
        assert dist==rhs
        first=None
        for r in range(1,5):
            for pins in itertools.combinations(range(4),r):
                for alts in itertools.product((0,1),repeat=r):
                    req=set().union(*(set(W[w]) for w in alts))
                    val,P,B=flow(pol,pins,req);forced_checks+=1
                    brute=max(score(pol,p,pins) for p in Psets if all(p>>g&1 for g in req))
                    assert brute==val
                    assert full[P]>=val+r
                    if val+r>M:
                        new=list(pol)
                        for b,j in zip(pins,alts):new[b]=j
                        assert vals[tuple(new)]>=val+r and vals[tuple(new)]>M
                        if first is None:first={'r':r,'pinned':pins,'alternatives':alts,'forced_score':val,
                                               'paid_mask':P,'selected_old_rewards':B,'updated_M':vals[tuple(new)]}
        assert (first['r'] if first else None)==dist
        results.append({'policy':pol,'M':M,'minimal_source_side_paid_mask':base[1],
                        'exact_edit_distance':dist,'identity_rhs':rhs,'first_pinned_improvement':first})
    assert forced_checks==16*(3**4-1)
    return results,forced_checks
def main():
    rows,E,paid,bad,roots=build()
    cases=check_actual(rows,E,paid,bad,roots)
    results,checks=check_policy()
    out={'raw':{'rows':rows,'eligible_ids':sorted(E),'paid_terminal_ids':paid,'bad_ids':bad,'root_ids':roots,
                'n':1035,'m':1725,'incumbent':[0]*1035,'rows_sha256':sha(rows)},
         'actual_terminal_cases':cases,'policy_cases':results,'forced_mincut_checks':checks,
         'raw_verified_proper_exact5_connected':True}
    print(json.dumps(out,separators=(',',':')))
if __name__=='__main__':main()
