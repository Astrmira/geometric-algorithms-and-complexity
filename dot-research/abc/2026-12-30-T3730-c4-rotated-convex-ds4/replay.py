from fractions import Fraction as Q
from itertools import product,combinations
import random
rng=random.Random(161803)
def unit(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def dot(u,v):return sum(x*y for x,y in zip(u,v))
def cross(u,v):return u[0]*v[1]-u[1]*v[0]
def sub(u,v):return tuple(x-y for x,y in zip(u,v))
def plus(u,v):return tuple(x+y for x,y in zip(u,v))
def mul(a,v):return tuple(a*x for x in v)
def f(E,p):
 c,v,a,b=E;d=sub(p,c);vv=dot(v,v)
 return dot(d,v)**2/(a*a*vv)+cross(v,d)**2/(b*b*vv)-1
def comp(s):
 ans=[]
 for x in s:
  if not ans or ans[-1]!=x:ans.append(x)
 return ans
pairs=0;four=0;joints=0;word_controls=0;flat_bank=0;all_scores=0
for bank in range(15):
 if bank%3!=2:
  # actual rational circle coordinates, rotating start/order retained.
  uu=[unit(Q(i,6)) for i in range(-12,13)]
  if bank%3==1:
   pts=[mul(1+Q(rng.randint(-1,1),10**7),u) for u in uu]
   assert all(dot(u,p)>dot(u,q) for i,(u,p) in enumerate(zip(uu,pts)) for j,q in enumerate(pts) if i!=j)
  else:pts=uu
 else:
  pts=[(Q(x,4),Q(-1)) for x in range(-4,5)]+[(Q(1),Q(y,4)) for y in range(-3,5)]+[(Q(x,4),Q(1)) for x in range(3,-5,-1)]+[(Q(-1),Q(y,4)) for y in range(3,-4,-1)]
  assert len(set(pts))==len(pts);flat_bank+=1
 E=[]
 for j in range(80):
  cc=(Q(rng.randint(-40,40),40),Q(rng.randint(-40,40),40))
  vv=(Q(rng.randint(-8,8)),Q(rng.randint(-8,8)))
  if dot(vv,vv)==0:vv=(Q(1),Q(0))
  aa=Q(rng.randint(15,90),30)
  bb=aa/Q(rng.choice([1,2,5,10,30]))
  e=(cc,vv,aa,bb)
  # shift tiny if any exact boundary tie; keep actual elliptic axes
  while any(f(e,p)==0 for p in pts):
   cc=(cc[0]+Q(1,1000003),cc[1]+Q(3,1000003));e=(cc,vv,aa,bb)
  E.append(e)
 M=[[f(e,p)<0 for p in pts] for e in E];all_scores+=len(E)*len(pts)
 for i,j in combinations(range(len(E)),2):
  seq=[(a,0 if xi else 1) for a,(xi,xj) in enumerate(zip(M[i],M[j])) if xi!=xj]
  if not seq:continue
  n=len(seq);changes=sum(seq[l][1]!=seq[(l+1)%n][1] for l in range(n))
  assert changes<=4; pairs+=1
  if changes==4:
   four+=1
   start=next(l for l in range(n) if seq[l][1]!=seq[(l-1)%n][1])
   ss=[seq[(start+l)%n] for l in range(n)]
   reps=[ss[0]]
   for x in ss[1:]:
    if x[1]!=reps[-1][1]:reps.append(x)
   assert len(reps)==4
   pp=[pts[a] for a,z in reps];ee=E[i] if reps[0][1]==0 else E[j];ff=E[j] if reps[0][1]==0 else E[i]
   p1,p2,p3,p4=pp;v=sub(p3,p1);w=sub(p4,p2)
   den=cross(v,w);assert den
   t=cross(sub(p2,p1),w)/den;s=cross(sub(p2,p1),v)/den
   assert 0<t<1 and 0<s<1
   z=plus(p1,mul(t,v));assert z==plus(p2,mul(s,w))
   assert f(ee,z)<0 and f(ff,z)<0
   joints+=1
 # singleton words on genuinely distinct shallow patterns after sampling
 for depth in (1,2,3,4,5):
  reps=[];seen=set()
  for i in range(len(pts)):
   S=tuple(j for j in range(len(E)) if M[j][i])
   if len(S)==depth and S not in seen:reps.append((i,S));seen.add(S)
  for trial in range(10):
   keep={i for i in range(len(E)) if rng.randrange(2)}
   word=comp([next(iter(set(S)&keep)) for _,S in reps if len(set(S)&keep)==1])
   for i,j in combinations(set(word),2):
    assert len(comp([w for w in word if w in (i,j)]))<=5
   word_controls+=1
 print("bank",bank,"sites",len(pts),"ellipses",len(E),"cumulative four cyclic transitions",four)
print("actual strict ellipse scores",all_scores,"nontrivial pair tables",pairs,"four-transition pairs and strict common chord roots",joints,"flat-edge banks",flat_bank,"singleton DS4 word controls",word_controls)
print("PASS exact cyclic exclusivity and strict common chord intersection")
