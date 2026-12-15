"""Independent rational controls for odd-degree interpolation."""
from fractions import Fraction as F
from itertools import permutations
from math import prod
from random import Random

def poly(roots,x):
    return prod(x-r for r in roots)

def value(f,x):
    roots,a,b=f
    return poly(roots,x)*(a*x+b)

def slope(f,x):
    roots,a,b=f
    return a*poly(roots,x)+(a*x+b)*sum(
        poly(roots[:j]+roots[j+1:],x) for j in range(len(roots)))

def run(d,n,left,right,gaps):
    k=(d-1)//2
    assert sorted(left)==[i for i in range(2,n) for _ in range(k)]
    assert sorted(right)==list(range(2,n))
    w=[0]
    for v in left:w.extend((v,0))
    w.extend([(i+1)%2 for i in range(d)])
    for v in right:w.extend((v,1))
    assert len(w)==(n-1)*(d+1)
    t=[F(-13,7)]
    for gap in gaps:
        assert gap>0
        t.append(t[-1]+gap)
    assert len(t)==len(w)-1
    def times(u,v):
        return [r for a,b,r in zip(w,w[1:],t) if {a,b}=={u,v}]
    mid=times(0,1)
    assert len(mid)==d
    f=[([],F(0),F(0)),(mid,F(0),F(1))]
    for v in range(2,n):
        L=times(0,v)
        x,y=times(1,v)
        assert len(L)==d-1 and L[-1]<mid[0]<mid[-1]<x<y
        a,b=(poly(mid,z)/poly(L,z) for z in (x,y))
        m=(b-a)/(y-x)
        assert 0<m<1 and a+m*(mid[-1]-x)<0
        f.append((L,m,a-m*x))
    # Strict interval probes, including extreme tails and each switch.
    for a,x in zip(w,[t[0]-100]+[(x+y)/2 for x,y in zip(t,t[1:])]+[t[-1]+100]):
        assert all(a==v or value(f[a],x)>value(f[v],x) for v in range(n))
    for a,b,x in zip(w,w[1:],t):
        h=value(f[a],x)
        assert h==value(f[b],x)
        assert all(v in (a,b) or value(f[v],x)<h for v in range(n))
        assert slope(f[a],x)<slope(f[b],x)
    return len(t)

if __name__=='__main__':
    rng=Random(1717)
    for d,n in [(3,5),(5,4),(7,4),(9,5),(15,4)]:
        bag=tuple(range(2,n))*((d-1)//2)
        right=tuple(range(2,n))
        if len(bag)<=6:
            cases=sorted(set(permutations(bag)))
        else:
            cases=[rng.sample(bag,len(bag)) for _ in range(8)]
        m=(d+1)*(n-1)-2
        tests=0
        for seq in cases:
            for gaps in [[F(1)]*m,
                         [F(2)**rng.randrange(-50,51) for _ in range(m)]]:
                count=run(d,n,seq,right,gaps)
                tests+=1
        print(f'd={d} n={n}: {tests} schedules, {count+1} runs; signs, ties, derivatives OK')
