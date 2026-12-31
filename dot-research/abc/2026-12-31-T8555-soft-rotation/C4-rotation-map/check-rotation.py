# Exact integer angle circle map; all-pairs and independent bitset controls.
from itertools import combinations
from functools import lru_cache
from random import Random
from fractions import Fraction as F

def contains(a,u,P):
    return 0<(u-a[0])%P<a[1]

def boundary(gaps):
    # Physical points at cumulative gaps; angular period is doubled twice
    # so all endpoints and midpoint test directions are integers.
    D=sum(gaps);P=4*D;T=[];x=0
    for g in gaps:T.append(x);x+=g
    b=[2*(T[i-1]+T[i]) if i else 2*(T[-1]-D+T[0]) for i in range(len(T))]
    shift=b[0];b=[x-shift for x in b]
    assert b[0]==0 and b[-1]<P
    return b,P

def fast(b,P):
    n=len(b)
    def B(j):q,r=divmod(j,n);return q*P+b[r]
    def ok(i,j):return (j-i)%n not in (0,1,n-1)
    def succ(x):
        base,u=divmod(x,P);base*=P;j=n;best=None
        for i in range(n):
            t=u-b[i]
            while B(j-1)>=t:j-=1
            jj=j
            while not ok(i,jj):jj+=1
            assert 0<=jj-j<=3
            l=b[i]+B(jj);r=B(i+1)+B(jj+1)
            assert l>=u and r>l
            cand=(r+base,l+base,i,jj%n)
            if best is None or cand<best:best=cand
        return best
    def pred(x):
        base,u=divmod(x,P);base*=P;j=n-1;best=None
        for i in range(n):
            t=u-b[i]
            while B(j)>=t:j-=1
            jj=j
            while not ok(i,jj):jj-=1
            assert 0<=j-jj<=3
            l=b[i]+B(jj)+base
            assert l<x
            if best is None or l>best:best=l
        return best
    return succ,pred

def full(b,P):
    # Explicit unordered physical pairs, generated independently.
    n=len(b);v=b+[P];arcs=[]
    for i,j in combinations(range(n),2):
        if j-i in (1,n-1):continue
        l=v[i]+v[j];r=v[i+1]+v[j+1]
        assert 0<r-l<P
        arcs.append((l%P,r-l))
    return arcs

def oracle_succ(arcs,P,x):
    return min(x+(l-x)%P+w for l,w in arcs)

def oracle_pred(arcs,P,x):
    return max(x-((x-l)%P or P) for l,w in arcs)

def probes(arcs,P):
    ends=sorted({e%P for l,w in arcs for e in (l,l+w)})
    return ends,[(x+(ends[i+1] if i+1<len(ends) else ends[0]+P))//2%P
                 for i,x in enumerate(ends)]

def oracle_stab(arcs,P):
    # Standard direct arc-list exact line-greedy after each endpoint cell cut.
    ends,mid=probes(arcs,P);best=len(arcs)
    for cut in mid:
        rest=[]
        for l,w in arcs:
            if contains((l,w),cut,P):continue
            a=(l-cut)%P
            assert a+w<=P
            rest.append((a+w,a))
        rest.sort()
        val=1;last=-1
        for r,l in rest:
            if l>=last:val+=1;last=r
        best=min(best,val)
    return best

def oracle_pack(arcs,P):
    ends,mid=probes(arcs,P);best=0
    for cut in ends:
        rest=[]
        for l,w in arcs:
            a=(l-cut)%P
            if a+w<=P:rest.append((a+w,a))
        rest.sort();val=0;last=-1
        for r,l in rest:
            if l>=last:val+=1;last=r
        best=max(best,val)
    return best

def exact_setcover(arcs,P):
    # Independent combinatorial optimum on all midpoint incidence masks.
    _,dirs=probes(arcs,P)
    masks=set(sum(1<<i for i,a in enumerate(arcs) if contains(a,d,P)) for d in dirs)
    masks=sorted(masks,key=int.bit_count,reverse=True);maximal=[]
    for z in masks:
        if z and not any(z&w==z for w in maximal):maximal.append(z)
    by=[tuple(w for w in maximal if w>>i&1) for i in range(len(arcs))]
    @lru_cache(None)
    def solve(unhit):
        if not unhit:return 0
        inds=[i for i in range(len(arcs)) if unhit>>i&1]
        i=min(inds,key=lambda i:len(by[i]))
        return 1+min(solve(unhit&~w) for w in by[i])
    return solve((1<<len(arcs))-1)

def floyd(succ,P,x):
    def step(t):return succ(t)[0]%P
    a=step(x%P);b=step(step(x%P))
    while a!=b:a=step(a);b=step(step(b))
    a=x%P;tail=0
    while a!=b:a=step(a);b=step(b);tail+=1
    e=a;z=succ(e)[0];q=1
    while z%P!=e:z=succ(z)[0];q+=1
    assert (z-e)%P==0
    p=(z-e)//P;assert p>0
    return e,q,p,tail

def directions(es,pred,P):
    eps=F(min(e-pred(e) for e in es),2)
    assert eps>0
    return [(e-eps)%P for e in es]

def stab_witness(succ,pred,P,x):
    e=x;es=[]
    while True:
        e=succ(e)[0]
        if e>=x+P:es.append(x+P);break
        es.append(e)
    return directions(es,pred,P),len(es)

def pack_witness(succ,P,x,k):
    e=x;ws=[]
    for i in range(k):
        r,l,a,b=succ(e);assert l>=e and r>l
        ws.append((l%P,r-l));e=r
    assert e<=x+P
    return ws

def max_incidence(arcs,P):
    _,dirs=probes(arcs,P)
    return max(sum(contains(a,d,P) for a in arcs) for d in dirs)

rng=Random(470018)
banks=[]
for n in range(4,14):
    banks.append(([1]*n,"regular"))
    banks.append(([1]*(n-1)+[101],"one-large"))
    banks.append(([2**j for j in range(n)],"geometric"))
    for t in range(9):
        banks.append(([rng.randrange(1,62) for i in range(n)],"random"))
# Extra highly heterogeneous triple-group point stocks recovered as gaps.
for m in [4,5,7,9]:
    R=16;D=100*m*R**(m-1)
    turns=[]
    for i in range(m):
        a=D*i//m;h=R**(m-1-i)
        turns.extend([(a-2*h)%D,(a+h)%D,(a+5*h)%D])
    turns.sort()
    banks.append(([turns[(i+1)%len(turns)]-t if i+1<len(turns) else turns[0]+D-t
                   for i,t in enumerate(turns)],"thin-triples"))

counts=dict(stocks=0,pairs=0,queries=0,bitset=0,cycle_steps=0,
            fractional_primal_checks=0,fractional_dual_checks=0,
            actual_cover_checks=0,actual_packing_checks=0,
            exact_windings=0,off_endpoint_starts=0,plus_one=0)
max_n=max_q=max_p=0
for gaps,kind in banks:
    n=len(gaps);b,P=boundary(gaps);arcs=full(b,P);succ,pred=fast(b,P)
    counts['stocks']+=1;counts['pairs']+=len(arcs);max_n=max(max_n,n)
    ends,mid=probes(arcs,P)
    queryset=set(ends+mid+[rng.randrange(-2*P,3*P) for _ in range(12)])
    for x in queryset:
        r,l,i,j=succ(x)
        assert r==oracle_succ(arcs,P,x) and pred(x)==oracle_pred(arcs,P,x)
        assert l>=x and (l%P,r-l) in arcs
        counts['queries']+=1
    # All-pair exact E and nu; independent bitset cover additionally.
    E=oracle_stab(arcs,P);nu=oracle_pack(arcs,P)
    if n<=8:
        assert E==exact_setcover(arcs,P);counts['bitset']+=1
    start=rng.randrange(P)
    counts['off_endpoint_starts']+=start not in ends
    e,q,p,tail=floyd(succ,P,start);max_q=max(max_q,q);max_p=max(max_p,p)
    # Rotation speed must agree even from another starting residue.
    e2,q2,p2,tail2=floyd(succ,P,rng.randrange(P))
    assert p*q2==p2*q
    assert E==(q+p-1)//p and nu==q//p
    assert E>=nu and E-nu<=1
    # Independently verify full winding cycle and q/p primal-dual certificates.
    es=[e];ws=[]
    for j in range(q):
        r,l,i,k=succ(es[-1]);es.append(r)
        assert l>=es[-2];ws.append((l%P,r-l))
    assert es[-1]==es[0]+p*P and len({x%P for x in es[:-1]})==q
    counts['cycle_steps']+=q
    ds=directions(es[1:],pred,P)
    for a in arcs:
        assert sum(contains(a,d,P) for d in ds)>=p
        counts['fractional_primal_checks']+=1
    assert max_incidence(ws,P)<=p
    counts['fractional_dual_checks']+=len(probes(ws,P)[1])
    # Check the average winding identity, derive actual optimal directions
    # and disjoint witnesses for both inequalities, including equalities.
    def at(t):
        cyc,ind=divmod(t,q);return es[ind]+cyc*p*P
    for k,up in [(E,True),(nu,False)]:
        disp=[at(t+k)-at(t) for t in range(q)]
        assert sum(disp)==k*p*P
        counts['exact_windings']+=sum(x==P for x in disp)
        if up:
            t=next(t for t in range(q) if disp[t]>=P)
            ds,kactual=stab_witness(succ,pred,P,at(t))
            assert kactual==E and all(any(contains(a,d,P) for d in ds) for a in arcs)
            counts['actual_cover_checks']+=len(arcs)
        else:
            t=next(t for t in range(q) if disp[t]<=P)
            chosen=pack_witness(succ,P,at(t),k)
            assert max_incidence(chosen,P)<=1
            counts['actual_packing_checks']+=len(chosen)
    # Arbitrary seed always gets E or E+1, with actual strict coverage.
    ds,k=stab_witness(succ,pred,P,start)
    assert E<=k<=E+1 and all(any(contains(a,d,P) for d in ds) for a in arcs)
    counts['actual_cover_checks']+=len(arcs);counts['plus_one']+=k==E+1

print("Exact control counts:",counts)
print("Largest stock",max_n,"largest cycle q",max_q,"largest winding p",max_p)
print("MATCH")
