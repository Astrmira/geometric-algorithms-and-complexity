# Exact carry-factorization, cyclic smoothing, and real Voronoi-grid hierarchy.
from fractions import Fraction as F
from itertools import product
from collections import defaultdict,Counter
from bisect import bisect_right
from random import Random

# Positive stationary Markov on full binary alphabet, actual carries included.
pi=(F(2,3),F(1,3));T=((F(9,10),F(1,10)),(F(1,5),F(4,5)));C=F(4)
def mass(i,k):
    bits=tuple((i>>r)&1 for r in reversed(range(k)))
    p=pi[bits[0]]
    for a,b in zip(bits,bits[1:]):p*=T[a][b]
    return p
W={};M={};cyc={}
for k in range(1,9):
    B=2**k;ms=[mass(i,k) for i in range(B)];M[k]=ms
    d=[F(0)]*(2*B-1)
    ce=[F(0)]*B
    for i,j in product(range(B),repeat=2):
        w=(ms[i]*ms[j])**3;d[i+j]+=w;ce[(i+j)%B]+=w
    W[k]=d;cyc[k]=ce
    sm=[ms[(i-1)%B]+ms[i]+ms[(i+1)%B] for i in range(B)]
    sw=[F(0)]*B
    for i,j in product(range(B),repeat=2):sw[(i+j)%B]+=(sm[i]*sm[j])**3
    for s in range(B):
        assert ce[s]<=sw[s]<=81*sum(ce[(s+r+t)%B] for r,t in product([-1,0,1],repeat=2))
factor=0
for k,l in product(W,repeat=2):
    if k+l>8:continue
    out=[F(0)]*len(W[k+l]);cnt=[0]*len(out)
    for a,b in product(range(len(W[k])),range(len(W[l]))):
        s=a*2**l+b;out[s]+=W[k][a]*W[l][b];cnt[s]+=1
    assert max(cnt)<=2
    for true,approx in zip(W[k+l],out):
        assert C**(-6)*approx<=true<=C**6*approx
        factor+=1
print("Exact carry-factorization comparisons:",factor)

# Count ordinary and cyclic collisions of sum sequences over the extended block alphabet.
collisions=0
for base,depth in [(2,7),(3,6),(4,5),(5,4)]:
    count=Counter()
    for ss in product(range(2*base-1),repeat=depth):
        s=0
        for a in ss:s=s*base+a
        count[s]+=1;collisions+=1
    assert max(count.values())<=2**depth
    cy=Counter()
    for s,k in count.items():cy[s%(base**depth)]+=k
    assert max(cy.values())<=2**(depth+1)
print("Exact block carry collision tuples:",collisions)

# Arbitrary distinct rational angle stock, no prefix separation.
# Exact open Voronoi sum piercing by neighborhood hierarchy.
rng=Random(20261231)
covered=0
for b in [2,3,5]:
    for n in [4,9,25,40]:
        Bmax=b**14
        angles=sorted(F(i,Bmax) for i in rng.sample(range(Bmax),n))
        # use non-boundary tails at all mesh levels
        angles=[(v+F(1,3*Bmax))%1 for v in angles];angles.sort()
        active_by=[]
        for k in range(14):
            B=b**k;cnt=Counter(int(v*B) for v in angles)
            candidates={(i+off)%B for i in cnt for off in [-1,0,1]}
            act=[i for i in candidates if sum(cnt[j] for j in {(i-1)%B,i,(i+1)%B})>=3]
            active_by.append(act)
        # Ensure every centered neighborhood sparse at finer mesh eventually.
        for v in angles:
            B=b**15;i=int(v*B)
            assert sum(1 for w in angles if int(w*B) in {(i-1)%B,i,(i+1)%B})<=2
        grid=set()
        for k,act in enumerate(active_by):
            B=b**k
            sums={(i+j)%B for i,j in product(act,repeat=2)}
            step=F(1,8*b*B)
            for s in sums:
                lo=F(s,B)-F(1,b*B);hi=F(s+2,B)+F(1,b*B)
                while lo<=hi:grid.add(lo%1);lo+=step
        gs=sorted(grid)
        lift=[g+off for off in [-2,-1,0,1,2] for g in gs]
        V=[]
        for i,t in enumerate(angles):
            prev=angles[i-1] if i else angles[-1]-1
            nxt=angles[i+1] if i<n-1 else angles[0]+1
            V.append(((prev+t)/2,(t+nxt)/2))
        for i in range(n):
            for j in range(i+1,n):
                if j==i+1 or (i==0 and j==n-1):continue
                lo=V[i][0]+V[j][0];hi=V[i][1]+V[j][1]
                a=bisect_right(lift,lo)
                assert a<len(lift) and lift[a]<hi
                covered+=1
print("Exact cyclic neighborhood hierarchy pair demands:",covered)
