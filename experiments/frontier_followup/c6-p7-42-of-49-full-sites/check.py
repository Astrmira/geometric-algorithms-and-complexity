from pathlib import Path
from itertools import product
rows=[list(map(int,l.split())) for l in Path('cert.txt').read_text().splitlines()]
P=rows[:21]
assert all(len(x)==3 for x in P) and len(set(map(tuple,P)))==21
assert len(rows)==70 and {tuple(q[:2]) for q in rows[21:]}==set(product(range(7),repeat=2))
def sq(x):return sum(z*z for z in x)
for i in range(7):
    a,b,c=P[i]
    assert P[-i%7]==[-a,-b,c] and P[7+i]==[a,-b,-c]
    a,b,c=P[14+i]
    assert b==c==0 and P[14+(-i)%7]==[-a,0,0]
reject=[];good=[];gap=[]
for i,j,*q in rows[21:]:
    U={i,7+(i+2*j)%7,14+(2*i+2*j)%7}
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
            assert l in U and 0<=k<21 and k not in U and h>0
            for a in range(3):vec[a]+=h*(P[k][a]-P[l][a])
            s+=h*(sq(P[k])-sq(P[l]))
        assert vec==[0,0,0] and s<0
        reject.append((i,j))
assert min(gap)>0 and len(good)==42 and len(reject)==7
print('Good',len(good),'min cleared slack',min(gap),'impossible',reject)
print('complete slopes',[j for j in range(7) if all((i,j) in good for i in range(7))])
print('complete midpoints',[k for k in range(7) if all(((k-j)%7,j) in good for j in range(7))])
for row in rows[63:]:
    if row[:2]!=[0,0]:
        assert all(k<14 for k in row[2::3]+row[3::3])
assert P[14]==[0,0,0] and P[0]==[-x for x in P[7]]
assert rows[63]==[0,0,0,16,1,7,19,1]
print('Six endpoint-only duals; central midpoint forced, central dual exact')
