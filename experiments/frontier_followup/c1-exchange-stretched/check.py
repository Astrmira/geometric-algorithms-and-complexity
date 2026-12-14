from itertools import product
from fractions import Fraction as F

ctrl=0
for l in range(24,101):
  P=2**l
  for b in [l,4*l,2**(l//4),2**(l//3),2**(l//2)//10]:
    if b<l:continue
    H=2**b if b<=2000 else None
    d=P//(8*b)
    s=min(b//4, ((d//b).bit_length()-1)//4)
    if s<1:continue
    assert b*(2**(4*s))<=d and 4*s<=b
    assert d*d*b >= 2**(2*s)*s*s*b*b  # weaker than asymptotic gain; integer control
    if H is not None:
      for k in [s, s+1, min(2*s,H), H]:
        L=16*H*k
        if H>=64:assert 2*L<=H**3
        assert F(L-1,2*H)-F(s,2)>=7*k
        assert k*b*2**s <= H*H
        assert F(16,1)*F(s,k)*L*H*2/s == 512*H*H
        ctrl+=1
print(ctrl,'exact entropy, conditioning and light-box scale controls')

# Reduced two-round switches, one permutation and one identity digit per round.
words=list(product(range(2),repeat=4))
def output(w):
    a,b,c,d=w
    return a^b^c^d,b,c^d^(a^b^c^d)^b,d
def path(w,lo):
    a,b,c,d=w
    return a^b^c^d,lo,c^d^(a^b^c^d)^lo,d
def Dig(i,x):return 3**x if i%2 else x+1
B=[1]
for i in range(3):B.append(B[-1]*16*Dig(i,1))
def G(w):return 1+sum(Dig(i,x)*B[i] for i,x in enumerate(w))
def hit(w,a,t):
    if G(w)<=G(a):return False
    v=output(w)
    for j in range(4):
        if v[j]!=t[j]:
            E=2*B[j] if j%2==0 else 6*B[j]*Dig(j,min(v[j],t[j]))
            assert E!=4*(G(w)-G(a))
            return E>4*(G(w)-G(a))
    return True
n=0
for a,y,w in product(words,(0,1),words):
    t=path(a,y)
    want=w[2:]==a[2:] and output(w)[0]==t[0] and a[1]<w[1]<=t[1]
    assert hit(w,a,t)==want
    n+=1
print(n,'exact sign comparisons with highest-input/lowest-output gates')
