#!/usr/bin/env python3
# Independent all-six enumeration by pair projection state and deletion parents.
import collections,itertools,json,base64,zlib,hashlib,pathlib,sys
A='ABCDEF'
N=len(A)
pairs=list(itertools.combinations(range(N),2))
touch=[[j for j,p in enumerate(pairs) if c in p] for c in range(N)]
def canonical(s):
    order=list(dict.fromkeys(s))
    return s.translate(str.maketrans(''.join(order),A[:len(order)]))
def enumerate_maximal():
    words=set();parents=set()
    runs=[0]*len(pairs);last=[-1]*len(pairs);count=[0]*N;s=[]
    def rec(k):
        if k==N:
            w=''.join(A[c] for c in s);words.add(w)
            seen=set()
            for i,c in enumerate(s):
                if count[c]>1 and not (i and i+1<len(s) and s[i-1]==s[i+1]):
                    v=w[:i]+w[i+1:]
                    # Canonical labels may change only on deleting a first occurrence.
                    if c not in seen:v=canonical(v)
                    parents.add(v)
                seen.add(c)
        for c in range(min(N,k+1)):
            if s and s[-1]==c:continue
            change=[j for j in touch[c] if last[j]!=c]
            if any(runs[j]==4 for j in change):continue
            old=[last[j] for j in change]
            for j in change:runs[j]+=1;last[j]=c
            s.append(c);count[c]+=1
            rec(max(k,c+1))
            s.pop();count[c]-=1
            for j,p in zip(change,old):runs[j]-=1;last[j]=p
    rec(0)
    assert parents<=words
    return len(words),words-parents
def readpack(d):
    assert d["encoding"]=="zlib/base64"
    raw=zlib.decompress(base64.b64decode(d["cert"],validate=True))
    assert hashlib.sha256(raw).hexdigest()==d["sha256"]
    return json.loads(raw)
def verify_bank(B):
    rows=cmp=0;gmin=None
    for w,(D,T,cs) in B.items():
        assert isinstance(D,int) and D==len(w)-1 and T==0
        assert len(cs)==N-1 and all(len(c)==4 and all(isinstance(x,int) for x in c) for c in cs)
        cs=[[0,0,0,0]]+cs
        T=list(range(-D,D+1,2));assert len(T)==len(w)
        for a,t in zip(w,T):
            v=[((c[3]*t+c[2]*D)*t+c[1]*D**2)*t+c[0]*D**3 for c in cs]
            for b,y in zip(A,v):
                if b!=a:
                    g=v[A.index(a)]-y;assert g>0
                    gmin=g if gmin is None else min(g,gmin);cmp+=1
            rows+=1
    return rows,cmp,gmin
if __name__=='__main__':
    B={}
    for f in sys.argv[1:]:
        b=readpack(json.loads(pathlib.Path(f).read_text()));assert set(B).isdisjoint(b);B.update(b)
    nw,M=enumerate_maximal();assert M==set(B)
    r,c,g=verify_bank(B)
    print(json.dumps({"words6":nw,"maximal6":len(M),"lengthCounts":dict(sorted(collections.Counter(map(len,M)).items())),"sampleRows":r,"strictComparisons":c,"minimumScaledGap":g,"allUniform":True},sort_keys=True))
