#!/usr/bin/env python3
# Exact replay: requires SymPy for rational polynomial algebra; no LP.
import sympy as s
from sympy.polys.matrices import DomainMatrix
from collections import Counter
from math import comb
import json
W="ABCADACEBECDE"
R=[[0,0,1],[1,1,0],[2,2,0],[3,0,2],[3,0,3],[4,3,0],[5,0,3],[6,2,1],[6,2,3],[7,4,1],[8,1,4],[9,4,1],[9,4,2],[10,2,4],[11,3,2],[11,3,4],[12,4,3]]
TAIL=[[0, 0, 1, 0, 8272681642048017600], [0, 0, 1, 1, 3553097170276359495], [0, 0, 1, 2, 601558097050365395], [0, 0, 1, 3, 29196332507879035], [1, 1, 0, 0, 12245563582669872000], [1, 1, 0, 1, 5091023650670794800], [1, 1, 0, 2, 844891466252448500], [1, 1, 0, 3, 37555160393937290], [1, 1, 4, 3, 1470130327041506], [2, 2, 0, 0, 33744562089800688000], [2, 2, 0, 1, 15166877100080415750], [2, 2, 0, 2, 2636015105493859950], [2, 2, 0, 3, 141742683503041190], [2, 2, 3, 1, 666397831288424720], [3, 0, 2, 0, 54991138220415936000], [3, 0, 2, 1, 24742731827621198160], [3, 0, 2, 2, 3920226673739553660], [3, 0, 2, 3, 193189513644859000], [3, 0, 3, 0, 36989113124525184000], [3, 0, 3, 1, 15773069673881222940], [3, 0, 3, 2, 3041586469753063240], [3, 0, 3, 3, 165406174149097960], [4, 3, 0, 0, 75107970300040776000], [4, 3, 0, 1, 32932362951462213225], [4, 3, 0, 2, 5643805590745686925], [4, 3, 0, 3, 287724346042436365], [5, 0, 3, 0, 20845162985522198400], [5, 0, 3, 1, 9121365030434643180], [5, 0, 3, 2, 1414035493116074070], [5, 0, 3, 3, 79230169637578850], [5, 0, 4, 2, 147305428832939010], [6, 2, 1, 0, 8581078167502302000], [6, 2, 1, 2, 91765738270283140], [6, 2, 1, 3, 2033794919941736], [6, 2, 3, 0, 20878460164863378000], [6, 2, 3, 1, 7991502400564974620], [6, 2, 3, 2, 1188183627876549615], [6, 2, 3, 3, 43088002255759555], [6, 2, 4, 1, 2514880043143174930], [6, 2, 4, 2, 212918402541875015], [6, 2, 4, 3, 12623936427322639], [7, 4, 1, 0, 8992783168028079840], [7, 4, 1, 1, 8827044863726496240], [7, 4, 1, 2, 918244010823650060], [7, 4, 1, 3, 35538785143935820], [7, 4, 2, 2, 208656200443014060], [8, 1, 2, 1, 84980449255481180], [8, 1, 2, 3, 6298903461206120], [8, 1, 3, 1, 375511794212132855], [8, 1, 4, 0, 15215636066150336040], [8, 1, 4, 1, 6828626139864446900], [8, 1, 4, 2, 766676379891850095], [8, 1, 4, 3, 21444718389571675], [9, 4, 1, 0, 1455835795481322360], [9, 4, 2, 0, 27495569110207968000], [9, 4, 2, 1, 8458445574929596120], [9, 4, 2, 2, 503981699400103560], [9, 4, 3, 3, 14193404417220000], [10, 2, 1, 0, 158820875760486240], [10, 2, 3, 2, 503981699400103560], [10, 2, 4, 0, 19123786032697049760], [10, 2, 4, 1, 7140001749056415240], [11, 3, 4, 0, 14039455532846058000], [11, 3, 4, 1, 5054535871025968930], [11, 3, 4, 2, 1254630898603282150], [11, 3, 4, 3, 42580213251660000], [12, 4, 2, 1, 193501272327129800], [12, 4, 3, 0, 10434689557976073600], [12, 4, 3, 1, 4059052092106783840], [12, 4, 3, 2, 750649199203178590], [12, 4, 3, 3, 28386808834440000]]
g=s.symbols("g")
P=15*g**7+645*g**6+10393*g**5+77211*g**4+227684*g**3-219132*g**2-2675424*g-4131456
J=5*g**6+185*g**5+2179*g**4+6983*g**3-38704*g**2-296592*g-495936
def all_nonnegative(q):return min(s.Poly(q,g).all_coeffs())>=0
def signs(q):return [s.sign(c)for c in s.Poly(q,g).all_coeffs()if c]
def changes(q):
 S=signs(q);return sum(a!=b for a,b in zip(S,S[1:]))
assert changes(P)==1 and P.subs(g,2)<0<P.subs(g,3)
lo=s.Rational(29127254153,10**10);hi=s.Rational(29127254154,10**10)
assert P.subs(g,lo)<0<P.subs(g,hi)
assert changes(J)==1 and J.subs(g,3)<0
# Direct polynomial flow for the interval [alpha,3].
V=[
12*(g+1)*(g+2)*(g+3)*(g+5)*(g+8)*(10*g**5+315*g**4+3860*g**3+22905*g**2+65412*g+71148),
18*(g+1)*(g+2)*(g+3)*(g+5)*(g+8)*(9*g**5+293*g**4+3699*g**3+22527*g**2+65728*g+72576),
24*(g+1)*(g+2)*(g+3)*(g+5)*(g+8)*(23*g**5+696*g**4+8203*g**3+46944*g**2+129876*g+138012),
2*(g+1)*(g+2)*(g+3)*(g+5)*(383*g**6+15371*g**5+251143*g**4+2134129*g**3+9918462*g**2+23797200*g+22865472),
2*(g+1)*(g+2)*(g+3)*(g+5)*(g+6)*(g+7)*(331*g**4+8016*g**3+70025*g**2+258648*g+335328),
36*(g+1)*(g+2)*(g+3)*(g+5)*(g+6)*(g+8)*(32*g**4+797*g**3+7120*g**2+26751*g+35098),
6*(g+1)*(g+2)*(g+3)*(g+5)*(g+8)*(53*g**5+1641*g**4+19783*g**3+115659*g**2+326112*g+351456),
42*(g+1)*(g+2)*(g+5)*(g+7)*(g+8)*(g**5+38*g**4+561*g**3+3984*g**2+13152*g+14688),
4*(g+1)*(g+2)*(g+3)*(g+7)*(g+8)*(43*g**5+1518*g**4+20705*g**3+135474*g**2+421206*g+490896),
18*(g+1)*(g+3)*(g+5)*(g+8)*(5*g**6+185*g**5+2735*g**4+20475*g**3+81784*g**2+171392*g+169344),
18*(g+2)*(g+3)*(g+5)*(g+8)*(5*g**6+195*g**5+3085*g**4+25245*g**3+112638*g**2+261984*g+255528),
252*(g+5)*(g+8)*(25*g**5+645*g**4+6275*g**3+28575*g**2+60672*g+49728),
3*(g+1)*(g+2)*(g+5)*(g+8)*(15*g**7+660*g**6+11684*g**5+108018*g**4+560725*g**3+1612482*g**2+2289456*g+1068480),
18*(g+1)*(g+2)*(g+3)*(g+4)*(g+5)*(g+8)*(5*g**5+175*g**4+2107*g**3+9793*g**2+7588*g-40068),
3*(g+1)*(g+2)*(g+3)*(g+7)*P,
-9*(g+1)*(g+2)*(g+3)*(g+5)*(g+8)*J,
12*(g+1)*(g+2)*(g+3)**2*(g+5)*(g+8)*(139*g**3+2817*g**2+18854*g+41580)
]
assert all(all_nonnegative(V[j]) and V[j].subs(g,0)>0 for j in list(range(13))+[16])
assert all_nonnegative(V[13].subs(g,g+2)) and V[13].subs(g,2)>0
# For j=14 and 15 the explicit displayed factors certify signs from P>=0 and J<0.
bal=[[s.Integer(0)]*4 for _ in range(5)]
for (i,k,l),v in zip(R,V):
 assert W[i]==chr(65+k) and k!=l
 t=i+(g if i>=9 else 0)
 for d in range(4):
  bal[k][d]+=v*t**d;bal[l][d]-=v*t**d
assert all(s.expand(x)==0 for row in bal for x in row)
# Tail weights in x=g-3; all positive monomials, exact integer coefficient balances.
B=[[[0]*7 for _ in range(4)]for _ in range(5)]
for i,k,l,r,v in TAIL:
 assert W[i]==chr(65+k) and k!=l and 0<=r<=3 and v>0
 for d in range(4):
  for u in range(d+1 if i>=9 else 1):
   a=v*comb(d,u)*(i+3 if i>=9 else i)**(d-u)
   B[k][d][r+u]+=a;B[l][d][r+u]-=a
assert all(x==0 for b in B for c in b for x in c)
assert any(r==0 for i,k,l,r,v in TAIL)
# Primal solution: same 16 active comparison rows at all 0<=g<alpha.
def at(z):
 T=[i+(z if i>=9 else 0)for i in range(len(W))]
 A=[];idx={}
 for i,c in enumerate(W):
  k=ord(c)-65
  for l in range(5):
   if l==k:continue
   a=[0]*16
   for d in range(4):
    if k:a[4*(k-1)+d]=T[i]**d
    if l:a[4*(l-1)+d]=-T[i]**d
   idx[(i,k,l)]=len(A);A.append(a)
 M=[A[idx[r]]for j,r in enumerate(map(tuple,R))if j!=14]
 return A,M
def interp(v):
 p=s.Integer(0);ff=s.Integer(1);i=0
 while v:
  p+=v[0]*ff;ff=s.expand(ff*(g-i)/(i+1));v=[b-a for a,b in zip(v,v[1:])];i+=1
 return s.Poly(p,g)
# At most 5 active time-dependent rows; augmented determinants add at most one.
# Every determinant polynomial has degree <=18, so 27 evaluations suffice.
Y=[[]for _ in range(53)]
for z in range(27):
 A,M=at(z);D=DomainMatrix.from_Matrix(s.Matrix(M))
 det=int(D.det());assert det
 B0=DomainMatrix.from_Matrix(s.ones(16,1))
 num,den=D.solve_den(B0);x=[int(a)for a in num.to_Matrix()]
 assert all((a*det)%int(den)==0 for a in x)
 x=[a*det//int(den)for a in x]
 assert all(sum(a*b for a,b in zip(r,x))==det for r in M)
 Y[0].append(det)
 for j,r in enumerate(A):Y[j+1].append(sum(a*b for a,b in zip(r,x))-det)
Q=[interp(y)for y in Y]
assert all(p.is_zero or p.degree()<=18 for p in Q)
assert s.expand(Q[0].as_expr()+72*(g+1)*(g+2)*(g+3)*(g+7)*P)==0
# For a polynomial q, Bernstein degree-D coefficients on [0,3] are
# b_i=sum_{j<=i} [g^j]q(3g) * C(i,j)/C(D,j).
mins=[];nb=0
for p in Q[1:]:
 if p.is_zero:continue
 q=s.Poly(p.as_expr().subs(g,3*g),g);D=q.degree()
 bs=[sum(q.nth(j)*s.binomial(i,j)/s.binomial(D,j)for j in range(i+1))for i in range(D+1)]
 assert min(bs)>=0
 mins.append(min(bs));nb+=len(bs)
print(json.dumps({"word":W,"critical_root_bracket":[str(lo),str(hi)],"critical_polynomial_coefficients":[int(c)for c in s.Poly(P,g).all_coeffs()],"positive_root_sign_changes":changes(P),"first_interval_weights":len(V),"first_interval_polynomial_moment_identities":20,"tail_weight_monomials":len(TAIL),"tail_comparisons":len(set(tuple(r[:3])for r in TAIL)),"tail_coefficient_moment_identities":5*4*7,"primal_determinant_degree":Q[0].degree(),"primal_margin_numerator_degrees":{str(k):v for k,v in Counter(p.degree()for p in Q[1:]).items()},"primal_exact_integer_evaluations":27,"primal_comparison_rows":52,"primal_bernstein_coefficients":nb,"primal_nonzero_numerators":len(mins),"primal_min_bernstein":str(min(mins))},indent=2))
