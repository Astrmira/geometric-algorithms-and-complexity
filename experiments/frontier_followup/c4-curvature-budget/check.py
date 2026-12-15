"""Exact finite controls. Python standard library, assertions enabled."""
from fractions import Fraction as Q
from itertools import product
from math import prod


def point(t):
    return 2*t/(1+t*t), (1-t*t)/(1+t*t)


def cbrt_bounds(x):
    """Outward enclosure, no rounding of algebraic comparisons."""
    assert 0 < x < 8
    lo, hi = Q(0), Q(2)
    for _ in range(100):
        mid = (lo+hi)/2
        if mid**3 < x:
            lo = mid
        else:
            hi = mid
    assert lo**3 < x <= hi**3
    return lo, hi


def triple(sig, t, L, gap, q):
    # E is the unit circle. Interpolate F at three common rational points.
    h = L/gap
    rs = [point(z) for z in (t, t+h, t+L)]
    ((x,y),(x1,y1),(x2,y2)) = rs
    a,b,c,d = x1-x, y1-y, x2-x, y2-y
    j,k = (1-q)*(y1*y1-y*y), (1-q)*(y2*y2-y*y)
    u,v = (j*d-k*b)/(a*d-b*c), (k*a-j*c)/(a*d-b*c)
    w = -x*x-q*y*y-u*x-v*y
    R = u*u/4 + v*v/(4*q)-w
    residual = lambda X,Y: X*X+q*Y*Y+u*X+v*Y+w
    assert all(residual(X,Y) == 0 and 2*q*Y+v>0 for X,Y in rs)
    marks = [point(z) for z in (t-h, t+h/2, t+2*h, t+2*L)]
    for i,(X,Y) in enumerate(marks):
        assert residual(X,Y)*(-1)**i > 0 and 2*q*Y+v>0
        assert R-(X+u/2)**2>0
        assert sig*X>0 and sig*(X+u/2)>0
    # A_F^3=q^2/R, B_F=A_F/q. Product form of (2).
    msq = [((Y-Z)/(X-W))**2 for ((X,Y),(W,Z)) in
           ((rs[0],rs[1]), (rs[0],rs[2]), (rs[1],rs[2]))]
    assert prod(m+1 for m in msq) == q*q/R * prod(m+1/q for m in msq)
    Abox = cbrt_bounds(q*q/R)
    assert all(sig*(A-1)<0 for A in Abox)
    Sbox = [(1-A/q)/(A-1) for A in Abox]
    le,lf = marks[0][0],x
    ke,kf = (le/marks[0][1])**2, ((2*x+u)/(2*q*y+v))**2
    e = x2-lf
    n = 0
    for S in Sbox:  # S monotone in A on this interval
        assert min(msq) < S < max(msq)
        de,df = sig*(S-ke),sig*(S-kf)
        assert e/10 < de < 10*e and e/10 < df < 10*e
        # Stress both orientations of the balance, including 1:999.
        for weight in (Q(1,1000), Q(1,100), Q(1,2), Q(99,100), Q(999,1000)):
            delta = min(weight,1-weight)
            for ratio in (Q(1,16),Q(1,2),Q(15,16)):
                ue = S - sig*de*ratio
                uf = S + sig*de*ratio*weight/(1-weight)
                assert S == weight*ue+(1-weight)*uf
                te,tf = sig*(ue-ke),sig*(uf-kf)
                assert te>0 and tf>0 and delta*tf<=10*e
                cut = lf + delta*tf/40
                assert marks[1][0] < cut < marks[3][0]
                n += 1
    return n


def endpoint():
    # Exact piecewise-linear g'' = m - w, 0 <= w <= m/2, Lip(w) <= m.
    # g'(0)=lambda, t=-s. Check the middle half and derivative factor.
    count = 0
    for lam in (Q(1,4), Q(1), Q(2), Q(11,4)):
        m = 6-2*lam**2/3
        assert m>0 and 6*(1-(lam/3)**2)==m
        if lam==1:
            assert m==Q(16,3)
        step = lam/(64*(1+m))
        for mask in range(1<<8):
            w = [Q(0)] + [step*m*((mask>>i)&1) for i in range(8)]
            deriv = [lam]
            for a,b in zip(w,w[1:]):
                assert abs(a-b)<=m*step
                deriv.append(deriv[-1]-step*(m-(a+b)/2))
            assert 0 < min(deriv) <= max(deriv) == lam
            h = [6-2*d*d/3-(m-z) for d,z in zip(deriv,w)]
            assert h[0]==0
            for i,j in ((0,4),(0,8),(1,5),(2,6),(3,7),(4,8)):
                l = (j-i)*step
                K = m+4*lam*m/3
                for k in range(i+(j-i)//4,j-(j-i)//4+1):
                    assert h[k]>=lam*m*l/12
                    assert max(h[i:j+1]) <= min(h[i:j+1])+K*l
                    count += 1
    return count


def bias():
    # A linear-density example used solely to show middle-third failure.
    # Uniform A measure, U with drop density 100 on [0,1/10], 1 elsewhere.
    # S-U(right) = first moment of the drop.
    p=Q(1,10)
    rel = (100*p*p + 1-p*p)/2/(100*p+1-p)
    assert rel < Q(1,3)
    return rel


if __name__ == '__main__':
    assert __debug__
    print("endpoint middle-half point checks:", endpoint())
    print("unbalanced interpolation coefficient:", bias())
    for sig in (1,-1):
        count=cuts=0
        for t,L,gap,factor in product((Q(1,3),Q(2,5),Q(9,20)),
                                      (Q(1,100),Q(1,1000),Q(1,10**5)),
                                      (10**8,10**11), (Q(4,5),Q(19,20),Q(999,1000))):
            cuts += triple(sig,sig*t,L,gap,factor**sig)
            count += 1
        print("sign",sig,"exact ellipse triples:",count,"enclosure-end cut checks:",cuts)
    print("PASS")
