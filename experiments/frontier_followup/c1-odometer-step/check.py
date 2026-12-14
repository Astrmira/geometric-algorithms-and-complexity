from math import comb,lcm
from random import Random
r=Random(309)
for m in range(1,200):
    assert lcm(*range(1,m+1))*comb(2*m,m)%lcm(*range(1,2*m+1))==0
    assert lcm(*range(1,m+1))<=2**(4*m)
tests=owned=wraps=0
for i in range(2500):
    D=r.randrange(9,16)
    M=1<<D
    H=r.choice((3,6,15,21,30))
    h=r.choice([j for j in range(1,H+1,2) if H%j==0])
    m=r.randint(2,12)
    W=H*m
    P=1<<r.randrange(4)
    par=r.randrange(16*P)
    n=r.randrange(1,M//h+1)
    start=r.randrange(10**9)
    N=r.randrange((n-1)*16*P+1,n*16*P+1)
    first=((par-start)*pow(h,-1,16*P))%(16*P)
    indices=range(first,N,16*P)
    v=len(indices)
    assert v in (N//(16*P),N//(16*P)+1)
    seq=[(start+h*j)//(16*P)%M for j in indices]
    assert len(set(seq))==v
    runs=[]
    for j in seq:
        if not runs or j<runs[-1][-1]:runs.append([])
        runs[-1].append(j)
    assert len(runs)<=2
    wraps+=len(runs)==2
    good=set()
    for run in runs:
        S=set(run)
        for w in range(((run[0]+W-1)//W)*W,run[-1]-W+2,W):
            active=set(j for j in range(w,w+H) if j in S)
            assert len(active)==H//h
            for j in active:
                group=set(range(j,j+W,H))
                assert group<=S and not group&good and len(group)==m
                good.update(group)
                owned+=1
    assert v-len(good)<=6*W
    t=1<<r.randrange(1,D)
    code=r.randrange(t)
    assert sum(x%t==code for x in seq)>=v//t
    tests+=1
print('lcm 199, AP checks',tests,'wraps',wraps,'complete copies',owned)
