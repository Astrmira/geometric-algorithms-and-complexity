from fractions import Fraction as F
from math import comb,isqrt,factorial
p=F(13,25);q=1-p
def H(a,b):
    m=q*a+p*b;w=[1-m,m];x=[(1-b)/(1-m)-1,b/m-1]
    V=[[F(comb(2,k))*w[1]**k*w[0]**(2-k)*(1+z*x[1]**k*x[0]**(2-k)) for k in range(3)] for z in [-1,q/p]]
    assert all(sum(r)==1 and min(r)>=0 for r in V)
    def sq_up(x):
        Q=10**10
        return F(1+isqrt((Q*Q*x.numerator)//x.denominator),Q)
    return sum(sq_up(a*b) for a,b in zip(*V))
h0=H(F('.02392'),F('.97792'));h2=H(F('.00021651'),F('.99994281'))
assert h0<F('.583') and h2<F('.411')
assert F('.961')**2>q/p
assert 12*(1-F('.583'))>=5 and 12*(1-F('.411'))==F('7.068')
exp_lower=lambda r:sum(r**k/factorial(k) for k in range(23))
assert 24*F('.961')/exp_lower(F(5))<F('.16')
assert 24*F('.961')/exp_lower(F('7.068'))<F('.02')
assert (6*q*q/p)**4*p*q<2**4
print('factor affinity ceilings',h0,h2,'and exact contraction .16/.02 verified')
