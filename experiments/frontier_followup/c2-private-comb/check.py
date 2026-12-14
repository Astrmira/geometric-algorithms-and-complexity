from fractions import Fraction as Q
from math import isqrt

def W(u):
    return int(bin(u)[2:],8)

def unit_center(v,b,s,D):
    # Each coordinate rounds to the nearest multiple of 1/D. Rational
    # midpoint comparisons bracket the irrational term without floats.
    norm=sum(x*x for x in v)
    assert type(norm)==int
    out=[]
    for a in v:
        z=s*b*a*D/norm
        q=z.numerator//z.denominator-isqrt(a*a*D*D//norm)
        def above(y):
            return z>=y and (z-y)**2*norm>=a*a*D*D
        while not above(Q(2*q-1,2)):
            q-=1
        while above(Q(2*q+1,2)):
            q+=1
        out.append(Q(q,D))
    return out

def check(d,p):
    N=2**d
    E,S,D=2**(40*d),2**(120*d),2**(240*d)
    points=[]
    for i in range(d+(p==5)):
        for u in range(0,N,2**i*(1 if p==3 else 2)):
            for w in ([0] if p==3 else range(0,N,2**(d-i+1))):
                L=Q(64)**(2*i-d)
                A=Q(W(u))-Q(8**i,8)
                V=W(w)
                P=[-2*A,Q(8**i*(d+i),d),(A*A+L*V*V-Q(64**i,4))/E]
                if p==5:
                    P += [L/E,-2*L*V/E]
                points.append((i,u,w,P))
    assert len(set(tuple(P[:3]) for i,u,w,P in points))==len(points)
    checks=hits=queries=0
    k=d if p==3 else (d+3)//4+1
    for x in range(N):
        X=W(x)
        for y in ([0] if p==3 else range(N)):
            Y=W(y)
            levels=[i for i,u,w,P in points if x>>i==u>>i and y>>(d-i)==w>>(d-i)]
            if len(levels)<k:
                continue
            queries+=1
            j=levels[-k]
            b=-Q(X*X)-(Q(64**j,8) if p==5 else 0)
            v=[X,0,E]+([Y*Y*E,Y*E] if p==5 else [])
            center=unit_center(v,b,Q(1,S),D)
            for i,u,w,P in points:
                expect=x>>i==u>>i and y>>(d-i)==w>>(d-i) and i>=j
                gap=b-sum(z*t for z,t in zip(v,P))
                assert abs(gap)>=Q(1,32)
                assert expect==(gap>0)==(sum((t/S-c)**2 for t,c in zip(P,center))<1)
                checks+=1
                hits+=expect
    assert hits==k*queries
    print('dimension',p,'d',d,'n',len(points),'k',k,'queries',queries,'checks',checks)
check(6,3)
check(4,5)

for d in [8,32,128,512]:
    m=0
    while 8**m<d:
        m+=1
    assert 2**(3*m)<8*d
    assert Q(1,7*8**m)<Q(1,d)
    print('d',d,'suffix codes',2**m)
