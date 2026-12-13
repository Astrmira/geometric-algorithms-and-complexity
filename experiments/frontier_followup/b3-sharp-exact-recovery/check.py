from fractions import Fraction as Q
from itertools import combinations, product
from math import comb
from decimal import Decimal as D, localcontext
import json
p=Q(13,25);q=1-p
f=(Q(0), Q(25,13), Q(25,169), Q(3925,2197))
assert sum(comb(3,j)*p**j*q**(3-j)*f[j] for j in range(4))==1
r=[[comb(2,j)*p**j*q**(2-j)*f[j+d] for j in range(3)] for d in (0,1)]
assert r==[[0,Q(24,25),Q(1,25)],[Q(144,325),Q(24,325),Q(157,325)]]
assert [sum(row) for row in r]==[1,1]
ratios=[None]+[f[j+1]/f[j] for j in (1,2)]
assert ratios==[None,Q(1,13),Q(157,13)]
checks=better=0
def wt(edges,z):
    prod=Q(1)
    for e in edges:prod*=f[sum(z[i] for i in e)]
    return prod
# 0 low, 1 high, four assigned peers. Each fixture uses no jointly incident
# edge, but permits repeats from the same marked category.
P=tuple(combinations(range(2,6),2))
for peer in product((0,1),repeat=4):
    x=(0,1)+peer;y=(1,0)+peer
    assert sum(x)==sum(y)
    assert sum(f[sum(x[i] for i in e)] for e in combinations(range(6),3))==sum(f[sum(y[i] for i in e)] for e in combinations(range(6),3))
    types={j:[ab for ab in P if sum(x[i] for i in ab)==j] for j in (1,2)}
    if not all(types.values()):continue
    for ca,cb,da,db in product(range(6),repeat=4):
      edges=[(0,)+types[1][0]]*ca+[(0,)+types[2][0]]*cb+[(1,)+types[1][0]]*da+[(1,)+types[2][0]]*db
      if peer!=(1,1,1,1) and any(f[sum(x[i] for i in e)] for e in combinations(range(2,6),3)):
        edges.append(next(e for e in combinations(range(2,6),3) if f[sum(x[i] for i in e)]))
      a=ratios[1]**ca*ratios[2]**cb
      b=ratios[1]**da*ratios[2]**db
      assert wt(edges,y)/wt(edges,x)==a/b
      checks+=1
      if a>1>b:
       assert wt(edges,y)>wt(edges,x);better+=1
with localcontext() as ctx:
 ctx.prec=60
 A=D(13).ln(); B=(D(157)/13).ln()
 t=(24*A/B).ln()/(A+B)
 assert 0<t<1
 FF=(24*(-A*t).exp()+(B*t).exp())/25
 J=3*(1-FF);star=1/J
 print(json.dumps(dict(r0=list(map(str,r[0])),r1=list(map(str,r[1])),checked_swaps=checks,strict_two_witness_swaps=better,t_star=str(t)[:22],D=str(J)[:22],a_star=str(star)[:22]),sort_keys=True))
