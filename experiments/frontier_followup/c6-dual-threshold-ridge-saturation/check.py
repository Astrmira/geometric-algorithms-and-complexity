"""Exact checks of the dual slack and full-truncation construction."""
from collections import Counter, defaultdict
from contextlib import redirect_stdout
from io import StringIO
from pathlib import Path
from runpy import run_path
from fractions import Fraction

p = Path(__file__).resolve().parent.parent
src = p/'c6-ridge-length-phase-transition'/'check.py'
if not src.is_file():
    src = p/'packet'/'check.py'
with redirect_stdout(StringIO()):
    mod=run_path(str(src))
primal,dual,ends,check_faces=[mod[x] for x in ('primal','dual','ends','check_faces')]

def truncate(F,chosen=None):
    nbr=defaultdict(set)
    for f in F:
        for edge in ends(f):
            a,b=edge
            nbr[a].add(b);nbr[b].add(a)
    assert set(map(len,nbr.values()))=={3}
    if chosen is None:
        chosen=set(nbr)
    Fnew=[]
    for f in F:
        S=[]
        for j,x in enumerate(f):
            if x in chosen:
                S.extend(((x,f[j-1]),(x,f[(j+1)%len(f)])))
            else:
                S.append((x,))
        Fnew.append(S)
    for a in chosen:
        Fnew.append([(a,b) for b in nbr[a]])
    return Fnew

def check_dual(F,k,W,C):
    dual_edges=defaultdict(list)
    for i,f in enumerate(F):
        for e in ends(f):
            dual_edges[e].append(i)
    A={frozenset(inc) for inc in dual_edges.values()}
    assert len(A)==len(dual_edges) and set(map(len,A))=={2}
    d=Counter(i for a in A for i in a)
    assert tuple(d[i] for i in range(len(F)))==tuple(map(len,F))
    S=sum(a-2 for a in d.values())
    assert S==2*(k-2)
    E=3*len(F)-len(A)-6
    q=max(d.values())
    slacks=[]
    for j in range(4,q+1):
        high={v for v in d if d[v]>=j}
        h=len(high)
        s=sum(d[v]-2 for v in high)
        D=8*h-(2*s-S)
        assert D>=0
        slacks.append(D)
    assert Fraction((q+9)*(k-2),2)-6-W==E+Fraction(sum(slacks),4)
    assert sum(d*(d-2) for d in d.values())==2*W
    return q,E

for r in range(6,13):
    for t in (5,11):
        T=primal(t)
        faces,_=dual(T)
        chosen={i for i,(_,j,c) in enumerate(T) if 1<=j<=t-2 and 0<=c<r-6}
        F=truncate(list(faces.values()),chosen)
        k0,e0,W0,C0=check_faces(F)
        G=truncate(F)
        k,e,W,C=check_faces(G)
        assert 2*e0==3*k0 and 2*e==3*k and k==3*k0
        assert 2*W==8*W0+15*k0
        q,E=check_dual(G,k,W,C)
        assert q==2*r and E==0
        loss=Fraction((q+9)*k,2)-W
        assert loss==4*(Fraction((6+3*r)*k0,4)-W0)
        print("cap, strips, vertices, coefficient loss:",q,t,k,loss)

for n in (14,25,40):
    F=[tuple(range(n-1))]+[(i,(i+1)%(n-1),n-1) for i in range(n-1)]
    k,_,W,C=check_faces(F)
    q,E=check_dual(F,k,W,C)
    print("wheel, vertices, face cap, excess:",k,q,E)

for s in range(7,13):
    ell=s-6
    loss_by_residue={}
    for t in (12,18,24,17,23):
        T=primal(t)
        faces,_=dual(T)
        color_set={0,3} if s==8 else set(range(ell))
        chosen={i for i,(_,j,c) in enumerate(T) if 1<=j<=t-2 and c in color_set}
        F=truncate(list(faces.values()),chosen)
        V=set(v for f in F for v in f)
        omitted=set()
        matching=[]
        ed=defaultdict(list)
        for i,(sites,_,_) in enumerate(T):
            for e in ends(sites):
                ed[e].append(i)
        if s==7:
            virgin={i for i,(_,j,c) in enumerate(T) if c==1 and 2<=j<=t-3 and j%3==0}
            omitted |= {(i,) for i in virgin}
            marked={x for i in virgin for x in T[i][0]}
            for i,(sites,j,c) in enumerate(T):
                if c==0 and 3<=j<=t-4:
                    a,b=set(sites)-marked
                    matching.append((a,b))
        elif s==8:
            for j in range(2,t-2):
                for i in range(6):
                    if (i+2*j)%3:
                        continue
                    Z,A,B,Zp=(i,j),((i+1)%6,j),(i,j+1),((i+1)%6,j+1)
                    if j%2==0:
                        matching.extend(((Z,A),(Zp,B)))
                    else:
                        matching.append((A,B))
        else:
            matching=[((i,j),(i+1,j)) for i in range(0,6,2) for j in range(2,t-1)]

        assert len(set(v for e in matching for v in e))==2*len(matching)
        assert 6*(t+1) - 3*len(omitted) - 2*len(matching) <= 50
        for e in matching:
            a,b=sorted(ed[frozenset(e)],key=lambda i:i not in chosen)
            assert a in chosen
            omitted.add((a,b))
        assert omitted<=V
        for f in F:
            if len(f)==s and not omitted.intersection(f):
                omitted.add(f[0])
        G=truncate(F,V-omitted)
        k,e,W,C=check_faces(G)
        q,E=check_dual(G,k,W,C)
        assert q==2*s-1 and E==0
        a=Fraction(87,8) if s==7 else Fraction(q+9,2)-Fraction(1,4*s-14)
        loss=a*k-W
        assert abs(loss)<100*s*s
        assert loss_by_residue.setdefault(t%6,loss)==loss
        print("odd cap, strips, vertices, theoretical a, charge loss:",q,t,k,a,loss)
