from itertools import product
from pathlib import Path
rows=[list(map(int,w.split())) for w in Path('cert.txt').read_text().splitlines()]
P=rows[:21]
assert len(set(map(tuple,P)))==21 and all(len(w)==3 for w in P)
N=45
assert len(rows)==70
seen=set()
def indices(i,j):
    assert (i,j) not in seen and 0<=i<7 and 0<=j<7
    seen.add((i,j))
    return {i,7+(i+2*j)%7,14+(i+j)%7}
def sq(x):return sum(v*v for v in x)
def test(h):
    gap=[]
    seen.clear()
    for i,j,d,x,y,z,r in rows[21:21+N]:
        assert r>0 and d>0
        U=indices(i,j)
        for q,w in enumerate(P):
            b=[d*a-c for a,c in zip(w,(x,y,z))]
            g=sq(b)-r
            gap.append((-g if q in U else g)*10000-200*d*h*sum(map(abs,b))-3*(d*h)**2)
    return min(gap)
print('triples',N,'comparisons',N*21,'minimum cleared slack',test(0)//10000)
h=0
while test(h+1)>0:h+=1
print('independent perturbation',str(h)+"/100",'remaining slack times 10000',test(h))
assert test(h)>0 and h>=1
for i,j,*s in rows[21+N:]:
    U=indices(i,j)
    assert len(s)>0 and len(s)%3==0
    v=[0]*3;D=0
    for a,b,w in zip(s[::3],s[1::3],s[2::3]):
        assert a in U and b not in U and 0<=b<21 and w>0
        for r in range(3):v[r]+=w*(P[b][r]-P[a][r])
        D+=w*(sq(P[b])-sq(P[a]))
    assert not any(v) and D<=0
    print('excluded',i,j,D)
assert len(seen)==49
