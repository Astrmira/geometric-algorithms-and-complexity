from fractions import Fraction as F
from itertools import product
from math import ceil
from bisect import bisect_right
import random,json

def layer(S,q,b,M):
 p=max(S)+1;L=M*q;S1=set(range(q,L,q));S0=set(S);assert not S0&S1
 assert b>=p and b<=q-p
 J=set(range(b,q-p+1));R=set(range(b,q-p+1,2))
 B0={j*q+r for j in range(M)for r in range(b)};B1=R.copy();B=B0|B1
 W={(x-s)%L for x in B for s in S0|S1}
 for j in range(1,M):
  assert {r for r in J if j*q+r in W}==R
 m=sum(r not in R and r-1 in R and r+1 in R for r in J)
 rcount=sum(i not in W and (i-1)%L in W for i in range(L))
 assert rcount>=(M-1)*m
 return tuple(sorted(S0|S1)),B,W,m,rcount,L
def symbolic():
 data=[];tests=layers=isolated=0
 for S in ((0,),(0,1),(0,2,5),(0,1,4,8),(0,11,17),tuple(range(24))):
  p=max(S)+1
  for rho in (F(1,9),F(1,12),F(1,20)):
   q=ceil(F(p+4,1)/rho);b=ceil(rho*q);M=ceil(1/rho)
   A,B,W,m,r,L=layer(S,q,b,M);delta=F(len(B),L);eta=F(r,L)
   assert delta>=rho and eta>=F(1,2)-3*rho
   layers+=M-1;isolated+=(M-1)*m;tests+=1
   data.append(dict(span=p,rho=str(rho),period=L,wide_density=str(delta),literal_run_density=str(eta)))
 return dict(support_constructions=tests,good_layer_checks=layers,isolated_run_witnesses=isolated,examples=data)
def actual():
 rng=random.Random(139114);guards=widths=pairs=far=conflicts=retained=windows=banks=norm_tests=0
 for S,q,b,M in [((0,1),8,2,3),((0,2),12,3,3),((0,1,4),16,5,3)]:
  p=max(S)+1;A,B,W,m,r,L=layer(S,q,b,M);span=max(A)+1;delta=F(len(B),L)
  G=set(range(q,L,q));z=[int(i in B)for i in range(L)]
  for eps,d in product((F(1,5),F(1,10**6),F(1,10**12)),(2,3)):
   w=[eps/len(G) if s in G else (1-eps)/len(S)for s in A]
   assert sum(w)==1 and min(w)>0
   old={s:F(1,len(S))for s in S}
   for nu in (lambda s:1,lambda s:(1+s)**2,lambda s:2**s):
    assert sum(nu(s)*abs(v-old.get(s,0))for s,v in zip(A,w))==eps*(sum(nu(s)*t for s,t in old.items())+sum(F(nu(s),len(G))for s in G))
    # The calculation above uses exact rational weighting in each branch.
    norm_tests+=1
   k=span+2*L+10 if d==2 else span+L+10;C=F(2);H=C*k**(d-1)/4;Q=k**(d+1);mu=min(w)
   n=[0]
   for i in range(k-1):n.append(n[-1]+z[i%L])
   Fidx=[sum(v*n[i+s]for s,v in zip(A,w))for i in range(k-span+1)]
   claim=[i%L not in W for i in range(k-span)]
   I=[i for i in range(1,len(claim))if claim[i] and not claim[i-1]]
   assert I
   for i in I:assert Fidx[i+1]==Fidx[i];widths+=1
   for i in range(len(Fidx)-L):assert Fidx[i+L]-Fidx[i]==len(B)
   for j,x in enumerate(I):
    for y in I[j+1:]:
     assert Fidx[y]-Fidx[x]>=mu;pairs+=1
     if y-x>=2*L:
      assert Fidx[y]-Fidx[x]>=delta*(y-x)/2;far+=1
   T=[H*(1+F(rng.randrange(Q),Q-1))for j in range(d)]
   ydata=[]
   for t in T:
    x=[i+(t-1)*n[i]for i in range(k)]
    g=[b-a for a,b in zip(x,x[1:])]
    assert min(g)==1 and max(g)/min(g)<=C*k**(d-1)
    y=[sum(v*x[i+s]for s,v in zip(A,w))for i in range(k-span+1)]
    a=sum(v*s for s,v in zip(A,w))
    assert y==[i+a+(t-1)*Fidx[i]for i in range(len(y))]
    assert all(y[i+1]-y[i]==1 for i in I)
    ydata.append([y[i]for i in I]);guards+=len(y)
   E=sorted(sum(u)for u in product(*ydata));N=len(E)
   e=sum(bisect_right(E,v+d)-i-1 for i,v in enumerate(E))
   kept=[];end=None
   for x in E:
    if end is None or x>end:kept.append(x);end=x+d
   assert all(kept[i]+d<kept[i+1]for i in range(len(kept)-1))
   assert len(kept)>=F(N*N,N+2*e)
   conflicts+=e;retained+=len(kept);windows+=N;banks+=1
 return dict(physical_banks=banks,guard_formulas=guards,width_one_run_starts=widths,narrow_index_pairs=pairs,dense_period_far_checks=far,actual_sum_windows=windows,strict_retained=retained,actual_conflicts=conflicts,weighted_norm_identities=norm_tests)
def optimization():
 tests=0
 for d,m in product(range(2,13),range(9,100)):
  K0=16*d*(2*d*3**(d-1));rho=F(1,m);C=K0*m*m
  assert F(K0,1)/(rho*C)==rho
  L=(F(1,2)-3*rho)**d/(1+rho)
  assert F(1,2**d)-L <= (3*d+1)*rho
  tests+=1
 return tests
def check():return dict(symbolic=symbolic(),physical=actual(),universal_optimization_controls=optimization())
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))
