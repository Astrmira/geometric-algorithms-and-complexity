"""2073、2074 的配对保留、双侧恢复、数域换基和斜率生成。"""
from fractions import Fraction as F
from itertools import product

import sympy as sp


def crossing():
    steps = 0
    for n in range(2,10):
        # 每个端点只使用一次，首项可不配，也可配到任一后项。
        def match(rest):
            if not rest:
                yield []
                return
            yield from match(rest[1:])
            for i,y in enumerate(rest[1:],1):
                for tail in match(rest[1:i]+rest[i+1:]):
                    yield [(rest[0],y)]+tail
        for pairs in match(list(range(n))):
            if not pairs:
                continue
            gap = max(b-a for a,b in pairs)
            for k in range(n-1):
                assert sum(a<=k<b for a,b in pairs)<=gap
                steps+=1
    return steps


def projected_slopes():
    count=0
    for m,t in ((23,7),(51,5),(103,9)):
        w = F(t,m)
        for aa,bb in product(range(-14,16),range(-2,11)):
            s,b=F(aa,m),F(bb,m*m)
            s0=(s//w)*w
            for i in range(-2,3):
                x0=i*w
                base = (b+x0*s)/w**2
                center_shift = base//1
                for j in range(t-1):
                    points=[]
                    for h in (j,j+1):
                        x = x0 + F(h,m)
                        y = b+s*x + F(1-2*(h%2),m**7)
                        xx = (x-x0)/w
                        yy = (y-s0*(x-x0))/w**2-center_shift
                        assert abs(yy)<=4
                        assert yy-xx*(s-s0)/w-(base-center_shift)==(y-s*x-b)/w**2
                        points.append((x,y))
                    (x,y),(z,q)=points
                    assert abs((q-y)/(z-x)-s)<=F(2,m**6)
                    count+=1
    return count


def algebraic_basis():
    # 用四个实嵌入同时恢复有理系数，检查不同的单位可并入同一组实数。
    a,b=sp.sqrt(2),sp.sqrt(3)
    embeddings = [(1,i*a,j*b,i*j*a*b) for i,j in product((1,-1),repeat=2)]
    u=sp.Matrix(embeddings)
    assert (u.T*u)==sp.diag(4,8,12,24)
    assert u.det()!=0
    for k in range(1,9):
        v=sp.Matrix([(x+2*y+k)/(k+4+x*y) for _,x,y,xy in embeddings])
        r=[sp.radsimp(t).expand() for t in u.inv()*v]
        assert all(t.is_Rational for t in r)
        assert all(sp.radsimp(t).expand()==0 for t in u*sp.Matrix(r)-v)
    return len(embeddings)


def closure():
    # 斜率已知时，两条相交的行确定公共点及通过该点的所有邻行。
    lines = {(s,b) for s in range(-3,4) for b in range(-8,9)}
    points = list(product(range(-2,3),range(-2,3)))
    data = {p:{(s,b) for s,b in lines if p[1]==s*p[0]+b} for p in points}
    known = {l:l[1] for l in lines if l[0] in (-1,1) and l[1] in (0,1,2)}
    count = 0
    while True:
        new={}
        for p,rows in data.items():
            old=sorted(rows & known.keys())
            if len(old)<2:
                continue
            a,b=old[:2]
            x=F(known[b]-known[a],a[0]-b[0])
            y=x*a[0]+known[a]
            assert (x,y)==p
            for s,t in rows:
                assert y-s*x==t
                new[s,t]=y-s*x
        if new.keys()<=known.keys():
            break
        known.update(new)
        count+=1
    assert set(known)==set.union(*data.values())
    return count,len(known)


if __name__=="__main__":
    print(f"核验 {crossing()} 个配对分界及 {projected_slopes()} 个带残差双端点。")
    print(f"核验 {algebraic_basis()} 个嵌入下的换基。")
    a,b=closure()
    print(f"由初始行与斜率经 {a} 轮恢复 {b} 条行。")
