"""Direct integer distance comparisons. No prior layout or feasibility solver."""
from itertools import product, combinations
from fractions import Fraction as F
from math import lcm
from collections import Counter

def generate(q,d):
    n=d+1; L=16*q
    D=[F(1,L**(8*n*(n-h))) for h in range(n)]
    E=[F(1,L**(2*n+h)) for h in range(n)]
    V={}
    for h in range(n):
        for w in product(range(q),repeat=d-1):
            digits=(0,*w,0)
            G=sum(D[i]*digits[i] for i in range(h,n))
            K=sum(E[i]*digits[i] for i in range(h+1))
            a=D[h]/8; b=a*a
            V[h,w]=(G+a*(1+(G*G+K*K-E[h]**2/4)/2),b*K,b)
    assert len(set(V.values()))==len(V)==n*q**(d-1)
    return D,E,V

def test(q,d):
    D,E,V=generate(q,d)
    words=list(product(range(q),repeat=d))
    As=[(0,*w) for w in words]
    Bs=[(*reversed(w),0) for w in words]
    S=lcm(*(c.denominator for p in V.values() for c in p),
          *(c.denominator for c in D+E))
    def integer(x):
        assert S%x.denominator==0
        return S//x.denominator*x.numerator
    U=[sum(integer(c)*i for c,i in zip(D,B)) for B in Bs]
    Y=[sum(integer(c)*i for c,i in zip(E,A)) for A in As]
    hits=[[0]*len(U) for _ in Y]
    bit={}
    for j,((h,w),p) in enumerate(V.items()):
        bit[h,w]=mask=1<<j
        x,y,z=map(integer,p)
        # Multiply squared gap by S^3. The common z_center^2 cancels.
        left=[S*(u-x)**2-z*u*u for u in U]
        right=[z*(S*S-v*v)-S*(y*y+z*z-2*y*v) for v in Y]
        margin=F(S**3)*p[2]*E[h]**2/8
        t=margin.numerator//margin.denominator
        for row,hi in zip(hits,right):
            for k,lo in enumerate(left):
                if lo<hi:
                    assert hi-lo>t
                    row[k]|=mask
                else:
                    assert lo-hi>t
    counts=Counter(); triples=set();quads=set()
    for row,A in zip(hits,As):
        for seen,B in zip(row,Bs):
            expected=sum(bit[h,A[1:h]+B[max(1,h):d]] for h in range(d+1) if A[h]==B[h])
            assert seen==expected
            counts[seen.bit_count()]+=1
            if seen.bit_count()==3:triples.add(seen)
            if seen.bit_count()==4:quads.add(seen)
    if d==4:
        # Independent switched-word triple roster; includes every span.
        roster=set()
        for i,j,k in combinations(range(5),3):
            for a in product(range(q),repeat=3):
                for b in product(range(q),repeat=3):
                    if all((a[r-1]!=b[r-1])==(i<r<k and r!=j) for r in (1,2,3)):
                        roster.add(bit[i,a]|bit[j,b[:j-1]+a[j-1:]]|bit[k,b])
        assert triples==roster and len(triples)==q**3*(3+4*(q-1)+3*(q-1)**2)
        assert len(quads)==q**3*(3*q-1)
    assert sum(counts.values())==q**(2*d) and set(counts)==set(range(d+2))
    print(q,d,len(V),q**(2*d),q**(2*d)*len(V),len(triples),len(quads),[counts[k]for k in range(d+2)],flush=True)

if __name__=='__main__':
    print('q d sites queries signs distinct_triples distinct_quads counts_by_size')
    for pair in ((2,1),(2,3),(3,4),(4,4),(3,5)):
        test(*pair)
