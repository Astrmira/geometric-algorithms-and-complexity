from itertools import product,combinations
from fractions import Fraction as F
from random import Random
from functools import lru_cache
R=Random(551)
def panel(n,sing,pair):
 @lru_cache(None)
 def go(S):
  if not S:return F(0)
  v=min(S);T=S-{v}
  ans=sing[v]+go(T)
  for w in T:
   e=tuple(sorted((v,w)))
   if e in pair:ans=min(ans,pair[e]+go(T-{w}))
  return ans
 def get(removed):return go(frozenset(set(range(n))-set(removed)))
 return get
for trial in range(180):
 n=12; V=tuple(range(9));a={i:F(10**115+R.randrange(1,500),R.randrange(1,100)) for i in V}
 a.update({i:F(0) for i in range(9,n)})
 typ={i:i%2 for i in V}
 s0={i:20 for i in range(n)}
 P0={}
 for i,j in product((0,1),range(9,n)):P0[i,j]=R.randrange(4,38)
 w0={(i,j):P0[typ[i],j] for i in V for j in range(9,n)}
 w0.update({(9,10):R.randrange(4,38),(10,11):R.randrange(4,38)})
 true=panel(n,{i:s0[i]+a[i] for i in range(n)},{(i,j):w+a[i]+a[j] for (i,j),w in w0.items()})
 reduced=panel(n,s0,w0)
 menus=[[tuple(sorted(R.sample(V,R.choice((3,4))))) for k in range(8)] for j in range(2)]
 prices=[{x:F(10**136+R.randrange(1,300),R.randrange(1,30)) for x in Q} for Q in menus]
 cache={}
 def nr(F0):
  z=tuple(sum(typ[i]==p for i in F0) for p in range(2))
  if z not in cache:
   canon=[i for p in range(2) for i in [j for j in V if typ[j]==p][:z[p]]]
   cache[z]=reduced(canon)
  return cache[z]
 brute=None;found=None
 for i,j in product(*menus):
  if set(i)&set(j):continue
  D=i+j
  c=prices[0][i]+prices[1][j]
  got=true(D)
  assert got==nr(D)+sum(a[v] for v in range(n) if v not in D)
  brute=c+got if brute is None else min(brute,c+got)
 for hh in list(range(8))+[None]:
  def C(i):return i if hh is None else (3*i+hh)%8
  dp={(frozenset(),(0,0)):F(0)}
  for j,opts in enumerate(menus):
   nex={}
   for (used,ct),val in dp.items():
    for o in opts:
     col={C(i) for i in o}
     if len(col)!=len(o) or col&used:continue
     sig=(used|col,tuple(ct[p]+sum(typ[i]==p for i in o) for p in range(2)))
     cost=val+prices[j][o]-sum(a[i] for i in o)
     nex[sig]=min(nex.get(sig,cost),cost)
   dp=nex
  for (_,ct),val in dp.items():
   assert ct in cache
   u=val+cache[ct]+sum(a.values())
   found=u if found is None else min(found,u)
 assert brute==found
print(180,'exact arbitrary-big rational two-type four-port panels versus full option enumeration')
pc={(i,3+j):40-z for i,row in enumerate(((9,1),(8,1),(1,7))) for j,z in enumerate(row)}
G=panel(5,{v:20 for v in range(5)},pc)
f=lambda U:G(set(range(3))-set(U))
s=[f([i]) for i in range(3)]
c=[f([i,j])-s[i]-s[j] for i,j in combinations(range(3),2)]
assert s==[51,52,53] and c==[-33,-40,-40]
print('exact unweighted-twin cost-profile failure:',c)
