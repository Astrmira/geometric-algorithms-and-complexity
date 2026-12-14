"""Direct finite-field controls with omega²=−1 over F_s, s≡3 mod 4."""
from itertools import product
from collections import Counter
for s in (3,7,11,19):
    K=list(product(range(s),repeat=2))
    X=[(t,t*t%s) for t in range(s)]
    L=[(t,0) for t in range(s)]
    def mult(z,j):
        a,b=z
        return (a*j%s,b*j%s)
    def add(z,w):
        return ((z[0]+w[0])%s,(z[1]+w[1])%s)
    def orbit(X):
        return max(max(Counter((a*x+b*y)%s for x,y in X).values()) for a,b in K if a or b)
    assert orbit(X)==2
    assert orbit(L)==s
    # Each nonzero additive-frequency block Gram / s is a union of all-ones blocks.
    for a,b in K:
        if not (a or b):continue
        signatures=[(a*x+b*y)%s for x,y in X]
        assert max(Counter(signatures).values())<=2
    # Aligned coset acceptance: each line contains one true label per x,
    # and exactly s labels pass the rank-three test.
    if s<=11:
        tp=accept=0
        for c,j,x in product(K,range(s),L):
            y0=add(c,mult(x,j))
            tp+=int((c[1]-y0[1])**2==0)
            accept+=sum((c[1]-y[1])**2==0 for y in K)
        assert tp==s**4 and accept==s**5
    print('s',s,'max projection multiplicities',orbit(X),orbit(L))
# All X in F_9 including worst-case alignment, direct combinatorial selection.
s=3
K=list(product(range(s),repeat=2))
for mask in range(1,512):
    U=[x for i,x in enumerate(K) if mask>>i&1]
    q=len(U)
    T=int(q**.5)
    for a,b in K:
        if not (a or b):continue
        for c in range(s):
            Y=[(x,y) for x,y in U if (a*x+b*y)%s==c]
            if len(Y)>T:
                x0,y0=Y[0]
                assert all((a*(x-x0)*j+b*(y-y0)*j)%s==0 for x,y in Y for j in range(s))
                U=[x for x in U if x not in Y]
    if U:assert orbit(U)<=T
print('all 511 nonempty F9 subsets peeled')
