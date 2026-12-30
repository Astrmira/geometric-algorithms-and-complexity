#!/usr/bin/env python3
from itertools import combinations
import json
A="ABCDE"
def ds(w):
    if any(x==y for x,y in zip(w,w[1:])):return False
    for a,b in combinations(set(w),2):
        pr=[x for x in w if x in (a,b)]
        if 1+sum(x!=y for x,y in zip(pr,pr[1:]))>4:return False
    return True
def audit_block(b,L,R):
    l,r=len(L),len(R);m=l+r
    assert len(b)<=(3*m-2 if l and r else 2*m-1)
    sameL=sameR=0;first=set();last=set()
    for c in set(b):
        p=[i for i,x in enumerate(b) if x==c]
        for i,j in zip(p,p[1:]):
            ch=set(b[i+1:j]);assert ch and c not in ch
            if c in L:
                if ch&L:sameL+=1
                else:
                    h=b[i+1];assert h in R and b.index(h)==i+1 and h not in first;first.add(h)
            else:
                if ch&R:sameR+=1
                else:
                    h=b[j-1];assert h in L and b.rindex(h)==j-1 and h not in last;last.add(h)
    assert sameL<=max(0,l-1) and sameR<=max(0,r-1) and len(first)<=r and len(last)<=l
    assert sameL+sameR+len(first)+len(last)==len(b)-m
    return len(first)+len(last)
def rec(w,k,N,out):
    if k==N:
        out["words"]+=1;first={c:w.index(c) for c in set(w)};last={c:w.rindex(c) for c in set(w)}
        if max(first.values())<min(last.values()):
            out["commonCut"]+=1;assert len(w)<=4*N-4;out["maxCommon"]=max(out["maxCommon"],len(w))
        for i in range(len(w)):
            used=set()
            for j in range(i+1,len(w)+1):
                used.add(w[j-1])
                if any(first[c]>=i and last[c]<j for c in used):continue
                L={c for c in used if first[c]<i};R=used-L
                assert all(last[c]>=j for c in R)
                out["noLocalBlocks"]+=1;out["blockRows"]+=j-i
                out["crossCharges"]+=audit_block(w[i:j],L,R)
    for c in A[:min(N,k+1)]:
        v=w+c
        if ds(v):rec(v,max(k,A.index(c)+1),N,out)
for n in range(2,6):
    z={"n":n,"words":0,"commonCut":0,"maxCommon":0,"noLocalBlocks":0,"blockRows":0,"crossCharges":0}
    rec("A",1,n,z);assert z["maxCommon"]==4*n-4
    print(json.dumps(z,sort_keys=True),flush=True)
