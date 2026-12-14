from itertools import *
from functools import lru_cache
D=[(1,j) for j in range(8)]+[(2*i,1) for i in range(4)]
obs=[t for t in combinations(range(6),3) if 0 in t]
def order(w):
    def key(y):
        return tuple(((y>>v)&1) ^ (0 if k<3 else (w>>(k-3))&1) for v in range(3) for k in [(1<<v)+y%(1<<v)])
    return sorted(range(8),key=key)
arcs=[]
for w in range(32):
    m=order(w)
    arcs.append([sum(1<<j for j in (m*2)[i:i+k]) for i in range(8) for k in range(1,8)])
@lru_cache(None)
def hits(A,B):
    if A&B:return 0
    return sum(1<<j for j,a in enumerate(arcs) if any(z&A==A and not z&B for z in a))
def test(p):
    masks=[[] for i in range(10)]
    for x,y in D:
        m=[1<<((a*x+b*y)%8) for a,b in p]
        for i,t in enumerate(obs):
            u=sum({m[z] for z in t})
            v=sum({m[z] for z in range(6) if z not in t})
            masks[i].append(hits(u,v))
    return masks
seeds=[[(4,4),(3,0),(2,2),(7,3),(2,5),(0,6)],
       [(6,7),(4,0),(2,4),(0,2),(1,3),(7,2)]]
full=(1<<32)-1
pool=(1<<32768)-1
def up(i,m):
    n=32**i
    z=sum(((1<<n)-1)<<(n*j) for j in range(32) if m>>j&1)
    size=n*32
    while size<32768:z|=z<<size;size*=2
    return z
Q=360360
for pts in seeds:
    for u,r,s in product((1,3,5,7),range(8),range(8)):
        panel=[((u*x+r)%8,(u*y+s)%8) for x,y in pts]
        seen=set();lift=[]
        for a,b in panel:
            if b in seen:b+=8
            assert b not in seen
            seen.add(b);lift.append((a+8*b*b,b))
        for (a,b),(h,j) in combinations(lift,2):
            assert Q*(a-h)%(j-b)==0
            t=Q*(a-h)//(j-b)
            assert -240*Q<=t<0
            assert sum(Q*c+t*k==Q*a+t*b for c,k in lift)==2
        for t in [-240*Q,7*Q]:
            assert all(-3600*Q<=Q*a+t*b<=2000*Q for a,b in lift)
        win=(1<<32768)-1
        for m in test(panel):
            if full in m: continue
            win&=up(0,m[0])|up(1,m[1])|up(2,m[8])
        pool&=~win
    print('uncovered orientational assignments',pool.bit_count())
assert pool==0
