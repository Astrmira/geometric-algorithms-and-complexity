from fractions import Fraction as F
from itertools import product
import json
edges=[(0,1),(1,3),(0,2),(2,3)]
demand=(0,3)
def col(e):
 a,b=e
 return tuple(int(i==a)-int(i==b) for i in range(3))
v=col(demand)
cols=[tuple(10*a for a in col(e)) for e in edges]+[tuple(w*a for a in v) for w in (1,2,2,4)]
target=tuple(9*a for a in v)
def weighted_sum(cs,x):
 return tuple(sum(c[i]*a for c,a in zip(cs,x)) for i in range(3))
solutions=[list(b) for b in product((0,1),repeat=8) if weighted_sum(cols,b)==target]
assert solutions==[[0,0,0,0,1,1,1,1]]
s=[F(9,20)]*4
sp=[F(3,5)]*4
cuts=[]
for mask in range(16):
 cross=lambda e: ((mask>>e[0])^(mask>>e[1]))&1
 original=sum(s[i]*cross(e) for i,e in enumerate(edges))
 rounded=sum(sp[i]*cross(e) for i,e in enumerate(edges))
 require=cross(demand)
 assert rounded>=require
 cuts.append(dict(mask=mask,original=str(original),rounded=str(rounded),demand=require))
assert sum(s[i] for i,e in enumerate(edges) if 0 in e)==F(9,10)
q0=[F(9,20)]*4
q1=[F(-1,20)]*2+[F(1,20)]*2
flow=[b-a for a,b in zip(q0,q1)]
assert all(abs(f)<=sp[i] for i,f in enumerate(flow))
assert weighted_sum(cols[:4]+[v],q0+[0])==target
assert weighted_sum(cols[:4]+[v],q1+[9])==target
overflow=sum(max(0,-a,a-1) for a in q1)
assert overflow==F(1,10)
period=[list(b) for b in product((0,1), repeat=4) if weighted_sum(cols[:4],b)==(0,0,0)]
assert period==[[0,0,0,0]]
print(json.dumps(dict(old_candidates=256,solutions=solutions,strict_baseline_source_cut_upper="9/10",cuts=cuts,rounded_reserve="3/5",residue=9,real_core=[str(x) for x in q1],overflow=str(overflow),zero_overflow_period=period),indent=2))
