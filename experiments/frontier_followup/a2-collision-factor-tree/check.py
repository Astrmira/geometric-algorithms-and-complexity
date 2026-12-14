from itertools import product
from functools import lru_cache
from random import Random
from fractions import Fraction as F
import literal_base as G
R=Random(673)
INF=1_000_000
def cover(n,used,sing,pair):
 @lru_cache(None)
 def go(S):
  if not S:return 0
  a=min(S);T=S-{a}
  return min([sing.get(a,INF)+go(T)]+[pair.get(frozenset((a,b)),INF)+go(T-{b}) for b in T])
 return go(frozenset(range(n))-frozenset(used))
for trial in range(220):
 n=4; t=R.randrange(2,5)
 sing={x:R.randrange(26) for x in range(n)}
 pair={frozenset((x,y)):R.randrange(28) for x,y in product(range(n),repeat=2) if x<y}
 msgs=[]
 for j in range(t):
  # each branch option is a local cut+matching price and at most one center deletion
  options=[(None,R.randrange(22))]+[(R.randrange(n),R.randrange(22)) for _ in range(4)]
  msgs.append({v:min(c for w,c in options if w==v) for v,_ in options})
 for parent in ((),(0,),(1,3)):
  def legal(used):
   D=[v for v in used if v is not None]
   return len(D)==len(set(D)) and not(set(D)&set(parent))
  brute=min(sum(x[1] for x in z)+cover(n,tuple(parent)+tuple(v for v,_ in z if v is not None),sing,pair)
       for z in product(*(m.items() for m in msgs)) if legal([v for v,_ in z]))
  S=sing.copy(); P=pair.copy()
  for j,m in enumerate(msgs,n):
   S[j]=m[None]
   P.update({frozenset((j,v)):c for v,c in m.items() if v is not None})
  assert cover(n+t,parent,S,P)==brute
print(660,'exact high-degree forest matching-token factors versus full joint assignment')
for trial in range(160):
 L=R.randrange(3,6);menus=[list(range(3)) for _ in range(L)]
 unary=[[R.randrange(10) for _ in range(3)] for i in range(L)]
 E=[[[R.randrange(20) for _ in range(3)] for _ in range(3)] for _ in range(L-1)]
 dp=unary[0][:]
 for i in range(1,L):
  dp=[unary[i][y]+min(dp[x]+E[i-1][x][y] for x in range(3)) for y in range(3)]
 brute=min(sum(unary[i][x] for i,x in enumerate(z))+sum(E[i][x][y] for i,(x,y) in enumerate(zip(z,z[1:]))) for z in product(*menus))
 assert brute==min(dp)
print(160,'path bag assignment evaluations versus full joint assignment')
for J in (1,2,4,8):
 X=tuple(x+10_000*j for j in range(J) for x in G.X)
 exc=set()
 for x in X:
  for q in (-1,1):
   D=sorted(q*(u-x) for u in X if q*(u-x)>0)
   if not D:continue
   a=D[0]; opposite=min((q*(x-u) for u in X if q*(x-u)>0),default=10**9)
   for b,c in ((500,1),(1,500)):
    if a>c and opposite<b and any(0<2*a*d-d*d-c*c<=2*b*c for d in D):exc.add((x,q,b))
 assert exc=={(x+10_000*j,q,b) for (x,q,b) in G.exc for j in range(J)}
 for p,s,t in ((s,u,t) for s,u,t in G.F8):
  for j in range(J):
   for v in G.V:
    for h in range(J):
     if j!=h:
      tr=lambda a,b:(a[0]+10_000*b,a[1])
      assert not G.paid(tr(p,j),tr(v,h),tr(t,j))
 assert len({x for x,_,_ in exc})==3*J
print(4,'real separated forced-collision families with up to eight independent hard blocks')
