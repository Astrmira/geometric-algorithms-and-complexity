"""Exact finite C3 transport rounding replay, fixed balanced 3-variable source.
All seeds 0..19 used; no selection by terminal score. Not a promise solver.
"""
from fractions import Fraction as Q
from collections import defaultdict,deque
from random import Random
from itertools import product
source=[(1,1,1),(1,1,-1),(1,-1,1),(-1,1,1),(-1,-1,-1)]
n=3; rows=[]; imp=[]; leaves={}; counts=defaultdict(int)
for signs in source:
    row=[]
    for i,sgn in enumerate(signs):
        k=counts[i,sgn];counts[i,sgn]+=1
        v=7*i+(2+k if sgn==1 else 5+k)
        leaves[i,sgn,k]=v;row.append((v,1))
    rows.append(row)
for i in range(n):
    v,q,p1,p2,p3,n1,n2=range(7*i,7*i+7)
    for c,p,sign,w in ((p1,q,1,1),(p2,q,1,1),(q,v,1,2),(p3,v,1,1),(n1,v,-1,1),(n2,v,-1,1)):
        imp.append((len(rows),c,p,sign,w));rows.append([(c,-1),(p,sign)])
V=7*n;R=len(rows);dummy=V
edges={(v,r):sgn for r,row in enumerate(rows) for v,sgn in row}
real_adj={v:[r for u,r in edges if u==v] for v in range(V)}
def match(seed):
    rng=Random(seed);adj={v:rr[:] for v,rr in real_adj.items()};order=list(range(V));rng.shuffle(order)
    for rr in adj.values():rng.shuffle(rr)
    owner={}
    def aug(v,seen):
        for r in adj[v]:
            if r in seen:continue
            seen.add(r)
            if r not in owner or aug(owner[r],seen):owner[r]=v;return True
        return False
    assert all(aug(v,set()) for v in order)
    return {(owner.get(r,dummy),r):Q(1) for r in range(R)}
def uniform():
    f=defaultdict(Q)
    for r in range(len(source)):
        for v,sgn in rows[r]:f[v,r]=Q(1,3)
    for i in range(n):
        for j in range(6):
            r=len(source)+6*i+j;c,p=rows[r][0][0],rows[r][1][0]
            f[c,r]=Q(1,2) if j==2 else Q(2,3)
            f[p,r]=(Q(1,3) if j==2 else Q(1,6) if j==3 else Q(1,4))
            f[dummy,r]=1-f[c,r]-f[p,r]
    return {e:w for e,w in f.items() if w}
def valid(f):
    assert all(x>=0 for x in f.values())
    assert all(sum(x for (v,rr),x in f.items() if rr==r)==1 for r in range(R))
    assert all(sum(x for (u,r),x in f.items() if u==v)==(R-V if v==dummy else 1) for v in range(V+1))
def score(f):
    p=[sum(f.get((v,r),0) for r in real_adj[v] if edges[v,r]==1) for v in range(V)]
    j=sum(f.get((dummy,r),0) for r in range(len(source)))
    j+=sum(w*p[c]*(1-p[a] if s==1 else p[a]) for r,c,a,s,w in imp)
    impur=sum(f.get((dummy,r),0)*(1-f.get((dummy,r),0)) for r,*_ in imp)
    return j+Q(4,5)*impur,p
def cycle(f):
    adj=defaultdict(list)
    for v,r in sorted(f):
        a=v;b=V+1+r
        path={a:None};q=deque([a])
        while q and b not in path:
            u=q.popleft()
            for t,edge in adj[u]:
                if t not in path:path[t]=(u,edge);q.append(t)
        if b in path:
            ed=[(v,r)];t=b
            while t!=a:
                t,e=path[t];ed.append(e)
            assert len(ed)%2==0
            return [(e,1 if i%2==0 else -1) for i,e in enumerate(ed)]
        adj[a].append((b,(v,r)));adj[b].append((a,(v,r)))
    return None
def roundf(f):
    valid(f);start=score(f)[0];steps=0
    while (d:=cycle(f)) is not None:
        outs=[]
        for sign in (-1,1):
            t=min(f[e] for e,z in d if z*sign<0);o=f.copy()
            for e,z in d:
                o[e]+=t*z*sign
                if o[e]==0:del o[e]
            valid(o);assert len(o)<len(f)
            outs.append((score(o)[0],o))
        vals=[x[0] for x in outs];assert min(vals)<=score(f)[0]
        f=outs[0 if vals[0]<=vals[1] else 1][1];steps+=1
    assert all(x==1 for x in f.values())
    end,p=score(f);assert end<=start
    word=[int(p[7*i]) for i in range(n)]
    u=sum(not any(bit==(sgn==1) for bit,sgn in zip(word,row)) for row in source)
    assert u<=end
    return str(start),str(end),u,steps
out=[roundf(uniform())]
for seed in range(20):
    fs=[match(2*seed),match(2*seed+1),uniform()]
    f=defaultdict(Q)
    for z in fs:
        for e,w in z.items():f[e]+=w/3
    out.append(roundf(dict(f)))
print(f"PASS: {len(out)} exact initial transports, {sum(z[3] for z in out)} support-shrinking cycle rounds, source decode objective bounds all verified.")
print(out)
