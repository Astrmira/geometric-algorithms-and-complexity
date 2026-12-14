from itertools import product
from collections import defaultdict
from random import Random
rng=Random(813)
# Three randomly mixed rounds, identity middle slots 0..12.
m=13; slots=list(product(*([range(2),range(m)]*3)))
orig={s:s for s in slots}; lines=defaultdict(list)
for i in range(0,6,2):
    flips={}; tmp={}
    for k,w in orig.items():
        a=list(k);del a[i];s=tuple(a)
        f=flips.setdefault(s,rng.randrange(2))
        a.insert(i,k[i]^f); tmp[tuple(a)]=w
    assert len(tmp)==len(slots)
    orig=tmp
    for k,w in orig.items():
        assert k[1::2]==w[1::2]
        if all(x==0 for x in k[1:i:2]) and k[i+1]:
            lines[i,k[:i+1],k[i+2:]].append((k[i+1],w))
live={s for s in slots if any(s[1::2])}
assert len(lines)*12==len(live)
assert {w for v in lines.values() for _,w in v}==live
checks=0
for group in lines.values():
    group.sort()
    assert [j for j,_ in group]==list(range(1,13))
    chosen=sorted(rng.sample(group,8))
    for h in (1,2,4):
        finer=[chosen[j:j+h] for j in range(0,8,h)]
        coarser=[chosen[j:j+2*h] for j in range(0,8,2*h)]
        assert all(finer[2*j]+finer[2*j+1]==b for j,b in enumerate(coarser))
        checks+=1
print('distinct active inputs',len(live),'group lines',len(lines),'nested refinements',checks)
for D in (1<<i for i in range(14,120)):
    s=(D**6-1).bit_length();H=1<<s;q=D//(8*s)
    Q=1<<((D**4).bit_length()-1)
    assert s*(8*q-1)>=Q.bit_length()-1
    assert 2*(q*D**4*D**9+H**2)<D**2*H**2
    assert 15*(H**2+4*Q)<=16*H**2
print('capacity instances',106)
