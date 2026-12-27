"""Independent true uniform-witness factorization on fixed one-clause d=1 balanced exact5 completion."""
from fractions import Fraction as F
from collections import Counter
import json
n=3; P=9; N=18
# variables x_{v,i}=3v+i, helpers z_{v,i}=P+3v+i
rows=[[(0,1),(3,1),(6,1)]]
fillers=[]
for v in range(n):
 for i in range(3):
  a=3*v+i;b=3*v+(i+1)%3;z=P+3*v+i
  rows.extend([[(a,0),(b,1),(z,1)],[(a,0),(b,1),(z,0)]])
 # x2 and x3 with helper of first implication (not helper of second)
 row=[(3*v+1,1),(3*v+2,0),(P+3*v,1)]
 rows.append(row);fillers.append(row)
groups=[[P,P+3,P+6],[P+1,P+4,P+7],[P+2,P+5,P+8]]
helper_rows=[]
for g in groups[1:]:helper_rows.append([(v,1) for v in g])
for i,g in enumerate(groups):
 helper_rows.append([(v,0) for v in g])
 helper_rows.append([(g[0],0),(groups[(i+1)%3][1],0),(groups[(i+2)%3][2],0)])
rows.extend(helper_rows)
assert len(rows)==30 and len({frozenset(r) for r in rows})==30
for v in range(N):
 signs=Counter(b for row in rows for u,b in row if u==v)
 assert sorted(signs.values())==[2,3]
def true_count(w,row):return sum((w>>v&1)==b for v,b in row)
def product_counts(w,rows):
 x=1
 for row in rows:
  x*=true_count(w,row)
  if not x:break
 return x
exact=F(sum(product_counts(w,rows) for w in range(1<<N)),(1<<N)*3**len(rows))
# helper factor includes every filler row's (1+z)/3 under equal port phases.
helper_sum=0
for w in range(1<<P):
 h=w<<P
 zprod=1
 for v in range(n):zprod*=1+(w>>(3*v)&1)
 helper_sum+=zprod*product_counts(h,helper_rows)
helper=F(helper_sum,(1<<P)*3**(n+len(helper_rows)))
core=F(1,2)
pred=F(1,2**(P-n))*F(2,9)**P*core*helper
assert exact==pred and exact>0
print(json.dumps(dict(n=N,m=len(rows),balanced=True,exact_partition=str(exact),predicted=str(pred),helper_factor=str(helper),source_partition=str(core))))
