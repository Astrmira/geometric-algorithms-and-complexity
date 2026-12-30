#!/usr/bin/env python3
"""Exact replay for three permutation-block cubic weak realizability."""
from fractions import Fraction as F
from itertools import permutations,product
import heapq,random,json,hashlib
CEN=(-1,0,1); RP=(2,-1,2)
LAGR=((0,F(-1,2),F(1,2)),(1,0,-1),(0,F(1,2),F(1,2)))
def ds3(blocks):
    w=sum(blocks,())
    for a,b in __import__('itertools').combinations(sorted(set(w)),2):
        prev=None;r=0
        for x in w:
            if x in (a,b) and x!=prev:prev=x;r+=1
        if r>4:return False
    return True
def canonical(blocks,n):
    w=sum(blocks,())
    return list(dict.fromkeys(w))==list(range(n))
def interp(values):
    return tuple(sum(F(values[j])*LAGR[j][i] for j in range(3)) for i in range(3))
def construct(blocks):
    labels=sorted(set(sum(blocks,())));n=len(labels)
    assert n
    pres={a:[j for j in range(3) if a in blocks[j]] for a in labels}
    def key(a,j):return (a,-1 if len(pres[a])==3 else j)
    nodes={key(a,j) for a in labels for j in pres[a]};adj={u:set() for u in nodes};ind={u:0 for u in nodes}
    def edge(u,v):
        assert u!=v
        if v not in adj[u]:adj[u].add(v);ind[v]+=1
    for j,bl in enumerate(blocks):
        seq=bl[::-1] if j==1 else bl
        for a,b in zip(seq,seq[1:]):edge(key(a,j),key(b,j))
    for a,J in pres.items():
        if len(J)==2:edge(key(a,J[0]),key(a,J[1]))
    queue=[u for u in nodes if ind[u]==0];heapq.heapify(queue)
    x={};top=len(nodes)
    while queue:
        u=heapq.heappop(queue);x[u]=top;top-=1
        for v in sorted(adj[u]):
            ind[v]-=1
            if ind[v]==0:heapq.heappush(queue,v)
    assert len(x)==len(nodes)
    Q={};V={};BETA={a:[0]*3 for a in labels}
    for a,J in pres.items():
        vals=[F(0)]*3
        if len(J)==2:
            j,k=J;l=next(l for l in range(3) if l not in J)
            mu=(F(1,CEN[j]-CEN[l])-F(1,CEN[k]-CEN[l]))/RP[l]
            assert mu>0
            vals[l]=F(x[key(a,j)]-x[key(a,k)],1)/mu
        elif len(J)==1:
            for l in range(3):
                if l not in J:vals[l]=F(1)
        V[a]=vals
        b=interp(vals);j=J[0]
        aa=F(x[key(a,j)])-(b[1]+2*b[2]*CEN[j])/RP[j]
        Q[a]=(b[0],b[1]-aa,b[2],aa)
        for j in J:
            assert Q[a][1]+2*Q[a][2]*CEN[j]+3*Q[a][3]*CEN[j]**2==RP[j]*x[key(a,j)]
        assert all(sum(Q[a][h]*CEN[j]**h for h in range(4))==vals[j] for j in range(3))
    for j,bl in enumerate(blocks):
        for k in range(1,len(bl)):
            a,b=bl[k-1:k+1]
            gap=RP[j]*(x[key(a,j)]-x[key(b,j)])
            assert gap>=1
            BETA[b][j]=BETA[a][j]+gap*k
    D=10**6*n**5
    coeff={}
    for a in labels:
        q=Q[a];c=interp(BETA[a])+(0,)
        assert max(map(abs,q))<=160*n and max(map(abs,c))<=20*n**3
        p=[(D*q[h]+c[h])*8 for h in range(4)]
        assert all(z.denominator==1 for z in p)
        coeff[a]=tuple(map(int,p))
    samples=[]
    for j,bl in enumerate(blocks):
        for k,a in enumerate(bl):
            samples.append((2*D*CEN[j]+2*k+1,2*D,a))
    return coeff,samples
def exact_check(blocks):
    coeff,samples=construct(blocks);checks=0;gapmin=None
    for u,v,a in samples:
        def val(p):return sum(p[h]*u**h*v**(3-h) for h in range(4))
        base=val(coeff[a])
        for b,p in coeff.items():
            if b==a:continue
            gap=val(p)-base
            assert gap>0,(blocks,a,b,u,v,gap)
            checks+=1;gapmin=gap if gapmin is None else min(gapmin,gap)
    return len(samples),checks,gapmin,coeff,samples
def main():
    out=[];sha=hashlib.sha256()
    for n in range(1,5):
        opts=[p for k in range(n+1) for p in permutations(range(n),k)]
        candidates=valid=rows=signs=0;mingap=None
        for blocks in product(opts,repeat=3):
            if not canonical(blocks,n):continue
            candidates+=1
            if not ds3(blocks):continue
            valid+=1
            r,s,g,coef,t=exact_check(blocks);rows+=r;signs+=s
            if g is not None:mingap=g if mingap is None else min(mingap,g)
            sha.update(json.dumps([blocks,coef,t],sort_keys=True,separators=(',',':')).encode()+b'\n')
        o=dict(kind='exhaustive',n=n,canonical=candidates,valid=valid,rows=rows,strict_signs=signs,min_scaled_gap=mingap)
        out.append(o);print(json.dumps(o),flush=True)
    rng=random.Random(20261230)
    # Independent random permutation triples. Individual pair DS3 checked first.
    for n in (5,6,8,12):
        valid=rows=signs=0;mingap=None;attempts=5000
        for _ in range(attempts):
            pres={a:rng.randint(1,7) for a in range(n)}
            blocks=tuple(tuple(rng.sample([a for a in range(n) if (pres[a]>>j)&1],sum((pres[a]>>j)&1 for a in range(n)))) for j in range(3))
            if not ds3(blocks):continue
            r,s,g,coef,t=exact_check(blocks);rows+=r;signs+=s;valid+=1
            if g is not None:mingap=g if mingap is None else min(mingap,g)
            sha.update(json.dumps([blocks,coef,t],sort_keys=True,separators=(',',':')).encode()+b'\n')
        o=dict(kind='random_independent',n=n,attempts=attempts,valid=valid,rows=rows,strict_signs=signs,min_scaled_gap=mingap)
        out.append(o);print(json.dumps(o),flush=True)
    # More large, sparse/dense mixed stocks; own sorted scalar model makes them DS3.
    for n in (8,16,32,64):
        rows=signs=0;mingap=None
        for _ in range(40):
            x=[{} for _ in range(3)]
            for a in range(n):
                mask=rng.randint(1,7);J=[j for j in range(3) if mask>>j&1]
                vals=sorted(rng.sample(range(100*n),len(J)),reverse=True) if len(J)==2 else [rng.randrange(100*n)]*len(J)
                for j,v in zip(J,vals):x[j][a]=(v,a)
            blocks=tuple(tuple(sorted(z,key=z.get,reverse=j!=1)) for j,z in enumerate(x))
            assert ds3(blocks)
            r,s,g,coef,t=exact_check(blocks);rows+=r;signs+=s
            if g is not None:mingap=g if mingap is None else min(mingap,g)
            sha.update(json.dumps([blocks,coef,t],sort_keys=True,separators=(',',':')).encode()+b'\n')
        o=dict(kind='random_structural',n=n,valid=40,rows=rows,strict_signs=signs,min_scaled_gap=mingap)
        out.append(o);print(json.dumps(o),flush=True)
    print(json.dumps(dict(witness_sha256=sha.hexdigest(),total_valid=sum(z['valid'] for z in out),total_rows=sum(z['rows'] for z in out),total_signs=sum(z['strict_signs'] for z in out))),flush=True)
if __name__=='__main__':main()
