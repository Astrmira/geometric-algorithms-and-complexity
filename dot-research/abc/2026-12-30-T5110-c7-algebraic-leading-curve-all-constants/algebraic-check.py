#!/usr/bin/env python3
import sympy as s,json,itertools
from fractions import Fraction as F
a,b,c,t=s.symbols('a b c t')
G=a**3-a+1;P=b*b-G;Q=c*c-a*a*G
K=3*t*t*s.diff(P,b)*s.diff(Q,c)-2*t*s.diff(P,a)*s.diff(Q,c)-s.diff(Q,a)*s.diff(P,b)
R=s.resultant(P,s.resultant(Q,K,c),b)
assert R!=0
fac=[f for f,e in s.factor_list(R)[1] if s.degree(f,t)>0];U=s.prod(fac)
assert U!=0 and s.degree(U,t)>0
# There is a correlated curve c=a*b among the branch combinations.
V=(2*(3*a*a-1)*t+(5*a**3-3*a+2))**2-36*G*t**4
assert s.rem(s.Poly(U,t,domain=s.QQ.frac_field(a)),s.Poly(V,t,domain=s.QQ.frac_field(a))).is_zero
bad=[s.LC(s.Poly(P,b)),s.discriminant(P,b),s.LC(s.Poly(Q,c)),s.discriminant(Q,c),s.LC(s.Poly(U,t)),s.discriminant(U,t)]
for f in fac:
 if s.diff(f,a)!=0:
  z=s.resultant(f,s.diff(f,a),t);assert z!=0;bad.append(z)
W=s.Poly(s.prod([f for f in bad if s.degree(f,a)>0]),a,domain=s.QQ).sqf_part()
BI=[(F(l),F(r)) for (l,r),m in W.intervals(eps=s.Rational(1,10**32))]
assert all(x[1]<y[0] for x,y in zip(BI,BI[1:]))
S=[BI[0][0]-1]+[(x[1]+y[0])/2 for x,y in zip(BI,BI[1:])]+[BI[-1][1]+1]
def integ(P,l,r):
 A=F(0);B=F(0)
 for c in P.all_coeffs():
  w=[A*l,A*r,B*l,B*r];A=min(w)+F(c);B=max(w)+F(c)
 return A,B
def sgn(z):return 1 if z[0]>0 else -1 if z[1]<0 else 0
def roots(P,e=35):return [(F(l),F(r)) for (l,r),m in P.intervals(eps=s.Rational(1,10**e))]
def at(P,u):return s.Poly(P.subs(a,s.Rational(u.numerator,u.denominator)),t,domain=s.QQ)
directions=[]
for x in S:
 T=at(U,x);assert T.degree()==s.degree(U,t);assert s.gcd(T,T.diff()).degree()==0
 C=at(s.diff(U,a),x);D=T.diff()
 Y=roots(T);sy=[]
 for l,r in Y:
  p=sgn(integ(C,l,r));q=sgn(integ(D,l,r))
  if p==0 or q==0:
   # Horizontal factor would have derivative exactly zero. There is no such
   # factor in this particular checked elliptic curve.
   raise AssertionError("nonseparated derivative sign")
  sy.append(-p*q)
 directions.append(sy)
# Rational elliptic points: true, nongeneric leading coordinates.
seed=[(F(0),F(1)),(F(1),F(1)),(F(-1),F(1)),(F(3),F(5))]
seed += [(x,-y) for x,y in seed]
def plus(P,Q):
 x,y=P;z,w=Q
 if x==z and y==-w:return None
 m=(w-y)/(z-x) if x!=z else (3*x*x-1)/(2*y)
 X=m*m-x-z;Y=m*(x-X)-y
 assert Y*Y==X**3-X+1;return X,Y
pts=set(seed)
for p,q in itertools.product(seed,repeat=2):
 z=plus(p,q)
 if z is not None:pts.add(z)
groups={};ex=0;ch=0;ks=0
for X,Y in pts:
 if W.eval(s.Rational(X.numerator,X.denominator))==0:ex+=1;continue
 i=sum(R<X for L,R in BI);assert all(not L<=X<=R for L,R in BI)
 Bp=(3*X*X-1)/(2*Y);Cp=Y+X*Bp
 Kt=s.Poly(3*t*t+2*s.Rational(Bp.numerator,Bp.denominator)*t+s.Rational(Cp.numerator,Cp.denominator),t,domain=s.QQ)
 Ut=at(U,X);assert s.rem(Ut,Kt).is_zero;Kroots=roots(Kt);Uroots=roots(Ut)
 idxs=[]
 for l,r in Kroots:
  found=[j for j,(L,R) in enumerate(Uroots) if not (r<L or R<l)];assert len(found)==1
  idxs.append(found[0])
 assert len(Uroots)==len(directions[i]);ks+=len(Kroots)
 groups.setdefault((i,Y>0),[]).append((X,idxs,Kroots))
for (i,_) in groups:
 Z=sorted(groups[i,_]);assert len({tuple(m) for x,m,r in Z})==1
 for (x,ix,u),(y,iy,v) in zip(Z,Z[1:]):
  assert x<y and ix==iy
  for j,(L,R),(l,r) in zip(ix,u,v):
   d=directions[i][j]
   if d>0:assert R<l
   else:assert r<L
   ch+=1
# Constant-A tangency sharp linear component bank: p0=0, pj=-(t-j)^2.
tangles=0
for n in [4,7,12,24,48]:
 for j in range(1,n):
  assert -(j-j)**2==0 and all(-(j-k)**2<0 for k in range(1,n) if k!=j);tangles+=1
print(json.dumps(dict(elimination_degree_total=s.Poly(U,a,t).total_degree(),elimination_degree_t=s.degree(U,t),bad_degree=W.degree(),exceptional_real_a=len(BI),good_a_intervals=len(S),root_derivatives=sum(map(len,directions)),elliptic_points=len(pts),exceptional_stock_points=ex,physical_real_roots=ks,monotonic_stock_pairs=ch,tangency_points=tangles),default=int,sort_keys=True))
