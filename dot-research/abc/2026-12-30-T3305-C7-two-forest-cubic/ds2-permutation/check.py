#!/usr/bin/env python3
"""Exact replay: DS2 block + permutation DS3 weak realization."""
from fractions import Fraction as F
from itertools import combinations
import heapq,random,json,math,hashlib
def ds(w,r):
    for a,b in combinations(sorted(set(w)),2):
        p=None;c=0
        for x in w:
            if x in (a,b) and x!=p:p=x;c+=1
        if c>r+1:return False
    return True
def compress(w):
    return tuple(x for i,x in enumerate(w) if i==0 or w[i-1]!=x)
def topo(nodes,edges):
    A={u:set() for u in nodes};I={u:0 for u in nodes}
    for a,b in edges:
        if b not in A[a]:A[a].add(b);I[b]+=1
    q=[a for a in A if not I[a]];heapq.heapify(q);out=[]
    while q:
        a=heapq.heappop(q);out.append(a)
        for b in sorted(A[a]):
            I[b]-=1
            if not I[b]:heapq.heappush(q,b)
    assert len(out)==len(nodes),(nodes,edges)
    return out
def construct(L,R):
    labels=sorted(set(L+R));n=len(labels);assert n and ds(L,2) and len(set(R))==len(R) and ds(L+R,3)
    # add singleton left labels for right-only labels
    pref=tuple(a for a in R if a not in L);L2=pref+L
    spans={a:(L2.index(a),len(L2)-1-L2[::-1].index(a)) for a in labels}
    parent={}
    for a,(l,r) in spans.items():
        up=[b for b,(u,v) in spans.items() if u<l<=r<v]
        parent[a]=min(up,key=lambda b:spans[b][1]-spans[b][0]) if up else None
    assert all(not(spans[a][0]<spans[b][0]<spans[a][1]<spans[b][1]) for a,b in combinations(labels,2))
    order=topo(labels,[(p,a) for a,p in parent.items() if p is not None]+list(zip(R,R[1:])))
    alpha={a:i+1 for i,a in enumerate(order)};H=len(L2);K=H+1
    roots=sorted((a for a in labels if parent[a] is None),key=lambda a:spans[a][0])
    M=4*(n+1)*K;q={}
    beta=F(0)
    for i,a in enumerate(roots):
        if i:
            old=roots[i-1];c=F(spans[old][1]+spans[a][0]+2,2*K);beta+=c
        q[a]=(M*beta,-M*i,F(alpha[a]))
    pending=[a for a in labels if a not in q]
    while pending:
        old=len(pending)
        for a in pending[:]:
            p=parent[a]
            if p not in q:continue
            l,r=spans[a];lo=F(2*l+1,2*K);hi=F(2*r+3,2*K)
            c=(lo+hi)/2;rho=(hi-lo)/2;z=alpha[a]-alpha[p]
            assert z>0
            b=q[p];q[a]=(b[0]+z*(c*c-rho*rho),b[1]-2*z*c,F(alpha[a]))
            pending.remove(a)
        assert len(pending)<old
    g=None;lc=0
    for i,a in enumerate(L2):
        s=F(i+1,K)
        va=sum(q[a][h]*s**h for h in range(3))
        for b in labels:
            if b==a:continue
            gap=sum(q[b][h]*s**h for h in range(3))-va
            assert gap>0,(L2,R,a,b)
            g=gap if g is None else min(gap,g);lc+=1
    if g is None:g=F(1)
    assert g>=F(1,4*K*K)
    H2={a:F(i*(i+1),2) for i,a in enumerate(order)}
    BB=max([F(1)]+[abs(v) for p in q.values() for v in p]+list(H2.values()))
    z=max(F(4*(n+1)),100*BB*(n+1)**3/min(F(1),g));D=(z.numerator+z.denominator-1)//z.denominator
    de=F(1,D)
    pol={}
    for a in labels:
        gam,be,al=q[a]
        pol[a]=(de*de*gam,de*be,al+de*(H2[a]-be),-al)
    scale=math.lcm(*(v.denominator for p in pol.values() for v in p))
    ip={a:tuple(int(x*scale) for x in p) for a,p in pol.items()}
    sam=[(de*F(i+1,K),a) for i,a in enumerate(L2)]+[(1+de*F(2*i+1,2),a) for i,a in enumerate(order)]
    checks=0
    for tt,a in sam:
        u,v=tt.numerator,tt.denominator
        def val(p):return sum(p[h]*u**h*v**(3-h) for h in range(4))
        va=val(ip[a])
        for b,p in ip.items():
            if b==a:continue
            assert val(p)>va
            checks+=1
    return len(sam),checks,lc,max([scale.bit_length(),D.bit_length()]+[abs(x).bit_length() for p in ip.values() for x in p]),ip,[(tt.numerator,tt.denominator,a) for tt,a in sam]
def allwords(n):
    def rec(w,m):
        if m==n:yield w
        for a in range(min(n,m+1)):
            if w and a==w[-1]:continue
            if ds(w+(a,),3):
                yield from rec(w+(a,),max(m,a+1))
    yield from rec((),0)
def main():
    sha=hashlib.sha256();tot=[0,0,0,0,0]
    def record(L,R,stats):
        r,s,lc,b,p,t=construct(L,R);stats[0]+=1;stats[1]+=r;stats[2]+=s;stats[3]+=lc;stats[4]=max(stats[4],b)
        sha.update(json.dumps([L,R,p,t],sort_keys=True,separators=(',',':')).encode()+b'\n')
    def report(k,stat,**kw):
        print(json.dumps(dict(kind=k,**kw,valid=stat[0],rows=stat[1],strict_signs=stat[2],quadratic_signs=stat[3],max_integer_bits=stat[4])),flush=True)
        for i in range(4):tot[i]+=stat[i]
        tot[4]=max(tot[4],stat[4])
    for n in range(1,5):
        stats=[0]*5;words=covered=maxocc=0
        for w in allwords(n):
            words+=1;hit=False
            for k in range(len(w)+1):
                L,R=w[:k],w[k:]
                if ds(L,2) and len(set(R))==len(R):
                    record(L,R,stats);hit=True;maxocc=max(maxocc,max(w.count(a) for a in set(w)))
            covered+=hit
        report('exhaustive',stats,n=n,words=words,covered=covered,max_occurrence=maxocc)
    rng=random.Random(20261230)
    def generate(n):
        # random ordered rooted forest, recursive Euler-return word.
        kids={a:[] for a in range(-1,n)}
        for a in range(n):kids[rng.randrange(-1,a)].append(a)
        def emit(a):
            if a==-1:return sum((emit(b) for b in kids[a]),())
            w=(a,)
            for b in kids[a]:
                w+=emit(b)
                if rng.randrange(3):w+=(a,)
            if w[-1]!=a:w+=(a,)
            return w
        L=emit(-1);E=[(a,b) for a in range(n) for b in kids[a]]
        # random topological order
        done=set();R=[]
        while len(done)<n:
            cand=[a for a in range(n) if a not in done and all(b!=a or p in done for p,b in E)]
            a=rng.choice(cand);done.add(a);R.append(a)
        mask=[rng.randrange(1,4) for _ in range(n)]
        L=compress(tuple(a for a in L if mask[a]&1));R=tuple(a for a in R if mask[a]&2)
        assert ds(L,2) and ds(L+R,3)
        return L,R
    for n in (8,16,32,64,128):
        stats=[0]*5;mx=0
        for _ in range(30 if n<=64 else 10):
            L,R=generate(n);record(L,R,stats);mx=max(mx,max((L+R).count(a) for a in set(L+R)))
        # star: one label occurs linear-many times
        L=(0,)+sum(((a,0) for a in range(1,n)),());R=tuple(range(n));record(L,R,stats);mx=max(mx,max((L+R).count(a) for a in set(L+R)))
        report('random_forest_and_star',stats,n=n,max_occurrence=mx)
    print(json.dumps(dict(valid=tot[0],rows=tot[1],strict_signs=tot[2],quadratic_signs=tot[3],max_integer_bits=tot[4],sha256=sha.hexdigest())),flush=True)
if __name__=='__main__':main()
