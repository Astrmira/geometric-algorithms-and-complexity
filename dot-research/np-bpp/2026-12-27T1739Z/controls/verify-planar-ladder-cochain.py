"""Independent actual colored ladder: enumerate PM pairs and each alternating cycle gain."""
from itertools import combinations
import json
def run(s):
    n=2*s; N=2*n
    E=[]
    def add(u,v,c):
        # top vertices [0,n), bottom [n,2n); bipartite (row+column)%2
        assert ((u//n+u%n)^(v//n+v%n))&1
        E.append((u,v,c))
    for i in range(n):add(i,n+i,2*(i//2)+(i%2))
    for i in range(n-1):
        add(i,i+1,2*(i//2));add(n+i,n+i+1,2*(i//2)+1)
    adj=[[] for _ in range(N)]
    for j,(a,b,c) in enumerate(E):adj[a].append((b,j));adj[b].append((a,j))
    assert len(E)==3*n-2 and max(map(len,adj))<=3
    pm=[]
    def recur(used,ids):
        if used==(1<<N)-1:pm.append(frozenset(ids));return
        u=next(i for i in range(N) if not used>>i&1)
        for v,j in adj[u]:
            if not used>>v&1:recur(used|1<<u|1<<v,ids+[j])
    recur(0,[])
    cycles=0;zero=0;unit=0
    for M,NM in combinations(pm,2):
        D=M^NM
        seen=set()
        for j in D:
            if j in seen:continue
            q=[j];seen.add(j);g=[0]*n
            for x in q:
                a,b,c=E[x];g[c]+=1 if x in NM else -1
                for u in [a,b]:
                    for v,y in adj[u]:
                        if y in D and y not in seen:seen.add(y);q.append(y)
            assert sum(g)==0 and sum(map(abs,g)) in (0,2)
            cycles+=1;zero+=int(not any(g));unit+=int(any(g))
    return dict(s=s,A_B_color_count=n,edges=len(E),perfect_matchings=len(pm),PM_pairs=len(pm)*(len(pm)-1)//2,actual_cycles=cycles,unit_gain=unit,zero_gain=zero)
for s in (3,4,5): print(json.dumps(run(s)))
