from itertools import product
from random import Random
from fractions import Fraction as F
from functools import lru_cache

@lru_cache(None)
def dst(a,b):return sum((x-y)**2 for x,y in zip(a,b))
def net(P,s):
 Q=[]
 for x in P:
  if all(dst(x,y)>s*s for y in Q):Q.append(x)
 return Q
def exact_test(P,h,QX,eps):
 rho=(1+eps)/(1-eps)
 h=F(h);levels=[net(P,h)]
 while len(levels[-1])>1:levels.append(net(levels[-1],(2**len(levels))*h))
 groups={x:[] for x in levels[0]}
 for a in P:
  w=min(levels[0],key=lambda x:dst(x,a))
  assert dst(a,w)<=h*h;groups[w].append(a)
 count=0;t=0;ties=0
 for q in QX:
  v0=min(dst(x,q) for x in P)
  assert v0<=h*h
  W={x for x in P if dst(x,q)==v0}
  ties+=len(W)>1
  cur=set(levels[-1])
  for j in range(len(levels)-1,0,-1):
   s=2**j*h
   new=set()
   for x in cur:
    assert dst(x,q)<=4*rho*rho*s*s
    Z=[y for y in levels[j-1] if dst(y,x)<=((2*rho+1)*s)**2]
    m=min(dst(y,q) for y in Z)
    assert m<=s*s
    # Superset of every permitted noisy-score winner, including adversarial ties.
    new|={y for y in Z if dst(y,q)<=rho*rho*m}
    count+=len(Z)
   cur=new
  for x in cur:
   z={a for w in levels[0] if dst(w,x)<=((2*rho+2)*h)**2 for a in groups[w]}
   assert W<=z and dst(x,q)<=(2*rho*h)**2
   assert all(dst(q,a)<=((4*rho+3)*h)**2 for a in z)
   # Two opposite adversarial signs per vertex, literal squared nonnegative bounds.
   for flip in range(2):
    sig={a:1+eps*(1 if (i+flip)%3 else -1) for i,a in enumerate(sorted(z))}
    U=min(dst(a,q)*(sig[a]/(1-eps))**2 for a in z)
    T={a for a in z if dst(a,q)*(sig[a]/(1+eps))**2<=U}
    assert W<=T and all(dst(q,a)<=rho**4*v0 for a in T)
    t+=1
 return count,t,ties
C=T=N=0
for d,m in ((1,9),(1,20),(1,41),(2,5),(2,8),(2,12)):
 g=Random(d*m);P=list(product(range(m),repeat=d));g.shuffle(P)
 X=list(product([F(j,2) for j in range(2*m-1)],repeat=d))
 if len(X)>72:X=g.sample(X,72)
 for e in (F(0),F(1,100),F(1,6),F(2,5)):
  c,t,n=exact_test([tuple(2*y for y in a) for a in P],2*d,[tuple(int(2*y) for y in a) for a in X],e);C+=c;T+=t;N+=n
print("exact allowed adversarial relative scalar next-candidate controls:",C)
print("exact terminal interval/full nearest-set controls:",T)
print("true equal-distance nearest-site tie cases:",N)
