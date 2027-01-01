from fractions import Fraction as F
from itertools import product,accumulate
import random,json
def windows(g,t):
 A=[]
 for v in g:
  x=list(accumulate([F(0)]+v));A.append([(1-t)*a+t*b for a,b in zip(x,x[1:])])
 return [(sum(A[j][i]for j,i in enumerate(I)),sum(A[j][i+1]for j,i in enumerate(I)),I)for I in product(*(range(len(a)-1)for a in A))]
def greedy(W):
 P=[];e=None
 for l,u,I in sorted(W,key=lambda w:(w[1],w[0],w[2])):
  if e is None or l>=e:P.append((l,u,I));e=u
 return P
def ceil(v):return -((-v.numerator)//v.denominator)
def padding_control():
 R=random.Random(119922);cases=nodes=packed=0
 for t,s,d,p in [(F(1,2),3,4,F(3,2)),(F(1,2),3,5,F(3,2)),(F(1,3),5,6,F(3,2)),(F(1,5),7,8,F(7,4))]:
  B=ceil(1/min(t,1-t))-1
  def al(j):return F(1,2**s)/(1+p)**(j-s)
  assert al(s+1)*(2-p)*(2+p)**s>=B,(t,s,d,p)
  assert all(al(j)*(2-p)*(2+p)**(j-1)>=B for j in range(s+1,d+1))
  reps=32 if d<=5 else 8
  for z in range(reps):
   m=[R.randint(2,4 if d<=5 else 3)for _ in range(d)]
   g=[[F(R.randint(1,9))*F(10)**R.randint(-2,2)for _ in range(x+1)]for x in m]
   P=greedy(windows(g,t));packed+=len(P)
   vol=__import__('math').prod(F(x)+p for x in m)
   assert len(P)<=al(d)*vol
   cases+=1
   # Explicit padded-difference identity for every hypothetical binary axis cut.
   for j,x in enumerate(m):
    prod=__import__('math').prod(F(y)+p for i,y in enumerate(m)if i!=j)
    for u in range(x-1):
     v=x-2-u
     assert vol-(u+p)*prod-(v+p)*prod==(2-p)*prod
     assert al(d)*(2-p)*prod>=B;nodes+=1
 return {'stocks':cases,'requests':packed,'padded_cut_identities':nodes}
def tilt_control():
 checks=0
 for m in [4,7,10]:
  a=F(m,2*m+1);b=F(1,3)
  for th in [F(0),F(1,5),F(1,2),F(4,5),F(1)]:
   p=th*b/(a*(1-th)+th*b);z=p*a+(1-p)*b
   assert p*a==th*z and 1/z==th/a+(1-th)/b
   for d in range(2,11):
    # The exact binomial tilted probabilities are coefficientwise identical.
    for s in range(d+1):
     assert (p*a)**s*((1-p)*b)**(d-s)==z**d*th**s*(1-th)**(d-s);checks+=1
 return checks
def conc_control():
 R=random.Random(4009);checks=0
 for q in [5,9,21,49,100]:
  grid=[1+F(i,q-1)for i in range(q)]
  for _ in range(100):
   shift=F(R.randint(-120,120),R.randint(10,100));w=F(R.randint(1,30),R.randint(100,1000))
   for sign in (-1,1):
    c=sum(abs(sign*x+shift)<=w for x in grid)
    assert F(c,q)<=2*w+F(1,q);checks+=1
 return checks
def real_dimer_triple_control():
 R=random.Random(6422);cases=overlap_pairs=dimers=all_pack=0;m=4;k=9;q=4096;t=F(1,100000);delta=t*t;Tdelta=t*t
 for d,s in [(3,1),(3,2),(4,2),(4,3),(5,3),(5,4)]:
  for z in range(16):
   G=[]
   for j in range(s):
    v=[]
    for r in range(m):
     v.extend([delta,1+F(R.randrange(q),q-1)if r<m-1 else F(1)])
    G.append(v)
   for j in range(d-s):
    Rj=F(100*d*k)**(j+1);x=[u*Rj+v*Tdelta for u in range(k//3)for v in range(3)]
    G.append([b-a for a,b in zip(x,x[1:])])
   A=[]
   for g in G:
    x=list(accumulate([F(0)]+g));A.append([(1-t)*a+t*b for a,b in zip(x,x[1:])])
   # First choose one triple-index tuple; all these extra intervals have fixed same width.
   tri=tuple([1]*(d-s));P=[]
   for idx in product(range(0,k-2,2),repeat=s):
    l=sum(A[j][i]for j,i in enumerate(idx))+sum(A[j+s][i-1]for j,i in enumerate(tri))
    u=sum(A[j][i+1]for j,i in enumerate(idx))+sum(A[j+s][i]for j,i in enumerate(tri))
    assert u-l<=4*d*t
    P.append((l,u,idx))
   # Count conflicts by exact sorting sweep.
   E=0
   PP=sorted(P)
   for i,(l,u,_) in enumerate(PP):
    for l1,u1,__ in PP[i+1:]:
     if l1>=u:break
     if l<u1:E+=1
   S=greedy(P);assert len(S)>=m**s-E
   # All selected dimer tuple intervals repeat across the distinct triple centers.
   W=[]
   for l,u,idx in S:
    for trip in product(range(1,k-1,3),repeat=d-s):
     ll=sum(A[j][i]for j,i in enumerate(idx))+sum(A[j+s][i-1]for j,i in enumerate(trip))
     uu=sum(A[j][i+1]for j,i in enumerate(idx))+sum(A[j+s][i]for j,i in enumerate(trip))
     W.append((ll,uu,idx+trip))
   assert len(greedy(W))==len(W)==len(S)*(k//3)**(d-s)
   cases+=1;overlap_pairs+=E;dimers+=len(S);all_pack+=len(W)
 return {'random_mixed_stocks':cases,'overlap_pairs':overlap_pairs,'retained_dimer_requests':dimers,'full_pack':all_pack}
def check():
 return {'padded_interpolation':padding_control(),'conditional_grid_concentration_cases':conc_control(),'exact_binomial_tilt_coefficients':tilt_control(),'physical_random_mixture':real_dimer_triple_control()}
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))
