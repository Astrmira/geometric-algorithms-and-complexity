"""Integrate h and its left moment exactly, including all smaller tents."""
from fractions import Fraction as Q


def mul(a,b):
    out = [Q(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):
            out[i+j] += x*y
    return out


def integral(p,t):
    return sum(c*t**(i+1)/(i+1) for i,c in enumerate(p))


def case(n):
    # omega(w)=sqrt(w); lambda=1.
    w,l,H = Q(1,2**(8*n)),Q(1,2**(7*n)),Q(1,2**(4*n))
    D,m = w*H,Q(16,3)
    assert H*H==w and l**4==w*w*D and w<l
    # Sum of all lower-scale tent integrals.
    tail = D/(2*(2**12-1))
    gp = -1 + m*l-tail
    A=B=Q(0)
    for start,dt,a,b in [(0,w/2,0,2*H/w),(w/2,w/2,H,-2*H/w),(w,l-w,0,0)]:
        # P(start+x)=a+bx in coordinate measured from l.
        q = [gp,m-a,-Q(b)/2]
        h = [-Q(2,3)*u for u in mul(q,q)]
        h[0]+=6-m+a
        h[1]+=b
        A+=integral(h,dt)
        B+=integral(mul([start/l,1/l],h),dt)
        gp+=integral([m-a,-b],dt)
    assert gp == -1+2*m*l-tail-D/2
    assert D/2 <= A <= D/2+16*l*l
    assert D*w/(4*l) <= B <= D*w/(4*l)+16*l*l
    assert 0<B<A and B/A<2*w/l
    return B/A


if __name__=='__main__':
    assert __debug__
    ratios=[case(n) for n in range(4,65)]
    assert all(a>b for a,b in zip(ratios,ratios[1:]))
    # Floor of log2(A/B) using only integers.
    for n in (4,8,16,32,64):
        r=ratios[n-4]
        p=(r.denominator//r.numerator).bit_length()-1
        assert Q(1,2**(p+1)) < r <= Q(1,2**p)
        print("scale",n,"floor(log2(mass/left moment))",p)
    print("PASS:",len(ratios),"exact tent scales, including the full smaller-tent tail")
