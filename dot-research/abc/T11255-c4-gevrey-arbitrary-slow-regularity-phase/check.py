from fractions import Fraction as F
from math import factorial,comb
# Exact derivative algebra f_beta=e^{-x^-beta}, f^(m)=f P_m(z),
# z=1/x. Verify recurrence P_{m+1}=beta z^{beta+1} P_m-z²P_m'.
D=0;E=0
for beta in range(1,25):
    P={0:1}
    for m in range(1,26):
        nxt={}
        for e,c in P.items():
            nxt[e+beta+1]=nxt.get(e+beta+1,0)+beta*c
            if e:
                nxt[e+1]=nxt.get(e+1,0)-e*c
        nxt={e:c for e,c in nxt.items() if c}
        assert min(nxt)>=m+beta and max(nxt)==m*(beta+1)
        assert nxt[max(nxt)]==beta**m
        # At rational positive z, check exact recurrence value using
        # independent polynomial evaluation/derivative summation.
        for z in [F(1,3),F(2,3),F(1),F(3,2)]:
            val=sum((c*z**e for e,c in P.items()),F(0))
            der=sum((e*c*z**(e-1) for e,c in P.items() if e),F(0))
            got=sum((c*z**e for e,c in nxt.items()),F(0))
            assert got==beta*z**(beta+1)*val-z*z*der
            E+=1
        P=nxt;D+=1
# Leibniz factorial algebra after clearing the rational exponent s0=(b+1)/b:
# [ binom(m,l)*(l!)^s0 * ((m-l)!)^s0/(m!)^s0 ]^b =1/binom(m,l).
L=0
for b in range(1,21):
    for m in range(1,41):
        for l in range(m+1):
            lhs=F(comb(m,l)**b*factorial(l)**(b+1)*factorial(m-l)**(b+1),factorial(m)**(b+1))
            assert lhs==F(1,comb(m,l))<=1
            L+=1
        assert m+1<=2**m
# Flat scaled amplitude bound extracted exactly from e^{-x} <= N!/x^N.
# For rational extra eta=1/q, choose N so q*N-m >= target power.
B=0
for q in range(1,21):
    for j in range(1,13):
        ell=F(1,2**j)
        for m in range(0,13):
            for power in [0,1,2,4,8]:
                N=(m+power+q-1)//q
                bound=factorial(N)*ell**(q*N-m)
                assert bound<=factorial(N)*ell**power
                B+=1
# Rational s order bookkeeping for arbitrarily close-to-one s>1.
S=0
for den in range(2,201):
    for num in [1,2,3]:
        s=1+F(num,den)
        beta=den//num+2
        s0=1+F(1,beta)
        eta=s-s0
        assert 1<s0<s and eta>0 and s0+eta==s
        S+=1
print("MATCH",D,E,L,B,S)
