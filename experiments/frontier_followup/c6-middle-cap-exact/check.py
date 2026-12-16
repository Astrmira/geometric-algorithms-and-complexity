"""Independent sphere, local patch, and coverage checks. Python standard library."""
from collections import Counter, defaultdict
from itertools import combinations
from pathlib import Path

def boundary(f):
    return [tuple(sorted(e)) for e in zip(f, f[1:]+f[:1])]

def count_sphere(fs):
    # Closed, connected, Euler characteristic two, one cycle per vertex link.
    links = defaultdict(lambda:defaultdict(list))
    edges = Counter()
    for f in fs:
        assert len(set(f)) == len(f) >= 3
        edges.update(boundary(f))
        for j,x in enumerate(f):
            y,z = f[j-1],f[(j+1)%len(f)]
            links[x][y].append(z)
            links[x][z].append(y)
    assert set(edges.values()) == {2}
    assert len(links)-len(edges)+len(fs) == 2
    def visit(g):
        todo = [next(iter(g))]
        seen = set()
        while todo:
            x = todo.pop()
            if x not in seen:
                seen.add(x)
                todo.extend(g[x])
        assert len(seen)==len(g)
    visit(links)
    for g in links.values():
        assert len(g)>=3 and all(len(set(t))==len(t)==2 for t in g.values())
        visit(g)
    return {i:len(g) for i,g in links.items()}

def patch(f, v, t):
    a,b,c = sorted(f, key=v.get, reverse=True)
    kind = ''.join(str(v[x]) for x in (a,b,c))
    root = t
    t += 1
    if kind == '100':
        return [(a,b,root),(a,c,t),(a,root,t),(b,root,t,c)], t+1
    arms = {'000':(0,0,0), '222':(1,1,1), '110':(1,0,0),
            '211':(1,0,1), '332':(2,1,1), '322':(2,1,1)}[kind]
    out = []
    for (x,y),s in zip(((a,b),(b,c),(c,a)),arms):
        u = root
        for i in range(s):
            out.append((x,u,t))
            if kind=='322' and x==a:
                if i==1:
                    out.append((b,root,t-1,t))
            else:
                out.append((y,u,t))
            u = t
            t += 1
        out.append((x,y,u))
    return out,t

def upper(q,m,b):
    k = 12+m*(q-6)+b
    adj = 2*((m+b%2+1)//2)
    twice = 108+(q+9)*(k-12)-b*(q-6-b)-adj
    assert twice%2==0
    return k,twice//2

def test(q,m,b,z,ff):
    fs = [f for f,v in ff]
    deg = count_sphere(fs)
    n = m+int(b>0)
    assert set(deg)==set(range(n)) and len(fs)==2*n-4
    assert (0<=z<n) if b else z==-1
    t = n
    out = []
    for f,v in ff:
        block,t = patch(f,v,t)
        seen = Counter(x for e in set(e for g in block for e in boundary(g)) for x in e)
        assert all(seen[x]==3+v[x] for x in f)
        out.extend(block)
    degrees = count_sphere(out)
    assert all(degrees[x]==(6+b if x==z else q) for x in range(n))
    assert all(degrees[x]<=6 for x in range(n,t))
    stars = defaultdict(list)
    for i,f in enumerate(out):
        for x in f:
            stars[x].append(i)
    w = len({pair for s in stars.values() for pair in combinations(s,2)})
    assert 2*w == sum(d*(d-2) for d in degrees.values())
    assert (len(out),w)==upper(q,m,b), (q,m,b,len(out),w,upper(q,m,b))
    return w

def parse(line):
    *nums,raw = line.split()
    q,b,w,p,n,z,at = map(int,nums)
    m = n-(b>0)
    assert q in (13,15,17) and 0<=b<q-6 and 3<=w<=6 and p>0
    step = w*p
    assert step%2==0 and 12%step==0 and w<=at<=n-step
    assert len(raw)==6*(2*n-4)
    ff = []
    for j in range(0,len(raw),6):
        f = tuple(int(x,36) if not x.isupper() else ord(x)-ord('A')+36 for x in raw[j:j+3])
        ff.append((f,dict(zip(f,map(int,raw[j+3:j+6])))))
    a = 2*at-w-2
    bot,band,top = ff[:a],ff[a:a+2*step],ff[a+2*step:]
    assert all(max(f)<at for f,v in bot)
    assert all(min(f)>=at+step-w for f,v in top)
    assert not at<=z<at+step-w
    base = []
    for s in range(at-w,at+step-w,w):
        for i in range(w):
            j=(i+1)%w
            base.extend([(s+i,s+j,s+w+i),(s+j,s+w+i,s+w+j)])
    assert [f for f,v in band]==base
    def shift(xs):
        return [(tuple(i+step for i in f),{i+step:d for i,d in v.items()}) for f,v in xs]
    def row(h):
        return Counter({x:sum(2+v[x] for f,v in h if x in f) for x in {y for f,v in h for y in f}})
    weights = row(band)
    # Vertex incidence weight sums on a cut after gluing consecutive copies.
    assert all(weights[x]+weights[x+step]==q for x in range(at-w,at))
    assert all(weights[x]==q for x in range(at,at+step-w))
    # Check the seed and a double independently, including possible terminal z.
    test(q,m,b,z,ff)
    test(q,m+step,b,z+step if z>=at+step-w else z,bot+band+shift(band+top))
    return q,b,m,step

def main():
    cover = set()
    stats = defaultdict(list)
    for line in Path(__file__).with_name('seeds.txt').read_text().splitlines():
        q,b,m,step = parse(line)
        stats[q].append(m)
        cover.update((q,b,i) for i in range(m%step,12,step))
    assert cover=={(q,b,i) for q in (13,15,17) for b in range(q-6) for i in range(12)}
    for q,v in sorted(stats.items()):
        assert max(v)=={13:43,15:25,17:30}[q]
        print('cap',q,'seeds',len(v),'largest m',max(v))
    print('residue classes:',len(cover),'expanded witnesses:',2*sum(map(len,stats.values())))
    for q in (13,15,17):
        print(f'q={q}, m=50, b=5: k,W={upper(q,50,5)}')

if __name__=='__main__':
    main()
