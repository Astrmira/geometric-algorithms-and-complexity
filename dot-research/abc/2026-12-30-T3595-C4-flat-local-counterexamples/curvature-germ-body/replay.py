from fractions import Fraction as Q
# All exponential comparisons use elementary bounds e^x>=1+x and,
# for 0<=x<1, e^x<=1/(1-x). No floating-point underflow.
for M in (100,200,500,1000):
    d=Q(1,M)
    A=1/(16*d**4);B=4/d**2;C=16/d**4
    assert 1+A>40                    # e^(-A)<1/40, shift reserve
    assert 1+C-B>=2                  # e^(-C)<=0.5 e^(-B)
    assert 1+A-B>24*2592             # positive ODE contribution dominates
    assert 1/(1-8*d)<2               # integrating-factor bound
    assert 1-d*d/2>Q(9,10)
    print("Delta",d,"positive/negative exponent gap",A-B,"strict comparison lower",1+A-B,"required",24*2592)
# derivative bounds for local curvature profiles
# g'(t)=2 u^(3/2)e^-u, u=t^-2>=25; e^u>=u^3/6.
assert Q(12,125)<1
# f'(t)=4 u^(5/4)e^-u, u=t^-4>=625; 24/u^(7/4)<24/u<1.
assert Q(24,625)<1
# tan 0.1 <=0.1/(1-0.1^2/2) <0.11; cos 0.1>0.99.
assert Q(1,10)/(1-Q(1,200))<Q(11,100)
assert 1-Q(1,200)>Q(99,100)
print("PASS: exact scalar bounds used in the explicit flat-curvature actual-pose construction.")
