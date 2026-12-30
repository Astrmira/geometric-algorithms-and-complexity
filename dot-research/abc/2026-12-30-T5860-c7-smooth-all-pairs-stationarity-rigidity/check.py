import sympy as s
from fractions import Fraction as F
import itertools,json

x,t,u,a,c,b=s.symbols('x t u a c b',real=True)
def L(t):
    return s.Matrix([[t**3,t**2,t,1,0],[3*t**2,2*t,1,0,1]])
det=s.factor(s.det(s.Matrix([[(x-t)**3,-(x-u)**3],[3*(x-t)**2,-3*(x-u)**2]])))
assert s.expand(det-3*(t-u)*(x-t)**2*(x-u)**2)==0
p=a*(x-t)**3+c*(x-t)/2; g=s.diff(p,x)+c
assert s.expand(g-3*(a*(x-t)**2+c/2))==0
q=(x-t)**3
assert s.expand(q*s.diff(p,x)-p*s.diff(q,x)+c*q)==0
ints=0; tangent=0
taus=list(map(s.Rational,[-3,-1,0,1,4]))+[s.Rational(2,3),s.Rational(-5,7)]
for r,z in itertools.combinations(taus,2):
    W=L(r).col_join(L(z)); assert W.rank()==4 and len(W.nullspace())==1
    P=s.Poly((x-r)*(x-z)*(x-(r+z)/2),x)
    vec=s.Matrix([P.nth(3),P.nth(2),P.nth(1),P.nth(0),-s.diff(P.as_expr(),x).subs(x,r)])
    assert W*vec==s.zeros(4,1);ints+=1
for r in taus:
    R=L(r)
    assert R.rank()==2
    extra=s.Matrix([[0,0,0,0,1],[6*r,2,0,0,0]])
    Z=R.col_join(extra)
    assert Z.rank()==4
    v=s.Matrix([1,-3*r,3*r*r,-r**3,0]); assert Z*v==s.zeros(4,1)
    basis=s.Matrix.hstack(*R.nullspace())
    assert (extra*basis).rank()==2
    tangent+=1
rank1_cases=0
for r in taus:
    for h in [s.Rational(1,10),s.Rational(1,2),s.Rational(3,2),s.Rational(7)]:
        for A in [s.Rational(1,3),s.Rational(1),s.Rational(-5)]:
            C=-2*A*h*h
            P=A*(x-r)**3+C*(x-r)/2;G=s.diff(P,x)+C
            assert s.expand(P-A*(x-r)*(x-r-h)*(x-r+h))==0
            assert s.expand(G-3*A*(x-r-h)*(x-r+h))==0
            assert G.subs(x,r)!=0
            assert s.Poly(P,x).gcd(s.Poly(G,x)).degree()==2
            P2=A*(x-r)**3-C*(x-r)/2
            assert s.Poly(P2,x).count_roots(-s.oo,s.oo)==1
            rank1_cases+=1
print(json.dumps(dict(linear_space_intersections=ints,tangent_rank_controls=tangent,
                      rank_one_cases=rank1_cases,leaf_determinant=str(det)),sort_keys=True))

def grid(n,m,r,mode):
    z=[]
    for i in range(-n,n+1):
        A=F(i,3)
        V=-A-A**3 if mode==0 else -A**5
        for j in range(-m,m+1):
            B=F(j,5)
            P=(F(11,7)-A*r**3+B*r*r-V*r,3*A*r*r-2*B*r+V,-3*A*r+B,A)
            R=F(13,11)-V
            z.append((A,B,V,P,R))
    dA=0;equal=0;factor=0;no_other=0
    for i,j in itertools.combinations(range(len(z)),2):
        A,B,V,Q,R=z[i]; aa,bb,vv,P,rr=z[j]
        h=A-aa;k=B-bb;l=V-vv;dr=R-rr
        q=tuple(u-v for u,v in zip(Q,P))
        assert dr==-l
        assert q==(-h*r**3+k*r*r-l*r,3*h*r*r-2*k*r+l,-3*h*r+k,h)
        g=(q[1]+dr,2*q[2],3*q[3])
        assert g==(3*h*r*r-2*k*r, -6*h*r+2*k, 3*h)
        assert sum(q[k]*r**k for k in range(4))==0
        assert sum(g[k]*r**k for k in range(3))==0
        factor+=1
        if h:
            assert h*l<0 and k*k-4*h*l>0
            # The quadratic factor has two distinct real roots of opposite sign.
            # A distinct possible stationary root y=-2k/(3h) cannot vanish in q:
            y=-2*k/(3*h);v=h*y*y+k*y+l
            assert h*v==h*l-F(2,9)*k*k<0
            no_other+=1;dA+=1
        else:
            assert k!=0 and l==0 and dr==0
            # q=k*(x-r)^2, g=2k*(x-r); their only common root is nonordinary.
            equal+=1;no_other+=1
    return dict(N=len(z),tau=str(r),decreasing_mode=mode,different_leading_pairs=dA,
                same_leading_pairs=equal,factor_identities=factor,unique_common_root=no_other)
for n,m,r,mode in [(1,1,F(0),0),(2,2,F(2,3),0),(3,1,F(-5,7),1),(4,3,F(4),1),(5,2,F(-1),0)]:
    print(json.dumps(grid(n,m,r,mode),sort_keys=True))
