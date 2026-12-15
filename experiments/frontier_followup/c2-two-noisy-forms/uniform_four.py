"""Rational/symbolic regressions for uniform-four.md. Not formal proofs."""
from fractions import Fraction as F
from itertools import combinations
from math import prod
import sympy as S

# Cosets modulo the base exponents Z inside a toy ordered lattice:
# exponents n + m*sqrt(2). Rows have coefficients in Q[T,T^-1].
# Here a fresh symbol X stands for T^sqrt(2). Changing its real
# coefficient by b is the character action fixing T.
T,X,b,v,z,c=S.symbols('T X b v z c')
def act(p,k):
    return S.expand(p.subs(X,k*X))
xx=[1+T*X+X**4,T+X+T**2*X**3,T*X**2+X**4,
    T**3*X**3+T*X**5,X**4+T**5*X**6]
for p in xx:
    assert S.expand(act(act(p,3),5)-act(p,15))==0
    for q in xx:
        assert S.expand(act(p*q,b)-act(p,b)*act(q,b))==0
# Five separated exponents yield five independent evaluation characters.
for jj in combinations(range(-3,6),5):
    m=S.Matrix([[S.Integer(i)**j for j in jj] for i in range(1,6)])
    assert m.det()!=0
print('character products=25 independent evaluation matrices=126')

# Split-coordinate cone and inverse local magnification. Fixing s rather
# than conjugating it is what gives a nonconstant limiting conic.
for n in [3,5,13,31]:
    s=F(1,n)
    for t in map(F,range(1,8)):
        p=t*s
        # x tangent coordinate 2p/(1+p^2), x4=(1-p^2)/(1+p^2)
        u,h,k=2/(1+p*p),2*p/(1+p*p),2*p*p/(1+p*p)
        assert u*k==h*h
        U,H,K=u,h/s,k/s**2
        assert (H/U,K/U)==(t,t*t)
        assert (2*H/(U+K))**2+((U-K)/(U+K))**2==1
        for e in [F(1,100),-F(1,100)]:
            def inv(a,j,d):
                return (2*s*j/(a+s*s*d),(a-s*s*d)/(a+s*s*d))
            # Canonical representative with U=1.
            y=inv(1,t,t*t)
            y1=inv(1+e,t+e,t*t-e)
            assert max(abs(i-j) for i,j in zip(y,y1))<=100*s*abs(e)
print('split cone inversions=56')

# Exponent accounting: all sizes are eps^i with eps infinitesimal.
# d_1 >= d_2 ... in VALUATION not norm, d_1 << g in valuation.
# product d1*d2*d3*d4 = O(g^4 D^2/r^2) forces d3=o(g D/r).
hits=0
for g in range(4,14):
    for r in range(1,g):
        for D in range(r+1):
            for j in range(1,g):
                for k in range(1,j+1):
                    # Worst case exponents i1=i2=j, i3=i4=k
                    if 2*j+2*k<4*g+2*D-2*r:
                        continue
                    assert k>g+D-r and D<r and k>D
                    assert r+k-D>g and 4*g-D>g
                    hits+=1
assert hits
print('strict three-root exponent checks=%d'%hits)

# Test total degree by actual determinant product for four distinct
# projective planes in five coordinates, each cutting the cone in a
# plane conic. On each conic P,Q restrict to binary quadratics.
a=S.symbols('a')
base=S.Matrix([1+a*a,2*a,1-a*a,0,0])
W=S.Matrix([[7,1,-1,1,1]])
t=S.Matrix([[1,-2,0,1,3]])
N=S.Matrix([[2,1,3,2,4]])
y=S.Matrix([[0,1,2,-1,0]])
for cc in [0,1,2]:
    Dpoly=1
    for i,j in [(1,2),(1,3),(2,4),(3,4)]:
        x=S.zeros(5,1)
        x[0]=base[0]; x[i]=base[1]; x[j]=base[2]
        P=((t-v*W)*x)[0]
        Q=((z*W-N-cc*y)*x)[0]
        Dpoly*=S.resultant(P,Q,a)
    H=S.Poly(Dpoly,z,v)
    assert H.total_degree()==8 and H.degree(z)==8
    assert H.coeff_monomial(z**8)!=0
    assert all(i+j<=8 for (i,j),coef in H.terms())
print('actual degree-eight conic products=3')

# Why THREE matters.  The rational parametrization v=2b/(1+b^2),
# y=(1-b^2)/(1+b^2), e=b^3/(1+b^2) has a nonaffine normal.
# Its graph in (v,e+c*y) can survive twice in degree eight but not thrice.
for cc in [-3,-1,0,1,3]:
    H=S.resultant((1+b*b)*v-2*b,(1+b*b)*z-b**3-cc*(1-b*b),b)
    H=S.Poly(H,z,v).primitive()[1]
    assert H.is_irreducible and H.total_degree()==3
    assert (H**2).total_degree()<=8<(H**3).total_degree()
    # Affine normals, in contrast, have degree at most two.
    A=S.Poly((z-2*v-3)**2-(cc+4)**2*(1-v**2),v,z)
    assert A.is_irreducible and (A**3).total_degree()<=8
print('nonaffine double-vs-triple and affine controls=5+5')
