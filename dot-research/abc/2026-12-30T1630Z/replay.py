#!/usr/bin/env python3
"""Exact radical-free control of the optimal one-sided-arc generator."""
from fractions import Fraction as F
from itertools import product
ps=(F(8,7),F(3,2),F(5,3),F(7,4),F(19,10),F(63,32))
crit=trans=gen=mixed=obs=0
for p in ps:
    q=p-1; z0=(2-p)/q; zg=(2-p)/(p+1); zs=p*z0/(p+1)
    chi2=1/(1+zs)
    assert chi2==(p*p-1)/(2*p-1)
    assert 0<zg<zs<z0 and q<chi2<1
    C1=(2-p)/p+(2-p)**2/(q*q)
    C2=-(p+1)/(p*p*q)
    assert -C1/C2==zs
    for z in (zg,(zg+zs)/2,zs,(zs+z0)/2,z0,z0+1):
        # u*D^3=X0 ; v*D^3/t_c=Y0.
        X0=1+(1+1/p)*z
        Y0=1+z-1/q
        den=(1+z)**3
        norm=(X0*X0+z*Y0*Y0)/den
        assert norm-1==z*(C1+C2*z)/den
        assert (norm<=1)==(z>=zs)
        crit+=1
        if z<zs:
            assert norm>1;obs+=1
            continue
        # Exact t/t_c = r^den; then all fractional powers eliminate.
        for i in range(81):
            r=F(i,80); T=r**p.denominator
            t2=z*T*T
            X=X0-(z/p)*r**p.numerator
            Y=Y0+r**(p.numerator-p.denominator)/q
            exactnorm=(X*X+z*Y*Y)/den
            assert exactnorm<=1
            ksign=Y-T*X
            if i==80:
                assert exactnorm==1 and ksign==0
                assert X==Y==1+z
            trans+=1
            # mixed support point x=u*r^p, y=1−(1−v)r^q
            # lies at same y and no greater x than the disk chord.
            assert 0<=r**p.numerator<=r**(p.numerator-p.denominator)<=1
            mixed+=1
        # Generator curvature sign on its retained arc.
        for i in range(33):
            t2=z*(1+F(i,4))
            assert p-2+(p+1)*t2>=0;gen+=1
    # Strict local curvature obstruction if start is below the inflection.
    for j in range(1,8):
        t2=zg*F(j,8)
        assert p-2+(p+1)*t2<0
        obs+=1
    print("p",p,"slab chi^2",q,"arc chi^2",chi2,"t_g^2",zg,
          "optimal arc cutoff^2",zs,"endpoint y^2",p*(2-p)**3/(2*p-1)**3)
print("Exact endpoint criteria",crit,"inside transition checks",trans,
      "generator signs",gen,"mixed chord position comparisons",mixed,
      "strict obstruction checks",obs)
print("All exact one-sided zero-margin arc controls passed.")
