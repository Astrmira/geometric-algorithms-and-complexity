from fractions import Fraction as F
from itertools import combinations
O=[(5,4,0,2,3,1),(4,5,2,0,1,3),(4,1,2,5,3,0)]
interval=lambda S,o:sum((o[i] in S)!=(o[i-1] in S) for i in range(6))==2
P=next(set(z) for z in combinations(range(6),3) if all(not interval(z,o) for o in O))
N=set(range(6))-P
def cross(u,v):return u[0]*v[1]-u[1]*v[0]
def sub(u,v):return tuple(a-b for a,b in zip(u,v))
def dot(u,v):return sum(a*b for a,b in zip(u,v))
S=lambda z:1 if z in P else -1
seen=set()
for o in O:
    a={}
    for pos,j in enumerate(o):
        t=F(pos+1,8);a[j]=((1-t*t)/(1+t*t),2*t/(1+t*t))
    assert all(cross(sub(a[o[j]],a[o[i]]),sub(a[o[k]],a[o[i]]))>0
        for i,j,k in combinations(range(6),3))
    p,q,r,s=next((i,k,j,l) if i in P else (j,l,i,k)
        for z in combinations(range(6),4) for i,j,k,l in [tuple(o[t] for t in z)]
        if S(i)==S(k)==-S(j)==-S(l))
    u,v=sub(a[q],a[p]),sub(a[r],a[s]); det=cross(u,v);assert det
    g=1
    while True:
        eps=F(1,2**g); g+=1; mp=1-eps*(len(P)-2); mn=1-eps*(len(N)-2)
        rhs=tuple(mn*a[r][i]-mp*a[p][i]+eps*(sum(a[j][i] for j in N-{r,s})
                   -sum(a[j][i] for j in P-{p,q})) for i in range(2))
        hp,hq=cross(rhs,v)/det,cross(u,rhs)/det
        h={j:eps for j in range(6)};h.update({p:mp-hp,q:hp,r:mn-hq,s:hq})
        if min(h.values())<=0:continue
        assert all(sum(S(j)*h[j]*a[j][i] for j in range(6))==0 for i in (0,1))
        assert sum(S(j)*h[j] for j in range(6))==0
        rows=[]
        for j in range(6):
            w=tuple(h[k]*(1-dot(a[j],a[k])) for k in range(6));w=tuple(t/sum(w) for t in w)
            assert sum(w)==1 and sum(S(k)*w[k] for k in range(6))==0
            assert all(w[k]==0 if k==j else w[k]>0 for k in range(6))
            rows.append(w)
        if seen.intersection(rows):continue
        assert len(set(rows))==6
        seen.update(rows);break
assert len(seen)==18
print("three cycles, uncovered partition",sorted(P),sorted(N),"rational distinct contact rows",len(seen))
