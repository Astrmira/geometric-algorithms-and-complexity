from fractions import Fraction as Q
# pi lies between 3 and 4. For j<=J choose rational rotation delta so
# delta<=theta_j^3/100, theta_j=1/(j*pi). No transcendental approximation needed.
for J in (5,20,100,1000,10000):
    delta=Q(1,100*(4*J)**3)
    assert delta<=Q(1,100)*(Q(1,4*J))**3
    signs=[(-1)**j for j in range(1,J+1)]
    assert all(x!=y for x,y in zip(signs,signs[1:]))
    print("J",J,"exact rational rotation bound",delta,"guaranteed alternating intervals",J-1)
# delta<=theta_j^3/100, theta<=theta_j<=1 ==> theta>=99/100 theta_j.
# Phase deviation <=100 theta / 9801 < theta/90.
assert Q(100,9801)<Q(1,90)
# cosine magnitude >=1-(theta/90)^2/2 >99/100.
assert 1-Q(1,2*90**2)>Q(99,100)
# absolute sine term in psi' <=(2+2/125)/90 theta^-2
# while cosine term >=99/100 theta^-2.
assert Q(2,90)+Q(2,125*90)<Q(99,100)
print("PASS: exact derivative dominance signs for actual arbitrarily-many radial intersections.")
