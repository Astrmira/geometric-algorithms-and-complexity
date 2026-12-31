#!/usr/bin/env python3
"""Exact saturated-star CW cycle incidence and integral H1 controls."""
import itertools as it, json, sys, hashlib, collections
from pathlib import Path
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def facets(bank):
    n=len(bank["points"]);na=n//2;m=bank["m"];kind=bank["kind"]
    if kind=="simplex":
        return [I+J for I in it.combinations(range(5),2) for J in it.combinations(range(5,10),2) if not set(I)&{j-5 for j in J}]
    if kind=="f4":
        A=[];B=[]
        for i,j in it.combinations(range(4),2):
            for s,t in it.product((-1,1),repeat=2):
                x=[0]*4;x[i]=s;x[j]=t;A.append(x)
        for i in range(4):
            for s in (-1,1):
                x=[0]*4;x[i]=2*s;B.append(x)
        for k in range(16):B.append([1 if k>>i&1 else -1 for i in range(4)])
        rev=[{j+na for j,b in enumerate(B) if dot(a,b)==2} for a in A]
    else:
        def p(i,j):return (i%m)*m+j%m
        def u(i):return m*m+i%m
        def v(j):return m*m+m+j%m
        inc=[]
        for i in range(m):inc.append({p(i,j) for j in range(m)}|{u(i-1),u(i)})
        for j in range(m):inc.append({p(i,j) for i in range(m)}|{v(j-1),v(j)})
        for i,j in it.product(range(m),repeat=2):inc.append({p(a,b) for a in (i,i+1) for b in (j,j+1)}|{u(i),v(j)})
        rev=[{j+na for j,T in enumerate(inc) if i in T} for i in range(na)]
    F=[]
    for i,j in it.combinations(range(na),2):
        if kind=="f4" and dot(A[i],A[j])!=1:continue
        S=tuple(sorted(rev[i]&rev[j]))
        if len(S)==3:F.extend((i,j)+T for T in it.combinations(S,2))
    return F
def check(bank):
    P=bank["points"];n=len(P);na=n//2;F=facets(bank);assert len(F)==len(set(F))
    L=[tuple(p)+(sum(x*x for x in p),) for p in P]
    def vec(j,i):return tuple(x-y for x,y in zip(L[j],L[i]))
    def normal(i,j,k,l):
        a,b,c=vec(j,i),vec(k,i),vec(l,i)
        M={(r,s):a[r]*b[s]-a[s]*b[r] for r,s in it.combinations(range(4),2)}
        def D(r,s,t):return M[r,s]*c[t]-M[r,t]*c[s]+M[s,t]*c[r]
        return (-D(1,2,3),D(0,2,3),-D(0,1,3),D(0,1,2))
    ridges=collections.Counter();sf=0
    for f in F:
        N=normal(*f);signs={0 if not(v:=dot(N,vec(x,f[0]))) else (1 if v>0 else -1) for x in range(n) if x not in f}
        assert len(signs)==1 and 0 not in signs;sf+=n-4;ridges.update(it.combinations(f,3))
    assert set(ridges.values())=={2}
    cores=sorted({c for f in F for c in (f[:2],f[2:])})
    cid={e:i for i,e in enumerate(cores)}
    G=[tuple(sorted((cid[f[:2]],cid[f[2:]]))) for f in F]
    assert len(G)==len(set(G));gid={e:i for i,e in enumerate(G)}
    core_deg=collections.Counter(v for e in G for v in e);assert set(core_deg.values())=={3}
    for c in cores:
        tris=[tuple(v for v in f if v not in c) for f in F if set(c)<=set(f)]
        assert len(tris)==3 and len(set().union(*map(set,tris)))==3
    links=collections.defaultdict(list)
    for f in F:
        for a in f[:2]:
            for b in f[2:]:
                link=tuple(x for x in f if x not in (a,b));links[a,b].append(link)
    ec=collections.Counter();hist=collections.Counter();cycles=[];sets=set()
    for (a,b),edges in sorted(links.items()):
        adj=collections.defaultdict(set)
        for u,v in edges:adj[u].add(v);adj[v].add(u)
        assert set(map(len,adj.values()))=={2}
        cur=min(adj);prev=None;C=[]
        while True:
            C.append(cur);nx=min(v for v in adj[cur] if v!=prev);prev,cur=cur,nx
            if cur==C[0]:break
            assert cur not in C
        assert len(C)==len(adj)==len(edges) and len(C)>=6 and len(C)%2==0
        S=[cid[tuple(sorted((a,u) if u<na else (b,u)))] for u in C]
        assert len(S)==len(set(S));E=[];oriented={}
        for u,v in zip(S,S[1:]+S[:1]):
            e=gid[tuple(sorted((u,v)))];E.append(e);oriented[e]=1 if u<v else -1;ec[e]+=1
        assert frozenset(E) not in sets;sets.add(frozenset(E));cycles.append(oriented);hist[len(E)]+=1
    assert len(ec)==len(G) and set(ec.values())=={4}
    V=len(cores);E=len(G);C=len(cycles);assert V-E+C==n
    assert sum((12-l)*z for l,z in hist.items())==12*n
    assert sum(z for l,z in hist.items() if l<=10)>=2*n
    # Independent GF(2) rank of cycle boundary.
    rows={}
    for c in cycles:
        x=sum(1<<e for e in c)
        while x:
            i=x.bit_length()-1
            if i in rows:x^=rows[i]
            else:rows[i]=x;break
    assert len(rows)==E-V+1
    # Integral cycle lattice: a spanning tree gives coordinates on chords.
    parent=list(range(V))
    def root(i):
        while parent[i]!=i:i=parent[i]
        return i
    chords=[]
    for i,(u,v) in enumerate(G):
        a,b=root(u),root(v)
        if a==b:chords.append(i)
        else:parent[a]=b
    assert len(chords)==E-V+1
    M=[[cy.get(i,0) for cy in cycles] for i in chords];r=len(M);nc=len(cycles);peak=1
    # Integral unimodular elimination, no field-only inference. Every pivot
    # is a unit in these exact controls, so the columns generate Z^r.
    for i in range(r):
        p=next(((a,b) for a in range(i,r) for b in range(i,nc) if abs(M[a][b])==1),None);assert p is not None
        a,b=p;M[a],M[i]=M[i],M[a]
        for R in M:R[b],R[i]=R[i],R[b]
        if M[i][i]<0:M[i]=[-x for x in M[i]]
        for a in range(i+1,r):
            t=M[a][i]
            if t:
                M[a]=[x-t*y for x,y in zip(M[a],M[i])];peak=max(peak,max(map(abs,M[a])))
        for b in range(i+1,nc):
            t=M[i][b]
            if t:
                for a in range(r):M[a][b]-=t*M[a][i]
    assert all(M[i]==[int(i==j) for j in range(nc)] for i in range(r))
    return {"kind":bank["kind"],"m":bank["m"],"n":n,"V":V,"E":E,"cells":C,"cycle_hist":dict(sorted(hist.items())),"short_cycles":sum(z for l,z in hist.items() if l<=10),"GF2rank":len(rows),"Z_unit_pivots":r,"integer_peak":peak,"beta2":C-r,"support_signs":sf}
def main():
    path=Path(sys.argv[1] if len(sys.argv)>1 else "manifest.json");man=json.loads(path.read_text());raw=(path.parent/man["raw_file"]).read_bytes()
    assert len(raw)==man["raw_bytes"] and hashlib.sha256(raw).hexdigest()==man["raw_sha256"]
    out=[check(b) for b in json.loads(raw)["banks"]]
    data=(json.dumps(out,separators=(",",":"))+"\n").encode()
    assert len(data)==man["replay_bytes"] and hashlib.sha256(data).hexdigest()==man["replay_sha256"]
    print(data.decode(),end="")
if __name__=="__main__":main()
