from fractions import Fraction
from itertools import combinations, product
import random
W=16

def graph(n, edges):
    edges=sorted(tuple(sorted(e)) for e in edges)
    assert len(edges)*2==3*n
    assert all(sum(v in e for e in edges)==3 for v in range(n))
    M=n+len(edges); clauses=[]
    for i,(u,v) in enumerate(edges):
        for bits in product((0,1),repeat=3):
            if sum(bits)%2: clauses.append(tuple(zip((u,v,n+i),bits)))
    assert len(clauses)==6*n
    size=2*W*M+3*len(clauses)
    adj=[set() for _ in range(size)]
    def add(u,v):
        assert u!=v and v not in adj[u]
        adj[u].add(v);adj[v].add(u)
    for v in range(M):
        start=2*W*v
        for t in range(2*W):add(start+t,start+(t+1)%(2*W))
    occ=[[0,0] for _ in range(M)]
    for i,cl in enumerate(clauses):
        s=2*W*M+3*i
        for j,(v,k) in enumerate(cl):
            add(s+j,s+(j+1)%3)
            add(s+j,2*W*v+2*occ[v][k]+k)
            occ[v][k]+=1
    for v,(r,b) in enumerate(occ):
        assert r==b and r in (2,6)
        sp=list(range(r,W)); t=2*W*v
        for i,j in enumerate(sp): add(t+2*j,t+2*sp[(i+1)%len(sp)]+1)
    assert size==98*n and all(len(row)==3 for row in adj)
    assert len({tuple(sorted(row)) for row in adj})==size
    comp={0}; stack=[0]
    while stack:
        for u in adj[stack.pop()]-comp: comp.add(u);stack.append(u)
    assert len(comp)==size
    forms=[1<<v for v in range(n)]+[(1<<u)^(1<<v) for u,v in edges]
    checks=[(u,v,n+i) for i,(u,v) in enumerate(edges)]
    return adj,clauses,forms,checks

def pack(forms):
    out=[];used=0
    for f in forms:
        if not f&used: used|=f;out.append(f)
    return out

def find(maskA,maskB,n,forms,checks,h):
    ss=maskA&maskB
    assert len(maskA)*3>=n and len(maskB)*3>=n and len(maskA|maskB)==len(forms)
    if len(ss)*12>=n:
        out=[((i,), (i,), forms[i]) for i in sorted(ss)]
        typ=1
    else:
        labA=maskA
        labB=maskB-labA
        assert min(len(labA),len(labB))*4>=n
        out=[]
        for row in checks:
            a=tuple(x for x in row if x in labA)
            b=tuple(x for x in row if x in labB)
            if a and b:
                f=0;g=0
                for x in a:f^=forms[x]
                for x in b:g^=forms[x]
                assert f==g and f
                out.append((a,b,f))
        typ=2
    # Match on full CHECK support, not only the shared arm, to replay the theorem's k/5 bound.
    if typ==1:
        assert len(pack(x[2] for x in out))>=Fraction(len(out),8)
        out=[item for item in out if item[2] in pack(x[2] for x in out)]
    else:
        out_full=len(out); occ=0; packed=[]
        for a,b,f in out:
            allforms=0
            for x in a+b: allforms|=forms[x]
            if not allforms&occ:
                occ|=allforms;packed.append((a,b,f))
        out=packed
        assert len(out)>=Fraction(out_full,5)
    assert len(out)>=h*n/100
    return out,typ

def solve(n,edges,modes):
    adj,clauses,forms,checks=graph(n,edges)
    M=len(forms)
    h=min(Fraction(sum((u in sh)!=(v in sh) for u,v in edges),len(sh))
          for size in range(1,n//2+1) for sh in map(set,combinations(range(n),size)))
    h=min(h,1)
    def independent(msg):
        out=set(); bits=[(f&msg).bit_count()%2 for f in forms]
        for i,bit in enumerate(bits): out.update(2*W*i+r for r in range(bit,2*W,2))
        for i,cl in enumerate(clauses):
            t=next(j for j,(v,b) in enumerate(cl) if bits[v]!=b)
            out.add(2*W*M+3*i+t)
        assert len(out)==46*n and all(not(adj[x]&out) for x in out)
        return out
    solutions=[independent(msg) for msg in range(1<<n)]
    def read(U,A,items,isA):
        bits=[]
        for l,r,f in items:
            s=0
            for i in (l if isA else r):
                v=next(v for v in range(2*W*i,2*W*(i+1)) if v in A)
                s^=(v%2)^int(v not in U)
            bits.append(s)
        return tuple(bits)
    if modes=="all-ternary":
        counts=[0,0]; smallest=2**32
        for s in product(range(3),repeat=M):
            A={i for i in range(M) if s[i]!=1};B={i for i in range(M) if s[i]!=0}
            if min(len(A),len(B))*3<n: continue
            S,typ=find(A,B,n,forms,checks,h); counts[typ-1]+=1
            smallest=min(smallest,len(S))
        print("K4 abstract all eligible core placements:",counts,"min shared independent bits",smallest)
    rng=random.Random(425731+n); found=[0,0]; max_bits=0
    for rep in range(250):
        order=list(range(len(adj)));rng.shuffle(order)
        I=set()
        for v in order:
            if not adj[v]&I: I.add(v)
        assert all(v in I or adj[v]&I for v in range(len(adj)))
        alist=list(I)
        if rep%2: rng.shuffle(alist)
        else: alist.sort()
        A=set(alist[:(len(I)+1)//2]); B=I-A
        Avars={u//(2*W) for u in A if u<2*W*M}
        Bvars={u//(2*W) for u in B if u<2*W*M}
        items,typ=find(Avars,Bvars,n,forms,checks,h)
        found[typ-1]+=1;max_bits=max(max_bits,len(items))
        seen=set()
        for msg,U in enumerate(solutions):
            v1=read(U,A,items,True); v2=read(U,B,items,False)
            assert v1==v2==tuple((f&msg).bit_count()%2 for _,_,f in items)
            seen.add(v1)
            if len(seen)==2**len(items):break
        assert len(seen)==2**len(items)
    print("physical n/N",n,len(adj),"edge expansion",h,"split modes",found,"max shared bits",max_bits,"optimum",46*n)

solve(4,list(combinations(range(4),2)),"all-ternary")
solve(10,[(i,(i+1)%5) for i in range(5)]+[(i,i+5) for i in range(5)]+[(i+5,(i+2)%5+5) for i in range(5)],"physical")
