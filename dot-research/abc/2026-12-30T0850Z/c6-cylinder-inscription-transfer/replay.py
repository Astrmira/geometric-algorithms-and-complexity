from fractions import Fraction as F
from itertools import combinations,product
from math import lcm
from collections import Counter
import json,random
C=Counter()
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(M):
 M=[list(r) for r in M];n=len(M);prev=1;sgn=1
 for k in range(n-1):
  p=next((i for i in range(k,n) if M[i][k]),None)
  if p is None:return 0
  if p!=k:M[p],M[k]=M[k],M[p];sgn=-sgn
  d=M[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    a=M[i][j]*d-M[i][k]*M[k][j];assert a%prev==0;M[i][j]=a//prev
   M[i][k]=0
  prev=d
 return sgn*M[-1][-1]
def introw_d(v):
 d=lcm(*(x.denominator for x in v));return tuple(int(x*d) for x in v),d
def introw(v):return introw_d(v)[0]
def lift(P):return [introw((F(1),)+p+(dot(p,p),)) for p in P]
def norm(R):
 return tuple((-1)**j*det([r[:j]+r[j+1:] for r in R]) for j in range(len(R[0])))
def support(H,S):
 A=norm([H[i] for i in S])
 assert A[-1]
 if A[-1]<0:A=tuple(-x for x in A)
 s=set(S);vals=[dot(A,h) for h in H]
 assert all((v==0 if i in s else v>0) for i,v in enumerate(vals))
 return A
def givens(rows,i,j,t):
 c=(1-t*t)/(1+t*t);s=2*t/(1+t*t)
 for r in rows:
  a,b=r[i],r[j];r[i]=c*a-s*b;r[j]=s*a+c*b
def frames(d,n):
 basis=lambda:[[F(int(i==j)) for j in range(d)] for i in range(2)]
 yield basis()
 for z in range(5):
  r=basis();R=random.Random(4112+z+100*d)
  for _ in range(5):
   i,j=R.sample(range(d),2);givens(r,i,j,F(R.randrange(-9,10),11))
  yield r
 for t in [1-F(3,n*n),1-F(1,4*n*n),F(1)]:
  r=basis();givens(r,0,2,t)
  if d==4:givens(r,1,3,1-F(2,n*n))
  yield r
def project_controls(H,slopes,d,n):
 for R in frames(d,n):
  assert dot(R[0],R[0])==dot(R[1],R[1])==1 and dot(R[0],R[1])==0
  a,b=R[0][:2];c,d0=R[1][:2];eps=F(1,n*n)
  t1=a*a+c*c-eps*eps;t2=b*b+d0*d0-eps*eps;t3=a*b+c*d0
  if min(t1,t2)<0 or t1*t2<t3*t3:
   C['excluded_near_singular_frames']+=1;continue
  det0=a*d0-b*c
  assert det0
  B=[[ (d0*x-b*y)/det0 for x,y in zip(*R)], [(-c*x+a*y)/det0 for x,y in zip(*R)]]
  assert B[0][:2]==[1,0] and B[1][:2]==[0,1]
  if abs(det0)<F(12,n*n):C['verified_near_threshold_frames']+=1
  for i,u in enumerate(slopes):
   normal=introw(tuple(u[0]*x+u[1]*y for x,y in zip(*B)))
   hi=H[i];vi=dot(normal,hi[1:])
   for j,hj in enumerate(H):
    if i==j:continue
    assert dot(normal,hj[1:])*hi[0]-vi*hj[0]<0
    C['actual_projection_strict_supports']+=1
  C['well_conditioned_rational_frames']+=1
def facet_inventory(H):
 fs=set()
 for f in combinations(range(len(H)),4):
  A=norm([H[i] for i in f])
  if not any(A):continue
  v=[dot(A,h) for h in H];C['literal_inventory_comparisons']+=len(H)
  if min(v)<0 and max(v)>0:continue
  assert sum(x==0 for x in v)==4
  fs.add(f)
 return fs
def makebank(n,seed):
 R=random.Random(seed);x=sorted(R.sample(range(-5*n,5*n),n))
 while True:
  P=[(F(a),F(a*a),F(R.randrange(-100,101)),F(R.randrange(-100,101))) for a in x]
  H=[introw((F(1),)+p) for p in P]
  if all(det([H[i] for i in S]) for S in combinations(range(n),5)):break
  C['generic_bank_retries']+=1
 C['old_five_row_nonzero_controls']+=len(list(combinations(range(n),5)))
 old=facet_inventory(H);assert old
 cylinder=[]
 for xx,xx2,a,b in P:
  den=1+xx2;u=(2*xx/den,(xx2-1)/den);z=(a/den,b/den)
  assert dot(u,u)==1;cylinder.append((u,z));C['rational_cylinder_unit_circle_points']+=1
 CH=[introw((F(1),)+u+z) for u,z in cylinder]
 assert facet_inventory(CH)==old;C['projective_facet_inventory_matches']+=1
 # Choose an actual rational t by independently controlling all circle margins,
 # transverse size and literal transformed strict facet signs.
 m=min(1-dot(a[0],b[0]) for a,b in combinations(cylinder,2))
 eps=F(1,n*n);t=F(1,2**14)
 for retry in range(100):
  U=[]
  for u,z in cylinder:
   r=t*t*dot(z,z);v=tuple((1-r)*a/(1+r) for a in u)+tuple(2*t*b/(1+r) for b in z)
   assert dot(v,v)==1;U.append(v)
  if any(dot(v[2:],v[2:])>(eps*m/16)**2 for v in U):
   t/=4;continue
  if any(dot(u,tuple(a-b for a,b in zip(U[i][:2],U[j][:2])))<m/2 for i,(u,z) in enumerate(cylinder) for j in range(n) if i!=j):
   t/=4;continue
  UH=[introw((F(1),)+v) for v in U]
  fine=True
  for f in old:
   A=norm([UH[i] for i in f]);v=[dot(A,h) for h in UH]
   if not any(A) or sum(x==0 for x in v)!=4 or (min(v)<0<max(v)):
    fine=False;break
  if fine:break
  t/=4
 else:raise AssertionError('t')
 C['t_retries']+=retry;C['exact_unit_sphere_points']+=n;C['exact_thickness_controls']+=n
 C['exact_circle_margin_controls']+=n*(n-1)
 new=facet_inventory(UH);assert old==new
 C['complete_inventory_equality_controls']+=1;C['strict_inscribed_facets']+=len(new)
 cnt=Counter(r for f in new for r in combinations(f,3));assert min(cnt.values())==max(cnt.values())==2
 C['exact_closed_ridge_counts']+=len(cnt)
 project_controls(UH,[u for u,z in cylinder],4,n)
 C['banks']+=1
 print('verified',n,seed,len(new),'t',t,flush=True)
for n in range(5,14):
 for seed in range(4):makebank(n,42229+100*n+seed)
print(json.dumps(C,separators=(',',':')),flush=True)
