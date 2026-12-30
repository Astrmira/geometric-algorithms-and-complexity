#!/usr/bin/env python3
"""Exact independent four-band high-occupancy cubic replay."""
from itertools import combinations,permutations,product
from fractions import Fraction as F
import random,json,hashlib,math
T=range(4);R=(-6,2,-2,6)
def mul(a,b):
    c=[F(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]+=x*y
    return tuple(c)
L=[]
for k in T:
    x=(F(1,R[k]),)
    for j in T:
        if j!=k:x=mul(x,(-j,1))
    L.append(x)
def derive(k,j):return F(R[j],(j-k)*R[k])
def ds3(blocks):
    w=sum(blocks,())
    for a,b in combinations(sorted(set(w)),2):
        prev=None;cnt=0
        for z in w:
            if z in (a,b) and z!=prev:prev=z;cnt+=1
        if cnt>4:return False
    return True
def interp(vals):return tuple(sum(vals[j]*L[j][h] for j in T) for h in T)
def fit(bas,order,cuts,scale):
    assert all(a<=b for a,b in zip(cuts,cuts[1:]))
    out={};i=0
    while i<len(order):
        p=cuts[i];j=i+1
        while j<len(order) and cuts[j]==p:j+=1
        lo=bas[p-1] if p else F(0);hi=bas[p] if p<len(bas) else lo+1
        assert lo<hi
        for k in range(i,j):out[order[k]]=(lo+(hi-lo)*F(k-i+1,j-i+1))/scale
        i=j
    return out
def make_values(blocks):
    labels=sorted(set(sum(blocks,())))
    missing={a:next((j for j in T if a not in blocks[j]),-1) for a in labels}
    assert all(sum(a in b for b in blocks)>=3 for a in labels)
    groups=[]
    for l in T:
        j=next(j for j in T if j!=l)
        ar=[a for a in blocks[j] if missing[a]==l]
        if derive(l,j)>0:ar.reverse()
        groups.append(ar)
    A,B=groups[0],groups[3]
    vals={}
    p=[sum(blocks[1].index(a)<blocks[1].index(b) for a in A) for b in B]
    q=[sum(blocks[2].index(a)>blocks[2].index(b) for a in A) for b in B]
    assert all(x<=y for x,y in zip(p,q))
    assert p==sorted(p) and q==sorted(q)
    if B:
        M=len(B);D=2*M+1;left=[None]*M;right=[None]*M
        for g in range(len(A)+1):
            seq=[(0,i) for i,x in enumerate(p) if x==g]+[(1,i) for i,x in enumerate(q) if x==g]
            for z,(typ,i) in enumerate(seq,1):
                (right if typ else left)[i]=F(g)+F(z,D)
        assert left==sorted(set(left)) and right==sorted(set(right)) and all(u<v for u,v in zip(left,right))
        def piece(xs,ys,t):
            if t<=xs[0]:return t+ys[0]-xs[0]
            if t>=xs[-1]:return t+ys[-1]-xs[-1]
            k=next(i for i in range(len(xs)-1) if xs[i]<=t<=xs[i+1])
            return ys[k]+(t-xs[k])*(ys[k+1]-ys[k])/(xs[k+1]-xs[k])
        d0=piece(left,right,F(0));assert d0>0
        def phi(t):
            t=F(t);k=0
            while t>=d0:
                t=piece(right,left,t);k+=1
                assert t>=0 and k<=(len(A)+1)*D+1
            return 4**k*(1+3*t/d0)
        vals.update({a:phi(i+1) for i,a in enumerate(A)})
        vals.update({b:2*phi(left[i]) for i,b in enumerate(B)})
        assert all(phi(right[i])==4*phi(left[i]) for i in range(M))
    else:vals.update({a:F(i+1) for i,a in enumerate(A)})
    # In the common same-sign bands between 0/2 and 1/3:
    # v0<9*v2 iff type0 precedes type2 in band 3;
    # v3<9*v1 iff type3 follows type1 in band 0.
    X,Y=groups[2],groups[1]
    vals.update(fit([vals[a] for a in A],X,[sum(blocks[3].index(a)<blocks[3].index(b) for a in A) for b in X],9))
    vals.update(fit([vals[a] for a in B],Y,[sum(blocks[0].index(a)>blocks[0].index(b) for a in B) for b in Y],9))
    assert all(v>0 for v in vals.values())
    Q={a:tuple(vals[a]*z for z in L[l]) if l>=0 else (F(0),)*4 for a,l in missing.items()}
    slope={(a,j):sum(h*Q[a][h]*j**(h-1) for h in (1,2,3)) for j in T for a in blocks[j]}
    assert all(slope[a,j]>slope[b,j] for j in T for a,b in zip(blocks[j],blocks[j][1:])),(blocks,vals,slope)
    return Q,slope,missing,vals
def check(blocks):
    Q,slope,missing,vals=make_values(blocks);labels=list(Q);n=len(labels)
    gaps=[slope[a,j]-slope[b,j] for j in T for a,b in zip(blocks[j],blocks[j][1:])]
    beta={a:[F(0)]*4 for a in labels}
    for j in T:
        b=blocks[j]
        for k in range(1,len(b)):
            a,c=b[k-1:k+1];beta[c][j]=beta[a][j]+k*(slope[a,j]-slope[c,j])
    CC={a:interp(beta[a]) for a in labels}
    M=max([F(1)]+[abs(v) for p in list(Q.values())+list(CC.values()) for v in p]);gam=min([F(1)]+list(vals.values())+[v/2 for v in gaps])
    z=1000*M*(n+1)**2/gam;D=(z.numerator+z.denominator-1)//z.denominator
    P={a:tuple(Q[a][h]+CC[a][h]/D for h in T) for a in labels}
    # Integer homogeneous polynomial evaluation, common scale over all coefficients.
    scale=math.lcm(*(v.denominator for p in P.values() for v in p))
    ip={a:tuple(int(v*scale) for v in p) for a,p in P.items()}
    samples=[(2*D*j+2*k+1,2*D,a) for j in T for k,a in enumerate(blocks[j])]
    checks=0
    for u,v,a in samples:
        def power(p):return sum(p[h]*u**h*v**(3-h) for h in T)
        b=power(ip[a])
        for x,p in ip.items():
            if x==a:continue
            assert power(p)>b,(blocks,a,x)
            checks+=1
    return len(samples),checks,max([D.bit_length(),scale.bit_length()]+[abs(v).bit_length() for p in ip.values() for v in p]),ip,samples
def main():
    out=[];sha=hashlib.sha256()
    def record(blocks,stats):
        r,s,bb,coef,t=check(blocks);stats[0]+=1;stats[1]+=r;stats[2]+=s;stats[3]=max(stats[3],bb)
        sha.update(json.dumps([blocks,coef,t],sort_keys=True,separators=(',',':')).encode()+b'\n')
    for n in range(1,5):
        stats=[0,0,0,0];cand=0
        for missing in product(range(-1,4),repeat=n):
            if missing.count(-1)>1:continue
            stock=[[a for a in range(n) if missing[a]!=j] for j in T]
            for blocks in product(*(tuple(permutations(x)) for x in stock)):
                if list(dict.fromkeys(sum(blocks,())))!=list(range(n)):continue
                cand+=1
                if ds3(blocks):record(blocks,stats)
        o=dict(kind='exhaustive',n=n,canonical=cand,valid=stats[0],rows=stats[1],strict_signs=stats[2],max_integer_bits=stats[3]);out.append(o);print(json.dumps(o),flush=True)
    rng=random.Random(620630)
    for n in (5,6,8,12):
        stats=[0,0,0,0]
        for _ in range(10000):
            miss=[rng.randrange(4) for _ in range(n)]
            if rng.randrange(3)==0:miss[rng.randrange(n)]=-1
            stock=[[a for a in range(n) if miss[a]!=j] for j in T]
            blocks=tuple(tuple(rng.sample(x,len(x))) for x in stock)
            if ds3(blocks):record(blocks,stats)
        o=dict(kind='random_independent',n=n,attempts=10000,valid=stats[0],rows=stats[1],strict_signs=stats[2],max_integer_bits=stats[3]);out.append(o);print(json.dumps(o),flush=True)
    for n in (8,16,32,64):
        stats=[0,0,0,0]
        for k in range(40):
            miss=[rng.randrange(4) for _ in range(n)]
            if k%2:miss[rng.randrange(n)]=-1
            # Independent actual polynomial derivatives produce bands, exact replay constructs a new stock.
            vs=[F(rng.randint(1,1000000),rng.randint(1,1000)) for a in range(n)]
            blocks=tuple(tuple(sorted([a for a in range(n) if miss[a]!=j],key=lambda a:F(0) if miss[a]==-1 else vs[a]*derive(miss[a],j),reverse=True)) for j in T)
            if not ds3(blocks):continue
            assert all(len({F(0) if miss[a]==-1 else vs[a]*derive(miss[a],j) for a in blocks[j]})==len(blocks[j]) for j in T)
            record(blocks,stats)
        o=dict(kind='random_structural',n=n,valid=stats[0],rows=stats[1],strict_signs=stats[2],max_integer_bits=stats[3]);out.append(o);print(json.dumps(o),flush=True)
    print(json.dumps(dict(witness_sha256=sha.hexdigest(),total_valid=sum(z['valid'] for z in out),total_rows=sum(z['rows'] for z in out),total_signs=sum(z['strict_signs'] for z in out))),flush=True)
if __name__=='__main__':main()
