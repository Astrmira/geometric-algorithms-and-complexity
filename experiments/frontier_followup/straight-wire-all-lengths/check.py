from pathlib import Path
import sys

sys.path.insert(0,str(Path(__file__).resolve().parents[3]))
from src.undirected_gadgets import build_straight_wire

def d2(a,b):
    return sum((x-y)**2 for x,y in zip(a,b))

def check(k):
    W=build_straight_wire(k)
    P=sorted(W.points)
    nmin={s:min(d2(s,u) for u in P if u!=s) for s in P}
    assert max(nmin.values())<=100**2
    chain=sorted([(100*j,100) for j in range(1,k+1)]
                 +[(100*j+50,265) for j in range(1,k)])
    assert len(chain)==2*k-1 and (chain[0],chain[-1])==W.ports
    count=0
    def covers(s,t,N):
        return any(d2(v,t)<d2(s,t) for v in N)
    for s in P:
        if s in W.drop_caps:
            continue
        # Thus no mandatory neighbour can have horizontal displacement >100,
        # and deciding its reverse-nearest status uses radius ≤200 around s.
        mandatory={u for u in P if u!=s and d2(s,u) in (nmin[s],nmin[u])}
        stencil=[t for t in P if abs(t[0]-s[0])<=400 and t!=s]
        if s in chain:
            assert any(not covers(s,t,mandatory) for t in stencil)
            i=chain.index(s)
            options=[{chain[j]} for j in (i-1,i+1) if 0<=j<len(chain)]
        else:
            options=[set()]
        for picked in options:
            N=mandatory|picked
            assert all(covers(s,t,N) for t in stencil)
            for sign in (-1,1):
                if s[0] == (-100 if sign<0 else (k+2)*100):
                    continue
                # For |dx|>400, even |dy|=400 cannot prevent improvement.
                assert any(sign*(u[0]-s[0])>0 and 800*abs(u[0]-s[0])>
                           d2(s,u)+800*abs(u[1]-s[1]) for u in N)
            count+=1
    for left in (0,1):
        for right in (0,1):
            needed=chain[left:len(chain)-right]
            if len(needed)%2:
                a=needed[-1]
                i=chain.index(a)
                odd=[(a,chain[i-1 if i else 1])]
            else:
                odd=[]
            edges=list(zip(needed[::2],needed[1::2]))+odd
            assert len(set(edges))==(len(needed)+1)//2
            assert all(p in {u for e in edges for u in e} for p in needed)
    return count

print(sum(check(k) for k in range(2,21)),'local ownership cases checked for all straight-wire stencils')
