#!/usr/bin/env python3
"""Exact radical-free controls of the three-piece bridge/erosion shapes."""
from fractions import Fraction as F

def radical_sum_le(h2,w2,d2):
    assert h2>=0 and w2>=0 and d2>=0
    gap=d2-h2-w2
    return gap>=0 and gap*gap>=4*h2*w2

ps=[F(8,7),F(3,2),F(5,3),F(7,4),F(19,10),F(63,32)]
chi=F(31,32);M=F(1000)
count=support=boundary=monotonic=dominate=0
for p in ps:
    q=p-1; a=p.numerator; b=p.denominator
    t02=(2-p)/q; D02=1+t02; A0=D02-t02/p; B0=t02/p
    assert M*M*q**3>16  # normalized V* minimum radius ≥q^(3/2)
    r=F(10**7);c=r**b;k=M/r**a
    assert c>1 and k*c<1 and k*c*c>1
    join=t02/c**2;tg2=(2-p)/(p+1)
    assert join<tg2
    def ratio_outer(t2):
        return k*k*c**4*((1+t2)/(1+c*c*t2))**3
    def ratio_inner(z):
        t2=join*z**(2*b)
        return M*M*q*q/D02 * r**(4*b-2*a) * z**(2*a-4*b) * (1+t2)**3
    assert ratio_outer(join)==ratio_inner(F(1))>1
    tm2=(k*k*c**4-1)/(c*c-k*k*c**4)
    assert join<tm2<1/(chi*chi)-1
    W2=(1-k*k*c*c)**2*(1+tm2)
    assert W2>0 and 1+c*c*tm2==k*k*c**4*(1+tm2)
    # Support equality at seam and positive minimum.
    assert radical_sum_le(k*k*(1+c*c*tm2),W2,1+tm2)
    # monotonic exact ratio across each piece; support and physical boundaries
    # within the original disk; all radicals eliminated by nonnegative squaring.
    prev=None
    for i in range(1,41):
        z=F(i,40);t2=join*z**(2*b)
        R2=ratio_inner(z)
        if prev is not None:assert R2<prev;monotonic+=1
        prev=R2
        f0=A0+B0*z**a      # F(ct)*D0
        h2=k*k*f0*f0/D02
        assert radical_sum_le(h2,W2,1+t2);support+=1
        # Actual normalized Pprev right support point on its inner power arc.
        x0=A0+(1-p)*B0*z**a  # times D0 then k
        x2=k*k*x0*x0/D02
        # y=k c p B_analytic (ct)^(p−1)
        # after clearing D0 denominator, y = k c * (t0) z^(a-b)
        y2=k*k*c*c*t02*z**(2*(a-b))/D02
        assert x0>0
        assert radical_sum_le(x2,W2,1-y2);boundary+=1
    for i in range(1,41):
        t2=join+(tm2-join)*F(i,40)
        R2=ratio_outer(t2)
        assert R2<prev;monotonic+=1;prev=R2
        assert radical_sum_le(k*k*(1+c*c*t2),W2,1+t2);support+=1
        x2=k*k/(1+c*c*t2)
        y2=k*k*c**4*t2/(1+c*c*t2)
        assert radical_sum_le(x2,W2,1-y2);boundary+=1
    # Generator comparison with bridge farther future is analytic chain.
    # Direct exact r_P/r_E at several small normalized bin gaps exercises
    # the promised domination P_j of E_s in its own bin.
    for z in (F(1),F(1001,1000),F(10001,10000)):
        cc=z**b;kk=M/z**a
        assert cc>=1 and z**a<=2
        for j in range(1,17):
            u=F(j,16)
            # t=t0/cc*u^den
            t2=t02/(cc*cc)*u**(2*b)
            R2=M*M*q*q/D02*z**(4*b-2*a)*u**(2*a-4*b)*(1+t2)**3
            assert R2>=1;dominate+=1
        for i in range(16):
            t2=t02/(cc*cc)+F(i,3)
            R2=kk*kk*cc**4*((1+t2)/(1+cc*cc*t2))**3
            assert R2>=1;dominate+=1
    print("p",p,"actual core cutoff verified >31/32","bridge seam ratio positive",
          "log10 magnitude of gap parameter",7*b)
    count+=1
print("Bridge parameter cases",count,"exact monotonic radius comparisons",monotonic,
      "actual obstacle support comparisons",support,"physical shifted cap boundary checks",boundary,
      "same-bin curvature domination controls",dominate)
print("All exact arbitrary-core bridge replacement controls passed.")
