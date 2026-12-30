#!/usr/bin/env python3
"""Exact seven-letter exceptional uniform-no, nonuniform-yes checker."""
import json,itertools,sys,pathlib
A='ABCDEFG'
def ds(w):
    if any(a==b for a,b in zip(w,w[1:])):return False
    for a,b in itertools.combinations(A,2):
        r=[x for x in w if x in (a,b)]
        if 1+sum(x!=y for x,y in zip(r,r[1:]))>4:return False
    return True
def exact(B):
    nterms=rows=comp=0;mingap=None
    for w,(dual,pos) in B.items():
        assert set(w)==set(A) and ds(w)
        # Independently check maximality, not merely compare to the search list.
        assert not any(ds(w[:i]+c+w[i:]) for c in A for i in range(len(w)+1))
        M=[[0]*4 for _ in A]
        for i,u,z in dual:
            assert isinstance(i,int) and 0<=i<len(w) and isinstance(u,int) and 0<=u<len(A)
            v=A.index(w[i]);assert u!=v and isinstance(z,int) and z>0
            # Use raw index i instead of the generator's centered T; a common affine
            # reparametrization preserves the moment-balance system.
            for k in range(4):M[v][k]+=z*i**k;M[u][k]-=z*i**k
            nterms+=1
        assert dual and all(x==0 for c in M for x in c)
        D,T,C=pos
        assert isinstance(D,int) and D>0 and len(T)==len(w)
        assert all(isinstance(x,int) for x in T) and all(a<b for a,b in zip(T,T[1:]))
        assert len(C)==len(A) and all(len(c)==4 and all(isinstance(x,int) for x in c) for c in C)
        for v,t in zip(w,T):
            y=[((c[3]*t+c[2]*D)*t+c[1]*D*D)*t+c[0]*D**3 for c in C]
            for u,z in enumerate(y):
                if u==A.index(v):continue
                g=y[A.index(v)]-z;assert g>0;mingap=g if mingap is None else min(mingap,g);comp+=1
            rows+=1
    out={"uniformInfeasible":len(B),"nonuniformFeasible":len(B),"positiveDualTerms":nterms,"nonuniformRows":rows,"strictComparisons":comp,"minScaledGap":str(mingap)}
    print(json.dumps(out,sort_keys=True))
if __name__=='__main__':exact(json.loads(pathlib.Path(sys.argv[1]).read_text())['words'])
