import sympy as sp
from fractions import Fraction as Q
t,L=sp.symbols("t L",positive=True)
for p,q in ((4,2),(2,4)):
    u=t**(-p)+(L-t)**(-q)
    up,upp,uppp=[sp.diff(u,t,i) for i in (1,2,3)]
    eta=1+up**2-upp
    etad=-up-up**3+3*up*upp-uppp
    a=sp.limit(t**(2*p+2)*eta,t,0,dir="+")
    b=sp.limit(t**(3*p+3)*etad,t,0,dir="+")
    assert a==p*p and b==p*p*p
    print("endpoint power",p,"exact leading coefficients eta and etad",a,b)
for N in (16,32,100,1000,10000):
    gap=Q(N**4,16)-4*N*N
    assert gap>=Q(N**4,32)>0
    # e^gap >= gap^3/6, so N^10/e^gap <=6*32^3/N^2.
    bound=Q(6*32**3,N*N)
    assert Q(6*N**10,gap**3)<=bound
    print("inverse Delta",N,"exact polynomial bound for negative/positive ratio",bound)
print("PASS: exact endpoint asymptotic coefficient algebra and exponential dominance control.")
