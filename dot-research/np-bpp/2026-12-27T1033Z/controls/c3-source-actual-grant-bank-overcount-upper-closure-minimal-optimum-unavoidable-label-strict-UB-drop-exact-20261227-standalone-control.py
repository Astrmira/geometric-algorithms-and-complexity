import itertools,collections,json,hashlib
BANK=(((0,1),(2,3)),((0,1),(2,3)),((0,1),(4,)),((0,1),(2,3)),((2,3),(4,5)),((2,3),(0,)))
def sha(x):return hashlib.sha256(json.dumps(x,separators=(',',':'),sort_keys=True).encode()).hexdigest()
def build():
    rows=[]; E=set();roles=[];paid=[];bad=[]
    def var(role,act):
        i=len(roles);roles.append(role)
        if act:E.add(i)
        return i
    def row(*r):
        assert len(r)==3 and len({i for i,s in r})==3
        rows.append([list(z) for z in r]);return len(rows)-1
    roots=[var('root-%d'%g,True) for g in range(6)]
    for g,u in enumerate(roots):paid.append(row((u,0),(var('terminal-helper',False),1),(var('terminal-helper',False),1)))
    uses=[[] for _ in roots];leaf={}
    for b,fam in enumerate(BANK):
        for w,W in enumerate(fam):
            for g in W:uses[g].append((b,w,g))
    def fanout(root,U):
        if len(U)==1:leaf[U[0]]=root;return
        k=len(U)//2
        for part in (U[:k],U[k:]):
            c=var('copy',True)
            row((c,0),(root,1),(var('copy-helper',False),1))
            fanout(c,part)
    for root,U in zip(roots,uses):fanout(root,U)
    for b,fam in enumerate(BANK):
        gates=[]
        for w,W in enumerate(fam):
            s=var('AND',True);gates.append(s)
            for g in W:row((s,0),(leaf[(b,w,g)],1),(var('AND-helper',False),1))
        v=var('demand',True);row((v,0),(gates[0],1),(gates[1],1))
        bad.append(row((v,1),(var('bad-helper',False),1),(var('bad-helper',False),1)))
    assert (len(roles),len(rows),len(E))==(134,72,56)
    var('dummy',False);deg=[0]*len(roles)
    for r in rows:
        for i,s in r:deg[i]+=1
    assert max(deg)<=5
    fill=[]
    for i,d in enumerate(deg):
        for _ in range(5-d):
            x,y=var('filler',False),var('filler',False);fill.extend((x,y))
            row((i,0),(x,0),(y,0))
    assert len(fill)==918
    t=len(fill)//3
    for i in range(t):
        for j in range(4):row((fill[i],0),(fill[t+(i+j)%t],0),(fill[2*t+(i+2*j)%t],0))
    n=len(roles);m=len(rows)
    assert (n,m)==(1053,1755)
    deg=[0]*n;adj=[set() for _ in range(n)];seen=set()
    for r in rows:
        vals=[i for i,s in r];assert len(set(vals))==3
        key=tuple(sorted(map(tuple,r)));assert key not in seen;seen.add(key)
        for i in vals:deg[i]+=1;adj[i].update(j for j in vals if j!=i)
    assert set(deg)=={5}
    reached={0};q=collections.deque([0])
    while q:
        i=q.popleft()
        for j in adj[i]-reached:reached.add(j);q.append(j)
    assert len(reached)==n
    return rows,E,paid,bad,roots
def contains(P,W):return all(P>>g&1 for g in W)
def true_b(P,families):return {b for b,js in enumerate(families) if any(contains(P,BANK[b][j]) for j in js)}
FULL=tuple((0,1) for _ in BANK)
def actual_check(rows,E,paid,bad,roots):
    rules=[];good=[i for i in range(len(rows)) if i not in bad]
    for rid in good:
        T=[i for i,s in rows[rid] if s==0]
        inactive=[i for i in T if i not in E];p=min(inactive) if inactive else min(T)
        Q={i for i,s in rows[rid] if s==1 and i in E}
        rules.append((rid,p,Q))
    cases=[]
    for P in range(64):
        released={paid[g] for g in range(6) if P>>g&1};Y=set(E)
        changed=True
        while changed:
            changed=False
            for rid,p,Q in rules:
                if rid not in released and p in Y and not Q&Y:Y.remove(p);changed=True
        word=[int(i in Y) for i in range(len(rows)*3//5)]
        failed=[rid for rid,row in enumerate(rows) if not any(word[i]==s for i,s in row)]
        L=true_b(P,FULL)
        assert failed==sorted(released|{bad[b] for b in range(6) if b not in L})
        assert all(word[roots[g]]==int(paid[g] in released) for g in range(6))
        cases.append({'P':P,'actual_U':len(failed),'true_profit':len(L)-P.bit_count(),
                      'actual_failed_ids':failed,'actual_reward_labels':sorted(L),'word_sha256':sha(word),
                      'flips':len(Y)})
    return cases
def relaxed(families,P):
    A={(b,j) for b,js in enumerate(families) for j in js if contains(P,BANK[b][j])}
    return len(A)-P.bit_count(),A
def flow(fam):
    rewards=[(b,j) for b,js in enumerate(fam) for j in js];r=len(rewards);s=r+6;t=s+1;N=t+1
    INF=100;cap=[[0]*N for _ in range(N)]
    def arc(a,b,c):cap[a][b]+=c
    for i,(b,j) in enumerate(rewards):
        arc(s,i,1)
        for g in BANK[b][j]:arc(i,r+g,INF)
    for g in range(6):arc(r+g,t,1)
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
    P=sum(1<<g for g in range(6) if r+g in reach)
    A={bj for i,bj in enumerate(rewards) if i in reach}
    assert all(contains(P,BANK[b][j]) for b,j in A)
    ub=len(A)-P.bit_count()
    assert ub==r-total and (ub,A)==relaxed(fam,P)
    # Independent brute validation of whole optimum cut face / minimal side.
    brute=[relaxed(fam,Q) for Q in range(64)]
    assert ub==max(z[0] for z in brute)
    opt=[Q for Q in range(64) if brute[Q][0]==ub]
    for Q in opt:
        assert P&Q==P and A<=brute[Q][1]
    t_opt=max(len(true_b(Q,fam))-Q.bit_count() for Q in range(64))
    over=[b for b in range(6) if sum(i==b for i,j in A)>1]
    for b in over:
        assert all(sum(i==b for i,j in brute[Q][1])>1 for Q in opt)
    return {'UB':ub,'canonical_P':P,'reward_nodes':sorted(A),'overcount':over,
            'independent_branch_opt':t_opt,'num_opt_paid_sets':len(opt)}
def solve_bank():
    history=[];cache={};LB=0;bestP=0
    def analyze(fam):
        if fam not in cache:cache[fam]=flow(fam)
        return cache[fam]
    def visit(fam,depth):
        nonlocal LB,bestP
        a=analyze(fam); P=a['canonical_P'];f=len(true_b(P,FULL))-P.bit_count()
        log={'family':fam,'depth':depth,**a,'global_LB_before':LB,'canonical_full_profit':f}
        history.append(log)
        if f>LB:LB=f;bestP=P
        log['global_LB_after']=LB
        if a['UB']<=LB:
            log['status']='PRUNE_GLOBAL_BOUND'
            assert a['independent_branch_opt']<=a['UB']
            return
        if not a['overcount']:
            log['status']='EXACT_BRANCH'
            assert a['independent_branch_opt']==a['UB']
            return
        b=a['overcount'][0];log['status']='SPLIT';log['label']=b
        children=[]
        for j in fam[b]:
            ch=list(fam);ch[b]=(j,);ch=tuple(ch);v=analyze(ch)
            assert v['UB']<a['UB']
            children.append((ch,v))
        assert max(v['independent_branch_opt'] for ch,v in children)==a['independent_branch_opt']
        log['children_UB']=[v['UB'] for ch,v in children]
        for ch,v in children:visit(ch,depth+1)
    visit(FULL,0)
    brute=max(len(true_b(P,FULL))-P.bit_count() for P in range(64))
    assert LB==brute and len(true_b(bestP,FULL))-bestP.bit_count()==brute
    return {'global_opt':LB,'best_P':bestP,'nodes':len(history),'analyzed':len(cache),
            'strict_child_edges':sum(len(h.get('children_UB',[])) for h in history),
            'history':history}
def main():
    rows,E,paid,bad,roots=build()
    checks=actual_check(rows,E,paid,bad,roots)
    tree=solve_bank()
    print(json.dumps({'raw':{'rows':rows,'eligible_ids':sorted(E),'paid_terminal_ids':paid,'bad_ids':bad,
                            'root_ids':roots,'n':1053,'m':1755,'incumbent':[0]*1053,'sha':sha(rows)},
                      'actual_paid_cases':checks,'solver':tree},separators=(',',':')))
if __name__=='__main__':main()
