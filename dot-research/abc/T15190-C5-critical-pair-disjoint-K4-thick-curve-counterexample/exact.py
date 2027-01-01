# Exact arithmetic controls for the local physical K4 construction.
# No numerical assertion about the existence of connector arcs is used;
# that part is established by the independent geometric proof.
from fractions import Fraction as F
from itertools import combinations

a=F(1,2); h2=4-2*a*a; m2=a*a/h2; c2=h2+a*a; R=F(6,5)
eta=F(1,1000)
K2=(1+m2)**3/R**2
b2=R**2*a*a/c2
zeta2=16*R**2*c2/h2**4
assert h2==F(7,2) and m2==F(1,14) and c2==F(15,4)
assert K2==F(84375,98784) and K2<1
assert b2<F(1,9) and zeta2==F(6912,12005)<F(16,25)
assert m2<F(1,9) and h2>F(9,4)
assert a-F(1,3)-eta>F(1,7)
assert 16*F(2,3)*F(1,3)*eta<F(1,245)
# Represent z coordinate in units h, so every dot and squared distance is rational.
P=[(a,0,0),(-a,0,0),(0,a,1),(0,-a,1)]
def dist2(u,v):
    return sum((u[k]-v[k])**2*(h2 if k==2 else 1) for k in range(3))
for i,j in combinations(range(4),2):
    center=[(F(P[i][k])+F(P[j][k]))/2 for k in range(3)]
    r2=dist2(P[i],P[j])/4
    cross=(i<2)!=(j<2)
    assert r2==(1 if cross else a*a)
    assert {k for k,p in enumerate(P) if dist2(p,center)<=r2}=={i,j}
    for k in set(range(4))-{i,j}:
        assert dist2(P[k],center)==(1+2*a*a if cross else c2)
# Symbolic expansion coefficients in X-a,Y-a: constant 4, linear 0, pure 1+m², mixed 2m².
assert 2*a*a+h2==4
assert a-h2*(a/h2)==0
print("EXACT K4 CONSTANTS AND SIX PHYSICAL BALLS PASS", h2,m2,c2,K2,b2,zeta2,eta)
