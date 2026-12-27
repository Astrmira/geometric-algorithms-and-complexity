"""Exact module-respecting layout width on the two fixed native inventories.
All coordinates come from Gaussian elimination on the actual incidence rows.
This is not a general-optimal physical-leaf layout assertion.
"""
import json, functools

def basis(vs):
    p={}
    for x in vs:
        while x:
            b=x.bit_length()-1
            if b in p:x^=p[b]
            else:p[b]=x;break
    return tuple(p.values())

def kernel(rows,n):
    a=[sum(1<<v for v in row) for row in rows]; p={}
    for x in a:
        while x:
            b=x.bit_length()-1
            if b in p:x^=p[b]
            else:p[b]=x;break
    vectors=[]
    for f in range(n):
        if f in p:continue
        x=1<<f
        for j,v in sorted(p.items()):
            if (x&v).bit_count()%2:x|=1<<j
        assert all((r&x).bit_count()%2==0 for r in a)
        vectors.append(x)
    return [sum(((x>>i)&1)<<j for j,x in enumerate(vectors)) for i in range(n)],len(vectors)

def solve(name):
    raw=json.load(open('graph_3741_native_'+name+'_raw.json')); n=raw['n']; assert n%9==0
    normals,d=kernel(raw['rows'],n); m=n//9; allm=(1<<m)-1
    B=[basis(normals[9*i:9*(i+1)]) for i in range(m)]
    bs=[() for _ in range(allm+1)]
    for S in range(1,allm+1):
        bit=S&-S; bs[S]=basis(bs[S^bit]+B[bit.bit_length()-1])
    width=[len(bs[S])+len(bs[allm^S])-d for S in range(allm+1)]
    assert min(width)==0 and width[0]==width[allm]==0
    checks=[]
    for k in range(max(width[1<<i] for i in range(m)),max(width)+1):
        count=[0]
        @functools.lru_cache(None)
        def search(S):
            count[0]+=1
            if width[S]>k:return None
            if S&(S-1)==0:return S.bit_length()-1
            bit=S&-S;rest=S^bit;Y=rest
            while True:
                X=Y|bit; Z=S^X
                if Z and width[X]<=k and width[Z]<=k:
                    L=search(X)
                    if L is not None:
                        R=search(Z)
                        if R is not None:return [L,R]
                if Y==0:break
                Y=(Y-1)&rest
            return None
        tree=search(allm);checks.append([k,count[0],tree is not None])
        if tree is not None:break
    def trace(t):
        if isinstance(t,int):return 1<<t,[width[1<<t]]
        x,l=trace(t[0]);y,r=trace(t[1]);assert x&y==0
        return x|y,l+r+[width[x|y]]
    mask,ws=trace(tree);assert mask==allm and max(ws)==k
    # Refinement into physical leaves by a balanced binary split inside each fixed module.
    allphys=(1<<n)-1
    def lam(S):return len(basis(normals[i] for i in range(n) if (S>>i)&1))+len(basis(normals[i] for i in range(n) if not (S>>i)&1))-d
    def internal(lo,hi):
        S=((1<<(hi-lo))-1)<<lo; w=lam(S)
        if hi-lo>1:
            mid=(lo+hi)//2; w=max(w,internal(lo,mid),internal(mid,hi))
        return w
    inner=[internal(9*i,9*(i+1)) for i in range(m)]
    return dict(name=name,n=n,modules=m,nullity=d,all_module_cuts=allm+1,optimal_module_width=k,checks=checks,tree=tree,refined_physical_width=max(k,*inner),internal_widths=inner)
out=[solve(n) for n in ['low','high']]
print(json.dumps(out,indent=1))
