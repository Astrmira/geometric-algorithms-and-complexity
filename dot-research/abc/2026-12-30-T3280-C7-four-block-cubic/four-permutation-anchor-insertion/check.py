#!/usr/bin/env python3
"""Independent exact controls for inserting a common anchor into four DS3 permutation blocks."""
import itertools,random,json,hashlib
T=range(4)
def ds3_pair(w,a,b):
    r=0;p=None
    for z in w:
        if z in (a,b) and z!=p:p=z;r+=1
    return r<=4
def ds3(blocks):
    w=sum(blocks,())
    return all(ds3_pair(w,a,b) for a,b in itertools.combinations(set(w),2))
def sig_opts(mask):
    J=[j for j in T if mask>>j&1];out=[]
    for signs in itertools.product((False,True),repeat=len(J)):
        d=dict(zip(J,signs));w=sum(((("B","A") if d[j] else ("A","B")) if j in d else ("A",) for j in T),())
        if ds3_pair(w,"A","B"):out.append(d)
    return out
opts={mask:sig_opts(mask) for mask in range(1,15)}
force={(mask,j):({d[j] for d in oo}.pop() if len({d[j] for d in oo})==1 else None) for mask,oo in opts.items() for j in T if mask>>j&1}
def anchor(blocks):
    labels=sorted(set(sum(blocks,())));masks={a:sum(1<<j for j in T if a in blocks[j]) for a in labels}
    full=[a for a in labels if masks[a]==15]
    assert len(full)<=1
    if full:return blocks,False
    n=len(labels)
    new=[]
    for j,b in enumerate(blocks):
        f=[force[masks[a],j] for a in b]
        assert not any(f[i] is False and f[k] is True for i in range(len(f)) for k in range(i+1,len(f)))
        if j<2:cut=next((i for i,s in enumerate(f) if s is False),len(b))
        else:cut=max([0]+[i+1 for i,s in enumerate(f) if s is True])
        new.append(b[:cut]+(n,)+b[cut:])
    new=tuple(new)
    for a in labels:
        S={j:new[j].index(a)<new[j].index(n) for j in T if a in new[j]}
        assert S in opts[masks[a]],(blocks,a,S,opts[masks[a]])
    assert ds3(new)
    return new,True
def pair_test():
    cases=valid=checks=0
    for a,b in itertools.product(range(1,15),repeat=2):
        J=[j for j in T if a>>j&1 and b>>j&1]
        for order in itertools.product((0,1),repeat=len(J)):
            d=dict(zip(J,order));B=tuple(((0,1) if d[j]==0 else (1,0)) if j in d else (0,) if a>>j&1 else (1,) if b>>j&1 else () for j in T)
            cases+=1
            if not ds3(B):continue
            valid+=1
            for j in J:
                x,y=B[j];m=(a,b)
                assert not(force[m[x],j] is False and force[m[y],j] is True)
                checks+=1
    return dict(pair_cases=cases,valid_pair_cases=valid,common_band_checks=checks)
def main():
    print(json.dumps(dict(kind='pair_table',**pair_test())),flush=True)
    sha=hashlib.sha256();total=[0,0,0]
    def record(B,stats):
        C,added=anchor(B);stats[0]+=1;stats[1]+=added;stats[2]+=len(sum(C,()))
        sha.update(json.dumps([B,C],separators=(',',':')).encode()+b'\n')
    for n in range(1,4):
        stock=[p for k in range(n+1) for p in itertools.permutations(range(n),k)]
        stats=[0,0,0];canon=0
        for B in itertools.product(stock,repeat=4):
            if list(dict.fromkeys(sum(B,())))!=list(range(n)):continue
            canon+=1
            if ds3(B):record(B,stats)
        print(json.dumps(dict(kind='exhaustive',n=n,canonical=canon,valid=stats[0],new_anchor=stats[1],rows=stats[2])),flush=True)
        total=[a+b for a,b in zip(total,stats)]
    rng=random.Random(334432)
    for n in (4,6,8,12,16):
        stats=[0,0,0];seen=set()
        for _ in range(10000):
            masks=[rng.randrange(1,16) for _ in range(n)]
            S=[[a for a in range(n) if masks[a]>>j&1] for j in T]
            B=tuple(tuple(rng.sample(x,len(x))) for x in S)
            if not ds3(B):continue
            m={a:i for i,a in enumerate(dict.fromkeys(sum(B,())))}
            B=tuple(tuple(m[a] for a in b) for b in B)
            if B in seen:continue
            seen.add(B);record(B,stats)
        print(json.dumps(dict(kind='random',n=n,attempts=10000,valid=stats[0],new_anchor=stats[1],rows=stats[2])),flush=True)
        total=[a+b for a,b in zip(total,stats)]
    print(json.dumps(dict(valid=total[0],new_anchor=total[1],rows=total[2],sha256=sha.hexdigest())),flush=True)
if __name__=='__main__':main()
