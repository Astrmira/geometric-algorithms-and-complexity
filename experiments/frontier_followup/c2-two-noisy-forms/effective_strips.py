"""Rational checks for effective-strips.md. Uses uniform_strips.py."""
from fractions import Fraction as Q
from itertools import product
from uniform_strips import vertices


def powers():
    # Coordinates a,b,c,f,epsilon; rows encode nonnegative affine forms.
    common = [
        (1,0,0,0,0,0), (-2,0,0,0,0,1), (0,-1,0,0,0,1),
        (0,1,-1,0,0,0), (-1,0,1,-1,0,0), (0,0,0,1,0,0),
        (0,0,0,0,1,0), (0,0,0,0,-10,1),
        (0,0,0,4,2,-1), (0,0,2,0,2,-1)
    ]
    Drows = [(4,0,0,0), (2,1,0,0), (0,2,0,-1)]
    for i, Drow in enumerate(Drows):
        base = common + [tuple(a-b for a,b in zip(Drow, row))+(0,0)
                         for row in Drows if row != Drow]
        da,db,dc,df = Drow
        base += [(2*da,2*db,2*dc-2,2*df+2,2,-3),
                 (2*da-8,2*db,2*dc,2*df+4,2,-1),
                 (2*da,2*db-4,2*dc,2*df+4,2,-1)]
        early = vertices(base)
        assert early
        for a,b,c,f,e in early:
            D = max(4*a, 2*a+b, 2*b-f)
            assert c + Q(5,2) - e - D >= 1
            if c + Q(5,2) - e - D == 1:
                assert e == Q(1,10)
        late = vertices(base + [(0,0,-1,-1,0,1)])
        assert late
        tight = 0
        for a,b,c,f,e in late:
            if i < 2:
                j = (Q(1,2)-a+f/3)/2
                gaps = [f-3*j, 2*a+2*j-1, 2*a+f-1]
            else:
                j = (e+f/3)/2
                g = 1-c-f
                assert 0 <= g <= 2*e
                assert b-a >= 1-2*e
                gaps = [f-3*j, f-2*e, c+2*f-1, b-a+f-1,
                        b-c-a, b-g+3*j-1, b+j-1, b-g+f-1,
                        b-g-2*a, b-g-c-a]
            assert min(gaps) >= 0
            if min(gaps) == 0:
                assert e == Q(1,10)
                tight += 1
        print("D =",Drow,"vertices:",len(early),len(late),
              "tight only at epsilon=1/10:",tight)


def cancellation():
    n = 0
    # Centered Taylor coefficients through degree three, both orientations.
    for dd,ll,m,h,dt,lw,r,w in product(
            (-2,0,3),(-3,2),(-1,1),(-2,4),(-1,3),(-1,0,2),
            (Q(1,32),Q(-1,4)),(Q(-2),Q(1,2))):
        k = Q(dd,ll)
        d = 2 + r + dd*r*r + m*r**3 + (dt+3*r)*w + w*w
        L = 1 - 3*r + ll*r*r + h*r**3 + lw*w
        P = d-2-r-dt*w-k*(L-1+3*r)
        assert P == (m-k*h)*r**3+3*r*w+w*w-k*lw*w
        V,U = Q(1,64),Q(1,8)
        for cheap_w in (False,True):
            multiplier = -V/dt if cheap_w else V
            cheap = -dt/V if cheap_w else 1/V
            other = 1/U if cheap_w else -dt/U
            assert multiplier*cheap == 1
            assert abs(multiplier*other) <= 3*V/U
            n += 1
    print("Taylor cancellation and row normalization:",n)


if __name__ == "__main__":
    powers()
    cancellation()
