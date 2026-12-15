"""Exact controls for endpoint-speed.md; standard library only."""
from fractions import Fraction as Q
from math import factorial


def interpolation():
    for n in range(1, 101):
        assert (12*n)**n <= 36**n*factorial(n)
    print('Lagrange extrapolation constants through degree 100: OK')


def primitive():
    # D>0 except for one interior zero, H=1/(1+c-u) or -1/(c+u).
    # In both cases H*D is polynomial. The optional even factor
    # creates a zero of order two or four at the midpoint.
    count = stationary = 0
    edge = set()
    for k in (1, 5, 12, 40):
        c = Q(1, 1 << k)
        for side in (0,1):
            for p in (0,2,4):
                d = p+2
                A, C = 36, 32*(1+d)**3
                def H(x):
                    return 1/(1+c-x) if side else -1/(c+x)
                def D(x):
                    return (2*x-1)**p * ((1+c-x) if side else (x+c))
                # Integral D=(1/2+c)/(p+1) by reflection.
                K = max(2,Q(Q(1,2)+c,(p+1)*c))
                assert min(D(Q(0)),D(Q(1)))*K >= (Q(1,2)+c)/(p+1)
                grid = sorted({Q(j,16) for j in range(17)} |
                              {c/2,c,1-c,1-c/2})
                for j,u in enumerate(grid):
                    for v in grid[j+1:]:
                        a,b = (3*u+v)/4,(u+3*v)/4
                        mass = (H(b)-H(a))/(H(v)-H(u))
                        assert 2*C*K*A**(3*d)*mass >= 1
                        count += 1
                        if p and u < Q(1,2) < v:
                            stationary += 1
                # With the endpoint cap removed there is no uniform lower
                # bound for these primitive middle fractions.
                mass = (H(Q(3,4))-H(Q(1,4)))/(H(Q(1))-H(Q(0)))
                assert mass < 3*c
                edge.add((k,mass))
    assert len(edge) == 4
    print('primitive interval checks:', count, 'straddling speed zero:', stationary)
    print('uncapped endpoint mass fractions for c=2^-k: all < 3c')


def quartic():
    for i in (16, 32, 256, 1 << 20):
        # For b0<=1/2, r <= i^4 and r >= 1/i, ds/dv in [1,3/2].
        assert Q(i**8,2)+Q(1,i*i) <= i**8
        assert Q(3,2)*i**5 <= i**12
    print('direct and inverse unnormalized quartic speed ratio guards: OK')


if __name__ == '__main__':
    assert __debug__
    interpolation()
    primitive()
    quartic()
