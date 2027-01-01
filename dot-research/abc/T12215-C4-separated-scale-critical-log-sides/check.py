from fractions import Fraction as F
from itertools import combinations,product
from math import exp
# Exact one-round sensitivity/conditional variance for nonuniform degrees.
cases,varsens,conditional=0,0,0
for N in [4,5]:
  V=list(range(N))
  for R in [2,3]:
    edges=list(combinations(V,R))
    W={e:F(1+sum(e)%3,5) for e in edges}
    D={v:sum((w for e,w in W.items() if v in e),F(0)) for v in V}
    C={(v,u):sum((w for e,w in W.items() if v in e and u in e),F(0)) for v in V for u in V if u!=v}
    tau=max(C.values());th=F(1,20)
    for v in V:
      Fs=[f for f in edges if v not in f]
      inc=[e for e in edges if v in e]
      if len(Fs)>10:continue
      vals=[]
      for bits in product([0,1],repeat=len(Fs)):
        prob=F(1);gone=set()
        for f,b in zip(Fs,bits):
          q=th*W[f];prob*=q if b else 1-q
          if b:gone.update(f)
        y=sum((W[e] for e in inc if not set(e)&gone),F(0));vals.append((prob,y))
      assert sum(p for p,y in vals)==1
      me=sum(p*y for p,y in vals)
      var=sum(p*(y-me)**2 for p,y in vals)
      L={f:sum(C[v,u] for u in f) for f in Fs}
      bd=sum(th*W[f]*(1-th*W[f])*L[f]**2 for f in Fs)
      assert var<=bd
      varsens+=1
      eprod=F(0)
      for e in inc:
        bad=[f for f in Fs if set(f)&(set(e)-{v})]
        prod=F(1)
        for f in bad:prod*=1-th*W[f]
        eprod+=W[e]*prod
        Wee=sum(W[f] for f in bad)
        sumd=sum(D[u] for u in e if u!=v)
        assert 0<=sumd-Wee<=(R-1+((R-1)*(R-2))//2)*tau
        conditional+=1
      assert me==eprod
      cases+=1
# Exact transition identities on integer powers n=t^(5j-1).
scales=0
for j in range(2,30):
  t=3;n=t**(5*j-1)
  for L in [F(1,7),F(1),F(7)]:
    H=F(1,t**(6*j))*L;mu=n**6*H**5
    assert mu**j/H==L**(5*j-1)
    assert H*mu==n**6*H**6
    scales+=2
# moving near separation/codegree geometric mean algebra (squares exact).
for k in range(2,15):
    H=F(1,10**20);mu=F(1,10)
    r=k-1
    if H<mu**r:
      df2=H*mu**r;d02=H/mu**r
      assert df2/(mu**(2*r))==d02
      assert H**2/df2==d02
      assert H**2/(d02*mu**(2*r))==d02
      scales+=3
# numerical finite-round cover count bound tends N/R as theta small/T large.
rounds=0
for R in [2,3,5,9]:
 for th in [.02,.01,.005]:
    T=int(20/th)
    ratio=th/(1-exp(-th))+R*exp(-th*T)
    assert 1<ratio<1+th
    rounds+=1
print("MATCH",cases,varsens,conditional,scales,rounds)
