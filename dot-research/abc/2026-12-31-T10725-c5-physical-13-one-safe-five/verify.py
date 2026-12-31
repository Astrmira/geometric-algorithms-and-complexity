
from fractions import Fraction as F
from itertools import combinations as C, permutations
import json
DATA=json.loads(r'''{"n":13,"den":1000000000,"t_num":[10008965,332165343,885676829,1373968908,4007983092,7435176031,-92162211254,-2534534330,-1300771570,-617257184,-309270480,-287846546,-205586318],"a_num":[0,0,0,0,555809558,7250807,593972693,1125467599,2526343978,1058086997,238728574,1873081191,-64465648],"b_num":[378272288,-36547494,-1409312723,-1699895968,603198956,-1542730254,-2659298475,-1221640708,-1516291697,-64937320,1927331735,3651146763,1204185545]}''')
t=[F(x,DATA['den'])for x in DATA['t_num']]
A=[F(x,DATA['den'])for x in DATA['a_num']]
U=[((1-z*z)/(1+z*z),2*z/(1+z*z))for z in t]
B=[F(x,DATA['den'])for x in DATA['b_num']]
n=len(U);J4=list(C(range(n),4));J5=list(C(range(n),5));h=F(1)
def mask(T):return sum(1<<i for i in T)
def det(M):
 M=[list(map(F,row))for row in M];n=len(M);d=F(1)
 for i in range(n):
  j=next((j for j in range(i,n)if M[j][i]),None)
  if j is None:return F(0)
  if j!=i:M[i],M[j]=M[j],M[i];d=-d
  a=M[i][i];d*=a
  for j in range(i+1,n):
   v=M[j][i]/a
   for k in range(i+1,n):M[j][k]-=v*M[i][k]
 return d
def solve(M,v):
 d=det(M);assert d
 return [det([[v[i]if j==k else M[i][j]for j in range(len(M))]for i in range(len(M))])/d for k in range(len(M))]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def trim(p):
 p=list(p)
 while len(p)>1 and not p[-1]:p.pop()
 return tuple(p)
def add(a,b):return trim([(a[i]if i<len(a)else 0)+(b[i]if i<len(b)else 0)for i in range(max(len(a),len(b)))])
def mul(a,b):
 p=[F(0)]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):p[i+j]+=x*y
 return trim(p)
def pdet(M):
 z=(F(0),)
 for p in permutations(range(len(M))):
  v=(F(1),)
  for i in range(len(M)):v=mul(v,M[i][p[i]])
  if sum(p[i]>p[j]for i in range(len(M))for j in range(i+1,len(M)))%2:v=tuple(-x for x in v)
  z=add(z,v)
 return z
def peval(p,x):
 z=F(0)
 for v in p[::-1]:z=z*x+v
 return z
X=[(x,x*a/2)for (x,y),a in zip(U,A)];Y=[(y,y*a/2)for (x,y),a in zip(U,A)]
H=[(a,a*a/4+h*h*b*b)for a,b in zip(A,B)]
Rpoly=[[(F(1),),X[i],Y[i],(B[i],)]for i in range(n)]
polys=[pdet([Rpoly[i]for i in J])for J in J4]+[pdet([Rpoly[i]+[H[i]]for i in J])for J in J5]
assert all(p[0]for p in polys)
rho=min([F(1)]+[abs(p[0])/(2*sum(map(abs,p[1:])))for p in polys if any(p[1:])])
eps=F(1,100)
while eps>rho:eps/=10
assert all(peval(p,eps) and (peval(p,eps)>0)==(p[0]>0)for p in polys)
def traces(R,Z):
 forb=[]
 for J in J5:
  lam=[(-1)**k*det([R[i]for i in J if i!=J[k]])for k in range(5)];assert all(lam)
  d=sum(v*Z[i]for v,i in zip(lam,J));assert d
  pos=mask(i for i,l in zip(J,lam)if l>0);neg=mask(J)^pos
  forb.append((mask(J),pos if d>0 else neg))
 C={m for m in range(1<<n)if not any(m&j==v for j,v in forb)}
 V={}
 for J in J4:
  W=[R[i]for i in J];v=solve(W,[-Z[i]for i in J]);pw=[Z[i]+dot(v,R[i])for i in range(n)]
  assert all(not pw[i]if i in J else pw[i]for i in range(n))
  base=mask(i for i in range(n)if i not in J and pw[i]<0)
  for k in range(5):
   for T in Cc(J,k):
    m=base|mask(T)
    if m in V:continue
    dv=solve(W,[-1 if i in T else 1 for i in J]);dp=[dot(dv,r)for r in R]
    d=min([F(1)]+[abs(pw[i])/(2*abs(dp[i]))for i in range(n)if i not in J and dp[i]])
    vv=[v[i]+d*dv[i]for i in range(4)];pp=[Z[i]+dot(vv,R[i])for i in range(n)]
    assert all(x and ((x<0)==bool(m>>i&1))for i,x in enumerate(pp))
    V[m]=vv
 assert set(V)==C
 return V
Cc=C
R0=[(1,*u,b)for u,b in zip(U,B)]
V0=traces(R0,A)
R=[tuple(peval(p,eps)for p in row)for row in Rpoly];Z=[peval(p,eps)for p in H]
V=traces(R,Z);assert set(V)==set(V0)
T=[m for m in V if m.bit_count()==3]
S4=[mask(J)for J in J4 if not any(mask(J)&t==t for t in T)]
S5=[mask(J)for J in J5 if not any(mask(J)&t==t for t in T)];assert len(S5)==1
P=[(h*r[1],h*r[2],h*h*eps*r[3])for r in R]
assert all(det([(1,*p)for p in J])for J in C(P,4))
assert all(det([(1,*p,sum(x*x for x in p))for p in J])for J in C(P,5))
balls=[]
for m in sorted(V):
 if m.bit_count()not in (2,3):continue
 v=V[m];den=10**5
 while True:
  vv=[F(round(z*den),den)for z in v]
  pp=[Z[i]+dot(vv,R[i])for i in range(n)]
  if all(z and ((z<0)==bool(m>>i&1))for i,z in enumerate(pp)):break
  den*=10
 gamma,lx,ly,t=vv
 c=(-h*eps*lx/2,-h*eps*ly/2,-t/2)
 r2=dot(c,c)+h*h*(1-eps*gamma)
 assert r2>0
 pp=[sum((p[k]-c[k])**2 for k in range(3))-r2 for p in P]
 assert all(z and ((z<0)==bool(m>>i&1))for i,z in enumerate(pp))
 balls.append(dict(mask=m,labels=[i for i in range(n)if m>>i&1],center=list(map(str,c)),radius_squared=str(r2),affine=list(map(str,vv))))
cover=[[mask(J),next(t for t in sorted(T)if mask(J)&t==t)]for J in J5 if mask(J)not in S5]
out=dict(safe5=S5,cover_map=cover,P=[[str(x)for x in p]for p in P],input_data=DATA,b=[str(x)for x in B],rho=str(rho),epsilon=str(eps),h=str(h),polynomials=len(polys),all_traces=sorted(V),triples=sorted(T),safe4=S4,ball_count=len(balls),balls=balls)
print('SUMMARY',len(polys),len(V),sum(m.bit_count()==2 for m in V),len(T),len(S4),str(eps),len(balls),flush=True)
print('CERT',json.dumps(out,separators=(',',':')))
