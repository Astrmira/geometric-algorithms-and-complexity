"""Power and algebra regressions for projection-strips.md."""
from fractions import Fraction as Q
from itertools import product
from uniform_strips import vertices


def powers():
    # a,b,c,f,rho. Entries encode affine forms >= 0.
    common = [
        (1,0,0,0,0,0), (-2,0,0,0,0,1), (0,-1,0,0,0,1),
        (0,1,-1,0,0,0), (-1,0,1,-1,0,0), (0,0,0,1,0,0),
        (0,0,0,0,10,-3), (0,0,0,0,-2,1),
    ]
    Drows = [(4,0,0,0), (2,1,0,0), (0,2,0,-1)]
    for i, Drow in enumerate(Drows):
        base = common + [tuple(a-b for a,b in zip(Drow, row))+(0,0)
                         for row in Drows if row != Drow]
        da,db,dc,df = Drow
        base += [(da,db,dc-1,df+1,-1,-1),
                 (da-4,db,dc,df+2,-1,0),
                 (da,db-2,dc,df+2,-1,0)]
        hard = vertices(base+[(da,db,dc-1,df,-1,-1)])
        assert hard
        for a,b,c,f,r in hard:
            D = max(4*a, 2*a+b, 2*b-f)
            if i < 2:
                assert a >= Q(19,40) and Q(5,8) <= c <= Q(7,10)
                # q<=.9 (arbitrary G), or q<=1 with the cheap w gain .1.
                for q,gain in ((Q(9,10),0),(Q(1),Q(1,10))):
                    Dp = max(3*a,a+b,2*a+c,2*a+q-gain,b+q-f)
                    assert Dp < 1+r+c
                assert Q(9,10)+2+r-D-Q(1,10)>1
            else:
                assert a <= Q(1,10) and c<=Q(2,5) and b-a >= Q(17,20)
                assert b-a+2+r-D-Q(1,10)>1
                Dp = max(4*a,3*a+c,2*a+b-Q(1,10),
                         2*(a+c)-f,b+a+c-f,2*b-f-Q(1,10))
                assert Dp <= 1+r+c
                assert Dp < 1+r+c or r==Q(3,10)
        if i < 2:
            high = vertices(base)
            assert high
            for a,b,c,f,r in high:
                assert a+2*f/3>Q(1,2)
            print("D =",Drow,"costly first move:",len(hard),"tangent:",len(high))
            continue
        late = base+[(0,0,-1,-1,0,1)]
        # Negation of the tangent criterion a+2f/3>1/2.
        low = late+[(-6,0,0,-4,0,3)]
        cheap = vertices(low)
        assert cheap
        tight = 0
        for a,b,c,f,r in cheap:
            # All D' alternatives except the cheap square.
            Dp = max(4*a, 3*a+c, 2*a+b, 2*(a+c)-f, b+a+c-f)
            # g <= min(2*b-c-1-r,f-r). Use the weaker bound
            # separately on each gap, checking affine inequalities.
            h1 = 2*b-c-1-r
            h2 = f-r
            gaps = [r-a, b-c-a, 1+r+c-f-Dp,
                    b+2*f/3-1, b-h2+2*f-1, b-h1-2*a, b-h1-c-a]
            assert min(gaps) >= 0
            if min(gaps)==0:
                assert r==Q(3,10)
                tight += 1
        print("D =",Drow,"costly first move:",len(hard),
              "low:",len(cheap),"tight only at rho=3/10:",tight)


def pencil():
    n = 0
    for a1,a2,a3,b2,b3,t,x,y in product(
            (1,3),(-2,1),(-4,0,2),(-3,2),(0,1),(-1,2),
            (-2,0,1),(-1,0,2)):
        den = x*a1+y*a2
        if not den:
            continue
        b1 = t*a1
        q12, q13, q23 = a1*b2-b1*a2, a1*b3-b1*a3, a2*b3-b2*a3
        assert b3-t*a3 == (x*q13+y*q23+a3*y*Q(q12,a1))/den
        n += 1
    print("mixed minor inversion:",n)


def tangent():
    n = 0
    for r,s,v in product(range(-5,6),range(-6,7),range(-4,5)):
        h = Q(1,128)
        p = (h*r,h*s,h*v)
        L = sum(z*z for z in p)
        x = [2*z/(1+L) for z in p]+[(1-L)/(1+L)]
        assert sum(z*z for z in x)==1
        assert 1-x[-1] == (sum(z*z for z in x[:-1]) + (x[-1]-1)**2)/2
        n += 1
    print("spherical tangent identity:",n)


if __name__ == "__main__":
    powers()
    pencil()
    tangent()
