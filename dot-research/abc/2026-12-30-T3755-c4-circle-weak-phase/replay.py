from fractions import Fraction as Q
from itertools import combinations
import random
def unit(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def dot(p,q):return sum(a*b for a,b in zip(p,q))
def sub(p,q):return tuple(a-b for a,b in zip(p,q))
def cross(p,q):return p[0]*q[1]-p[1]*q[0]
# Actual 4-cross ellipses excluding origin for s=(kap²+1)/(kap²-1) ->3 from below.
for s in (Q(29999,10000),Q(5,2),Q(2),Q(11,10),Q(10001,10000)):
 M=10
 while True:
  t1=Q(1,M);t2=Q(2,M);c1=unit(t1)[0];c2=unit(t2)[0]
  u=c1+c2;C=1+2*c1*c2;W=u*u/(s+1)
  denom=s+W-C
  if C>s and denom>0:break
  M*=2
 q=1/denom;S1=q*(s+1);S2=q*(s-1);cx=u/(s+1)
 def F(p):return S1*(p[0]-cx)**2+S2*p[1]**2-1
 assert S1>S2>0 and S1/S2==(s+1)/(s-1)
 assert F((Q(0),Q(0)))==q*W-1>0
 for t in (-t2,-t1,t1,t2):
  p=unit(t);assert F(p)==0
  # proper root in theta: -2q sin(theta)*(2cos(theta)-c1-c2) != 0
  assert -2*q*p[1]*(2*p[0]-c1-c2)!=0
 for t in (Q(0),Q(3,2*M),Q(3,M),Q(-3,2*M)):
  p=unit(t)
  assert F(p)==2*q*(p[0]-c1)*(p[0]-c2)
 assert F(unit(Q(0)))>0 and F(unit(Q(3,2*M)))<0 and F(unit(Q(3,M)))>0
 print("s",s,"kap²",S1/S2,"M",M,"strict outside center",F((Q(0),Q(0)))>0,"4 proper roots")
# Exact rational complete pair traces in genuinely congruent thin ellipses,
# and forbidden off-common-endpoint triple concurrence.
rng=random.Random(20261230)
def L(t,s):return (1-t*s,t+s,-1-t*s)
def det(A,B,C):
 return A[0]*(B[1]*C[2]-B[2]*C[1])-A[1]*(B[0]*C[2]-B[2]*C[0])+A[2]*(B[0]*C[1]-B[1]*C[0])
pairs=0;triples=0;scoretests=0
for n in (6,9,12,16):
 B=20*n**6
 tt=rng.sample(range(1,B+1),n)
 P=[unit(Q(t)) for t in tt]
 edge=list(combinations(range(n),2))
 lines={e:L(tt[e[0]],tt[e[1]]) for e in edge}
 H=B*B+B+1
 assert all(max(map(abs,v))<=H for v in lines.values())
 for e1,e2,e3 in combinations(edge,3):
  common=set(e1)&set(e2)&set(e3)
  d=det(lines[e1],lines[e2],lines[e3])
  if not common:
   assert d!=0;triples+=1
  else:assert d==0
 delta=Q(1,100*H**3);a=Q(2);b=delta
 for i,j in edge:
  p,q=P[i],P[j];v=sub(p,q);c=((p[0]+q[0])/2,(p[1]+q[1])/2);vv=dot(v,v);assert vv>0
  coeff=lines[i,j]
  for k,z in enumerate(P):
   res=coeff[0]*z[0]+coeff[1]*z[1]+coeff[2]
   assert res==Q(-2*(tt[k]-tt[i])*(tt[k]-tt[j]),1+tt[k]**2)
   d=sub(z,c);f=dot(v,d)**2/(a*a*vv)+cross(v,d)**2/(b*b*vv)
   assert f!=1 and (f<1)==(k in (i,j))
   if k not in (i,j):
    assert res*res>delta*delta*(coeff[0]**2+coeff[1]**2)
   scoretests+=1
  pairs+=1
 assert 9*H**3*delta<1
 # abstract relaxed cover allowing any point with <=2 edge labels
 assert min((n-m)+(m*(m-1)+3)//4 for m in range(n+1))==n-1
 print("n",n,"actual congruent pair ellipses",len(edge),"kappa",a/b,"weak exact n-1",n-1)
print("actual pair ellipses",pairs,"noncommon-endpoint determinant controls",triples,"strict stock score tests",scoretests)
print("PASS exact sqrt2 phase witnesses and congruent thin-chord weak matching")
