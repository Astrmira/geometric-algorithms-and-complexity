from collections import Counter
from itertools import product
n = 0
for d, ell in ((4,2),(6,2),(6,3),(9,3),(10,5),(14,7),(22,11)):
    m = d // ell
    for a,u in product(range(m),range(ell)):
        counts = Counter()
        for j,c,t in product(range(ell),range(ell),range(d)):
            y = a + m*(c+j*u) + t*d
            assert 0 <= y < 4*d*d
            counts[y] += 1
            assert y%d == a+m*((c+j*u)%ell)
            assert (y-m)%d == a+m*((c+j*u-1)%ell)
            n += 1
        assert max(counts.values()) <= ell
        assert all(sum(z for y,z in counts.items() if y%d == a+m*v)==ell*d
                   for v in range(ell))
print('radix query occurrences',n)
for d in (4,8,16,32):
    # Gram of the signed panel: d times cyclic shift second differences.
    for i,b in product(range(d), repeat=2):
        z=sum(2*((i*j+b)%d==0)-2*((i*j+b)%d==d//2) for j in range(d))
        assert z == (2*d*((b==0)-(b==d//2)) if i==0 else 0)
print('binary signed Grams',4)
