import itertools,math,json,os
from fractions import Fraction as F
assert __debug__
D=os.path.dirname(os.path.abspath(__file__))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(A):
 n=len(A);s=0
 for p in itertools.permutations(range(n)):
  a=(-1)**sum(p[i]>p[j]for i in range(n)for j in range(i+1,n))
  for i,j in enumerate(p):a*=A[i][j]
  s+=a
 return s
def solve(A,b):
 X=[[F(x)for x in a]+[F(y)]for a,y in zip(A,b)];n=len(A)
 for j in range(n):
  i=next(i for i in range(j,n)if X[i][j]);X[j],X[i]=X[i],X[j];q=X[j][j];X[j]=[x/q for x in X[j]]
  for i in range(n):
   if i!=j:
    q=X[i][j];X[i]=[x-q*y for x,y in zip(X[i],X[j])]
 return [r[-1]for r in X]
def mask(J):return sum(1<<i for i in J)
def sgn(x):return (x>0)-(x<0)
def sqrtinterval(q,m):
 d=10**m;t=q*d*d;n=math.isqrt(t.numerator//t.denominator)
 l=F(n,d);h=l+F(1,d)
 assert l*l<=q<h*h
 return l,h
def cap_witnesses(V,s):
 R=[v+[a]for v,a in zip(V,s)]+[[0,0,0,0,1]];rays=[];N=255
 for J in itertools.combinations(range(8),4):
  a=[(-1)**k*det([[R[i][j]for j in range(5)if j!=k]for i in J])for k in range(5)]
  if not any(a):continue
  h=[dot(a,r)for r in R];I=mask(i for i,x in enumerate(h)if x>0);O=mask(i for i,x in enumerate(h)if x<0)
  for e,P,Q in ((1,I,O),(-1,O,I)):rays.append((P,Q,[F(e*x,max(map(abs,a)))for x in a]))
 C={}
 for J in itertools.combinations(range(7),3):
  t=mask(J);m=0;h=[F(0)]*5
  for P,Q,a in rays:
   if P&t==P and Q&t==0 and (P|Q)&~m:
    m|=P|Q;h=[x+y for x,y in zip(h,a)]
  if m!=N:continue
  assert h[-1]<0;a=[-x/h[-1]for x in h[:4]]
  assert all((dot(a,v)-s[i])*(1 if t>>i&1 else -1)>0 for i,v in enumerate(V));C[t]=a
 return C
z=json.load(open(os.path.join(D,'input.json')));G=z['G'];V=z['V'];q=z['q']
assert all(sum(g[j]*v[k]for g,v in zip(G,V))==0 for j in range(3)for k in range(4))
assert all(det([G[i]for i in J])for J in itertools.combinations(range(7),3))
assert all(det([V[i]for i in J])for J in itertools.combinations(range(7),4))
assert all(det([a,b,q])for a,b in itertools.combinations(G,2))
R=[]
for J in itertools.combinations(range(7),3):
 A=list(map(list,zip(*(G[i]for i in J))));a=solve(A,q)
 if all(x>0 for x in a):R.append(mask(J))
assert R==z['representations'] and len(R)==4 and all(a&b for a,b in itertools.combinations(R,2))
# All possible nonzero cone representations have independent support <=3, and no support of size <3 is possible since q avoids all pair planes.
# Thus no two disjoint representations and no rank-one metric profile in this whole open wall chamber.
s=[F(0)]*7;A=[]
for a in z['generators']:
 y=a['y'];w=[sum(abs(x)*g[j]for x,g in zip(y,G))for j in range(3)];d=math.gcd(*w)
 assert [x//d for x in w]==a['q']
 u=solve(V[:4],y[:4]);assert all(dot(u,v)==x for v,x in zip(V,y));e=F(a['weight'],d)
 A.append([e*x for x in u]);s=[a+e*abs(v)for a,v in zip(s,y)]
assert [sum(x*g[j]for x,g in zip(s,G))for j in range(3)]==q
# Circuit sign chamber, independently compare to Gale pair cofactors.
C=[]
for J in itertools.combinations(range(7),5):
 a=[0]*7
 for j,i in enumerate(J):a[i]=(-1)**j*det([V[k]for k in J if k!=i])
 assert all(a[i]for i in J)
 w=dot(a,s);assert w;C.append([sgn(w)*x for x in a])
# Make positive riZ representative, staying in the same strict wall chamber.
GG=set()
for J in itertools.combinations(range(7),3):
 u=[(-1)**k*det([[V[i][h]for h in range(4)if h!=k]for i in J])for k in range(4)]
 h=[abs(dot(u,v))for v in V];dd=math.gcd(*h);assert dd
 GG.add(tuple(x//dd for x in h))
H=[sum(g[i]for g in GG)for i in range(7)]
tau=min([F(1)]+[dot(a,s)/(2*abs(dot(a,H)))for a in C if dot(a,H)])
s1=[x+tau*y for x,y in zip(s,H)]
assert all(x>0 for x in s1)and all(dot(a,s1)>0 for a in C)
# Rank-two metric interpolation, then strictly positive definite delta I.
t=F(9997,10000);u,v=A
Q=[[ (1-t)*u[i]*u[j]+t*v[i]*v[j] for j in range(4)]for i in range(4)]
for k in range(1,100):
 e=F(1,2**k);q2=[sum(x[i]*(Q[i][j]+e*int(i==j))*x[j]for i in range(4)for j in range(4))for x in V]
 for d in range(6,30):
  S=[sqrtinterval(x,d)for x in q2]
  if all(sum(a[i]*S[i][0 if a[i]>0 else 1]for i in range(7))>0 for a in C):break
 else:continue
 break
else:raise AssertionError('no positive definite interpolation')
# Direct exact cap witnesses at rational approximation of this actual sphere metric; same full wall chamber as target riZ.
T=cap_witnesses(V,s1);found=False
for k0 in range(d,50):
 S=[sqrtinterval(x,k0)for x in q2];mid=[(a+b)/2 for a,b in S];W=cap_witnesses(V,mid)
 assert set(W)==set(T)
 ok=True;n=0
 for t,a in W.items():
  for i,v in enumerate(V):
   h=dot(a,v);sg=1 if t>>i&1 else -1
   if sg==1:good=h>0 and h*h>q2[i]
   else:good=h<=0 or h*h<q2[i]
   if not good:ok=False;break
   n+=1
  if not ok:break
 if ok:found=True;break
assert found
print(json.dumps(dict(MATCH=True,galeRank3=True,localLabels=7,rank4Checks=35,galeRank3Checks=35,targetConeRepresentations=R,rankOneChamberImpossible=True,interiorZ=True,generators=len(GG),trueSPD=True,rank2Interpolation='9997/10000',epsilonExponent=k,sqrtPrecision=k0,wallSigns=len(C),actualCaps=len(W),actualStrictSphereScores=n)))
