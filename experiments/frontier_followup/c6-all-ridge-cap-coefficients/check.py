"""Exact checks for cofacial-pair density; no external dependencies."""
from collections import Counter, defaultdict
from itertools import combinations
from fractions import Fraction as Q


def edges(f):
    return (tuple(sorted((a, b))) for a, b in zip(f, f[1:] + f[:1]))


def rings(n):
    """Core, triangular faces, six balanced colors, matching by horizontal edges."""
    p = lambda i, j: (i % 6) + 6*j
    a, b = 6*n, 6*n+1
    for j in range(n-1):
        for i in range(6):
            u, v, w, x = p(i,j), p(i+1,j), p(i,j+1), p(i+1,j+1)
            yield (u,v,w), 3+(i+2*j)%3, (i%2 == 0 and j > 0)
            yield (v,x,w), (i+2*j)%3, False
    for i in range(6):
        yield (a,p(i+1,0),p(i,0)), None, False
        yield (b,p(i,n-1),p(i+1,n-1)), None, False


def saturated(q,h):
    """Width four; all h >= 10 with q*h even, no defective end hubs."""
    assert q >= 24 and h >= 10 and q*h % 2 == 0
    caps = {0:(2,2),1:(2,3),2:(1,1),3:(1,2)}[h%4]
    n = (h-sum(caps))//4
    assert 4*n+sum(caps)==h and n >= 2
    fs = []
    extra = Counter()
    def add(x,y,b):
        extra[tuple(sorted((x,y)))] += b
    for j in range(n-1):
        for i in range(4):
            a,b = 4*j+i,4*j+(i+1)%4
            fs.extend([(a,b,a+4),(b,b+4,a+4)])
    t = q-24
    for idx,r in enumerate(caps):
        a,b,c,d = range(4*(n-1)*idx,4*(n-1)*idx+4)
        x = 4*n + caps[0]*idx
        y,z = x+1,x+2
        if r==1:
            fs.extend([(a,b,x),(b,c,x),(c,d,x),(d,a,x)])
            for e in [(x,a),(x,b),(c,d)]:
                add(*e,4)
            if caps != (1,1):
                for e in [(x,a),(a,b),(b,c),(c,d),(d,x)]:
                    add(*e,t//2)
        if r==2:
            fs.extend([(a,b,x),(b,c,x),(c,d,y),(d,a,y),(x,a,y),(x,y,c)])
            for e in [(b,x),(d,y),(x,y)]:
                add(*e,4)
            add(x,y,t)
        if r==3:
            fs.extend([(a,b,y),(b,c,z),(c,d,x),(d,a,x),(a,x,y),
                       (b,y,z),(c,z,x),(x,y,z)])
            add(x,d,4)
            add(y,z,8)
            for e in [(x,y),(y,z),(z,x)]:
                add(*e,t//2)
    if caps==(1,1):
        add(4*n,0,t)
        add(4*n+1,4*(n-1)+n%2,t)
    for j in range(n):
        if caps==(1,1):
            if j<n-1:
                a = 4*j+(j+1)%2
                add(a,a+4,t)
        elif caps==(1,2) and j==0:
            continue
        else:
            add(4*j,4*j+1,t)
        add(4*j+2,4*j+3,t)
    assert len(fs)==2*h-4
    return [(f, None, False) for f in fs],extra


def family(q, n):
    assert q >= 12
    h = n if q >= 24 else 6*n+2
    base,extra = saturated(q,h) if q >= 24 else (rings(n),Counter())
    fs = []
    z = h
    for f, color, matched in base:
        arms = [0,0,0]
        if q >= 24:
            arms = [1+extra.pop(e,0) for e in edges(f)]
        elif color is not None:
            r, odd = divmod(q-12,2)
            minus = int(odd and r >= 4)
            if minus:
                color = (color+3)%6
            if color < r+minus:
                arms = [1,1,1]
            if odd and matched:
                arms[0] += 1-2*minus
        assert min(arms) >= 0
        root = z
        z += 1
        for (u,v), m in zip(edges(f),arms):
            last = root
            for _ in range(m):
                fs += [(last,u,z), (last,v,z)]
                last = z
                z += 1
            fs.append((u,v,last))
    assert not extra
    return fs, set(range(h))


def components(U, adj):
    unseen = set(U)
    while unseen:
        group = {unseen.pop()}
        queue = list(group)
        for x in queue:
            more = adj[x] & unseen
            unseen -= more
            group |= more
            queue.extend(more)
        yield group


def inspect(q, fs, core=None, verify3=False):
    ed = Counter(e for f in fs for e in edges(f))
    assert set(ed.values()) == {2}
    adj = defaultdict(set)
    for x,y in ed:
        adj[x].add(y)
        adj[y].add(x)
    V = set(adj)
    if verify3:
        for x,y in combinations(V,2):
            assert len(list(components(V-{x,y},adj))) == 1
    d = {x:len(adj[x]) for x in V}
    assert min(d.values()) >= 3 and max(d.values()) <= q
    k = len(fs)
    assert len(V)-len(ed)+k == 2
    E = sum(len(f)-3 for f in fs)
    assert E == 3*len(V)-len(ed)-6
    inc = defaultdict(list)
    for i,f in enumerate(fs):
        for x in f:
            inc[x].append(i)
    W = len({e for star in inc.values() for e in combinations(star,2)})
    assert 2*W == sum(v*(v-2) for v in d.values())
    U = {x for x in V if d[x] >= 7}
    if core is not None:
        assert U == core
    h = len(U)
    if h < 3:
        assert 2*W <= (q+6)*(k-2)
        return k,W,None
    L = V-U
    C = list(components(L,adj))
    c = len(C)
    t = {x:len(adj[x]&L) for x in L}
    w = {x:d[x]-t[x] for x in L}
    D1 = 3*h-6-sum({x,y} <= U for x,y in ed)
    D2 = 2*h-4-c
    D3 = sum(t.values())//2-len(L)+c
    assert min(D1,D2,D3) >= 0
    D = D1+D2+D3
    delta = 20+2*D
    assert k-2 == sum(d[x]-6 for x in U) + delta//2
    # Sharp finite large-cap inequality, via two planar contractions.
    X = sum(max(0,v-2) for v in w.values())
    Y = sum(max(0,v-2) for v in t.values())
    L0,L1 = [sum(v==i for v in t.values()) for i in range(2)]
    C2 = sum(len(p)==2 for p in C)
    assert X <= 2*h-4
    assert L1+L0-C2 <= 2*(h+c-L0-C2)-4
    assert Y == L1+2*L0-2*c+2*D3
    assert Y <= 2*h-4-L0-C2+2*D3
    B = sum((d[x]-4)*(d[x]-2) for x in L)
    assert B <= 4*(X+Y)-L1-5*L0 <= 10*h-20+2*D2+8*D3
    J = Q(q+9,2)*(k-2)-W
    n45 = sum(d[x] in (4,5) for x in L)
    P = sum((d[x]-6)*(q-d[x]) for x in U)
    assert J == 6+E+n45+Q((q-3)*delta,4)+Q(P,2)
    odd = sum(d[x]%2 for x in U)
    assert odd <= 2*(E+n45)+5*D1+3*D2+3*D3
    if q%2:
        assert h <= odd+P
        assert 2*J >= Q(k-2,q-6)+12+(Q(q-3)-Q(1,q-6))*delta/2-5*D
    if q >= 24:
        A = Q(q,2)+4+Q(9,q-6)
        assert W <= A*(k-12)+30-(A-4)*D1-(A-5)*D2-(A-8)*D3
        if core is not None and not verify3:
            assert all(d[x] == q for x in U)
            assert k == (q-6)*h+12 and W == A*(k-12)+30
    return k,W,(E,D1,D2,D3,n45,odd)


def merge(fs, chosen):
    """Remove interior disjoint diagonals, merging their incident triangles."""
    ab = defaultdict(list)
    keep = []
    for f in fs:
        cut = [e for e in edges(f) if e in chosen]
        if not cut:
            keep.append(f)
        else:
            e, = cut
            x, = set(f)-set(e)
            ab[e].append(x)
    assert set(ab) == chosen
    return keep + [(u,x,v,y) for (u,v),(x,y) in ab.items()]


for d in range(3,7):
    for t in range(d+1):
        w = d-t
        assert (d-4)*(d-2) <= 4*(max(t-2,0)+max(w-2,0))-(t==1)-5*(t==0)
print('22 local (degree,low-neighbor) inequalities verified')

orders = 0
for q in range(12,81):
    seq = []
    ns = (4,5,8) if q < 24 else [x for x in range(10,22) if q*x%2 == 0]
    for n in ns:
        orders += int(q>=24)
        fs,core = family(q,n)
        k,W,slack = inspect(q,fs,core)
        assert slack[:4] == (0,0,0,0)
        seq.append((k,W))
    a = Q(q+9,2)-Q(q%2,2*(q-6)) if q < 24 else Q(q,2)+4+Q(9,q-6)
    for (k0,w0),(k1,w1) in zip(seq,seq[1:]):
        assert Q(w1-w0,k1-k0) == a
    if q <= 25 or q in (26,37,80):
        print(f'q={q:2}: coefficient {str(a):>7}, (k,W) endpoints = {seq[0]} to {seq[-1]}')
print(f'69 caps; {orders} large-cap equalities at all compatible h=10..21')

# Adversarial local disk substitutions in one face of a tetrahedral hub core.
# The other three faces are filled with unit tripods; all four hubs are high.
tetra = list(combinations(range(4),3))
def local(lengths, cut=None, cycle=False):
    fs = []
    z = 4
    for i,(a,b,c) in enumerate(tetra):
        root = z
        z += 1
        arms = lengths if i == 0 else (1,1,1)
        if i == 0 and lengths is None:
            fs.append((a,b,c))
            continue
        for (x,y),m in zip(((a,b),(b,c),(c,a)),arms):
            last = root
            for _ in range(m):
                fs += [(last,x,z),(last,y,z)]
                last = z
                z += 1
            fs.append((x,y,last))
    if cycle:
        x,y,z = fs.pop(0)
        new = max(max(f) for f in fs)+1
        fs += [(x,y,new),(x,z,new),(y,z,new)]
    if cut:
        fs = merge(fs,cut)
    return fs


for name,F in [
    ('empty',local(None)),
    ('singleton',local((0,0,0))),
    ('one tip',local((1,0,0))),
    ('two tips',local((1,1,0))),
    ('three tips',local((1,1,1))),
    ('extended arm',local((2,1,1))),
    ('E=1, rootless pair',local((1,0,0),{(0,4)})),
    ('E=1, one thin arm',local((2,1,1),{(0,5)})),
    ('cyclic low component',local((1,0,0),cycle=True)),
    ('core diagonal removed',local((1,1,1),{(0,1)})),
    ('four isolated hubs',local((1,1,1),set(combinations(range(4),2)))),
]:
    for q in (13,25,32):
        k,W,info = inspect(q,F,set(range(4)),True)
    print(f'{name}: E,D1,D2,D3,n45,odd={info}')
