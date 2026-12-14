from itertools import product,combinations
from pathlib import Path
def read(f):return [list(map(int,l.split())) for l in Path(f).read_text().splitlines()]
def sq(x):return sum(v*v for v in x)
rows=read('cert.txt')
P=rows[:21]
assert len(rows)==65 and len(set(map(tuple,P)))==21 and all(len(w)==3 for w in P)
good=set();gap=[]
for i,j,d,x,y,z,r in rows[21:]:
    assert 0<=i<7 and 0<=j<7 and d>0 and r>0
    U={i,7+(i+2*j)%7,14+(i+j)%7}
    good.add((i,j))
    for l,w in enumerate(P):
        g=sq([d*b-a for a,b in zip((x,y,z),w)])-r
        gap.append(-g if l in U else g)
assert len(good)==44 and min(gap)>0
print('44 successful triples; min cleared squared slack',min(gap))
print('missing',sorted(set(product(range(7),repeat=2))-good))
P=P[:14]+[P[14+4*i%7] for i in range(7)]
rows=read('proof44.txt')
pairs=set(map(tuple,rows[:44]))
assert len(pairs)==44 and all(0<=a//7<b//7<3 for a,b in pairs)
uncovered={u for u in product(range(7),range(7,14),range(14,21)) if not pairs.intersection(combinations(u,2))}
assert len(uncovered)==71
for a,b,c,*q in rows[44:]:
    U=(a,b,c)
    uncovered.remove(U)
    assert 0<len(q)<=12 and len(q)%3==0
    vec=[0,0,0];s=0
    for l,k,h in zip(q[::3],q[1::3],q[2::3]):
        assert l in U and 0<=k<21 and k not in U and h>0
        for i in range(3):vec[i]+=h*(P[k][i]-P[l][i])
        s+=h*(sq(P[k])-sq(P[l]))
    assert vec==[0,0,0] and s<0
assert not uncovered
print('all 343 candidates checked: 44 pair cover and 71 strict dual exclusions')
