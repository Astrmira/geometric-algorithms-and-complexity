from fractions import Fraction as F
from itertools import combinations
import json,random
from collections import defaultdict
import sympy as S
s=S.symbols("s")
deriv=[]
for kind,b,c,d,x,y,z,Y,Z in [
 ("quadratic",S.Integer(4),S.Integer(-1),S.Integer(2),S.Integer(1),S.Integer(1),S.Integer(2),[1,S.Rational(2,3)],[0,S.Rational(-1,6)]),
 ("cubic",2+S.sqrt(5),S.Integer(-1),2*S.sqrt(2),S.Integer(1),S.sqrt(2),S.Integer(2),
 [1/S.sqrt(2),1/(2*S.sqrt(2)),3/(4*(1+S.sqrt(5))*S.sqrt(2))],
 [0,0,-3/(4*(1+S.sqrt(5)))])]:
 # Correct cubic third derivative y'''=-z z''' / d = -z'''/sqrt(2).
 X=x+s;P=y+sum(v*s**k/S.factorial(k)for k,v in enumerate(Y,1));Q=z+sum(v*s**k/S.factorial(k)for k,v in enumerate(Z,1))
 f=S.expand(X**2-P**2-2*b*Q+b*b);g=S.expand((X-c)**2-2*d*P+d*d-Q**2)
 for j in range(len(Y)+1):assert S.simplify(f.coeff(s,j))==0 and S.simplify(g.coeff(s,j))==0
 assert S.simplify((2*x)*(-2*d)-(2*(x-c))*(-2*y))==0
 rank=S.det(S.Matrix([[-2*y,-2*b],[-2*d,-2*z]]));assert S.simplify(rank)!=0
 deriv.append(dict(kind=kind,rank=str(S.simplify(rank)),y=list(map(str,Y)),z=list(map(str,Z))))
# Genuine ball traces close to the rational quadratic-critical center, using exact bisection.
def root(x):
 def z(y):return (16+x*x-y*y)/8
 def G(y):return (x+1)**2-4*y+4-z(y)**2
 l=F(1);r=F(9,8);assert G(l)>0>G(r)
 for _ in range(260):
  m=(l+r)/2
  if G(m)>0:l=m
  else:r=m
 y=(l+r)/2;return (x,y,z(y)),abs(G(y))
def d2(p,c):return sum((a-b)**2 for a,b in zip(p,c))
physical=[];checks=0
for q in [3,5,7,12,16,24,32]:
 for mesh in ["uniform","dyadic"]:
  X=[1+F(i,16*(q+1))if mesh=="uniform"else 1+F(1,2**(i+4))for i in range(1,q+1)]
  Z=[root(x)for x in X];P=[[(x,0,0)for x,y,z in (p for p,e in Z)],[(0,y,4)for x,y,z in (p for p,e in Z)],[(-1,2,z)for x,y,z in (p for p,e in Z)]]
  assert len(set(p for row in P for p in row))==3*q
  sl=None
  for i,(center,e)in enumerate(Z):
   ins=max(d2(row[i],center)for row in P);out=min(d2(v,center)for row in P for j,v in enumerate(row)if j!=i);assert ins<out
   R=(ins+out)/2;assert R>0
   for row in P:
    for j,v in enumerate(row):
     a=R-d2(v,center);a=a if i==j else -a;assert a>0;checks+=1;sl=a if sl is None else min(sl,a)
  physical.append(dict(q=q,mesh=mesh,max_residual_den_bits=max(e.denominator.bit_length()for p,e in Z),min_slack_positive=True))
# Exact signed quadratic inverse modulus.
T=sorted(set([F(i,16)for i in range(-16,17)]+[sgn*F(1,2**e)for e in range(1,65)for sgn in (-1,1)]))
g=lambda t:(1 if t>=0 else -1)*t*t
quad_checks=0
for x,y in combinations(T,2):assert g(y)-g(x)>=(y-x)**2/2;quad_checks+=1
# Independent exact balanced rank-tree charging control on nonuniform interval banks.
def intervals(seed,q,shift=F(0)):
 r=random.Random(seed);weights=[F(1,2**r.randrange(0,128))for _ in range(q)];tot=sum(weights)
 a=shift;I=[]
 for w in weights:
  h=w/tot;I.append((a,a+h));a+=h
 return I
def mid(I):return sum(I)/2
def width(I):return I[1]-I[0]
def cost(A,B,C):
 rec=sorted([(mid(v),g,i,width(v))for g,R in enumerate([B,C])for i,v in enumerate(R)])
 # Recursively enumerate unique LCA split per separated B/C pair.
 split={}
 def go(R):
  if len(R)<2:return
  k=len(R)//2;s=(R[k-1][0]+R[k][0])/2;
  for x,g,i,w in R[:k]:
   for y,h,j,u in R[k:]:
    if g==h:continue
    pair=(i,j)if g==0 else(j,i);r=abs(x-s)+w;r2=abs(y-s)+u
    charge=(g,i)if r>=r2 else(h,j);split[pair]=(s,charge,max(r,r2))
  go(R[:k]);go(R[k:])
 go(rec);assert len(split)==len(B)*len(C)
 pairct=0;checks=0;G=defaultdict(set);maxct=0
 for (i,j),(s,ch,r)in split.items():
  x=mid(B[i]);y=mid(C[j]);v=(x+y)/2
  assert abs(v-s)<=r
  for k,I in enumerate(A):
   if I[0]<v<I[1]and width(I)>=r/8:
    assert width(I)>=r/8 and I[1]>s-r and I[0]<s+r
    G[(s,ch,r)].add(k);pairct+=1
 for (s,ch,r),ks in G.items():
  assert len(ks)<=18 # at most 2 intersecting boundary plus 16 fully inside
  checks+=1;maxct=max(maxct,len(ks))
 return dict(candidate_pairs=pairct,charge_buckets=checks,max_distinct_A=maxct)
banks=[]
for q in [3,5,7,12,20,32,64]:
 for k in range(4):
  A=intervals(777+k,q,F(-1,8));B=intervals(913+k,q,F(0));C=intervals(123+k,q,F(1,8))
  banks.append(dict(q=q,seed=k,**cost(A,B,C)))
print(json.dumps(dict(critical_derivatives=deriv,physical_banks=physical,physical_signs=sum(3*x["q"]**2 for x in physical),quadratic_modulus_checks=quad_checks,tree_banks=banks,tree_candidate_pairs=sum(x["candidate_pairs"] for x in banks),tree_charge_buckets=sum(x["charge_buckets"]for x in banks)),separators=(',',':')))
