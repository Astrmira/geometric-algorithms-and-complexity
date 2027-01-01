from fractions import Fraction as F
from itertools import product
from math import prod
from bisect import bisect_right
import random,json

def actual():
 rng=random.Random(771208);banks=motifs=guards_checked=period_checks=narrow_pairs=far_pairs=windows=retained=conflicts=anti=0
 cases=[((0,1),(1,0,0)),((0,1,3),(1,0,0,0,0)),((0,1,2,3,7,8),(1,0,0,0,0,0,0,0,0,0)),((0,1),(1,0,0,1,0,0)),((0,1,3,5,7,9),(1,0,0,0,0,0,0,0,0,0))]
 for S,z in cases:
  q=max(S)+1;L=len(z);P=sum(z)
  for eps,d in product((F(1,len(S)),F(1,10**6),F(1,10**12)),(2,3,4)):
   w=[1-(len(S)-1)*eps]+[eps]*(len(S)-1);assert all(v>0 for v in w)
   k=60 if d==2 else 32 if d==3 else 22;C=F(2);H=C*k**(d-1)/4;Q=k**(d+1);assert H>1
   n=[0]
   for i in range(k-1):n.append(n[-1]+z[i%L])
   A=[sum(v*n[i+s]for s,v in zip(S,w))for i in range(k-q+1)]
   tiny=[all(not z[(i+s)%L]for s in S)for i in range(k-q)]
   I=[i for i in range(1,len(tiny))if tiny[i] and not tiny[i-1]];assert I
   a=sum(v*s for s,v in zip(S,w));mu=min(w)
   for i in range(len(A)-L):assert A[i+L]-A[i]==P;period_checks+=1
   for j,i in enumerate(I):
    assert A[i+1]==A[i]
    for l in I[j+1:]:
     b=A[l]-A[i];assert b>=mu;narrow_pairs+=1
     if l-i>=2*L:
      assert b>=F(l-i,2*L);far_pairs+=1
     elif anti<500:
      for h in (F(1),F(10),F(31,2)):
       G=[h*(1+F(r,16))for r in range(17)]
       C0=-(G[8]-1)*b
       assert F(sum(abs(C0+(T-1)*b)<=d for T in G),17)<=F(2*d,1)/(h*b)+F(1,17)
       anti+=1
   for rep in range(2):
    T=[H*(1+F(rng.randrange(Q),Q-1))for _ in range(d)]
    V=[]
    for t in T:
     x=[F(i)+(t-1)*n[i]for i in range(k)]
     g=[y-x0 for x0,y in zip(x,x[1:])];assert min(g)==1 and max(g)/min(g)<=C*k**(d-1)
     y=[sum(v*x[i+s]for v,s in zip(w,S))for i in range(k-q+1)]
     assert y==[i+a+(t-1)*A[i]for i in range(len(A))]
     N=[(y[i],y[i+1])for i in I];assert all(b-a==1 for a,b in N)
     V.append(N);guards_checked+=len(y);motifs+=1
    E=sorted(sum(a for a,b in U)for U in product(*V))
    B=len(E);edges=sum(bisect_right(E,x+d)-i-1 for i,x in enumerate(E))
    kept=[];end=None
    for x in E:
     if end is None or x>end:kept.append(x);end=x+d
    assert all(kept[i]+d<kept[i+1]for i in range(len(kept)-1))
    assert len(kept)>=F(B*B,B+2*edges)
    windows+=B;retained+=len(kept);conflicts+=edges;banks+=1
 return dict(physical_banks=banks,motifs=motifs,exact_guard_formulas=guards_checked,period_drift_checks=period_checks,narrow_index_pairs=narrow_pairs,far_drift_bounds=far_pairs,actual_sum_windows=windows,actual_conflicts=conflicts,strict_retained_windows=retained,grid_anti_checks=anti)
def jump():
 checks=0;out=[]
 for d in range(2,9):
  xi=F(1,100*2**d);p=2
  while F(1,(p+1)**(d-1))>=xi:p+=1
  M=p
  while F(M,p+2*M)**d <= F(1,2**d)-xi/2:M*=2
  L=p+2*M;r=F(M,L);c_d=2*d*3**(d-1);K=16*d*L*c_d
  C=2*K*2**d*100 # ensure loss safely smaller than half tolerance
  assert F(1,(p+1)**(d-1))<xi and r**d/(1+F(K,C))>F(1,2**d)-xi
  out.append(dict(arity=d,uniform_p=p,added_taps=M,period=L,constant_C=C,lower=str(r**d/(1+F(K,C))),zero_upper=str(F(1,(p+1)**(d-1)))))
  checks+=1
 return out
def check():return dict(physical=actual(),uniform_critical_budget_examples=jump())
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))
