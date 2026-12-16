from fractions import Fraction as Q
from pathlib import Path
from itertools import combinations
import json


def sturm(p):
    p=list(map(Q,p));q=[(len(p)-i-1)*v for i,v in enumerate(p[:-1])]
    seq=[p,q]
    while q:
        r=p.copy()
        while len(r)>=len(q):
            z=r[0]/q[0]
            for i,b in enumerate(q):r[i]-=z*b
            while r and not r[0]:r=r[1:]
        r=[-v for v in r]
        if not r:break
        den=abs(r[0]);r=[v/den for v in r]
        seq.append(r);p,q=q,r
    return seq


def eval_int(p,x):
    v=Q(0)
    for c in p:v=v*x+c
    return v


def variation(S,x):
    signs=[]
    for p in S:
        v=eval_int(p,x)
        if v:signs.append(v>0)
    return sum(a!=b for a,b in zip(signs,signs[1:]))


def isolations(p,bits=48):
    assert p[0]!=0
    R=Q(2+max(abs(x)//abs(p[0]) for x in p[1:]));S=sturm(p)
    assert len(S[-1])==1 # square-free
    def split(lo,hi,l,h):
        if l==h:return
        if l-h==1 and hi-lo<Q(1,1<<bits):
            yield lo,hi;return
        mid=(lo+hi)/2;k=variation(S,mid)
        yield from split(lo,mid,l,k);yield from split(mid,hi,k,h)
    yield from split(-R,R,variation(S,-R),variation(S,R))


def exact_runs(W):
    F=W['coefficients'];roots=sorted(tuple(z)for a,b in combinations(F,2)for z in isolations([x-y for x,y in zip(a,b)]))
    assert roots
    assert all(x[1]<y[0]for x,y in zip(roots,roots[1:])), 'root boxes overlap'
    allx=[roots[0][0]-1]+[(x[1]+y[0])/2 for x,y in zip(roots,roots[1:])]+[roots[-1][1]+1]
    w=[]
    for t in allx:
        x,T=t.numerator,t.denominator
        val=[((a*x+b*T)*x+c*T*T)*x+d*T**3 for a,b,c,d in F]
        k=max(range(len(F)),key=val.__getitem__)
        assert sum(v==val[k]for v in val)==1
        if not w or w[-1]!=k:w.append(k)
    return len(roots),''.join(chr(65+k)for k in w)


if __name__=='__main__':
    cases=json.loads(Path(__file__).with_name('WITNESSES.json').read_text())['cases']
    for W in cases:
        K,w=exact_runs(W)
        print(f"{W['n']} labels: {K} separated real pair intersections, {len(w)} runs, {w}")
        assert w==W['word']
