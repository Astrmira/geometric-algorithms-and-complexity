from fractions import Fraction as F
from itertools import combinations
from collections import Counter
import random,json,math
C=Counter()
DATA={"denominator":10000000,"centers_radius_halfangle":[4578060,3575307,21659146,-4285656,9507281,12578951],"A_halfangles":[-3348380,-2442199,2844256,9964268,36993743,-37696593,-11305242],"B_halfangles":[7572121,22466295,-171243297,-36028257,-9921977,-2798461,2544991],"ball_center_denominator":100000000,"ball_centers":[[0,0,236517950,-326470692,-17788162],[0,1,153019892,-167901955,102216189],[0,2,103849317,-74523543,-72613138],[0,3,168996034,-218174362,-149836105],[0,4,216487793,-309312710,-165741508],[0,5,256810263,-406630128,-162421493],[0,6,273678841,-443731158,-123613662],[1,0,218302278,-47444359,-44714653],[1,1,190682522,29083411,-6093567],[1,2,147798792,31057297,-26271012],[1,3,209588654,-52659953,-64321635],[1,4,216580019,-54430359,-62123670],[1,5,220283150,-60283642,-60174491],[1,6,221480099,-61344982,-56211820],[2,0,240253927,151022217,132821321],[2,1,123015617,82479125,173808571],[2,2,79786339,56326045,-27366382],[2,3,133213501,139188041,-108732877],[2,4,216360339,214869020,-106083921],[2,5,309894314,278748448,-35876768],[2,6,342909442,288483184,73854016],[3,0,103457821,244395030,755962262],[3,1,44643341,122551772,533518775],[3,2,45433237,62264795,-54794879],[3,3,50058632,176478103,-196801883],[3,4,0,378225441,-464614240],[3,5,511570496,973865971,-239529281],[3,6,3016756419,5451698797,4708425386],[4,0,-284060936,87329832,2423631803],[4,1,-40336990,85966397,860853310],[4,2,26101687,47227424,-69048377],[4,3,-45712551,86208929,-251265078],[4,4,-3133634077,100730778,-6269201856],[5,0,-271867180,-340829448,2270911657],[5,1,-54189358,-13802378,804058169],[5,2,21332804,23634214,-73876643],[5,3,-70705543,-13724706,-283156059],[5,4,-3428132393,0,-6831994647],[6,0,308175112,-711046100,20659024],[6,1,38668778,-75565201,340370517],[6,2,43141305,-5558666,-55867086],[6,3,50058632,-473565321,-347259715],[6,4,0,-687347546,-711249766],[6,5,314352224,-725611386,-268452283],[6,6,354513151,-820308610,-167858422]],"forbidden_rectangle":[[4,5],[5,6]]}
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,s):return tuple(x*s for x in a)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def turn(a,b):return a[0]*b[1]-a[1]*b[0]
def unit(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def choose(a,b):
 if a is not None and b is not None:return (a+b)/2 if a<b else None
 if a is not None:return a+1
 if b is not None:return b-1
 return F(0)
def strict1(ineq):
 lo=hi=None
 for a,b in ineq:
  if not a:
   if b>=0:return None
  elif a>0:lo=max(lo,b/a) if lo is not None else b/a
  else:hi=min(hi,b/a) if hi is not None else b/a
 return choose(lo,hi)
def strict2(ineq):
 L=[];U=[];X=[]
 for a,b,c in ineq:
  if b>0:L.append((-a/b,c/b))
  elif b<0:U.append((-a/b,c/b))
  else:X.append((a,c))
 for l,lc in L:
  for u,uc in U:X.append((u-l,lc-uc))
 x=strict1(X)
 if x is None:return None
 lo=max([a*x+b for a,b in L],default=None);hi=min([a*x+b for a,b in U],default=None)
 y=choose(lo,hi);assert y is not None
 assert all(a*x+b*y>c for a,b,c in ineq)
 return x,y

def open_interval(ineq):
 lo=hi=None
 for a,b in ineq:
  if not a:
   if b>=0:return None
  elif a>0:lo=max(lo,b/a) if lo is not None else b/a
  else:hi=min(hi,b/a) if hi is not None else b/a
 if lo is not None and hi is not None and lo>=hi:return None
 return lo,hi
def interval(V,i,s):
 v=V[i];G=[sub(v,w) for j,w in enumerate(V) if j!=i]
 if not any(v):
  if s:return None
  pos=open_interval([(g[1],-g[0]) for g in G]) is not None
  neg=open_interval([(g[1],g[0]) for g in G]) is not None
  assert pos or neg;C['vertex_at_lift_intersection_cases']+=1
  return (-math.inf if neg else F(0),math.inf if pos else F(0))
 vv=dot(v,v);p=mul(v,F(s)/vv);d=(-v[1],v[0]);I=open_interval([(dot(g,d),-dot(g,p)) for g in G])
 if I is None:return None
 l,h=I
 if d[0]==0:return (p[0],p[0])
 if d[0]<0:l,h=h,l
 return (-math.inf if l is None else p[0]+d[0]*l,math.inf if h is None else p[0]+d[0]*h)
def build(a,sa,b,sb,r,tt,U,V):
 cc,ss=unit(tt);assert ss and a!=b and r>0
 P=[(a+x,sa+y,F(0)) for x,y in U]+[(b+r*x,(sb+r*y)*cc,(sb+r*y)*ss) for x,y in V]
 assert len(set(P))==14
 x0=(r*r-b*b-sb*sb-1+a*a+sa*sa)/(2*(a-b))
 A=[(a-x0+x,sa+y) for x,y in U];B=[(b-x0+r*x,sb+r*y) for x,y in V]
 # Verify the common lifted plane intersection using actual fourth coordinate.
 ha=2*a*x0+1-a*a-sa*sa;hb=2*b*x0+r*r-b*b-sb*sb
 assert ha==hb;C['exact_lift_intersection_identities']+=1
 inside=[]
 for vv,uu in ((A,U),(B,V)):
  q=[dot(add(u,w),vv[i]) for i,(u,w) in enumerate(zip(uu,uu[1:]+uu[:1]))]
  inside.append(min(q)>0)
 polar=[]
 for Q in (A,B):
  polar.append([[interval(Q,i,s) for s in (-1,0,1)] for i in range(7)])
 masks=[]
 for i in range(7):
  for j in range(7):
   ok=False
   for I,J in zip(polar[0][i],polar[1][j]):
    if I is not None and J is not None and (I[1]>J[0] if a<b else J[1]>I[0]):ok=True
   if ok:masks.append((i,j))
   C['polar_interval_pair_tests']+=1
 return P,masks,inside
def physical_pair(P,i,j):
 a=P[i];b=P[j+7];eq=mul(sub(b,a),2);rhs=dot(b,b)-dot(a,a);k=max(range(3),key=lambda k:abs(eq[k]))
 assert eq[k];rest=[l for l in range(3) if l!=k]
 I=[]
 for t,q in enumerate(P):
  if t in (i,j+7):continue
  v=mul(sub(a,q),2);w=dot(a,a)-dot(q,q)
  I.append((v[rest[0]]-v[k]*eq[rest[0]]/eq[k],v[rest[1]]-v[k]*eq[rest[1]]/eq[k],w-v[k]*rhs/eq[k]))
 xy=strict2(I)
 if xy is None:return False
 c=[F(0)]*3;c[rest[0]],c[rest[1]]=xy;c[k]=(rhs-eq[rest[0]]*xy[0]-eq[rest[1]]*xy[1])/eq[k]
 D=dot(sub(a,c),sub(a,c));assert D==dot(sub(b,c),sub(b,c))
 for t,q in enumerate(P):
  if t in (i,j+7):continue
  assert dot(sub(q,c),sub(q,c))>D;C['literal_empty_two_contact_sphere_signs']+=1
 return True
def verify_bank(a,sa,b,sb,r,tt,U,V):
 P,masks,inside=build(a,sa,b,sb,r,tt,U,V)
 C['interior_both_banks' if all(inside) else 'interior_neither_banks' if not any(inside) else 'interior_mixed_banks']+=1
 real=[]
 for i in range(7):
  for j in range(7):
   if physical_pair(P,i,j):real.append((i,j))
   C['independent_equal_distance_pair_tests']+=1
 assert masks==real
 C['exact_full_pair_table_matches']+=1
 return P,real,inside
D=DATA['denominator'];a,sa,b,sb,r,tt=[F(x,D) for x in DATA['centers_radius_halfangle']]
U=[[unit(F(x,D)) for x in DATA[g+'_halfangles']] for g in ('A','B')]
for Q in U:
 for i,u in enumerate(Q):
  v=Q[(i+1)%7];assert dot(u,u)==1 and dot(u,v)>F(1,2) and turn(u,v)>0
  C['witness_exact_angular_gaps']+=1
neg=[i for i,u in enumerate(U[0]) if max(u[0]+U[0][(i-1)%7][0],u[0]+U[0][(i+1)%7][0])<=0]
pos=[i for i,u in enumerate(U[1]) if min(u[0]+U[1][(i-1)%7][0],u[0]+U[1][(i+1)%7][0])>=0]
assert [neg,pos]==DATA['forbidden_rectangle'] and len(neg)==len(pos)==2 and a<b
P,masks,inside=verify_bank(a,sa,b,sb,r,tt,*U)
assert not any(inside) and len(masks)==45 and set(masks)=={(i,j) for i in range(7) for j in range(7)}-{(i,j) for i in neg for j in pos}
actual=[]
for i,j,*xyz in DATA['ball_centers']:
 c=[F(x,DATA['ball_center_denominator']) for x in xyz]
 dist=[dot(sub(p,c),sub(p,c)) for p in P]
 inn={i,j+7};hi=max(dist[t] for t in inn);lo=min(dist[t] for t in range(14) if t not in inn)
 assert lo-hi>F(3,100);rr=(hi+lo)/2
 for t in range(14):
  assert (dist[t]<rr)==(t in inn) and dist[t]!=rr;C['literal_witness_ball_power_signs']+=1
 actual.append((i,j))
assert actual==masks;C['witness_strict_actual_ball_pairs']=len(actual)
# Independent randomized controls, including lift intersection outside either polygon
# and one exact origin-at-vertex example. Physical equal-distance tests use no polar logic.
base=[unit(F(x,10000)) for x in [0,4816,12540,43813,-43813,-12540,-4816]]
R=random.Random(81229)
def rot(U,t):
 c,s=unit(t);return [(c*x-s*y,s*x+c*y) for x,y in U]
for z in range(50):
 a=F(R.randrange(-8,9),5);b=a+F(R.choice([-5,-3,-2,-1,1,2,3,5]),5)
 sa=F(R.randrange(-8,9),5);sb=F(R.randrange(-8,9),5)
 r=F(R.randrange(2,12),5);tt=F(R.randrange(1,10),6)
 A=rot(base,F(R.randrange(-20,21),11));B=rot(base,F(R.randrange(-20,21),11))
 verify_bank(a,sa,b,sb,r,tt,A,B)
# Exact lifted-plane intersection coincides with A's first (1,0) circle vertex, but no B vertex.
verify_bank(F(0),F(0),F(2),F(0),F(1),F(1),base,rot(base,F(1,11)))
assert C['vertex_at_lift_intersection_cases']>=1
print(json.dumps(C,separators=(',',':')),flush=True)
