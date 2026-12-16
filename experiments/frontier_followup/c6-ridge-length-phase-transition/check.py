"""Pure integer checks of the cylindrical truncation and counting inequalities."""
from collections import Counter, defaultdict
from itertools import combinations
from fractions import Fraction
from math import comb

def side(a, b):
    return frozenset((a,b))

def ends(f):
    return (side(a,b) for a,b in zip(f, f[1:]+f[:1]))

def check_faces(F):
    F = [tuple(f) for f in F]
    V = set().union(*(set(f) for f in F))
    edges = Counter(e for f in F for e in ends(f))
    assert all(v==2 for v in edges.values())
    n,e = len(V),len(edges)
    assert n-e+len(F)==2
    deg = Counter(v for a in edges for v in a)
    assert min(deg.values())>=3
    W = len({side(a,b) for f in F for a,b in combinations(f,2)})
    C = Counter(map(len,F))
    q = max(C)
    exc = 2*e-3*n
    assert W==3*n-6+sum(nf*(s-2)*(s-3)//2 for s,nf in C.items())
    assert W<=Fraction(3*n,2)+Fraction(3*q*n,4)-3*q-Fraction((q-2)*exc,4)
    if n>=6:
        assert 3*C[3]<=n+5*exc
        assert W<=Fraction(5*n,2)+Fraction(2*q*n,3)-4*q+(Fraction(q,3)-Fraction(3,2))*exc
        if q>=13:
            loss=Fraction((q-2)*(q-12),4*(7*q-24))
            assert W<= (Fraction(3,2)+Fraction(3*q,4)-loss)*n-3*q
    return n,e,W,C

def primal(t,w=6):
    wup=lambda i,j:(i%w,j)
    T=[]
    for j in range(t):
        for i in range(w):
            a,b,c,d = wup(i,j),wup(i+1,j),wup(i,j+1),wup(i+1,j+1)
            T.append(((a,b,c),j,(i+2*j)%3))
            T.append(((b,d,c),j,3+(i+2*j)%3))
    for i in range(w):
        T.append(((('bottom',),wup(i+1,0),wup(i,0)),-1,-1))
        T.append(((('top',),wup(i,t),wup(i+1,t)),-1,-1))
    return T

def dual(T):
    star=defaultdict(list)
    edges=defaultdict(list)
    for i,(sites,_,_) in enumerate(T):
        for v in sites:
            star[v].append(i)
        for e in ends(sites):
            edges[e].append(i)
    assert {len(v) for v in edges.values()}=={2}
    nbr=defaultdict(set)
    n=len(T)
    for a,b in edges.values():
        nbr[a].add(b);nbr[b].add(a)
    assert len(nbr)==n and {len(v) for v in nbr.values()}=={3}
    cycles={}
    for v, A in star.items():
        v_nbr={i:nbr[i]&set(A) for i in A}
        assert {len(z) for z in v_nbr.values()}=={2}
        seq=[min(A),min(v_nbr[min(A)])]
        while True:
            nxt,=v_nbr[seq[-1]]-{seq[-2]}
            if nxt==seq[0]:
                break
            assert nxt not in seq
            seq.append(nxt)
        assert set(seq)==set(A)
        cycles[v]=seq
    return cycles,nbr

for q in range(6,13):
    ell=q-6
    for t in (4,9,20):
        T=primal(t)
        OD,nbr=dual(T)
        chosen={i for i,(_,j,color) in enumerate(T) if 1<=j<=t-2 and 0<=color<ell}
        assert len(chosen)==2*ell*(t-2)
        F=[]
        for v,face in sorted(OD.items(),key=lambda x:str(x[0])):
            D=[]
            for j,i in enumerate(face):
                if i in chosen:
                    D.extend(((i,face[j-1]), (i,face[(j+1)%len(face)])))
                else:
                    D.append((i,))
            assert len(D)<=q
            if len(v)==2 and 2<=v[1]<=t-2:
                assert len(D)==q
                assert {T[i][2] for i in face}==set(range(6))
            F.append(D)
        for i in sorted(chosen):
            F.append([(i,v) for v in sorted(nbr[i])])
        n,e,W,C = check_faces(F)
        assert n==12*(t+1)+4*ell*(t-2) and 2*e==3*n
        assert C[3]==len(chosen)
        assert sum(C[s] for s in C if s not in (3,q))<=26
        loss=(Fraction(3,2)+Fraction(3*q,4))*n-3*q-W
        assert 0<=loss<=13*q*q
        print("cap, strips, vertices, ideal faces, charge loss:", q,t,n,C[q],loss)

OD,_=dual(primal(1,5))
n,e,W,C=check_faces(OD.values())
assert n==20 and C==Counter({5:12}) and W==5*n-10
print("pentagon seed, vertices, cofacial pairs:",n,W)

for n in (6,9,14,33):
    WHEEL=[tuple(range(n-1))]+[(i,(i+1)%(n-1),n-1) for i in range(n-1)]
    _,e,W,C=check_faces(WHEEL)
    print("wheel, vertices, max face, triangles, excess:",n,max(C),C[3],2*e-3*n)

F=list(combinations(range(4),3))
for n in range(4,50):
    f=F.pop(n%len(F))
    F.extend((*e,n) for e in combinations(f,2))
    assert check_faces(F)[0]==n+1
print("stacked sizes checked:", 5,50)
