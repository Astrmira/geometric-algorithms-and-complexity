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
from math import tan,pi
from fractions import Fraction as F
import random
def sgn(x):return (x>0)-(x<0)
def sign1(A,u,r):
 # Exact sign of A sqrt(u)+r. u>=0.
 if not A or not u:return sgn(r)
 if not r:return sgn(A)
 if sgn(A)==sgn(r):return sgn(r)
 z=sgn(r*r-A*A*u)
 return sgn(r)*z
def sign2(A,u,B,v,r):
 # Exact sign of A sqrt(u)+B sqrt(v)+r.
 sx=sign1(A,u,r);sy=sgn(B) if v else 0
 if not sx:return sy
 if not sy or sx==sy:return sx
 # Compare X²-Y², where X=r+A sqrt(u), Y=B sqrt(v).
 dif=sign1(2*r*A,u,r*r+A*A*u-B*B*v)
 return sx*dif
def makecircle(n):
 U=[]
 for i in range(n):
  if 2*i==n:u=(F(-1),F(0))
  else:
   t=F(round(10**7*tan(pi*i/n)),10**7);u=((1-t*t)/(1+t*t),2*t/(1+t*t))
  assert dot(u,u)==1;U.append(u)
 for a,b in zip(U,U[1:]+U[:1]):
  assert a[0]*b[1]-a[1]*b[0]>0
 return U
def rank_empty(per):
 n=len(per);M=0
 for k in range(1,n+1):
  for i in range(n):
   s=sorted(per[(i+j)%n] for j in range(k));r=max(b-a-1 for a,b in zip(s,s[1:]+[s[0]+n]))
   M=max(M,k*r);C['rank_rectangle_controls']+=1
 return M
def contiguous(B):return sum(a!=b for a,b in zip(B,B[1:]+B[:1]))<=2
def turn(a,b):return a[0]*b[1]-a[1]*b[0]
def half(a):return int(a[1]<0 or (a[1]==0 and a[0]<0))
def cmp(a,b):
 A=half(a);B=half(b)
 if A!=B:return A-B
 d=turn(a,b);return -1 if d>0 else 1 if d<0 else 0
def cmul(a,b):return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def rel(a,b,sgn):return (dot(a,b),sgn*turn(a,b))
def quarter(U,i,j,sgn):
 t=rel(U[i],U[j],sgn);assert t!=(1,0)
 S=0
 for k,v in enumerate(U):
  q=rel(U[i],v,sgn)
  if q[0]<=0 or q[1]<=0:continue
  qq=cmul(q,q);p=cmul(qq,qq)
  if cmp(p,t)<0:S|=1<<k
 assert not(S>>i&1) and not(S>>j&1)
 C['literal_pair_quarter_arcs']+=1
 return S
def qmask(U,i,j):return [quarter(U,a,b,s) for a,b in ((i,j),(j,i)) for s in (-1,1)]
def audit(n,seed):
 U=makecircle(n);W=makecircle(n)
 R=random.Random(seed);per=list(range(n));R.shuffle(per)
 P=[tuple(F(3,5)*x for x in U[i])+tuple(F(4,5)*y for y in W[per[i]]) for i in range(n)]
 assert all(dot(p,p)==1 for p in P) and len(set(P))==n
 C['exact_sphere_vertices']+=n
 H=[introw((F(1),)+p) for p in P]
 if not any(det([H[i] for i in f]) for f in combinations(range(n),5)):
  print('degenerate',n,seed,per,flush=True);C['degenerate_banks_skipped']+=1;return
 mr=rank_empty(per);cnt=0
 candidate=set();VV=[W[per[i]] for i in range(n)]
 for i,j in combinations(range(n),2):
  A=qmask(U,i,j);B=qmask(VV,i,j)
  C['literal_pair_candidate_graph_tests']+=1
  if any(a&b==0 for a in A for b in B):candidate.add((i,j))
 C['literal_quarter_candidate_edges']+=len(candidate)
 for f in combinations(range(n),4):
  N=norm([H[i] for i in f])
  if not any(N):continue
  v=[dot(N,h) for h in H];C['literal_facet_support_comparisons']+=n
  if min(v)<0<max(v):continue
  if max(v)>0:N=tuple(-x for x in N);v=[-x for x in v]
  if sum(x==0 for x in v)!=4:
   C['nonsimplicial_support_quadruples']+=1;continue
  h=-N[0]
  aa=F(9,25)*(N[1]*N[1]+N[2]*N[2]);bb=F(16,25)*(N[3]*N[3]+N[4]*N[4])
  assert aa>0 and bb>0 and sign2(1,aa,1,bb,-h)>0
  first=[];second=[]
  for i,p in enumerate(P):
   x=dot(N[1:3],p[:2]);y=dot(N[3:],p[2:])
   # Exact inequalities for the 1/4-deficit inner arc rectangle.
   a=sign2(3,aa,-1,bb,h-4*x)<0
   b=sign2(-1,aa,3,bb,h-4*y)<0
   assert not(a and b)
   first.append(a);second.append(b);C['literal_empty_inner_rectangle_controls']+=1
   # Verify exact cap score inequality using the actual support.
   assert x+y<=h and (x+y==h)==(i in f);C['exact_actual_cap_boundary_signs']+=1
  assert contiguous(first)
  PP=[None]*n
  for i,v in enumerate(per):PP[v]=second[i]
  assert contiguous(PP)
  assert sum(first)*sum(second)<=mr;C['exact_empty_rank_arc_controls']+=1
  for i,j in combinations(f,2):
   assert (i,j) in candidate;C['exact_facet_pair_empty_rectangle_certificates']+=1
   du=dot(tuple(a-b for a,b in zip(U[i],U[j])),tuple(a-b for a,b in zip(U[i],U[j])))
   dv=dot(tuple(a-b for a,b in zip(W[per[i]],W[per[j]])),tuple(a-b for a,b in zip(W[per[i]],W[per[j]])))
   assert 0<du<=4 and 0<dv<=4
   # a*chord_u² <= 8s, b*chord_v² <= 8s, exact radical comparison.
   assert sign2(du-8,aa,-8,bb,8*h)<=0
   assert sign2(-8,aa,dv-8,bb,8*h)<=0
   C['exact_contact_pair_width_bounds']+=2
  cnt+=1;C['literal_strict_tetrahedral_caps']+=1
 assert cnt;C['actual_torus_banks']+=1
 print(n,seed,cnt,mr,flush=True)
for n in (9,12,15,18,21):
 for j in range(4):audit(n,72229+100*n+j)
print(json.dumps(C,separators=(',',':')),flush=True)
