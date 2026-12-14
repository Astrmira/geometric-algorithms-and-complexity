# Exhaustive reduced charts, all height subsets and common frozen assignments.
from itertools import product,combinations
N=0
for m in (2,3,4,5):
 n=m//2
 for v in combinations(range(m+1),n+1):
  a=sorted(m-x for x in v[1:]); b=list(v[:-1])
  for fix in product('01',repeat=2*(m-n)):
   def fill(s,t):
    it=iter(fix)
    return tuple(''.join(w[P.index(i)] if i in P else next(it) for i in range(m)) for w,P in ((s,a),(t,b)))
   pairs=list(product(map(''.join,product('01',repeat=n)),repeat=2))
   D={pair:fill(*pair) for pair in pairs}
   for j,k in enumerate(v):
    for pair,(s,t) in D.items():
     for peer,(r,u) in D.items():
      assert (s[:m-k]==r[:m-k] and t[:k]==u[:k])==(pair[0][:n-j]==peer[0][:n-j] and pair[1][:j]==peer[1][:j])
      N+=1
print('exact projected incidence checks:',N)
