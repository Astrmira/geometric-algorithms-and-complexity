from fractions import Fraction as F
from itertools import combinations,product
from math import comb,exp,log
def dc(V,W):
    D={v:sum((w for e,w in W.items() if v in e),F(0)) for v in V}
    C={(v,u):sum((w for e,w in W.items() if v in e and u in e),F(0)) for v in V for u in V if u!=v}
    return D,C
refine,forbid,sens,enum=0,0,0,0
for N in range(5,10):
  V=list(range(N))
  for r in range(2,min(5,N)+1):
    W={e:F(1+(sum(e)*17+e[0]*13)%3,2*comb(N-1,r-1)) for e in combinations(V,r)}
    D,C=dc(V,W);tau=max(C.values());eps=max(abs(d-1) for d in D.values())
    for k in range(2,r):
      U={}
      for e,w in W.items():
        for s in combinations(e,k):U[s]=U.get(s,F(0))+F(r,k)*w/comb(r,k)
      Du,Cu=dc(V,U)
      assert Du==D
      for p in C:
        assert Cu[p]==F(k-1,r-1)*C[p]
        refine+=1
    th=F(1,100)
    for v in V:
      non=[f for f in W if v not in f]
      L={f:sum(C[v,u] for u in f) for f in non}
      A=sum(th*W[f]*L[f] for f in non)
      assert A<=th*max(D.values())*(r-1)*D[v]
      assert sum(th*W[f]*L[f]**2 for f in non)<=r*tau*A
      sens+=2
      E=F(0);incident=[e for e in W if v in e]
      for e in incident:
        Fs=[f for f in non if set(f)&(set(e)-{v})]
        T=sum((W[f] for f in Fs),F(0))
        Tsum=sum(D[u] for u in e if u!=v)
        assert T<=Tsum
        assert Tsum-T<=(r-1)*tau+comb(r-1,2)*tau
        assert abs(T-(r-1))<=(r-1)*eps+(r-1)*tau+comb(r-1,2)*tau
        P=F(1)
        for f in Fs:P*=1-th*W[f]
        E+=W[e]*P
        forbid+=3
      if len(non)<=7:
        val=F(0)
        for bits in product([0,1],repeat=len(non)):
          prob=F(1);gone=set()
          for f,b in zip(non,bits):
            prob*=th*W[f] if b else 1-th*W[f]
            if b:gone.update(f)
          val+=prob*sum((W[e] for e in incident if not (set(e)&gone)),F(0))
        assert val==E
        enum+=1
# Closed-form continuous optimum and conservative discrete schedule controls.
sched=0
for r in [200,600,1400]:
  for x in [.5,1,1.8,2,2.2,4,8]:
    B=x*r
    if B<=2*r:
      c=B/2;s0=0;formula=4/B
      m=lambda s:c*exp(-s/2)
    else:
      c=r;s0=B/r-2;formula=(1+exp(-s0))/r
      m=lambda s:r if s<=s0 else r*exp(-(s-s0)/2)
    ds=1e-3;cost=budget=0.;s=0.
    # Integrate full continuous rank profile and compare exact formulas.
    while s<max(s0,0)+42:
      t=s+ds/2;budget+=ds*m(t);cost+=ds*exp(-t)/m(t);s+=ds
    assert abs(budget/B-1)<1e-6 and abs(cost/formula-1)<1e-6
    # Actual downward integer profile truncated before tiny ranks.
    ds=.002;s=0.;co=bu=0.;last=r
    while int(m(s))>=r**(1/3):
      rr=int(m(s));assert rr<=last;last=rr
      co+=ds*exp(-s)/rr;bu+=ds*(rr-1);s+=ds
    assert bu<=B+ds*r+1e-7
    # Singleton terminal tail finite (asymptotically lower order).
    assert co+exp(-s)<formula*1.5
    sched+=1
print("MATCH",refine,forbid,sens,enum,sched)
