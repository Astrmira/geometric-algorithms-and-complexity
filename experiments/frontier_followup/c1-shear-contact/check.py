from itertools import product
from fractions import Fraction as F
from math import prod

endpoint = graphs = paths = 0
for d in range(2, 6):
    for a in range(d):
        for b in range(a+1, d+1):
            L = b-a
            for s,t in product(range(2**d), repeat=2):
                x, y = s >> (d-b) & ((1<<L)-1), t >> a & ((1<<L)-1)
                for h in range(a,b+1):
                    j=h-a
                    assert s>>(d-h)==((s>>(d-a))<<j)+(x>>(L-j))
                    assert t>>h==((t>>b)<<(L-j))+(y>>j)
                    endpoint += 1
for n in (2,3,4):
    for mask in range(1,1<<(n*n)):
        E = {(i,j) for i in range(n) for j in range(n) if mask>>(n*i+j)&1}
        m=len(E)
        while True:
            keep={(i,j) for i,j in E if
                  4*n*sum(k==i for k,_ in E)>=m and
                  4*n*sum(l==j for _,l in E)>=m}
            if keep==E: break
            E=keep
        assert 2*len(E)>=m
        for x,y in E:
            S={(i,j) for i,j in E if (x,j) in E}
            assert 16*n*n*len(S)>=m*m
            paths += len(S)
        graphs += 1
def det(A):
    if not A: return 1
    return sum((-1)**i*x*det([r[:i]+r[i+1:] for r in A[1:]]) for i,x in enumerate(A[0]))
def lift(p): return [1,*p,sum(t*t for t in p)]
sites=[(0,0,0),(1,0,0),(0,1,0),(0,0,1),(1,1,1)]
assert not det(list(map(lift,sites)))
sites[-1]=(2,0,0)
assert abs(det(list(map(lift,sites))))==2
print('prefix checks',endpoint,'nonempty graphs',graphs,'two-step edges',paths,'five-site determinants 0,2')
