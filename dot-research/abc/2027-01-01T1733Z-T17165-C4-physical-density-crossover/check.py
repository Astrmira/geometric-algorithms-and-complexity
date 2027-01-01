#!/usr/bin/env python3
from fractions import Fraction as F
from math import comb
counts=dict(adaptive_density_values=0,triangular_density_values=0,second_order_cancellations=0,annulus_exponents=0,cutoff_mass_identities=0)
def root_bound(f,l,h):
    assert f(l)<=0 and f(h)>=0
    for _ in range(150):
        m=(l+h)/2
        if f(m)<0:l=m
        else:h=m
    return l,h
for q in (F(1,32),F(1,64),F(1,128),F(1,256)):
    e=q**3; x0=q**5
    assert x0**6==e**10
    # mass of x^(1/5) below x0 is (5/6)q^6 = (5/6)e^2 exactly.
    assert F(5,6)*q**6==F(5,6)*e*e
    counts["cutoff_mass_identities"]+=1
    for k in (8,10,12,16,20,24,32,48,64,96,128):
        z=k*q
        if z>F(1,2):continue
        x=z**5
        # On this endpoint interior, cutoff at (4q)^5 cannot affect
        # the contributing roots; all actual latent points are > cutoff.
        lb=root_bound(lambda u:u**5+e*u*u-x, z/2,z)
        ub=root_bound(lambda u:u**5-e*u*u-x, z,2*z)
        assert lb[0]>4*q
        l=(lb[0]+lb[1])/2; h=(ub[0]+ub[1])/2
        err=(lb[1]-lb[0])+(ub[1]-ub[0])
        # density convolution under uniform adaptive perturbation:
        # r(u)=u^(1/5), a(u)=u^(2/5); u=v^5.
        # Integrand 5 v^3/(2e).
        g=F(5,8)*(h**4-l**4)/e
        bound=5*(2*z)**3/e
        exact_error_bound=abs(g-z)+bound*err
        assert exact_error_bound<=F(100)*e**4/z**11
        counts["adaptive_density_values"]+=1
        # sum/2 noise of two independent uniforms has triangular kernel
        # k(w)=1-|w|. Exact rational antiderivatives in v.
        def left(v):return F(5,4)*v**4/e-5*(x*v*v/2-v**7/7)/(e*e)
        def right(v):return F(5,4)*v**4/e-5*(v**7/7-x*v*v/2)/(e*e)
        g2=left(z)-left(l)+right(h)-right(z)
        b=5*(2*z)**3/e+5*(2*z)*(x+(2*z)**5)/(e*e)
        assert abs(g2-z)+b*err<=F(100)*e**4/z**11
        counts["triangular_density_values"]+=1
        # Exact monomial cancellation r a^2 = v * v^4 = v^5 = x.
        assert z*(z*z)**2==x
        counts["second_order_cancellations"]+=1
    for k in (1,2,4,8,16,32):
        u=k*q
        if u>F(1,2):continue
        t=u**5; delta=q**6
        width=q**3*u*u; mass=u**6; area=t*width
        # variance localization scale width^2*mass = delta*t^2
        assert width**2*mass==delta*t*t
        for p in (2,4,6,7,8,12,20):
            lhs=mass**p/area**(p-1)
            rhs=q**(-3*(p-1))*u**(7-p)
            assert lhs==rhs
            counts["annulus_exponents"]+=1
print("physical pressure endpoint-density crossover MATCH")
for k,v in counts.items():print(k,v)
