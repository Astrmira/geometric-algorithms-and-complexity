from random import Random
from fractions import Fraction as F
from collections import Counter
R=Random(77)
cycles=queries=0
for d in range(1,8):
 for L in range(1,d+2):
  for f in range(0,d+1,L):
    e=min(d,f+L-1)
    seen=Counter()
    for a in range(d+1):
        def ell(j):return max(0,d-j-a)
        b=ell(e)
        for k in range(b+1,ell(f)+1):seen[k]+=1
        assert max(seen.values(),default=0)<=L
        # one pooled pool at z=0; use only feasible padding through level e
        n=ell(f)-b
        X={v for v in range(1<<n) if R.randrange(3)} or {0}
        # General suffix / lattice test, with independently assigned zero nodes.
        P={j:{v>>(ell(f)-ell(j)) for v in X} for j in range(f,e+1)}
        w={(j,y):R.randrange(18) for j in P for y in range(1<<(j-f))}
        B=R.randrange(1,22)
        off=F(R.randrange(2*B),2)
        for y in range(1<<(e-f)):
            def weight(j):return w[j,y>>(e-j)]
            marks=[]
            S=0
            for j in P:
                if (off-S)%B<weight(j):marks.append(j)
                S+=weight(j)
            for s in range(1<<n):
                Y=[j for j in P if s>>(ell(f)-ell(j)) in P[j]]
                assert Y==list(range(Y[0],e+1))
                for l in Y:
                    cnt=0; hit=False
                    for j in range(l,e+1):
                        hit |= j in marks
                        cnt+=weight(j)
                        assert cnt<B or hit
                        queries+=1
        cycles+=1
print('chain-rule shift controls',cycles,'suffix lattice intervals',queries)
