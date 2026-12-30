#!/usr/bin/env python3
"""Independent exact replay (stdlib only). Pass witness-1.json, -2, -3."""
import itertools, json, sys, pathlib, collections
A="ABCDE"
def ds(w):
    if any(a==b for a,b in zip(w,w[1:])): return False
    for a,b in itertools.combinations(set(w),2):
        pr=[x for x in w if x in (a,b)]
        if 1+sum(x!=y for x,y in zip(pr,pr[1:]))>4: return False
    return True
def allwords():
    words=set()
    def rec(w,k):
        if k==5: words.add(w)
        for x in A[:min(5,k+1)]:
            r=w+x
            if ds(r): rec(r,max(k,A.index(x)+1))
    rec("A",1)
    return words
def maximal(w):
    return not any(ds(w[:i]+a+w[i:]) for i in range(len(w)+1) for a in A)
def val(c,t,D):
    # Exact shared denominator D**4 for coefficient/time rational grid.
    return ((c[3]*t+c[2]*D)*t+c[1]*D**2)*t+c[0]*D**3
def verify(bank,D):
    W=allwords()
    M={w for w in W if maximal(w)}
    assert M==set(bank)
    nrows=ncomp=0; minpow=None
    for w,(ts,cs) in bank.items():
        assert len(ts)==len(w) and len(cs)==5 and all(len(c)==4 for c in cs)
        assert all(isinstance(x,int) for x in ts) and all(isinstance(x,int) for c in cs for x in c)
        assert all(x<y for x,y in zip(ts,ts[1:]))
        for a,t in zip(w,ts):
            powers=[val(c,t,D) for c in cs];k=A.index(a)
            for j in range(5):
                if j!=k:
                    gap=powers[k]-powers[j];assert gap>0
                    minpow=gap if minpow is None else min(gap,minpow);ncomp+=1
            nrows+=1
    print(json.dumps({"words5":len(W),"maximal5":len(M),"lengthCounts":dict(sorted(collections.Counter(map(len,M)).items())),"sampleRows":nrows,"strictComparisons":ncomp,"minimumScaledGap":str(minpow),"D":D},sort_keys=True))
if __name__=="__main__":
    bank={};D=None
    for f in sys.argv[1:]:
        x=json.loads(pathlib.Path(f).read_text())
        if D is None: D=x["denominator"]
        assert D==x["denominator"] and not set(bank)&set(x["witnesses"])
        bank.update(x["witnesses"])
    verify(bank,D)
