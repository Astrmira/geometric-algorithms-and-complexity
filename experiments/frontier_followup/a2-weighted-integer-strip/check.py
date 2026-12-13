"""Exact weighted undirected strict navigation in an integer strip."""
from collections import defaultdict
from itertools import combinations
from functools import reduce
from random import Random
import json

def d(a,b):return sum((x-y)**2 for x,y in zip(a,b))

def solve(P,w):
    n=len(P); E=list(combinations(range(n),2))
    if n<=1:return 0,[],dict()
    assert len(set(P))==n and len(w)==len(E) and min(w)>=0
    H=max(y for x,y in P)-min(y for x,y in P)
    D=H*H//2
    N=[min(d(P[i],P[j]) for j in range(n) if i!=j) for i in range(n)]
    M=[k for k,(i,j) in enumerate(E) if d(P[i],P[j]) in (N[i],N[j])]
    present=set(P)
    normal=[(x-1,y) in present and (x+1,y) in present for x,y in P]
    mandatory=[[] for _ in P]
    for k in M:
        i,j=E[k];mandatory[i].append(j);mandatory[j].append(i)
    V=[[] for _ in P]; groups=[]; events=defaultdict(list); expires=defaultdict(int)
    for i,(x,y) in enumerate(P):
        if normal[i]:
            for above in (False,True):
                elig=[t for t,(u,v) in enumerate(P) if u==x and v!=y and (v>y)==above]
                if not elig:continue
                t=min(elig,key=lambda t:abs(P[t][1]-y))
                if any(d(P[j],P[t])<d(P[i],P[t]) for j in mandatory[i]):continue
                v=1<<(2*i+int(above)); V[i].append((t,v)); expires[x+H]|=v
        else:
            Y=defaultdict(list)
            for t,(q,r) in enumerate(P):
                if t!=i:Y[r].append((q,t))
            for r,C in sorted(Y.items()):
                C.sort()
                a=[t for u,t in C if u<x-D]
                b=[t for u,t in C if u>x+D]
                L=(a[-1:] if a else [])+[t for u,t in C if abs(u-x)<=D]+b[:1]
                if L:
                    assert len(L)<=2*D+3
                    groups.append((i,L))
    bysrc=defaultdict(list)
    for j,(i,L) in enumerate(groups):bysrc[i].append((j,L))
    shape=tuple(len(L) for i,L in groups); initial=(0,)*(2*len(groups))
    def impacts(i,j):
        X=[]
        for z,L in bysrc[i]:
            side=P[j][0]-P[i][0]
            t=[d(P[j],P[k])<d(P[i],P[k]) for k in L]
            count=sum(t)
            assert t==([1]*count+[0]*(len(t)-count) if side<0 else
                        [0]*(len(t)-count)+[1]*count if side>0 else
                        [bool(count)]*len(t))
            if count:X.append((2*z+(side>0),count))
        return X,reduce(int.__or__,(v for t,v in V[i] if d(P[j],P[t])<d(P[i],P[t])),0)
    def update(state,ip):
        if not ip:return state
        S=list(state)
        for j,k in ip:S[j]=max(S[j],k)
        return tuple(S)
    frontier={(initial,0):(sum(w[k] for k in M),sum(1<<k for k in M))}
    M=set(M);long=[]
    cap=0; long_impact_both=0
    for k,(i,j) in enumerate(E):
        a,b=impacts(i,j);c,dd=impacts(j,i)
        if k in M:
            assert not (b|dd)
            ((st,loc),v),=frontier.items()
            frontier={(update(st,a+c),loc):v}
            continue
        how=a+c;b|=dd
        if not how and not b:continue
        if abs(P[i][0]-P[j][0])>H:
            assert not b
            long.append((k,how,b));long_impact_both+=bool(a and c)
        else:
            events[max(P[i][0],P[j][0])].append((k,how,b))
    def step(state,k,how,b):
        out=state.copy()
        for (ep,loc),(val,track) in state.items():
            target=(update(ep,how),loc|b)
            want=(val+w[k],track|(1<<k))
            if target not in out or want<out[target]:out[target]=want
        assert len(out)>0
        return out
    for k,a,b in long:frontier=step(frontier,k,a,b)
    cap=max(cap,len(frontier))
    for x in sorted(set(events)|set(expires)):
        for k,a,b in events[x]:frontier=step(frontier,k,a,b);cap=max(cap,len(frontier))
        mask=expires[x]
        if not mask:continue
        D0={}
        for (ep,loc),v in frontier.items():
            if loc&mask==mask:
                target=(ep,loc^mask)
                if target not in D0 or v<D0[target]:D0[target]=v
        frontier=D0
    val,track=min(v for (ep,loc),v in frontier.items() if not loc and all(ep[2*m]+ep[2*m+1]>=k for m,k in enumerate(shape)))
    chosen=[E[k] for k in range(len(E)) if track>>k&1]
    assert verify(P,chosen) and val==sum(w[k] for k in range(len(E)) if track>>k&1)
    return val,chosen,dict(H=H,exceptional_sources=n-sum(normal),long_candidates=len(long),long_two_ended=long_impact_both,
                           highest_state_count=cap)

def verify(P,edges):
    A=[[] for _ in P]
    for i,j in edges:A[i].append(j);A[j].append(i)
    return all(i==j or any(d(P[k],P[j])<d(P[i],P[j]) for k in A[i]) for i in range(len(P)) for j in range(len(P)))

def brute(P,w):
    E=list(combinations(range(len(P)),2)); cover=[]
    universe={(i,j):k for k,(i,j) in enumerate((a,b) for a in range(len(P)) for b in range(len(P)) if a!=b)}
    for i,j in E:
        cover.append(sum(1<<idx for (a,b),idx in universe.items()
            if (a==i and d(P[j],P[b])<d(P[i],P[b])) or (a==j and d(P[i],P[b])<d(P[j],P[b]))))
    allowed=(1<<len(universe))-1;best=[sum(w)]
    def go(k,h,val):
        if val>=best[0]:return
        if h==allowed:best[0]=val;return
        if k==len(cover):return
        go(k+1,h,val)
        how=h|cover[k]
        if how!=h:go(k+1,how,val+w[k])
    go(0,0,0)
    return best[0]

def unweighted(P):return [1]*(len(P)*(len(P)-1)//2)

if __name__=='__main__':
    r=Random(60173);control=0;reciprocal=0
    for n in (3,4,5,6,7):
        for _ in range(24):
            H=r.randrange(4); X=[-10**8,-2,-1,0,1,2,10**9]
            P=sorted(r.sample([(i,j) for i in X for j in range(H+1)],n))
            for weighted in (False,True):
                w=[r.randrange(11) if weighted else 1 for i in combinations(P,2)]
                val,_,D0=solve(P,w)
                assert val==brute(P,w)
                control+=1;reciprocal+=D0['long_two_ended']>0
    # Two genuinely distant horizontal runs, sparse gap encoded with 121 bits.
    ngap=2**120
    P=sorted([(i,0) for i in range(50)]+[(ngap+i,1) for i in range(50)])
    a,S,D=solve(P,unweighted(P))
    assert a==len(P)-1 and any(abs(P[i][0]-P[j][0])>1 for i,j in S)
    ee=list(combinations(range(len(P)),2)); w=unweighted(P)
    w[ee.index((49,50))]=3
    az,Sz,Dz=solve(P,w)
    paid=[e for e in Sz if abs(P[e[0]][0]-P[e[1]][0])>1]
    assert az==100 and len(paid)==2 and (49,50) not in paid
    assert {49,50}<={i for e in paid for i in e}
    # Unit square strict ties and real two-direction obligations inside one column.
    Q=[(i,j) for i in range(3) for j in range(3)]
    b,T,U=solve(Q,unweighted(Q));assert b==12 and verify(Q,T)
    print(json.dumps(dict(exhaustive_controls=control,controls_with_reciprocal_long_candidate=reciprocal,
        huge_gap=dict(points=len(P),cost=a,**D),weighted_huge_gap=dict(cost=az,bridge_49_50_price=3,all_other_edges_price=1,selected_long_edges=paid),grid_ties=dict(points=len(Q),cost=b,**U)),sort_keys=True,indent=2))
