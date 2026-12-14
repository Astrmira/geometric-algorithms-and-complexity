from fractions import Fraction as F
from itertools import combinations,product
from random import Random
rng=Random(294)
n=0
for H in [8,16,32,64,256]:
  for q in range(2,8):
    m=H**(8*q-1)
    dormant=H**(5*q)
    assert dormant*4*H*H<m
    assert m//(2*H*H)>=dormant
    assert F(2,H**2)<1 and F(2,H**2)<F(1,q*H) if q*2<H else True
    n+=1
tr=0
for w in range(4,9):
  for mask in range(1,1<<w):
    pos=[j for j in range(1,w) if mask>>j&1]
    for j0 in pos:
      for h in range(1,len(pos)+1):
        idx=pos.index(j0)
        start=min(idx,len(pos)-h)
        I=pos[start:start+h]
        assert I[0]>0 and j0 in I and len(I)==h
        assert [j for j in pos if I[0]-1<j<=I[-1]]==I
        tr+=1
cnt=0
for Q in [8,16,32,64,128]:
  for _ in range(300):
    N=rng.randrange(Q,5*Q+1); start=rng.randrange(2**14); stride=rng.randrange(1,100)*2+1
    h=rng.randrange(1,Q+1)
    S=set(rng.sample(range(Q),h))
    C=sum((start+j*stride)%Q in S for j in range(N))
    e=F(h,Q)
    assert N*e/2<=C<=2*N*e
    if N%Q==0: assert C==N*e
    k=rng.randrange(1,max(2,N//2))
    hh=(2*k*Q+N-1)//N
    assert F(N*hh,2*Q)>=k and F(N*hh,Q)<2*k+F(N,Q)
    cnt+=1
print(n,'exact size oversampling controls;',tr,'non-dormant exact-slot reachability checks;',
      cnt,'odd-stride empirical and threshold checks')
