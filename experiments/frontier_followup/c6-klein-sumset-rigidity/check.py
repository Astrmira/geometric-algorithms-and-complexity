from itertools import product
for p in range(5,200,2):
    if any(not p%d for d in range(2,p)):continue
    n=p//2
    half=n+1
    assert all(((i+j)*half%p>n)==bool((i+j)%2)
               for i in range(n+1) for j in range(n+1))
    if p>23:continue
    expected={frozenset((i*d)%p for i in range(1,n+1)):
              frozenset((i*d)%p for i in range(0,n+1,2)) for d in range(1,p)}
    assert len(expected)==p-1
    found=set()
    for signs in product([1,-1],repeat=n):
        I=frozenset(i*s%p for i,s in enumerate(signs,1))
        J=I|{0}
        adj={i:[j for j in J if (i+j)*half%p not in J] for i in J}
        col={0:0}
        ok=True
        for v in [0]+list(I):
            col.setdefault(v,0)
            stack=[v]
            while stack:
                y=stack.pop()
                for z in adj[y]:
                    if z not in col:
                        col[z]=1-col[y]
                        stack.append(z)
                    elif col[z]==col[y]:ok=False
        if not ok:continue
        found.add(I)
        assert {i for i in col if not col[i]}==expected[I]
        assert all(set(adj[i])=={j for j in J if col[i]!=col[j]} for i in J)
    assert found==set(expected)
    print(p,len(found))
