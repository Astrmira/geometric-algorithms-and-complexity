"""Small exact-arithmetic checks of the lacunary palette argument (stdlib).

Rebuilds several recursive tables for fixed cuts, checks every sign,
port equality and lattice, and exercises both fresh and reused deadlines.
The geometric check uses a rational approximation to the circular ordinate
and verifies the resulting actual signs from scratch, then rounds the
vertical scale and rechecks with integer semiaxes. No numerical tolerance,
external generator or random sampling. Does not enumerate all possible
cuts or certify the general recursion, rate, or sampling lemma by testing.
"""
from fractions import Fraction as F
from collections import Counter
from math import isqrt

count = Counter()


def power(x, B):
    """Least integral B-power >= x, for integer B>=2."""
    assert x > 0
    lo, hi = -1, 1
    while F(B)**lo >= x:
        lo *= 2
    while F(B)**hi < x:
        hi *= 2
    while hi - lo > 1:
        m = (lo + hi) // 2
        if F(B)**m >= x:
            hi = m
        else:
            lo = m
    return F(B)**hi


def floor_power(x, B):
    return 1 / power(1/x, B)


def qt(v, t):
    a, b, c = v
    return b/t - a - c*t


def score(v, t, K):
    return qt(v, t) - K*(v[1]/t)**2


def certify(d, L, B, phase, K, eta, G, table):
    p, ports, frozen = table
    m = len(L)
    assert len(p) == m*len(ports)
    assert all(a>0 and b>0 and (not c or power(c/phase,B)==c/phase)
               for a,b,c in p)
    allrows = ports + frozen
    assert len({x for x,_ in allrows}) == len(allrows)
    for x, items in ports:
        assert x == power(x,B)
        assert len(items) == m and len({qt(p[i],x) for i in items}) == 1
        for y,_ in allrows:
            assert x == y or max(x,y) >= G*min(x,y)
        for j,i in enumerate(items):
            a,b,c = p[i]
            assert max(abs(a-L[j]), abs(b/x-L[j]), c*x) <= eta
    sets = [set() for _ in p]
    for row,(x,items) in enumerate(allrows):
        S = set(items)
        for i in S:
            sets[i].add(row)
        assert len(S) == len(items)
        values = [score(v,x,K) for v in p]
        least = min(values[i] for i in S)
        assert least >= -2
        assert least > max((u for i,u in enumerate(values) if i not in S),
                           default=F(-3))
        count["score signs"] += len(p)
    for i,S in enumerate(sets):
        assert len(S)==d
        assert all(len(S & T)<=1 for T in sets[:i])
    return table


def make(d, L, B, phase, K, eta, G, cut):
    m = len(L)
    assert L[-1]==1 and all(100*x<=y for x,y in zip(L,L[1:]))
    assert 0 < K <= L[0]/1000 and 0 < eta <= L[0]/1000
    G = max(G,100/(K*L[0]))
    p, ports, frozen = [], [], []
    if d==1 or m==1:
        mult = power(G,B)
        x = F(1)
        for g in range(2):
            ports.append((x, list(range(len(p),len(p)+m))))
            p.extend((a,a*x,F(0)) for a in L)
            x *= mult
            for _ in range(d-1):
                frozen.append((x,[g]))
                x *= mult
    else:
        h = L[-2]
        A, pa, fa = make(d,[u/h for u in L[:-1]],B,phase/h,K*h,
                         eta/100,max(G,1000),cut)
        norm = power(max(t for t,_ in pa+fa),B)
        A = [(a,b/norm,c*norm) for a,b,c in A]
        pa = [(x/norm,I) for x,I in pa]
        fa = [(x/norm,I) for x,I in fa]
        X = [x for x,_ in pa]
        r = [qt(A[I[0]],x) for x,I in pa]
        D = [x*(1+h*y) for x,y in zip(X,r)]
        U = [y/D[-1] for y in D]
        rho = F(1)
        for x,I in fa:
            val = [score(v,x,K*h) for v in A]
            rho = min(rho, min(val[i] for i in I) -
                      max((s for j,s in enumerate(val) if j not in I),
                          default=F(-3)))
        xi, om = min(eta,h*rho)/100, U[0]**2
        deadlines = [h*c/4 for _,_,c in A if c]
        delta = floor_power(min([xi/100,1/(100*G),U[0]/(10000*K),
                                 om/(1000*K),xi/(100*B)]+deadlines),B)
        J = delta*D[-1]
        eo = min(U[0]/1000,xi*X[0]/(100*D[-1]),om/1000)
        O, po, fo = make(d-1,U,B,phase/J,K*J,eo,4*G/(delta*X[0]),cut)
        p = [(1+J*a,J*b,J*c) for a,b,c in O]
        frozen = list(fo)
        for t,I in po:
            H = delta*t
            off = len(p)
            p.extend([None]*len(A))
            for i,(x,Q) in enumerate(pa):
                u = H*x
                ports.append((u,[off+j for j in Q]+[I[i]]))
                for j in Q:
                    a,b,c = A[j]
                    if c:
                        e = F(0)
                        count["reuse"] += 1
                        bad = (h*c/H + 4/t)/phase
                        if power(bad,B) != bad:
                            count["old addition off lattice"] += 1
                    else:
                        e = phase*power(4/(t*phase),B)
                        count["fresh"] += 1
                    shift = qt(p[I[i]],u)-h*r[i]+e*u
                    assert abs(shift)<xi
                    p[off+j]=(h*a-shift,h*H*b,h*c/H+e)
                    assert p[off+j][2]*t>=4
            frozen.extend((H*x,[off+j for j in Q]) for x,Q in fa)
            for l in range(0,len(I),cut):
                Q = I[l:l+cut]
                tau = U[l]+U[l+len(Q)-1]
                frozen.append((t*(1-K*J*tau),Q))
    return certify(d,L,B,phase,K,eta,G,
                   (p,sorted(ports),sorted(frozen)))


def example(d,m,B,cut):
    L = [F(B)**(-10*j) for j in reversed(range(m))]
    K = F(B)**(-10*m-10)
    p, active, frozen = make(d,L,B,F(1),K,K,F(1000),cut)
    norm = power(max(x for x,_ in active+frozen),B)
    polys = [(-K*(b/norm)**2,b/norm,-a,-c*norm) for a,b,c in p]
    rows = []
    for x,I in frozen:
        x /= norm
        vals = [sum(a*x**i for i,a in enumerate(P)) for P in polys]
        y = (min(vals[i] for i in I) +
             max([-3*x*x]+[s for j,s in enumerate(vals) if j not in I]))/2
        assert {i for i,s in enumerate(vals) if s>y}==set(I)
        assert y not in vals
        rows.append((x,y,set(I)))
    print("d,m,B,cut",d,m,B,cut,"cols,ports,frozen,nonzero levels",
          len(p),len(active),len(rows),len({c for _,_,c in p if c}))
    return polys,rows


def dyadic_down(x,D):
    return F((x*D)//1,D)


def sqrt_down(x,D):
    return F(isqrt((x*D**2)//1),D)


def contact(polys, rows, shape):
    # Smaller finite scales than the deliberately loose asymptotic budget.
    # Two rational directions on the upper unit semicircle.
    anchors = [(F(3,5),F(4,5)),(F(20,29),F(21,29))]
    E = max((-P[3]).numerator.bit_length() for P in polys)
    W = 2*E+240
    w = F(1,2**51)
    sig, t = w/2**W,F(1,2**W)
    fine = 1<<(12*W+512)
    N = len(polys)
    pts, curves = [], []
    for g,(u,v) in enumerate(anchors):
        assert u*u+v*v==1
        r = sig*u/v**3
        f1,f2,f3 = -u/v,-1/(2*v**3),-u/(2*v**5)
        for x,y,edge in rows:
            Z = u+t*x
            V = sqrt_down(1-Z*Z,fine)+r*t**3*y
            pts.append((u+Z,v+V,{g*N+i for i in edge}))
        for a,b,c,p3 in polys:
            mag = -p3
            if shape=="lacunary":
                j = W-(mag.numerator.bit_length()-mag.denominator.bit_length()) if mag else 2*W
                assert 1 <= j <= 2*W
                asp = 1+w/2**j
            else:
                s = 2**(2*W)
                j = max(1,int(s*sig*mag/w))
                assert 1<=j<=s
                asp = 1+w*j/s
            pc = (asp**-2-1)/(2*sig)+t*c*f3/f2
            def Q(z,Y):
                delta=z-u
                H=v*(t**3*a+t*t*b*delta+t*c*delta**2+
                     (pc/f3)*(Y-v-f1*delta-f2*delta**2))
                return z*z+Y*Y-1-2*r*H
            # Recover the actual quadratic independently by evaluations.
            A=(Q(1,0)+Q(-1,0))/2-Q(0,0)
            assert A==asp**-2 and (Q(0,1)+Q(0,-1))/2-Q(0,0)==1
            assert Q(1,1)-Q(0,1)-Q(1,0)+Q(0,0)==0
            X=(Q(-1,0)-Q(1,0))/(4*A)
            Y=(Q(0,-1)-Q(0,1))/4
            G=-Q(X,Y)
            assert G>0
            curves.append((X+u,Y+v,asp,G))
    for stage in ("real", "integer"):
        checks = wrong = 0
        if stage=="integer":
            D = fine * (1<<(2*W+51))
            pts = [(int(D*dyadic_down(x,fine)),int(D*dyadic_down(y,fine)),I)
                   for x,y,I in pts]
            C=[]
            for x,y,asp,G in curves:
                A = D*sqrt_down(G,fine)
                assert A.denominator == (A*asp).denominator == 1
                C.append((int(D*dyadic_down(x,fine)),
                          int(D*dyadic_down(y,fine)),asp,int(A)**2))
            curves=C
        else:
            D=1
        for i,(X,Y,asp,G) in enumerate(curves):
            assert ((F(2,3)*D-X)/asp)**2+(F(3,4)*D-Y)**2<G
            for x,y,I in pts:
                q=((x-X)/asp)**2+(y-Y)**2-G
                assert q and ((q<0)==(i in I))
                checks+=1
                wrong += (((x-X)**2+(y-Y)**2 < G) != (i in I))
        p=sorted(pts)
        for (x,y,_),(X,Y,_) in zip(p,p[1:]):
            assert x<X and y>Y
        for (x,y,_),(X,Y,_),(z,w_,_) in zip(p,p[1:],p[2:]):
            assert (Y-y)*(z-X)>(w_-Y)*(X-x)
        assert wrong > 0
        print("two patches",shape,stage,"signs",checks,
              "distinct ratios",len({a for _,_,a,_ in curves}),
              "naive circle errors",wrong)


if __name__=="__main__":
    T=example(2,2,2,1)
    example(2,3,3,2)
    example(3,2,2,1)
    print("recursive totals",dict(sorted(count.items())))
    assert count["fresh"] and count["reuse"] and count["old addition off lattice"]
    contact(*T,"lacunary")
    contact(*T,"arithmetic")
