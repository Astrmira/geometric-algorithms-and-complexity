# Exact arithmetic discrepancy width formula and independent rank orbits.
from fractions import Fraction as F
from math import gcd
def T(x):
    a=x//1;u=x-a
    return a+(2*u if u<=F(1,3) else (1+u)/2)
def orbit(c,x,q):
    xs=[x]
    for j in range(q):x=T(x)+c;xs.append(x)
    return xs
def endpoint(p,q,plus):
    a=(q-1)//2;A=F(0);B=F(0) if plus else F(1,3)
    for j in range(q):
        k,r=divmod(j*p,q);chi=r<=a
        if plus:
            slope=F(2) if chi else F(1,2)
            const=-k if chi else F(k+1,2)
        else:
            slope=F(1,2) if chi else F(2)
            const=F(k+1,2) if chi else -k-1
        A=slope*A+1;B=slope*B+const
    target=F(p) if plus else F(p)+F(1,3)
    return (target-B)/A,A
C=dict(rationals=0,prefix_checks=0,shift_checks=0,orbit_steps=0,
       width_checks=0,central_gap_checks=0,endpoint_motion_checks=0,
       half_cycle_controls=0)
mass=F(1,3)
maxq=101
for q in range(3,maxq+1,2):
    a=(q-1)//2
    for p in range(1,q):
        if gcd(p,q)!=1:continue
        sig=[F(2) if j*p%q<=a else F(1,2) for j in range(q)]
        P=[F(1)]
        for x in sig:P.append(P[-1]*x)
        assert P[-1]==2
        U=sum(P[1:]);V=sum(1/z for z in P[1:])
        assert U*V>=q*q
        J=next(j for j in range(q) if j*p%q==a)
        assert J>0
        for j in range(1,q+1):
            assert P[q-j+1]==P[j]
            h=J+j
            z=P[h] if h<=q else 2*P[h-q]
            assert z==4*P[J]/P[j]
            C['prefix_checks']+=1;C['shift_checks']+=1
        W=sum(P[1:J+1]);S=sum(1/z for z in P[1:J+1])
        assert U==2*P[J]*(2*V-S) and W==2*P[J]*S
        Q=[P[j] if j<=J else P[j]/2 for j in range(q)]
        assert sum(Q)==2*P[J]*V
        # Independent affine rank recurrence gives endpoints, then evaluate
        # actual PL map without reference to the slope itinerary.
        hi,A=endpoint(p,q,True);lo,B=endpoint(p,q,False)
        assert 0<lo<hi<1
        x=orbit(hi,F(0),q);y=orbit(lo,F(1,3),q)
        assert x[-1]==p and y[-1]==F(p)+F(1,3)
        X=sorted(z%1 for z in x[:-1]);Y=sorted(z%1 for z in y[:-1])
        assert len(set(X))==len(set(Y))==q
        assert X[a]<F(1,3)<X[a+1] and Y[a]==F(1,3)
        assert X[a+1]-X[a]==F(1,2)/V
        assert F(1,3)-X[a]==F(1,6)/V
        assert A==2*V and B==U/2
        width=hi-lo
        assert width==1/(3*U*V)
        assert width==F(1,3)/A/B and width<=F(1,3*q*q)
        assert Y[a]-X[a]==U*width/2
        mass+=width
        C['rationals']+=1;C['orbit_steps']+=2*q
        C['width_checks']+=1;C['central_gap_checks']+=1
        C['endpoint_motion_checks']+=1
    if q in [11,31,51,75,101]:
        print("through odd denominator",q,"odd plateau count",C['rationals'],
              "covered parameter floor-millionths",int(mass*10**6))
# Independently solve all even half-cycle roots via their symbolic rank
# itinerary and verify the actual reversibility orbit for each.
for q in range(2,102,2):
    h=q//2
    for p in range(1,q):
        if gcd(p,q)>1:continue
        A=B=F(0)
        for j in range(h):
            k,r=divmod(j*p,q)
            if r<h:s=F(2);d=-k
            else:s=F(1,2);d=F(k+1,2)
            A=s*A+1;B=s*B+d
        target=F(p-1,2)+F(1,3);c=(target-B)/A
        xs=orbit(c,F(0),q)
        assert 0<c<1 and xs[h]==target and xs[q]==p
        assert len(set(x%1 for x in xs[:-1]))==q
        C['half_cycle_controls']+=1
assert mass<1
print("Exact discrepancy controls:",C)
print("MATCH")
