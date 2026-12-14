from itertools import product,combinations
from random import Random
rng=Random(113)
def words(d):
    return [''.join(v) for v in product('01',repeat=d)]
def even(d):
    return [w for w in words(d) if not w.endswith('1')]
def query(P,a,s,t):
    return frozenset((i,x,y) for i,x,y in P if i>a and x[a:]==s[a:i] and y==t[:len(y)])
nq=np=0
for d in range(2,8):
    P=[(i,x,y) for i in range(1,d+1) for x in even(i) for y in even(d-i)]
    assert len(P)==(d+1)*2**(d-2)
    traces=set()
    for a in range(d):
        h=d-a
        G={(i-a,x[a:],y) for i,x,y in P if i>a}
        assert len(G)*4==(h+1)*2**h
        Q={}
        for s,t in product(words(h),repeat=2):
            T=query(P,a,'1'*a+s,t)
            U=query(G,0,s,t)
            assert len(T)==len(U)*2**a and {(i-a,x[a:],y) for i,x,y in T}==U
            Q[s,t]=U
            traces.add(T)
            nq+=1
        for _ in range(12):
            S={u for u in sorted(G) if rng.randrange(2)}
            paths=[]
            for s,t in Q:
                def ok(i):
                    x,y=s[:i],t[:h-i]
                    k=(i,x[:-1]+'0' if x else '',y[:-1]+'0' if y else '')
                    return ((x.endswith('1')!=y.endswith('1'))==(k in S))
                if all(ok(i) for i in range(h+1)):
                    paths.append(Q[s,t])
            assert len(paths)==2**(h-1)
            assert set().union(*paths)==G-S and sum(map(len,paths))==len(G-S)
            np+=len(paths)
    pairs=set()
    for T in traces:
        if len(T)<2:continue
        u=(min(T),max(T),len(T))
        assert u not in pairs
        pairs.add(u)
    if d==5:
        assert any(len({T.intersection(C) for T in traces})==8 for C in combinations(P,3))
print('query checks',nq,'paths',np,'VC 3 attained at depth 5')
