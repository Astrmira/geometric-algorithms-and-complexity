from fractions import Fraction as F
from itertools import combinations
from random import Random
rng=Random(5921)

def unit(t):t=F(t);d=1+t*t;return ((1-t*t)/d,2*t/d)
def rot(p,u):return (u[0]*p[0]-u[1]*p[1],u[1]*p[0]+u[0]*p[1])
def inv(p,u):return rot(p,(u[0],-u[1]))
def mul(p,k):return (p[0]*k,p[1]*k)
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def hull(P):
 P=sorted(set(P));assert len(P)>=3
 def chain(A):
  H=[]
  for p in A:
   while len(H)>1 and cross(sub(H[-1],H[-2]),sub(p,H[-1]))<=0:H.pop()
   H.append(p)
  return H
 return tuple(chain(P)[:-1]+chain(P[::-1])[:-1])
def inside(H,p,strict):
 z=[cross(sub(b,a),sub(p,a)) for a,b in zip(H,H[1:]+H[:1])];return all(x>0 if strict else x>=0 for x in z)
def minimum_net(requests,n):
 E=range(n)
 for k in range(n+1):
  for S in combinations(E,k):
   if all(set(S)&q for q in requests):return k
 raise AssertionError()

def encode(M,tag):
 m=len(M);q=len(M[0]);assert all(len(r)==q and all(x in (0,1) for x in r) for r in M)
 # Rational unit directions directly: the literal relative directions are checked distinct.
 D=10**8*(m+1)*q;P=[unit(F(i,D)) for i in range(1,m+1)];R=[unit(F((m+1)*j,D)) for j in range(1,q+1)];Z={(i,j):inv(P[i],R[j]) for i in range(m) for j in range(q)};assert len(set(Z.values()))==m*q
 # Actual rotation angles ≤ 2 tan(angle/2) ≤ 2e−8 radians.
 assert all(F(2*(m+1)*j,D)<=F(2,10**8) for j in range(1,q+1));assert all(dot(u,u)==1 for u in P+R+list(Z.values()))
 G=set(unit(F(i,16)) for i in range(-16,17));G|={mul(g,-1) for g in G}
 for j in range(20):
  t=unit(F(j,1000003));G1={rot(g,t) for g in G}
  if not(G1&set(Z.values())):break
 else:raise AssertionError('guard coincidence')
 GH=hull(G1);assert inside(GH,(F(0),F(0)),True)
 for a,b in zip(GH,GH[1:]+GH[:1]):
  d=sub(b,a);x=cross(d,mul(a,-1));assert x>0 and x*x>F(99,100)**2*dot(d,d)
 V=sorted(G1|set(Z.values()));assert len(V)==len(G1)+m*q
 mu=min(1-dot(a,b) for a,b in combinations(V,2));assert mu>0;eps=min(F(1,1000),mu/8);assert eps>0
 W=list(G1)+[mul(Z[i,j],1+(eps if M[i][j] else -eps)) for i in range(m) for j in range(q)];H=hull(W);assert len(H)==len(W)
 assert all(dot(p,p)<=(1+eps)**2 for p in H)
 # Independent exact strict angular exposure and geometric polygon membership.
 checks=0;power=0;I=[[0]*q for i in range(m)]
 for i in range(m):
  for j in range(q):
   u=Z[i,j];r=1+(eps if M[i][j] else -eps);s=[dot(p,u) for p in H];assert max(s)==r and s.count(r)==1;checks+=len(H)
   a=inside(H,u,True);assert a==bool(M[i][j]);assert inside(H,u,False)==bool(M[i][j]);I[i][j]=int(a)
   Krot=tuple(rot(p,R[j]) for p in H);assert inside(Krot,P[i],True)==bool(M[i][j]) and inside(Krot,P[i],False)==bool(M[i][j]);power+=len(H)*4
 print(tag,'same actual polygon',len(H),'strict exposed vertices','points',m,'rotations',q,'incidence bits',m*q,'support comparisons',checks,'polygon edge signs',power,'max angle <=2e-8 rad','inradius >.99 outer<=1.001','PASS',flush=True)
 return I,checks,power

# One fixed shape realizing a primal and a dual half-subset table simultaneously.
m=6;k=3;Q=list(map(set,combinations(range(m),k)));n=5;l=3;P=list(map(set,combinations(range(n),l)));a=m+len(P);b=len(Q)+n
M=[[0]*b for i in range(a)]
for j,S in enumerate(Q):
 for i in S:M[i][j]=1
for i,S in enumerate(P):
 for j in S:M[m+i][len(Q)+j]=1
I,c,p=encode(M,'combined primal+dual');primal=[{i for i in range(m) if I[i][j]} for j in range(len(Q))];dual=[{j for j in range(n) if I[m+i][len(Q)+j]} for i in range(len(P))]
assert minimum_net(primal,m)==m-k+1==4 and minimum_net(dual,n)==n-l+1==3
print('exact strong net minima on one common-center rotating polygon: primal 4/6 at epsilon=1/2, dual 3/5 at epsilon=1/2 PASS',flush=True)
# Full Boolean finite trace table: all 16 traces on 4 points, same body rotates only.
M=[[int(j>>i&1) for j in range(16)] for i in range(4)];I,c0,p0=encode(M,'full Boolean');assert len({tuple(row[j] for row in I) for j in range(16)})==16
# Arbitrary non-structured matrix, independent of half-subset symmetry.
M=[[rng.randrange(2) for j in range(7)] for i in range(5)];I,c1,p1=encode(M,'arbitrary incidence')
print('TOTAL exact radial support comparisons',c+c0+c1,'physical polygon half-plane signs',p+p0+p1,'all strict prescribed incidences PASS')
