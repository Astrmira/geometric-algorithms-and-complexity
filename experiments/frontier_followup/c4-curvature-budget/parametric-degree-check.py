"""Exact finite controls for parametric-degree.md (standard library).
Use interval arithmetic and cubic data from endpoint-transfer-check.py.
"""
from fractions import Fraction as Q
from itertools import combinations
from math import factorial
from pathlib import Path
from runpy import run_path


def interpolation():
    # Coefficient l^infinity of each Lagrange cardinal at j/d is
    # <= its coefficient l^1. All its factors have nonnegative roots.
    for d in (3,6):
        total = bound = 0
        for j in range(d+1):
            p = [Q(1)]
            for k in range(d+1):
                if j == k:
                    continue
                p = [(a-b)/(j-k) for a,b in
                     zip([0]+[d*x for x in p],[k*x for x in p]+[0])]
            for k in range(d+1):
                assert sum(a*Q(k,d)**i for i,a in enumerate(p)) == (k==j)
            total += sum(map(abs,p))
        bound = Q((2*d)**d*2**d,factorial(d))
        assert total <= bound
        if d == 3:
            assert bound <= 288
        else:
            assert 2*bound <= 2**20
        print('degree', d, 'Lagrange l1 sum:', total, 'bound:', bound)
    e = Q(1,2**64)
    C = Q(1,2**22)
    B = Q(1,64)
    assert C**2 == 2**20*e
    assert 2**20*e+2*288*C < B*B
    assert 3*B+4*C < Q(1,10)
    # Degree 4 countercheck: X=u^2, Y=X^2/2, zero error,
    # but derivative vanishes at 0. The cubic coefficient argument fails.
    print('cubic near-parabola certificate: speed in [9/10,11/10]')


def geometry(inverse):
    data = run_path(str(Path(__file__).with_name("endpoint-transfer-check.py")))
    I, M, exp = [data[k] for k in ("I", "M", "exp")]
    cubic, alternation = data["cubic"], data["alternation"]
    lam, w0 = Q(21,25), Q(3,4)
    m = 6-2*lam**2/3
    i = 1 << 20
    t, delta, gamma, L = Q(1,i**8), Q(1,i**4), Q(1,i**12), i**12
    eps, mu = Q(1,i*i), m-gamma
    end = min(Q(1,2), lam/(2*m))
    # Global graph constraints, and the Bernstein estimate in either direction.
    assert -lam + m*end <= -lam/2
    assert 0 < m/2 < mu-delta*i**3/4 < mu
    lip = Q(3*i**9,8)
    assert lip+3*m*m/lam < L
    law_error = lip*end**3/(4*i**64)
    assert 0 < law_error < Q(1,4)
    def shape(beta):
        # beta = sqrt(v/t + eps), so there are no rounded radicals here.
        assert Q(1,i) < beta <= 1
        v = t*(beta**2-eps)
        k = mu*v*v/2 + delta*t*t*(beta-Q(1,i)-v*i/(2*t))
        kp = mu*v + delta*t*(1/beta-i)/2
        kpp = mu-delta/(4*beta**3)
        assert m/2 < kpp < mu and 0 < kp <= m*v
        if inverse:
            s, g = v+k/lam, -lam*v
            gp, gpp = -lam/(1+kp/lam), kpp/(1+kp/lam)**3
        else:
            s, g = v, -lam*v+k
            gp, gpp = -lam+kp, kpp
        assert 0 < s < end and -lam < gp < 0 and 0 < gpp < mu
        # Implicit quartic identity: remove the affine and quadratic terms,
        # recover the common radical by positive square root.
        V = -g/lam if inverse else s
        K = lam*(s-V) if inverse else g+lam*s
        r = (K-mu*V*V/2)/(delta*t*t)+Q(1,i)+V*i/(2*t)
        assert r == beta and r*r == V/t+eps
        return s,g,gp
    A1, L0 = 2+2*lam/3, 1+w0*w0
    assert (3-lam)/(3+lam) == w0*w0 and L0 == Q(5,4)**2
    E = 6*w0*w0/(9-lam*lam)
    C0, H = Q(3,4)*Q(5,4)*A1*E, w0*A1*L0**2/2
    ell = C0*delta*t/H
    W = H*t*ell**3
    st, gt, pt = shape(Q(1))
    Ut = exp(-4*st)*((3+pt)/(3-pt))
    At, Zt = exp(2*st-2*gt/3), exp(-2*st-2*gt/3)

    def check(cols, rows, sign=-1):
        w2 = Ut-E*delta*t/2
        w = sign*w2.sqrt()
        K = At*w2+Zt
        G,J = -K.sqrt()*K/2, w*At*K*K/2
        curves = []
        for beta,c,d in cols:
            s,g,gp = shape(beta)
            assert s < st
            a2, b2 = exp(2*g+2*s), exp(2*g-2*s)
            slope, height = w+H*t*ell**2*c, W*d
            norm = (a2*slope*slope+b2).sqrt()
            curves.append((a2,b2,slope,height,norm))

        ok = bad = 0
        for X,Y in rows:
            x = I(ell*X)
            y = w*x+(G-H*t*ell)*x*x+(J+H*t)*x*x*x+W*Y
            for col,(a2,b2,v,k,norm) in zip(cols,curves):
                z = y-k
                # Full implicit ellipse about (a^2 v/norm,k-b^2/norm).
                res = x*x/a2+z*z/b2+2*(z-v*x)/norm
                gap = cubic(col,X)-Y
                assert gap and (res.hi < 0 or res.lo > 0)
                if (res.hi<0) == (gap>0):
                    ok += 1
                else:
                    bad += 1
                if sign == -1:
                    assert max(-res.hi, res.lo) > 4*M*law_error
                    error = -res*norm/(2*W)-gap
                    assert max(-error.lo,error.hi)*(1<<20) < M*abs(gap)
        return ok,bad

    ok, bad = check(*data["copied_table"]())
    assert ok == 2052 and bad == 0
    signs = mutant = 0
    for p,q in combinations([Q(1,k) for k in (512,64,32,9,5,3,2)] +
                             [Q(3,5),Q(4,5),Q(9,10)], 2):
        cols,rows = alternation(p,q)
        n,bad = check(cols,rows)
        assert n == 8 and not bad
        signs += n
        mutant += check(cols,rows,1)[1]
    assert signs == 360 and mutant > 0
    print('(4,2)' if inverse else '(2,4)', 'certified copied:', ok,
          'alternating:', signs, 'wrong slope sign flips:', mutant)
    print('all relative gap errors < 2^-20; all signs survive Bernstein bound')


if __name__ == "__main__":
    assert __debug__
    interpolation()
    geometry(False)
    geometry(True)
