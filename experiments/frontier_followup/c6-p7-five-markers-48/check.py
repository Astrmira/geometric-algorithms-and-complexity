from pathlib import Path
from itertools import product
rows=[list(map(int,l.split())) for l in Path('cert.txt').read_text().splitlines()]
P=rows[:19]
assert all(len(x)==3 for x in P) and len(set(map(tuple,P)))==19
assert len(rows)==68 and {tuple(q[:2]) for q in rows[19:]}==set(product(range(7),repeat=2))
def sq(x):return sum(z*z for z in x)
reject=[];good=[];gap=[]
for i,j,*q in rows[19:]:
    U={i,7+(i+2*j)%7}
    if 1<=(i+j)%7<=5:U.add(13+(i+j)%7)
    if len(q)==5:
        d,*x,r=q
        assert d>0 and r>0
        for l,w in enumerate(P):
            g=sq([d*b-a for a,b in zip(x,w)])-r
            gap.append(-g if l in U else g)
        good.append((i,j))
    else:
        assert 0<len(q)<=12 and len(q)%3==0
        vec=[0,0,0];s=0
        for l,k,h in zip(q[::3],q[1::3],q[2::3]):
            assert l in U and 0<=k<19 and k not in U and h>0
            for a in range(3):vec[a]+=h*(P[k][a]-P[l][a])
            s+=h*(sq(P[k])-sq(P[l]))
        assert vec==[0,0,0] and s<0
        reject.append((i,j))
assert min(gap)>0 and len(good)==48 and reject==[(5,3)]
print('48 queries, 912 signs, min cleared margin',min(gap),'reject',reject)
print('triple count',sum(1<=(i+j)%7<=5 for i,j in good))
