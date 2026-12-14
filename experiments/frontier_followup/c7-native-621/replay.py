"""No optimizer, prior layout, or precomputed labels required."""
from itertools import combinations, product
from pathlib import Path

def vertex(layer,w):
    a,b,c=w
    return 27*layer + 9*a + 3*b + c

def targets():
    for i,j,k in combinations(range(5),3):
        for a in product(range(3),repeat=3):
            for b in product(range(3),repeat=3):
                if all((a[r-1]!=b[r-1]) == (i<r<k and r!=j) for r in (1,2,3)):
                    yield vertex(i,a), vertex(j,b[:j-1]+a[j-1:]), vertex(k,b)

def sq(p,c):
    return sum((x-y)**2 for x,y in zip(p,c))

def main():
    rows=[tuple(map(int,line.split())) for line in Path(__file__).with_name('geometry.txt').read_text().splitlines()]
    assert all(len(p)==3 for p in rows)
    P,C=rows[:135],rows[135:]
    T=list(targets())
    assert len(set(P))==135 and len(C)==len(T)==len(set(T))==621
    bound=max(abs(x) for p in rows for x in p)
    gap=None; safe=10**40
    for t,c in zip(T,C):
        d=[sq(p,c) for p in P]
        a=max(d[i] for i in t)
        b=min(ds for i,ds in enumerate(d) if i not in t)
        assert all((2*ds<a+b if i in t else 2*ds>a+b) for i,ds in enumerate(d))
        gap=min(gap,b-a) if gap is not None else b-a
        for p,ds in zip(P,d):
            norm=sum(abs(x-y) for x,y in zip(p,c))
            safe=min(safe,(10**9*(abs(2*ds-a-b)) - 1)//(8*norm+24))
    print('sites centers strict_signs', len(P),len(T),len(P)*len(T))
    print('largest_abs_coordinate',bound)
    print('min_squared_gap',gap)
    print('safe_error_in_billionths',min(safe,10**9))
    print('minimum_site_Linf_separation',min(max(abs(a-b)for a,b in zip(p,q))for p,q in combinations(P,2)))

if __name__=='__main__':
    main()
