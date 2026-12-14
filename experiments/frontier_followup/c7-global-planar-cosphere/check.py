from common import *
from collections import Counter
import json
weights={
 '012':(2,0,0,0),'013':(1,0,0,2),'014':(0,0,0,4),'023':(2,0,0,0),
 '024':(2,0,0,0),'034':(0,4,0,0),'123':(2,0,0,0),'124':(2,0,0,0),
 '134':(1,2,0,0),'234':(2,0,0,0)}
assert all(2*x[0]+sum(x[1:])==4 for x in weights.values())
assert len(T)==621 and len(E)==1107
mults=Counter(Counter(e for t in T for e in combinations(t,2)).values())
assert mults=={1:837,2:54,3:108,4:54,7:54}
# Confirm every K3,3 as six explicit off-diagonal edges and three length-two diagonal paths.
for k,g,b in hard_blocks():
 A=sorted({i for i,j in b if i//27==k});B=sorted({j for i,j in b if j//27==k+2})
 assert len(A)==len(B)==3 and all(x in ei for x in b)
 words=[x%27 for x in A]
 assert [x%27 for x in B]==words
 assert set(b)=={(A[i],B[j])for i in range(3)for j in range(3)if i!=j}|{(A[i],27*(k+1)+words[i])for i in range(3)}|{(27*(k+1)+words[i],B[i])for i in range(3)}
# Negative incidence terms plus positive planar budgets: coefficients at all edges must be nonnegative.
c=[0]*(len(E)+len(T));total=0
used=Counter()
for k,row,rhs in list(core())+list(planar()):
 n=k[0]
 if n in ('size','vertex'):
  t=T[k[1]]; table=weights[''.join(str(i//27)for i in t)]
  a=table[0 if n=='size'else 1+t.index(k[2])]
 elif n=='K33':a=(4,2,4)[k[1]]
 elif k in [('bipartite',31,3),('bipartite',31,7)]:a=2
 else:continue
 if not a:continue
 assert a>0
 used[n]+=1;total+=a*rhs
 for j,v in row.items():c[j]+=a*v
assert min(c[:len(E)])>=0 and c[len(E):]==[4]*len(T)
assert total==2054
print(json.dumps(dict(traces=len(T),edges=len(E),pair_multiplicity=dict(mults),positive_row_counts=dict(used),
 edge_residual_quarters=dict(Counter(c[:len(E)])),bound_numerator=total,bound_denominator=4,integer_upper=total//4),sort_keys=True))
