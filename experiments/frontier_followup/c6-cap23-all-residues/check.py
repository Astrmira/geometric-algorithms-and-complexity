"""Cap 23: verify arithmetic and expand every residue witness. Standard library only."""
import importlib.util
from pathlib import Path
from collections import defaultdict
from itertools import combinations

folder = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location(
    'sphere', folder.parent / 'c6-middle-cap-exact' / 'check.py')
sphere = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sphere)
labels = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
T = [0,15,26,37,46,55,60,65,68,69,66,63,58,51,40,29,16]


def bounds():
    def c(s):
        return min(max(6+s-4*j,s%2)-2*(6-j) for j in range(3,8))

    def f(s):
        return s*(17-s)+s%2

    def A(s):
        return s*(17-s)+c(s)

    def H(k,t):
        q,r = divmod(t,17)
        return q+(min(k*r,A(r)) if r else 0)

    assert [A(s) for s in range(1,18)] == [11,24,*T[3:],1]
    for s in range(1,18):
        assert max(0,2*c(s)+15-s)=={1:4,2:1,3:2}.get(s,0)
        assert H(9,s)<=A(s)-{1:2,2:0.5,3:1}.get(s,0)
    for k in (9,11):
        for i in range(17):
            for j in range(17):
                assert H(k,i+j)<=H(k,i)+H(k,j)
    for b in range(17):
        for d in range(2,19):
            assert 15*d+H(9,b-d)>=T[b]
        assert 15+H(11,b-1)>=T[b]
        assert (15+H(9,b-1)<T[b])==(b in (2,3,4,5))
        if 1<=b<=4:
            assert 15+f(b+1)>=24+T[b]
        if 2<=b<=5:
            assert 15+f(b)+17>=24+T[b]
    def parts(n,cap):
        if n==0:
            yield []
        for s in range(1,min(n,cap)+1):
            for p in parts(n-s,s):
                yield [s]+p
    zero,one = [],[]
    for b in range(1,6):
        for p in parts(b,b):
            if sum(map(A,p))<T[b]:
                zero.append(p)
            if b<=4 and 17+sum(A(x)-{1:2,2:0.5,3:1}.get(x,0) for x in p)<T[b+1]:
                one.append(p)
    assert zero==[[1],[1,1],[2],[1,1,1],[2,1],[1,1,1,1]]
    assert one==[[1,1],[1,1,1],[1,1,1,1]]
    print('arithmetic: both residue convolutions and all short exceptions passed')


def read_end(row):
    b,m,z,a,raw = row.split()
    b,m,z,a = map(int,(b,m,z,a))
    n = m+int(b>0)
    assert 0<=b<17 and 0<=a<=n-6
    assert (0<=z<n) if b else z==-1
    assert len(raw)==6*(2*n-8)
    fs = []
    for i in range(0,len(raw),6):
        f = tuple(labels.index(x) for x in raw[i:i+3])
        assert max(f)<n
        fs.append((f,raw[i+3:i+6]))
    return b,m,z,a,fs


def ann(X,Y,omit):
    for i in range(6):
        j = (i+1)%6
        yield (X[i],X[j],Y[i]), ('011' if omit and not i%2 else '111')
        yield (X[j],Y[i],Y[j]), '111'


def patch(f,arms,t):
    if 's' in arms:
        assert sorted(arms)==['-','-','s']
        return sphere.patch(f,dict(zip(f,[3 if x=='s' else 2 for x in arms])),t)
    root = t
    t += 1
    out = []
    for i,s in enumerate(map(int,arms)):
        x,y = f[i],f[(i+1)%3]
        v = root
        for _ in range(s):
            out.extend([(x,v,t),(y,v,t)])
            v = t
            t += 1
        out.append((x,y,v))
    return out,t


def expand(left,right,extra):
    b,u,z,a,base = left
    b0,v,z0,a0,other = right
    assert b0==0
    m = u+v+6*extra
    n = m+int(b>0)
    X = list(range(a,a+6))
    Y = list(range(n-v+a0,n-v+a0+6))
    fs = base.copy()
    # The first annulus is unmodified; each additional annulus
    # omits alternating unit arms on its own lower rim.
    for j in range(extra):
        Z = list(range(n-v-6*(extra-j),n-v-6*(extra-j-1)))
        fs.extend(ann(X,Z,j>0))
        X = Z
    fs.extend(ann(X,Y,extra>0))
    fs.extend((tuple(x+n-v for x in f),r) for f,r in other)
    core = sphere.count_sphere([f for f,r in fs])
    assert set(core)==set(range(n))
    t = n
    out = []
    for f,r in fs:
        block,t = patch(f,r,t)
        out.extend(block)
    deg = sphere.count_sphere(out)
    assert all(deg[x]==(6+b if x==z else 23) for x in range(n))
    assert all(3<=deg[x]<=6 for x in range(n,t))
    stars = defaultdict(list)
    for i,face in enumerate(out):
        for x in face:
            stars[x].append(i)
    W = len({p for star in stars.values() for p in combinations(star,2)})
    R = 17*m+b
    assert len(out)==12+R and W==(84+32*R-m-T[b])//2,(m,b,len(out),W)
    return m


def main():
    bounds()
    ends = [read_end(l) for l in (folder/'ends.txt').read_text().splitlines()]
    cover = []
    used = set()
    for b in range(17):
        row = []
        for r in range(6):
            m,i,j = min((x[1]+y[1],i,j) for i,x in enumerate(ends) for j,y in enumerate(ends)
                        if x[0]==b and y[0]==0 and (x[1]+y[1])%6==r
                        and ((x[1]+b)%2==0 or y[1]%2==0))
            used.update((i,j))
            for step in (0,1):
                assert expand(ends[i],ends[j],step)==m+6*step
            row.append(m)
        print(f'b={b:2d}  base m by residue:',*row)
        cover.extend(row)
    assert len(used)==len(ends) and len(cover)==102 and max(cover)==48
    print(len(ends),'disks;',2*len(cover),'expanded spheres; all m >=',max(cover)-5)


if __name__=='__main__':
    main()
