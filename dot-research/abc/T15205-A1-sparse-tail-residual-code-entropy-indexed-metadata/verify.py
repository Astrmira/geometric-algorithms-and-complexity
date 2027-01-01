import json,math,random,bisect
from fractions import Fraction as F
def geometric(D):
 A=[F(0)]
 while A[-1]<D:A.append(min(D,2*A[-1]+1))
 return A
def unary_controls():
 Ds=[F(1,7),F(1),F(3,2),F(2),F(3),F(31,4)]+[z for m in range(2,31) for z in (F(2**m-1),F(2**m)+F(1,3),F(2**m-1)+F(1,1000))]
 tailchecks=0;maxmean=F(0)
 for D in Ds:
  A=geometric(D);M=len(A)-1
  prob=[(b-a)/D for a,b in zip(A,A[1:])]
  assert sum(prob)==1
  mean=sum((M-j)*p for j,p in enumerate(prob));maxmean=max(maxmean,mean)
  assert mean<=4
  for l in range(1,M):
   tail=sum(prob[:M-l])
   assert tail<=min(F(1),F(2)**(2-l));tailchecks+=1
 return dict(banks=len(Ds),tailchecks=tailchecks,max_expected_unary_bits=str(maxmean))
def sparse_cutpoint(D,q,c=16):
 # T ~ (c log2 D)^(2/(q+2)), exact integer rounding.
 m=D.bit_length()-1;lo=0;hi=1
 while hi**(q+2)<(c*m)**2:hi*=2
 while hi-lo>1:
  z=(lo+hi)//2
  if z**(q+2)>=(c*m)**2:hi=z
  else:lo=z
 return min(D,hi)
def sparse_controls():
 rng=random.Random(5001); banks=0;lookups=0;exceptions=0;rows=[]
 for q in [1,2,4,8]:
  for m in [4,8,12,16,20,32,64,128]:
   D=2**m;T=sparse_cutpoint(D,q);A=geometric(T) if T<D else geometric(D)
   if T<D:A.append(F(D))
   # Simulate exact code construction only, not actual random-access succinct implementation.
   for n in [31,103,257]:
    W=[D*F(rng.randrange(20000),20000) for i in range(n)]
    J=[min(len(A)-2,bisect.bisect_right(A,w)-1) for w in W];default=len(A)-2
    S=[i for i,j in enumerate(J) if j!=default];packed=[J[i] for i in S]
    assert len(S)==sum(w<T for w in W) if T<D else True
    # Member-rank reconstruction, binary search here only verifies logical dictionary semantics.
    for i,j in enumerate(J):
     r=bisect.bisect_left(S,i);out=packed[r] if r<len(S) and S[r]==i else default
     assert out==j;lookups+=1
    assert len(set(packed))<=default
    banks+=1;exceptions+=len(S)
   if T<D:
    assert T**(q+2)>=(16*m)**2 and (T-1)**(q+2)<(16*m)**2
    rows.append({'q':q,'D_log2':m,'prefix_cutpoint':T,'exception_probability':str(F(T,D))})
 return dict(banks=banks,lookups=lookups,exceptions=exceptions,scales=rows)
def fiber_checks():
 rng=random.Random(763);n=0
 # arbitrary measurable unions of rational elementary intervals, largest fiber often almost all.
 for D in [F(16),F(64),F(256)]:
  den=1024
  cells=[(D*F(j,den),D*F(j+1,den)) for j in range(den)]
  for _ in range(100):
   skip=set(rng.sample(range(den),rng.randrange(1,den//8+1)))
   # All remaining elementary intervals form one possibly highly noncontiguous fiber.
   FIB=[(a,b) for j,(a,b) in enumerate(cells) if j not in skip]
   mass=sum(b-a for a,b in FIB);eps=1-mass/D;a=min(x for x,y in FIB)
   assert eps<=F(1,8) and a<=eps*D
   high=sum(max(F(0),b-max(x,2*a+2)) for x,b in FIB)
   assert high>=mass-2*a-2>=D/2
   n+=1
 return n
print(json.dumps({'unary':unary_controls(),'sparse':sparse_controls(),'noncontiguous_high_fibers':fiber_checks()},sort_keys=True))
