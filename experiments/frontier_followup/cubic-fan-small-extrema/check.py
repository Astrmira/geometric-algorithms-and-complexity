"""Exact rational root brackets for the scalable cubic fan."""
from fractions import Fraction as Q
from itertools import pairwise, permutations
from math import prod


def poly_mul(P,R):
    S=[Q(0)]*(len(P)+len(R)-1)
    for i,u in enumerate(P):
        for j,v in enumerate(R):
            S[i+j]+=u*v
    return S


def ev(p,x):
    return ((p[3]*x+p[2])*x+p[1])*x+p[0]


def sub(p,q):
    return [x-y for x,y in zip(p,q)]


def fan(m):
    b=[Q(2*i+4) for i in range(1,m+1)]
    c=[x+1 for x in b]
    t=[Q(0)]+[2+Q(m-i+1,m+1) for i in range(2,m+1)]
    h=[Q(1,4)]
    for i in range(1,m):
        x=t[i]
        prev=(1-x/b[i-1])*(1-x/c[i-1])
        after=(1-x/b[i])*(1-x/c[i])
        r=prev/after
        h.append(r*h[-1]+(1-r)/x)
    a=[1/x for x in h]
    qs=[poly_mul(poly_mul([1,-hi],[1,-1/bi]),[1,-1/ci])
        for hi,bi,ci in zip(h,b,c)]
    s=[q[1]/2 for q in qs]
    assert all(s2>s1 for s1,s2 in pairwise(s))
    R=min([abs(s[-1])]+[s2-s1 for s1,s2 in pairwise(s)])/8
    shifts=[R*R-si*si for si in s]
    eta=min([Q(1,2)]+[a[i-1]-a[i] for i in range(1,m)]
            +[a[i]-t[i] for i in range(1,m)]
            +[t[i]-t[i+1] for i in range(1,m-1)])/100
    return a,b,c,t,qs,s,R,shifts,eta


def test(a,b,c,t,qs,s,R,offsets,eta,e):
    m=len(a)
    P=[[-e,0,-1,1]]
    for q,k in zip(qs,offsets):
        P.append([e*e*k,e*q[1],-1+e*q[2],1+e*q[3]])
    for i in range(m):
        p=P[i+1]
        v=s[i]
        if p[-1]<=0:
            return False
        if not (e*(v+2*R)<Q(3,4)):
            return False
        # Two disjoint strict left root brackets and one right one.
        X=[e*(v-2*R),e*(v-R/2),e*(v+R/2),e*(v+2*R),Q(3,4),Q(5,4)]
        if not all(sign*ev(p,x)>0 for sign,x in zip((-1,1,1,-1,-1,1),X)):
            return False
        q=sub(p,P[0])
        if q[-1]>=0:
            return False
        # Three roots of p_i-p_E, each captured by an exact disjoint bracket.
        for j,center in enumerate((a[i],b[i],c[i])):
            sign=(-1)**j
            if not (sign*ev(q,center-eta)>0>sign*ev(q,center+eta)):
                return False
        if i:
            g=sub(p,P[i])
            if not (g[-1]>0 and ev(g,Q(-1,4))<0<ev(g,Q(1,4)) and
                    ev(g,t[i]-eta)>0>ev(g,t[i]+eta) and
                    ev(g,c[i-1])<0<ev(g,b[i])):
                return False
    assert P[0][0] < 0 and ev(P[0],Q(5,4))>0
    # The detected brackets appear in exactly the required order.
    assert all(s[i]+2*R<s[i+1]-2*R for i in range(m-1))
    assert all(Q(5,4)<a[i]-eta<b[i]-eta<c[i]-eta for i in range(m))
    assert all(c[i]+eta<b[i+1]-eta for i in range(m-1))
    assert all(a[i]+eta<a[i-1]-eta and t[i]+eta<a[i]-eta for i in range(1,m))
    assert all(t[i]+eta<t[i-1]-eta for i in range(2,m))
    assert all(Q(5,4)<t[i]-eta for i in range(1,m))
    assert a[0]+eta<b[0]-eta
    return P


def equally_spaced():
    def det(M):
        return sum((-1)**sum(p[i]>p[j] for i in range(4) for j in range(i+1,4))
                   *prod(M[i][p[i]] for i in range(4))
                   for p in permutations(range(4)))

    def factor(m):
        return ((((540*m-55089)*m+206748)*m-218260)*m+61568)

    def matrix(m):
        D=3*m+1
        def P(i,t,k):
            y=t-D
            return (t-2*i+1)*(t-2*i)*((2*i-y)*(2*i-1)**k*(D+1)
                                      +(y-2*i+1)*(2*i)**k*(D-1))
        return [[P(1,D,k)-D*(D*D-1)*0**k for k in range(4)],
                [(D+1)*(2*m-1)**k-(D-2)*(2*m)**k for k in range(4)],
                [P(2,D-1,k)-P(1,D-1,k) for k in range(4)],
                [P(3,D-2,k)-P(2,D-2,k) for k in range(4)]]

    # Each matrix entry has degree at most three in m, hence its
    # determinant has degree at most 12. Thirteen exact evaluations
    # prove the polynomial identity, including artificial small m.
    for m in range(13):
        assert det(matrix(m)) == 19440*m*(m-2)*(m-1)*factor(m)
    assert all(factor(m)%17 for m in range(17))
    print("equal-time rank obstruction: 13 interpolation points and 17 nonzero residues")


def main():
    for n in (3,4,5,6,7,8,12,20,40,80):
        data=fan(n-2)
        for h in range(4,1025):
            out=test(*data,Q(1,2**h))
            if out:
                bits=max(max(abs(Q(v).numerator).bit_length(),Q(v).denominator.bit_length())
                         for p in out for v in p)
                print(f"n={n} exponent={h} height_bits={bits} whole_axis_runs={5*n-8}")
                if n==5:
                    print("exact five-label witness B C D E (ascending coefficients):")
                    for p in out[1:]+out[:1]:
                        print(" ".join(map(str,p)))
                break
        else:
            raise AssertionError(n)
    equally_spaced()


if __name__=="__main__":
    main()

