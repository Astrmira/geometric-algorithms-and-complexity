from itertools import product
from math import ceil,log2
from random import Random
rnd=Random(698112)
# Two rounds with one mixing and one middle identity, including holes.
base=[2,5,2,5]
words=list(product(*(range(d) for d in base)))
maps=[]; slot={w:w for w in words}
for i,m in enumerate(base):
    maps.append(slot)
    if i%2==0:
        nxt={}
        for key,w in slot.items():
            a=list(key);a[i]^=sum(a[:i]+a[i+1:])%2;nxt[tuple(a)]=w
        assert len(nxt)==len(words)
        slot=nxt
live={w for w in words if (w[1] or w[3]) and rnd.randrange(9)}
def play(a,u):
    p=list(a); hits=[]
    for i in range(4):
        if i%2==0:p[i]^=sum(p[:i]+p[i+1:])%2
        else:
            for b in range(p[i]+1,u[i//2]+1):
                z=maps[i][tuple(p[:i]+[b]+p[i+1:])]
                if z in live:hits.append(z)
            p[i]=u[i//2]
    assert len(hits)==len(set(hits))
    return tuple(hits)
tests={play(a,u) for a in words for u in product(range(5),repeat=2)}
pc=0
for v in tests:
    for h in range(1,len(v)+1):
        assert v[:h] in tests
        pc+=1
ac=0
for i in (1,3):
    for key in maps[i]:
        if key[i]!=0:continue
        line=[maps[i][key[:i]+(k,)+key[i+1:]] for k in range(1,5)]
        line=[a for a in line if a in live]
        for a in range(len(line)):
            for b in range(a+1,len(line)+1):
                assert tuple(line[a:b]) in tests
                ac+=1
print('truncations',pc,'middle windows',ac)
for j in range(1,12):
    m=1<<j
    for _ in range(24):
        n=rnd.randrange(m,6*m); stride=rnd.randrange(m)*2+1; a=rnd.randrange(m*10)
        cnt=[0]*m
        for t in range(n):cnt[(a+t*stride)%m]+=1
        assert min(cnt)==n//m and max(cnt)==(n+m-1)//m
print('odd strides',11*24)
for ds in (range(65536,65700),[1<<i for i in range(16,45)]):
    S=0; prev=0
    for D in ds:
        s=(D**6-1).bit_length();q=D//(8*s);d=s*(8*q-1)
        assert D-9*s<d<=D
        assert 3*q*s>=s+9*ceil(log2(D))
        assert 2*s-2>=4*ceil(log2(D))
        S+=d
        assert S-4*ceil(log2(D))>prev
        prev=S
    print('schedule count',len(ds),'final depth',S)
