"""Verify the finite construction certificates without a search or third-party libraries."""
import json
from collections import Counter, defaultdict
from itertools import combinations
from pathlib import Path

CAPS = ['abc acd', 'abx bcx cdx dax', 'abx bcx cdy day xay xyc',
        'aby bcz cdx dax axy byz czx xyz']


def cap(name, rot):
    i, *star = map(int, name.split('-'))
    fs = [tuple('abcdxyz'.index(x) for x in f) for f in CAPS[i].split()]
    if star:
        z = max(map(max, fs))+1
        f = fs.pop(star[0])
        fs += [(*e, z) for e in combinations(f, 2)]
    return [tuple((x+rot)%4 if x < 4 else x for x in f) for f in fs]


def pairs(f):
    return [tuple(sorted(e)) for e in combinations(f, 2)]


def cycle(f):
    return [tuple(sorted(e)) for e in zip(f, f[1:]+f[:1])]


def vertex_counts(edges):
    return Counter(x for e in edges for x in e)


def expand(seed, rings=0, ordinary=0, both=0):
    t, b, res, flags, carry, bottom, top = seed
    assert len(flags) == 4 and set(flags) <= set('01')
    assert carry in range(-1, 4) and (carry < 0 or t == 1)
    assert not both or b >= 6
    q = 24+t+2*(ordinary+both)
    fs, skip, load, delayed = [], set(), Counter(), []
    residual = None
    ends = []
    offset = 0
    for end, (name, rot, z, missing, w, base, partial, full) in enumerate([bottom, top]):
        ff = cap(name, rot)
        n = max(map(max, ff))+1
        ends.append(offset)
        assert z == -1 or (end == 0 and 0 <= z < n)
        if z >= 0:
            residual = offset+z
        removed = Counter()
        for item in missing:
            j, a, c = map(int, item)
            assert (a,c) in pairs(ff[j])
            key = (len(fs)+j, (offset+a,offset+c))
            assert key not in skip
            skip.add(key)
            removed[a,c] += 1
        for role, (data, factor) in enumerate([(base,1), (partial,ordinary), (full,both)]):
            es = [tuple(map(int, e)) for e in data.split()]
            if role:
                assert vertex_counts(es) == Counter({x:2 for x in range(n) if role == 2 or x != z})
            if not role and w >= 0:
                assert any(w in e for e in es)
                delayed.append(offset+w)
            for a,c in es:
                assert any((a,c) in pairs(f) for f in ff)
                if role < 2 or b >= 6:
                    assert removed[a,c] < 2
                load[offset+a,offset+c] += factor
        fs += [tuple(offset+x for x in f) for f in ff]
        offset += n
    assert (residual is not None) == (b > 0)
    m = offset-int(b>0)
    assert m%4 == res and m <= 13
    m += 4*rings
    b += 2*both
    path = [ends[0]] + [offset+4*i for i in range(rings)] + [ends[1]]
    for a,c in zip(path, path[1:]):
        for i in range(4):
            j = (i+1)%4
            if flags[i] == '0':
                fs += [(a+i,c+i,c+j), (a+i,a+j,c+j)]
            else:
                fs += [(a+j,c+i,c+j), (a+i,a+j,c+i)]

    def extra(a,c,v=1):
        load[tuple(sorted((a,c)))] += v

    for a in path[1:-1]:
        v = q-24-int(carry >= 0)
        extra(a,a+1,v)
        extra(a+2,a+3,v)
    if carry >= 0:
        c, u = carry, (carry+1)%4
        # One vertical demand per end. Every inserted ring has one unit per vertex.
        if rings%2 and flags[c] == '0':
            path.reverse()
        at = c
        for j,a in enumerate(path[1:-1]):
            extra(path[j]+at,a+at)
            extra(a+(c+2)%4,a+(c+3)%4)
            at = c+u-at
        extra(path[-2]+at,path[-1]+c)
    assert len(delayed) == (m*(q-6)+b)%2
    size = m + int(b>0)
    assert len(fs) == 2*size-4
    assert len(set(tuple(sorted(f)) for f in fs)) == len(fs)
    core = Counter(e for f in fs for e in pairs(f))
    assert set(core.values()) == {2} and set(load) <= set(core)
    # Every core edge can use either incident triangle unless the arm was skipped.
    cut = delayed[0] if delayed else None
    new = size
    out = []
    for j,f in enumerate(fs):
        root = new
        new += 1
        for e in pairs(f):
            x,y = e
            arm = 0 if (j,e) in skip else 1+load.pop(e,0)
            last = root
            for step in range(arm):
                out += [(last,x,new), (last,y,new)]
                if step == 1 and cut in e:
                    omit = tuple(sorted((last,cut)))
                    cut = None
                last = new
                new += 1
            out.append((x,y,last))
    assert cut is None and not any(load.values())
    if delayed:
        opposite = [next(iter(set(f)-set(omit))) for f in out if set(omit) <= set(f)]
        assert len(opposite) == 2 and len(set(opposite)) == 2
        assert not any(set(opposite) <= set(f) for f in out)
        out = [f for f in out if not set(omit) <= set(f)]
        out.append((omit[0],opposite[0],omit[1],opposite[1]))
    return q,m,b,out,residual


def examine(constructed):
    q,m,b,fs,z = constructed
    incidences = defaultdict(list)
    ed = Counter()
    for j,f in enumerate(fs):
        assert len(f) == len(set(f))
        for x in f:
            incidences[x].append(j)
        ed.update(cycle(f))
    assert set(ed.values()) == {2}
    deg = vertex_counts(ed)
    assert len(deg)-len(ed)+len(fs) == 2
    assert all(len(incidences[i]) == d for i,d in deg.items())
    assert min(deg.values()) >= 3 and max(deg.values()) == q
    assert Counter(d for d in deg.values() if d >= 7) == Counter([q]*m+([b+6] if b else []))
    if b:
        assert deg[z] == b+6
    k = len(fs)
    assert k == 12+(q-6)*m+b
    w = len({p for star in incidences.values() for p in combinations(star,2)})
    assert 2*w == sum(d*(d-2) for d in deg.values())
    bonus = [0,3,10,17,28,39][b] if b < 6 else 18+b*b
    assert w == 30+7*(k-12)+(m*(18+(q-6)**2)+bonus)//2, (q,m,b,k,w)
    return k,w


def main():
    rows = [json.loads(line) for line in Path(__file__).with_name('seeds.jsonl').read_text().splitlines()]
    index = {(t,b,i):row for row in rows for t,b,i in [row[:3]]}
    assert len(index) == len(rows)
    assert set(index) == {(t,b,i) for t in range(3) for b in range(18+t) for i in range(4)
                          if not (t == 0 and i == 1 and 5 <= b <= 8)}
    print('certificates by cap:', {24+t:sum(x==t for x,b,i in index) for t in range(3)})
    for d in range(3,12):
        for t in range(d+1):
            s = max(0,d-6)
            assert (d-4)*(d-2) <= 4*(max(0,t-2)+max(0,d-t-2))-(t==1)-5*(t==0)+s*(s+2)
    print('72 local inequalities')
    count = 0
    for key,row in sorted(index.items()):
        t,b,i = key
        for n,a,c in [(0,0,0),(1,0,0),(2,1,0),(3,1,int(b>=6))]:
            k,w = examine(expand(row,n,a,c))
            count += 1
    print('independent cofacial counts:', count)
    for q,m,b in [(25,17,5),(25,16,18),(26,21,6),(41,18,34),(88,33,78)]:
        t = 2-q%2
        c = max(0, (b-(17+t)+1)//2)
        a = (q-24-t)//2-c
        row = index[t,b-2*c,m%4]
        base = expand(row)[1]
        data = expand(row,(m-base)//4,a,c)
        assert data[:3] == (q,m,b)
        print(f'q={q}, m={m}, b={b}: k,W={examine(data)}')


if __name__ == '__main__':
    main()
