import sympy as s, itertools, math, json, random
from fractions import Fraction as F
x=s.symbols('x')
def cross(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def hull(P,sign):
 a=[]
 for i,p in enumerate(P):
  while len(a)>1 and sign*cross(P[a[-2]],P[a[-1]],p)<=0:a.pop()
  a.append(i)
 return a
def generic(P):
 return all(cross(a,b,c) for a,b,c in itertools.combinations(P,3)) and len({F(b[1]-a[1],b[0]-a[0]) for a,b in itertools.combinations(P,2)})==len(P)*(len(P)-1)//2
P1=[(a,F(a*a)+F(a**3,100)) for a in range(7)];assert generic(P1)
rng=random.Random(7198)
while True:
 P2=[(i,rng.randrange(-50,51)) for i in range(7)]
 if generic(P2) and min(len(hull(P2,1)),len(hull(P2,-1)))>=3:break
def op(q,H,e,d):
 return s.Poly(sum(H.nth(d-k)*e**k*s.Rational(math.factorial(d-k),math.factorial(d))*s.diff(q.as_expr(),x,k) for k in range(d+1)),x,domain=s.QQ)
def expected(P,m):
 L=hull(P,1);U=hull(P,-1)
 chains=[L if (m-j)%2==1 else U[::-1] for j in range(m)]
 # At first root derivative sign (-1)^(m-1) : odd m -> positive -> lower.
 out=[]
 for c in chains:
  if out:assert out[-1]==c[0];out+=c[1:]
  else:out+=c
 return L,U,''.join(chr(65+i) for i in out)
for Pid,P in enumerate([P1,P2]):
 for d,m in [(3,2),(4,3),(5,4)]:
  H=s.Poly(s.prod(x-j for j in range(-d//2+1,-d//2+1+d)),x)
  # Choose H with d distinct roots in a fixed small range.
  e=s.Rational(1,10**4);T=s.Rational(2,7)
  Q=[s.Poly(s.Rational(a)*(x-T)**m+s.Rational(b)*(x-T)**(m+1),x,domain=s.QQ) for a,b in P]
  Q.append(s.Poly(-100,x,domain=s.QQ));R=[op(q,H,e,d) for q in Q]
  lo=T-(d+2)*e;hi=T+(d+2)*e;roots=[]
  for a,b in itertools.combinations(range(len(R)),2):
   p=R[a]-R[b];rr=[(u,v,k) for (u,v),k in p.intervals(eps=s.Rational(1,10**45)) if lo<u and v<hi]
   assert len(rr)==(m if b<len(P) else 0) and all(k==1 for u,v,k in rr),(Pid,d,m,a,b,rr)
   roots.extend((u,v,a,b) for u,v,k in rr)
  roots.sort();assert all(a[1]<b[0] for a,b in zip(roots,roots[1:]))
  ts=[lo]+[(a[1]+b[0])/2 for a,b in zip(roots,roots[1:])]+[hi]
  winner=[]
  for t in ts:
   v=[q.eval(t) for q in R];j=max(range(len(v)),key=v.__getitem__);assert j<len(P) and all(v[j]>z for k,z in enumerate(v) if k!=j)
   if not winner or winner[-1]!=j:winner.append(j)
  actual=''.join(chr(65+j) for j in winner)
  L,U,w=expected(P,m)
  assert actual==w,(Pid,d,m,actual,w)
  print(json.dumps(dict(stock=Pid,points=[[str(a),str(b)] for a,b in P],d=d,m=m,lower=L,upper=U,h=len(L)+len(U)-2,roots=len(roots),cells=len(ts),word=actual,length=len(actual))))
