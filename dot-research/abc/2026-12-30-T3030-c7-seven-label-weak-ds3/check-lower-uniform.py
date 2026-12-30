#!/usr/bin/env python3
import sys,pathlib,json,itertools
A="ABCDE"
def ds(w):
    if any(a==b for a,b in zip(w,w[1:])):return False
    for a,b in itertools.combinations(set(w),2):
        r=[x for x in w if x in (a,b)]
        if 1+sum(x!=y for x,y in zip(r,r[1:]))>4:return False
    return True
def exact(B):
    counts={}
    for N in range(2,6):
        W=set()
        def rec(w,k):
            if k==N:W.add(w)
            for c in A[:min(N,k+1)]:
                if ds(w+c):rec(w+c,max(k,A.index(c)+1))
        rec("A",1)
        M={w for w in W if not any(ds(w[:i]+c+w[i:]) for c in A[:N] for i in range(len(w)+1))}
        assert M=={w for w in B if len(set(w))==N}
        r=cmp=0;gmin=None
        for w in M:
            D,C=B[w]
            assert D==len(w)-1 and len(C)==N-1
            C=[[0,0,0,0]]+C
            for v,t in zip(w,range(-D,D+1,2)):
                y=[((c[3]*t+c[2]*D)*t+c[1]*D**2)*t+c[0]*D**3 for c in C]
                for u,z in enumerate(y):
                    if u==A.index(v):continue
                    g=y[A.index(v)]-z;assert g>0;gmin=g if gmin is None else min(gmin,g);cmp+=1
                r+=1
        counts[N]={"words":len(W),"maximal":len(M),"rows":r,"comparisons":cmp,"minScaledGap":gmin}
    print(json.dumps(counts,sort_keys=True))
if __name__=='__main__':exact(json.loads(pathlib.Path(sys.argv[1]).read_text()))
