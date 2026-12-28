import itertools,json,sys
from fractions import Fraction
R=[(7,1,2),(0,3,4),(0,5,6),(1,3,5),(1,4,6),(2,3,6),(2,4,5)]
A=[sum(1<<i for i in r) for r in R]
J=[0,1,2,3,5];K=[30,102,173];V0=[45,14,15,47,41];V1=[45,14,119,130,41]
par=lambda a:a.bit_count()&1
def eword(y):return sum(par(y&A[i])<<a for a,i in enumerate(J))
def q(y):return sum(( (y&r).bit_count()*((y&r).bit_count()-1)//2 ) for r in A)%2
def B(x,y):return q(x^y)^q(x)^q(y)
def combine(vs,s):
 x=0
 for j,v in enumerate(vs):
  if s>>j&1:x^=v
 return x
assert len({combine(K,k) for k in range(8)})==8
assert all(eword(y)==0 and q(y)==0 and all(not par(y&r) for r in A) for y in (combine(K,k) for k in range(8)))
profiles=[]
for V in (V0,V1):
 assert all(eword(v)==1<<i for i,v in enumerate(V))
 b=[q(v) for v in V];C=[[B(v,k) for k in K] for v in V]
 pairs=[(i,j) for i,j in itertools.combinations(range(5),2) if B(V[i],V[j])]
 u=[int(bool(b[i] or any(C[i]))) for i in range(5)]
 states={}
 for e in range(32):
  for k in range(8):
   y=combine(V,e)^combine(K,k);assert y not in states;states[y]=(e,k)
   form=sum(b[i]*(e>>i&1) for i in range(5))+sum(((e>>i&1)&(e>>j&1)) for i,j in pairs)+sum(C[i][j]*(e>>i&1)*(k>>j&1) for i in range(5) for j in range(3))
   assert q(y)==form%2
   x=y^255;z=sum(int((x&r).bit_count()>=2)<<i for i,r in enumerate(A))
   assert 1==par(z)^q(y)
 assert len(states)==256
 rho=Fraction(0)
 for s in range(1,32):
  v=Fraction(sum(u[i] for i in range(5) if s>>i&1)+sum((s>>i&1)&(s>>j&1) for i,j in pairs),s.bit_count())
  rho=max(rho,v)
 profiles.append(dict(V=V,b=b,C=C,pairs=pairs,u=u,rho=str(rho),naive=max(u[i]+sum(i in p for p in pairs) for i in range(5))))
# Exhaust exact basis-shift gauge (15 bits), not a different inventory
f_pair=f_both=0
for s in range(1<<15):
 V=[v^combine(K,(s>>(3*i))&7) for i,v in enumerate(V0)]
 if all(not B(V[i],V[j]) for i,j in itertools.combinations(range(5),2)):
  f_pair+=1;f_both+=not any(q(v) for v in V)
assert f_pair and not f_both
assert [v^combine(K,(2240>>(3*i))&7) for i,v in enumerate(V0)]==V1
result=dict(rows=R,physical_parity_basis=J,homogeneous_basis=K,profiles=profiles,all_physical_states_each=256,shift_gauge_count=1<<15,pair_free_gauges=f_pair,pair_and_linear_free_gauges=f_both,verified_shift=2240)
with open(sys.argv[1] if len(sys.argv)>1 else 'graph_native_qstar_density_gauge_fixed_20261228_result.json','w') as f:json.dump(result,f,sort_keys=True,separators=(',',':'))
print(result)
