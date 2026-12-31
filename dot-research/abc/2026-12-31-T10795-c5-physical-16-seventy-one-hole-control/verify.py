
from fractions import Fraction as F
from itertools import combinations as C, permutations
import json
D=json.loads(r'''{"n":16,"den":10000000000,"t_num":[469557173,3092494097,8624235001,12440588434,52697577824,52839328189,-107456925262,-23495498532,-18315336175,-14455752748,-6126838572,-3040326128,-2757667638,-2724625809,-1744079161,-1220761909],"a_num":[-1102197433,1051920826,3445917854,2141805760,-17175673060,-4943723183,-2242694727,-1398420593,4843257244,17163363462,-1767432396,-11457076789,47893501954,-6484179091,-8838021238,-5554721119],"b_num":[2316416711,-144710242,-6748354056,-8728363146,12965447493,-10043237620,-11802689274,-9762624053,-10764316684,-10232491499,-1046016027,12423852372,17876533898,14453190539,7398591606,4744538817]}''')
n=D['n'];t=[F(x,D['den'])for x in D['t_num']];A=[F(x,D['den'])for x in D['a_num']];B=[F(x,D['den'])for x in D['b_num']]
U=[((1-z*z)/(1+z*z),2*z/(1+z*z))for z in t];h=F(1)
assert all(x*x+y*y==1 for x,y in U)
J4=list(C(range(n),4));J5=list(C(range(n),5));J3=list(C(range(n),3));J2=list(C(range(n),2))
def mask(J):return sum(1<<i for i in J)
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
def sign(a):return (a>0)-(a<0)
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
P4={J:pdet([Rpoly[i]for i in J])for J in J4}
P5={}
for J in J5:
 v=(F(0),)
 for k,i in enumerate(J):
  z=mul(P4[J[:k]+J[k+1:]],H[i])
  if k%2:z=tuple(-x for x in z)
  v=add(v,z)
 P5[J]=v
polys=list(P4.values())+list(P5.values())
assert all(p[0]for p in polys)
rho=min([F(1)]+[abs(p[0])/(2*sum(map(abs,p[1:])))for p in polys if any(p[1:])])
eps=F(1,100)
while eps>rho:eps/=10
assert all(peval(p,eps) and (peval(p,eps)>0)==(p[0]>0)for p in polys)
print('POLY',len(polys), 'eps',str(eps),flush=True)
def trace_families(d4,d5):
 # Exact signed affine-circuit trace feasibility over every mask. Mark each
 # forbidden sign pattern and all unconstrained extensions of its outside labels.
 good=bytearray(b'\x01')*(1<<n);ALL=(1<<n)-1
 for J in J5:
  lm=[(-1)**k*sign(d4[J[:k]+J[k+1:]])for k in range(5)]
  pos=mask(i for i,s in zip(J,lm)if s>0);q=mask(J)
  v=pos if d5[J]>0 else q^pos;s=ALL^q
  # d5=sum alternating cofactor times height, exact orientation.
  while True:
   good[s|v]=0
   if not s:break
   s=(s-1)&(ALL^q)
 Cset={i for i,x in enumerate(good)if x}
 # Independent arrangement vertex enumeration via determinant residual signs.
 V={}
 for J in J4:
  base=0;sg=sign(d4[J])
  for i in range(n):
   if i in J:continue
   Q=tuple(sorted(J+(i,)));d=sign(d5[Q])*(-1 if sum(j>i for j in J)%2 else 1)
   if d*sg<0:base|=1<<i
  for k in range(5):
   for S in C(J,k):
    t=base|mask(S)
    if t not in V:V[t]=(J,S)
 assert set(V)==Cset
 return V
d40={J:p[0]for J,p in P4.items()};d50={J:p[0]for J,p in P5.items()}
d4={J:peval(p,eps)for J,p in P4.items()};d5={J:peval(p,eps)for J,p in P5.items()}
V0=trace_families(d40,d50);V=trace_families(d4,d5);assert set(V)==set(V0)
T=[m for m in V if m.bit_count()==3]
S5=[mask(J)for J in J5 if not any(mask(J)&t==t for t in T)]
print('TRACE',len(V),sum(m.bit_count()==2 for m in V),len(T),'safe5',len(S5),flush=True)
R=[tuple(peval(p,eps)for p in row)for row in Rpoly];Z=[peval(p,eps)for p in H]
P=[(h*r[1],h*r[2],h*h*eps*r[3])for r in R]
# Independently verify each physical base determinant and corresponding lifted
# determinant by exact Laplace expansion of squared-norm column.
PD4={J:det([(1,*P[i])for i in J])for J in J4};assert all(PD4.values())
PN=[sum(x*x for x in p)for p in P]
assert all(sum((-1)**k*PD4[J[:k]+J[k+1:]]*PN[i]for k,i in enumerate(J))for J in J5)
balls=[]
for m,(J,S)in sorted(V.items()):
 if m.bit_count()not in (2,3):continue
 W=[R[i]for i in J];v=solve(W,[-Z[i]for i in J]);pw=[Z[i]+dot(v,R[i])for i in range(n)]
 assert all(not pw[i]if i in J else pw[i]for i in range(n))
 dv=solve(W,[-1 if i in S else 1 for i in J]);dp=[dot(dv,r)for r in R]
 delta=min([F(1)]+[abs(pw[i])/(2*abs(dp[i]))for i in range(n)if i not in J and dp[i]])
 vv=[v[i]+delta*dv[i]for i in range(4)]
 den=10**5
 while True:
  v2=[F(round(z*den),den)for z in vv]
  pp=[Z[i]+dot(v2,R[i])for i in range(n)]
  if all(z and ((z<0)==bool(m>>i&1))for i,z in enumerate(pp)):break
  den*=10
 gamma,lx,ly,t=v2;c=(-h*eps*lx/2,-h*eps*ly/2,-t/2);r2=dot(c,c)+h*h*(1-eps*gamma);assert r2>0
 pp=[sum((p[k]-c[k])**2 for k in range(3))-r2 for p in P]
 assert all(z and ((z<0)==bool(m>>i&1))for i,z in enumerate(pp))
 balls.append(dict(mask=m,labels=[i for i in range(n)if m>>i&1],center=list(map(str,c)),radius_squared=str(r2),affine=list(map(str,v2))))
cover=[[mask(J),next(t for t in sorted(T)if mask(J)&t==t)]for J in J5 if mask(J)not in set(S5)]
assert len(cover)+len(S5)==len(J5)
print('SUMMARY',len(polys),len(V),len(T),len(S5),len(balls),len(cover),flush=True)
print('PART1',json.dumps(dict(input=D,rho=str(rho),epsilon=str(eps),h=str(h),polynomials=len(polys),all_traces=sorted(V),triples=sorted(T),safe5=S5),separators=(',',':')))
print('PART2',json.dumps(dict(P=[[str(x)for x in p]for p in P],balls=balls),separators=(',',':')))
print('PART3',json.dumps(cover,separators=(',',':')))
