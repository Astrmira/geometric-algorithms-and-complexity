import sympy as s,itertools,json
from fractions import Fraction as F
x=s.symbols('x')
def cross(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def hull(P,sign):
 a=[]
 for i,p in enumerate(P):
  while len(a)>1 and sign*cross(P[a[-2]],P[a[-1]],p)<=0:a.pop()
  a.append(i)
 return a
stocks=[[(F(-b*b)-F(b**3,100),F(b)) for b in range(7)],[(F(a),F(i)) for i,a in enumerate([18,-32,35,45,22,-31,-49])]]
for idx,S in enumerate(stocks):
 J=[(b,a) for a,b in S];L=hull(J,1);U=hull(J,-1);h=len(U)+len(L)-2
 # Unique secant directions give globally separated pair roots.
 assert len({(b[1]-a[1])/(b[0]-a[0]) for a,b in itertools.combinations(J,2)})==len(J)*(len(J)-1)//2
 for m in range(5):
  H=s.Poly(s.prod(x-k for k in range(m+1)),x,domain=s.QQ);f=s.Poly(s.diff(H.as_expr(),x)/(m+1),x,domain=s.QQ);g=H
  e=s.Rational(1,7);P=[s.Rational(a)*f+s.Rational(b)*e*g for a,b in S];roots=[]
  for a,b in itertools.combinations(range(len(P)),2):
   q=P[a]-P[b];rr=q.intervals(eps=s.Rational(1,10**40));assert len(rr)==m+1 and all(k==1 for z,k in rr)
   roots.extend((l,r,a,b) for (l,r),k in rr)
  roots.sort();assert all(a[1]<b[0] for a,b in zip(roots,roots[1:]))
  T=[roots[0][0]-1]+[(a[1]+b[0])/2 for a,b in zip(roots,roots[1:])]+[roots[-1][1]+1]
  W=[]
  for t in T:
   v=[p.eval(t) for p in P];j=max(range(len(v)),key=v.__getitem__);assert all(v[j]>z for i,z in enumerate(v) if i!=j)
   if not W or j!=W[-1]:W.append(j)
  expected=[]
  for k in range(m+1):
   chain=U if (m+k)%2==0 else L[::-1]
   if expected:assert expected[-1]==chain[0];expected+=chain[1:]
   else:expected+=chain
  assert W==expected
  bound=((m+1)//2)*h+1 if m%2 else (m//2+1)*h
  assert len(W)<=bound and (idx or len(W)==bound)
  print(json.dumps(dict(stock=idx,m=m,h=h,right_chain=U,left_chain=L,roots=len(roots),cells=len(T),word=''.join(chr(65+i) for i in W),length=len(W),sharp_bound=bound)))
