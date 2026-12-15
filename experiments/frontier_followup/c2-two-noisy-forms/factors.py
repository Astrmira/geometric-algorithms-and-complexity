"""Exact witness directions and translated sphere scores, stdlib only."""
from fractions import Fraction as Q
from itertools import product


def dot(x,y):
    return sum(a*b for a,b in zip(x,y,strict=True))


def lift(p):
    r=dot(p,p)
    return tuple(v/(1+r) for v in tuple(2*t for t in p)+(1-r,))


def factors(x):
    # H=x2 throughout. Triple loci: empty (B=1), both poles,
    # then north pole with a singular triple Jacobian.
    a,b,c,d=x
    return ((b*c,b),(b*a,b*c),(b*(d-1),b*c))


def main():
    count=0
    signs=[0,0]
    for j in range(4,14):
        s=Q(1,1<<j)
        for u,v,w in product((-Q(1,3),Q(1,3)),repeat=3):
            p=(s*u,s*s*v,s*s*w)
            ps=(p[0]+2*s,p[1],p[2])
            x=lift(ps)
            assert dot(x,x)==1 and 2*(1-x[3])>=s*s
            for power,values in zip((2,3,4),factors(x),strict=True):
                delta=max(map(abs,values))
                assert s**power/8 < delta < 10*s**power
            count+=1
            for a,b,c in product((-Q(1,2),Q(1,2)),repeat=3):
                center=(s*a,b,c)
                shifted=(s*(a+2),b,c)
                power=2*dot(p,center)-dot(p,p)-center[0]**2
                direct=2*dot(ps,shifted)-dot(ps,ps)-shifted[0]**2
                coeff=tuple(t/2 for t in shifted)+((1-shifted[0]**2)/4,)
                score=dot(coeff,x)-(1+shifted[0]**2)/4
                assert power==direct==2*(1+dot(ps,ps))*score
                assert dot(coeff,coeff)<=1
                assert -shifted[0]**2<=-s*s and power
                signs[int(power>0)]+=1
    assert min(signs)>0
    print("rational paths:",count,"; verified residual orders 2,3,4")
    print("translated inside powers: misses",signs[0],"hits",signs[1],
          "; common north pole strictly excluded")


if __name__=="__main__":
    main()
