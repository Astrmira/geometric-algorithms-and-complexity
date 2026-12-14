from collections import defaultdict
from itertools import combinations
def tour(n):
    adj=defaultdict(list)
    for i,j in combinations(range(5),2):
        e=(n,i,j); adj[i].append((j,e));adj[j].append((i,e))
    stack=[(0,None)]; rev=[]; seen=set()
    while stack:
        v,e=stack[-1]
        while adj[v] and adj[v][-1][1] in seen: adj[v].pop()
        if not adj[v]:
            stack.pop()
            if e is not None:rev.append(e)
        else:
            x,k=adj[v].pop(); seen.add(k); stack.append((x,k))
    return rev[::-1]
for B in (1,2):
    blocks=[tour(i) for i in range(B)]
    mids=[('odd',str(i)) for i in range(5)]+[('unused',str(i)) for i in range(3)]
    order=blocks[0]+mids+(blocks[1] if B==2 else [])
    ids={e:i for i,e in enumerate(order)}
    H=[[ids[e] for e in order if e[0]==b and x in e[1:]] for b in range(B) for x in range(5)]
    H += [[ids[mids[j]] for j in t] for t in ((0,1,2),(2,3,4))]
    found=[]
    for S in H:
        f=None
        for i,j in combinations(S,2):
            if abs(i-j)!=1:continue
            T=set(S)-{i,j}; u=min(i,j)
            def pair(t):return (t-u)*(t-u-1)
            if len(T)==1:
                a=next(iter(T)); f=lambda t:pair(t)*(t-a)**2
            else:
                a,b=sorted(T)
                if b==a+1:f=lambda t:pair(t)*(t-a)*(t-b)
                elif a==0:f=lambda t:t*pair(t)*(t-b)**2
                elif b==len(order)-1:f=lambda t:(b-t)*pair(t)*(t-a)**2
            if f is not None:break
        assert f is not None
        assert all((f(t)==0 if t in S else f(t)>0) for t in range(len(order)))
        found.append(len(S))
    print(B,'even components;',sum(found),'marked incidences on',len(order),'labels')
