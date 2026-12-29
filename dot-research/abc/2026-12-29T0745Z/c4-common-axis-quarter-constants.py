from fractions import Fraction as F
from math import isqrt
G=F(217,100);L=F(14628,10000);R=F(isqrt((10**12*G)//1)+1,10**6)
assert L*L<F(107,50) and R*R>G and L>1
k=(L-1/L)/2;gammaL=(L+1/L)/2;gammaR=(R+1/R)/2
sl=(gammaL-1)/(2*gammaR);su=(gammaR-1)/2
lo=lambda t:2*(t-t**3/3)/F(355,113)
assert lo(k)>F(23,100) and lo(sl)>F(2,100)
print("R bounds",L,R,"positive lower-bound gaps",lo(k)-F(23,100),lo(sl)-F(2,100),"upper sigma slope",su)
