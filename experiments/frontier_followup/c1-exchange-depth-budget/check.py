from itertools import product
from fractions import Fraction as F

a=0
for P in range(30,1000,3):
  for b in range(1,max(2,P//12),3):
    d=P//(8*b)
    if d<1:continue
    gam=min(F(1),F(d,b))
    assert 0<gam<=1 and gam*b<=d and gam>=F(1,b)
    if b>=6:
      H=2**b
      for k in [1, H//4, H]:
        L=16*H*k
        assert 2*L<=H**3
        assert F(L-1,2*H)-F(1,2)>=7*k
        assert F(k*b,H**2)<1
        a+=1

n=0
# Different partitions of the same 5 labels into ordered lines.
parts=[[[0,1,2],[3,4]],[[0,4],[1,2],[3]],[[4,3,2,1,0]]]
caps=[3,2,5]
for mask in range(1<<5):
  available={i for i in range(5) if mask>>i&1}
  lines=[[[x for x in l if x in available] for l in p] for p in parts]
  choices=[[set()]+[set(l[a:b]) for l in p for a in range(len(l))
                    for b in range(a+1,len(l)+1)] for p in lines]
  for r in range(1,38):
    den=2*len(lines)
    high=[j for j,m in enumerate(caps) if den*m>=r]
    if high:
      t=(r+2*len(high)-1)//(2*len(high))
      S={x for j in high for l in lines[j] for x in l[t-1::t]}
      assert r*len(S)<=2*len(high)**2*len(available)
    else:S=set()
    for row in product(*choices):
      M=set.union(*row)
      assert len(M)<r or M&S
      n+=1
print(a,'integer exchange-depth controls;',n,'exhaustive interval-menu hitting checks')
