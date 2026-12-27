"""Independent symbolic denominator check for the uniform-variable witness CLL rounding."""
import sympy as s
a,b,c=s.symbols('a b c', nonnegative=True)
D=[1+2*a+b+c+a*b+a*c,1+a+2*b+c+a*b+b*c,1+a+b+2*c+a*c+b*c]
A,B,C=D
P=s.Poly(s.expand(A*B*C-2*(a*B*C+b*A*C+c*A*B)),a,b,c)
negative={m:int(x) for m,x in P.terms() if x<0}
assert negative=={(1,1,1):-8,(2,1,1):-1,(1,2,1):-1,(1,1,2):-1}
degree2=s.Add(*(x*a**m[0]*b**m[1]*c**m[2] for m,x in P.terms() if sum(m)==2))
degree4=s.Add(*(x*a**m[0]*b**m[1]*c**m[2] for m,x in P.terms() if sum(m)==4))
assert s.expand(degree2-(a*a+b*b+c*c+a*b+a*c+b*c))==0
target=sum(x**3*y for x,y in [(a,b),(a,c),(b,a),(b,c),(c,a),(c,b)])+2*(a*a*b*b+a*a*c*c+b*b*c*c)
# degree4-target equals (ab-ac)^2/2+(ab-bc)^2/2+(ac-bc)^2/2.
assert s.expand(degree4-target-((a*b-a*c)**2+(a*b-b*c)**2+(a*c-b*c)**2)/2)==0
# For g=(abc)^(1/3), degree2 >=6g^2; target >=12g^4 by AM-GM.
# 6g^2-8g^3+12g^4 = g^2(12(g-1/3)^2+14/3) >=0.
g=s.symbols('g',nonnegative=True)
assert s.expand(6-8*g+12*g*g-(12*(g-s.Rational(1,3))**2+s.Rational(14,3)))==0
assert all(x>=0 for m,x in P.terms() if sum(m) not in (3,4))
assert P.eval({a:0,b:0,c:0})==1
assert P.coeff_monomial(1)==1
print("PASS: exact numerator; negative terms only -8abc and -a^2bc-ab^2c-abc^2; AM-GM/SOS lower bound P>=1")
