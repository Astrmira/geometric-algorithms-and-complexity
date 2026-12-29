from fractions import Fraction as F
from itertools import combinations
from collections import Counter
from functools import cmp_to_key
import random,json
C=Counter()
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,s):return tuple(x*s for x in a)
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def turn(a,b):return a[0]*b[1]-a[1]*b[0]
def half(u):return int(u[1]<0 or (u[1]==0 and u[0]<0))
def cmp(a,b):
 h1,h2=half(a),half(b)
 if h1!=h2:return h1-h2
 d=turn(a,b)
 return -1 if d>0 else 1 if d<0 else 0
def matrix(R,mode):
 M=[[F(int(i==j)) for j in range(3)] for i in range(3)]
 for _ in range(4):
  i,j=(0,1) if mode==0 else R.sample(range(3),2)
  t=F(R.randrange(-20,21),19);c=(1-t*t)/(1+t*t);s=2*t/(1+t*t)
  for p in M:
   a,b=p[i],p[j];p[i]=c*a-s*b;p[j]=s*a+c*b
 assert all(dot(a,b)==int(i==j) for i,a in enumerate(M) for j,b in enumerate(M))
 return tuple(tuple(x) for x in M)
def circle(R,M,center,r,perturb):
 base=[0,4816,12540,43813,-43813,-12540,-4816]
 z=[F(a+(R.randrange(-20,21) if perturb else 0),10000) for a in base]
 U2=[((1-t*t)/(1+t*t),2*t/(1+t*t)) for t in z]
 ordered=sorted(U2,key=cmp_to_key(cmp));a=ordered.index(U2[0]);assert ordered[a:]+ordered[:a]==U2
 for i,u in enumerate(U2):
  v=U2[(i+1)%7]
  assert dot(u,u)==1 and turn(u,v)>0 and dot(u,v)>F(1,2)
  C['literal_gap_controls']+=1
 U=[add(mul(M[0],x),mul(M[1],y)) for x,y in U2]
 assert all(dot(u,M[2])==0 and dot(u,u)==1 for u in U)
 lab=list(range(7));R.shuffle(lab)
 P=[add(center,mul(u,r)) for u in U]
 for i,u in enumerate(U):
  assert all(dot(u,v)<1 for j,v in enumerate(U) if j!=i)
  for j in ((i-1)%7,(i+1)%7):
   v=add(u,U[j]);q=dot(v,u)
   assert q==dot(v,U[j]) and all(dot(v,w)<q for k,w in enumerate(U) if k not in (i,j))
   C['exact_neighbor_midpoint_controls']+=1
 return (U,lab,center,r,M[2],M[0],P)
def cert(g,l,sgn):
 U,lab,o,r,n,e,P=g
 w=mul(l,sgn);assert dot(w,n)==0 and any(w)
 out=[]
 for i,u in enumerate(U):
  a=add(u,U[(i-1)%7]);b=add(u,U[(i+1)%7])
  if min(dot(w,a),dot(w,b))<0:continue
  gg=sub(u,U[(i-1)%7]);hh=sub(u,U[(i+1)%7]);s=dot(gg,gg);t=dot(hh,hh);v=dot(gg,hh);D=s*t-v*v
  assert D>0
  aa=(dot(w,gg)*t-dot(w,hh)*v)/D;bb=(dot(w,hh)*s-dot(w,gg)*v)/D
  assert aa>=0 and bb>=0 and aa+bb>0
  assert add(mul(gg,aa),mul(hh,bb))==w
  # Same exact nonnegative coefficients rescaled by radius on actual site differences.
  assert add(mul(sub(P[i],P[(i-1)%7]),aa/r),mul(sub(P[i],P[(i+1)%7]),bb/r))==w
  C['literal_voronoi_dual_certificates']+=1
  out.append(lab[i])
 assert len(out)>=2
 C['rigid_sector_label_counts']+=len(out)
 return out
def mask(a,b,g,h):
 return sum(1<<(7*i+j) for i in range(7) for j in range(7) if (i,j,4*(i+j)%7)[g] in a and (i,j,4*(i+j)%7)[h] in b)
minimum=49
for k in range(240):
 R=random.Random(9122917+k)
 modes=[(0,0,0),(0,0,1),(0,1,1),(1,1,1)][k%4]
 G=[]
 for j in range(3):
  M=matrix(R,modes[j]);o=(F(0),)*3 if k%5==0 else tuple(F(R.randrange(-20,21),7) for _ in range(3))
  rr=F(j+1,2)
  G.append(circle(R,M,o,rr,k%3!=0))
 P=[p for g in G for p in g[-1]]
 assert len(set(P))==21
 masks=[]
 for a,b in combinations(range(3),2):
  A,B=G[a],G[b];l=cross(A[4],B[4])
  if not any(l):l=A[5];C['parallel_plane_pair_controls']+=1
  assert any(l) and dot(l,A[4])==dot(l,B[4])==0
  negA=cert(A,l,-1);posA=cert(A,l,1);negB=cert(B,l,-1);posB=cert(B,l,1)
  oa=dot(l,A[2]);ob=dot(l,B[2])
  if oa==ob:C['equal_circle_center_projection_controls']+=1
  if oa<=ob:S,T=negA[:2],posB[:2];assert oa<=ob
  else:S,T=posA[:2],negB[:2];assert ob<oa
  Rm=mask(S,T,a,b);assert Rm.bit_count()==4
  masks.append(Rm);C['literal_forbidden_pair_rectangles']+=1
 uni=(masks[0]|masks[1]|masks[2]).bit_count();assert uni>=6;minimum=min(minimum,uni)
 C['actual_circle_banks']+=1
C['minimum_observed_rectangle_union']=minimum
# Exact independent combinatorial oracle after cyclic label symmetries.
S=list(combinations(range(7),2))
AC=[mask(a,c,0,2) for a in S for c in S]
BC=[mask(b,c,1,2) for b in S for c in S]
mins=[]
for d in range(1,4):
 ab=mask((0,1),(0,d),0,1);best=12
 for ac in AC:
  for bc in BC:
   best=min(best,(ab|ac|bc).bit_count());C['normalized_rectangle_triples']+=1
 mins.append(best)
assert mins==[6,7,7]
print(json.dumps({'stats':C,'min_union_by_normalized_difference':mins},separators=(',',':')),flush=True)
