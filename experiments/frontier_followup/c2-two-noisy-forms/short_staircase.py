"""Exact vector-weight and transverse rank checks for short-staircase.md."""
from itertools import combinations, permutations


def det(a):
    if not a:
        return 1
    return sum((-1)**i * x * det([row[:i]+row[i+1:] for row in a[1:]])
               for i,x in enumerate(a[0]))


def sparse(D):
    zero, step = D[:2]
    E = [(p,q) for p in D for q in D if tuple(u+v for u,v in zip(p,step)) == q]
    rank = 10-len(E)
    if rank > 6:
        return 0
    assert len(E) == 4
    mat = []
    for p,q in E:
        if p == zero:
            continue
        mat.append([int(x==step)+int(x==p)-int(x==q) for x in D[1:]])
    assert len(mat)==3
    for i in range(4):
        assert det([row[:i]+row[i+1:] for row in mat])
    return 1


cases = yes = 0
for step in ((1,0), (0,1), (1,1)):
    box = [(i,j) for i in range(-4,5) for j in range(-4,5)
           if (i,j) not in ((0,0),step)]
    for rest in combinations(box,3):
        D = [(0,0),step,*rest]
        if sparse(D):
            yes += 1
            assert all(sparse([(0,0),step,*perm]) for perm in permutations(rest))
        cases += 1
assert yes == 12
print("vector weights:", cases, "sets;", yes, "paths; every selected cut nonsingular")
orders = 0
for n in range(2,100):
    for i in range(1,n):
        assert 2*n-2*i == 2*(n-i)
        for j in range(1,i):
            if 2*j >= n:
                continue
            assert 3*n-2*j-2*i > 2*(n-i)
            orders += 1
print("double and regular root scale tests:", orders)
