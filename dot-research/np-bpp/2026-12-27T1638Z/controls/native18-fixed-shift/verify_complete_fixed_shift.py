"""Independent exhaustive check of constant-pin fixed-shift acquisition on actual N18."""
from pathlib import Path
import itertools,json,contextlib,io,runpy
with contextlib.redirect_stdout(io.StringIO()):
    d=runpy.run_path(str(Path(__file__).with_name('verify.py')))
V,R,M,mask,D,slice_=[d[k] for k in ('V','R','M','mask','D','slice_')]
n=len(V); b1=mask(['B1'])
def gauss(eq):
    piv={}
    for a,b in eq:
        while a:
            p=a.bit_length()-1
            if p in piv:
                c,e=piv[p];a^=c;b^=e
            else:
                piv[p]=(a,b);break
        else:
            if b:return None
    w=0
    for p,(a,b) in sorted(piv.items()):
        if ((a&w).bit_count()&1)^b:w|=1<<p
    return w
def pinned_values(eq, coords):
    w=gauss(eq)
    if w is None:return None
    out={}
    for v in coords:
        b=(w>>v)&1
        if gauss(eq+[(1<<v,b^1)]) is None:out[v]=b
    return out
base_y=[(a,1) for a in M]+[(b1,0)]
base_h=[(a,0) for a in M]+[(b1,0)]
K=[w^slice_[0] for w in slice_]
def check(target, pin):
    P=base_y+[(1<<v,b) for v,b in pin.items()]
    pts=[w for w in slice_ if all((w>>v)&1==b for v,b in pin.items())]
    if not pts:
        assert gauss(P) is None
        return 'vacuous'
    fixed=pinned_values(P,range(n))
    zero={v for v,b in fixed.items() if b==0}
    assert all(all(not(w>>v&1) for w in pts) for v in zero)
    expect=[h for h in K if all(D(w^h)==D(w)^set(target) for w in pts)]
    found=None
    ix=sorted(pin)
    for z in range(1<<len(ix)):
        H=base_h+[(1<<v,(z>>j)&1) for j,v in enumerate(ix)]
        if gauss(H) is None:continue
        fixed_h=pinned_values(H,zero|set(ix))
        assert zero<=fixed_h.keys()
        ok=True
        for r in target:
            if sum(fixed_h[v] for v in range(n) if M[r]>>v&1)!=2:ok=False;break
            # excluded third must have y=1 in pinned target row
            if any(M[r]>>v&1 and not fixed_h[v] and not pin[v] for v in ix):ok=False;break
        if not ok:continue
        for r in range(len(R)):
            if r in target:continue
            zs=[v for v in zero if M[r]>>v&1]
            if not zs:H.extend((1<<v,0) for v in range(n) if M[r]>>v&1)
            elif len(zs)==1 and fixed_h[zs[0]]:ok=False;break
            elif len(zs)==2 and all(fixed_h[v] for v in zs):ok=False;break
            else:assert len(zs)<3
        if ok:
            h=gauss(H)
            if h is not None:
                assert h in K and all(D(w^h)==D(w)^set(target) for w in pts)
                found=h;break
    assert (found is not None)==bool(expect)
    return 'pass' if found is not None else 'no_fixed_shift'
def pins(rows,ones):
    pin={}
    for i,bits in zip(rows,ones):
        for v in range(n):
            if not(M[i]>>v&1):continue
            b=bits>>v&1
            if v in pin and pin[v]!=b:return None
            pin[v]=b
    return pin
stats=dict(pair={},triple={})
for r,s in itertools.permutations(range(len(R)),2):
    for v in range(n):
        if not M[s]>>v&1:continue
        p=pins([r,s],[M[r],1<<v])
        c='inconsistent' if p is None else check([r,s],p)
        stats['pair'][c]=stats['pair'].get(c,0)+1
for rows in itertools.combinations(range(len(R)),3):
    p=pins(rows,[M[r] for r in rows])
    c=check(rows,p)
    stats['triple'][c]=stats['triple'].get(c,0)+1
print(json.dumps(stats,sort_keys=True))
