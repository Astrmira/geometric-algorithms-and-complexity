from itertools import product,combinations
from math import ceil
cnt=tests=0
for L in range(1,12):
 for B in range(1,L+1):
  for hits in product((0,1),repeat=L+1):
   v=[]
   for j,a in enumerate(hits):
    if a and (not v or j>=v[-1]+B): v.append(j)
   assert len(v)>=ceil(sum(hits)/B)
   cnt+=1
for L,m,B in [(5,2,2),(4,1,3),(4,2,1)]:
 for v in combinations(range(L+1),m+1):
  if min(y-x for x,y in zip(v,v[1:]))<B:continue
  a=sorted(L-x+i for x in v[1:] for i in range(B))
  b=[x+i for x in v[:-1] for i in range(B)]
  for fix in product('01',repeat=2*(L-m*B)):
   def fill(s,t):
    it=iter(fix)
    return tuple(''.join(w[P.index(i)] if i in P else next(it) for i in range(L)) for w,P in ((s,a),(t,b)))
   D={pair:fill(*pair) for pair in product(map(''.join,product('01',repeat=m*B)),repeat=2)}
   for j,k in enumerate(v):
    for pair,(s,t) in D.items():
     for peer,(r,u) in D.items():
      assert (s[:L-k]==r[:L-k] and t[:k]==u[:k])==(pair[0][:B*(m-j)]==peer[0][:B*(m-j)] and pair[1][:B*j]==peer[1][:B*j])
      tests+=1
print('greedy masks',cnt,'projected incidence checks',tests)
