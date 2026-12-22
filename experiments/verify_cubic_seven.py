"""在有理数域重建两次整轴包络，核实标记端点、比较顺序和局部自由参数。"""
from itertools import combinations
from fractions import Fraction as F
from pathlib import Path
import json

import sympy as sp


def rank_mod(rows,prime):
    """一个模素数的非零主元给出有理矩阵秩的下界。"""
    assert sp.isprime(prime)
    basis = {}
    for row in rows:
        data = [int(a.p)*pow(int(a.q),-1,prime)%prime for a in map(sp.Rational,row)]
        for pivot in sorted(basis):
            if data[pivot]:
                data = [(a-data[pivot]*b)%prime for a,b in zip(data,basis[pivot])]
        if any(data):
            j=next(i for i,x in enumerate(data) if x)
            k=pow(data[j],-1,prime)
            basis[j]=[(x*k)%prime for x in data]
    return len(basis)


def certificates():
    witness=json.loads(Path(__file__).with_name("cubic_seven_windows.json").read_text(encoding="utf-8"))
    assert witness["coefficient_order"]==["x","x^2","x^3","old_constant","new_constant"]
    coeffs=[list(map(sp.Rational,col)) for col in witness["coefficients"]]
    marks=witness["marks"]
    times=list(map(sp.Rational,witness["times"]))
    assert marks==[1,4,7,9,13,16,18] and len(times)==28
    assert len(coeffs)==7 and all(len(c)==5 for c in coeffs)
    assert len(set(c[2] for c in coeffs))==7
    shifts=[c[4]-c[3] for c in coeffs]
    assert shifts[0]==0 and all(a<b for a,b in zip(shifts,shifts[1:]))
    assert witness["words"]==["52054353021262064131","52054353421262064631"]
    assert max(max(abs(int(v.p)).bit_length(),int(v.q).bit_length()) for c in coeffs for v in c)==4215
    end=-100
    for i,j in enumerate(marks):
        assert witness["words"][0][j]==witness["words"][1][j]
        a,b,c,d=[times[2*i+k] for k in (0,1,14,15)]
        assert end<a<c<b<d<4600000 and b-a==d-c
        end=d

    x = sp.Symbol("x")
    tie_rows=[]
    widths=[]
    special=[]
    for layer,reference in enumerate(witness["words"]):
        polys=[sp.Poly(sum(c[k]*x**(k+1) for k in range(3))+c[3+layer],x,domain=sp.QQ)
               for c in coeffs]
        roots=[]
        for i,j in combinations(range(7),2):
            p=polys[i]-polys[j]
            intervals=p.intervals(eps=sp.Rational(1,10**36))
            assert p.degree()==3 and len(intervals)==p.count_roots()
            for (lo,hi),mult in intervals:
                assert mult==1
                roots.append((lo,hi,i,j))
        roots.sort()
        assert all(a[1]<b[0] for a,b in zip(roots,roots[1:]))
        ts=[roots[0][0]-1]+[(a[1]+b[0])/2 for a,b in zip(roots,roots[1:])]+[roots[-1][1]+1]
        winners=[]
        for t in ts:
            ys=[p.eval(t) for p in polys]
            assert len(set(ys))==7
            winners.append(ys.index(max(ys)))
        word=[winners[0]]
        transitions=[]
        for event,old,new in zip(roots,winners,winners[1:]):
            if old!=new:
                assert {old,new}==set(event[2:])
                word.append(new)
                transitions.append(event)
        assert ''.join(map(str,word))==reference
        print(f"第 {layer+1} 组有 {len(roots)} 个互异单根，实际胜者词为 {reference}。")
        assert len(roots)==59
        for slot,run in enumerate(marks):
            partial=[]
            for side in (0,1):
                lo,hi,i,j=transitions[run-1+side]
                t=times[14*layer+2*slot+side]
                p=polys[i]-polys[j]
                assert lo<=t<=hi and p.eval(t)==0 and p.diff().eval(t)!=0
                assert all(polys[k].eval(t)<polys[i].eval(t) for k in range(7) if k not in (i,j))
                row=[0]*35
                for k,y in enumerate([t,t*t,t**3,1-layer,layer]):
                    row[5*i+k]=y
                    row[5*j+k]=-y
                tie_rows.append(row)
                if (i,j)==(0,2):
                    special.append((layer,slot,t))
                partial.append([-y/p.diff().eval(t) for y in row])
            widths.append([b-a for a,b in zip(*partial)])
    assert [(i,j) for i,j,_ in special]==[(0,0),(0,3),(0,4),(1,0),(1,4)]
    a,b,c,d,e=[t for _,_,t in special]
    assert d*d+d*e+e*e-(a+b+c)*(d+e)+a*b+a*c+b*c==0
    assert 2*e+d-a-b-c!=0
    ranks=[rank_mod(m,1000003) for m in (tie_rows,widths)]
    print(f"标记等式矩阵和宽度微分的秩下界为 {ranks}。")
    assert ranks==[27,14]


def quartic_contrast():
    """用分数二分与包含区间复核四次负瓣的双读数反例。"""
    p = (F(9, 25), F(23, 25))
    q = (F(11, 30), F(19, 40))
    offset = F(1, 10)

    def derivative(a, b, x):
        return 4*b*x**3 + 3*a*x*x + 2*(1-b)*x - a

    def bracket(profile, y):
        a, b = profile
        def value(x):
            return (x*x - 1)*(1 + a*x + b*x*x)
        lo, hi = F(-1), F(2, 5)
        assert 0 < a < 1 and b > 0 and 2*(1-b) - 3*a*a/(4*b) > 0
        assert derivative(a, b, hi) > 0 and hi < y < 1
        height = value(y)
        assert value(lo) > height > value(hi)
        for _ in range(32):
            mid = (lo + hi)/2
            if value(mid) > height:
                lo = mid
            else:
                hi = mid
        assert value(lo) >= height >= value(hi) and derivative(a, b, hi) < 0
        return lo, hi

    def sub(u, v):
        return u[0] - v[1], u[1] - v[0]

    def mul(*args):
        lo = hi = F(1)
        for a, b in args:
            corner = lo*a, lo*b, hi*a, hi*b
            lo, hi = min(corner), max(corner)
        return lo, hi

    def bounds(profile, y):
        return sub(bracket(profile, y), bracket(profile, y+offset))

    def jac(y):
        # 右臂递增，左侧等值时间随右端点递减。
        x = bracket(q, y[1])[0], bracket(q, y[0])[1]
        dx = derivative(*q, x[0]), derivative(*q, x[1])
        assert dx[0] <= dx[1] < 0
        den = 1/dx[1], 1/dx[0]
        x2, y2, xy = mul(x, x), mul(y, y), mul(x, y)
        t = tuple(x2[i]+y2[i]-1 for i in (0, 1))
        u = tuple(t[i]+xy[i] for i in (0, 1))
        v = tuple(x[i]+y[i] for i in (0, 1))
        return mul(sub(y, x), u, den), mul(sub(y, x), v, t, den)

    for start, sign in ((4357, -1), (8187, 1)):
        pair = F(start, 10000), F(start+1, 10000)
        for i, y in enumerate(pair):
            diff = sub(bounds(p, y), bounds(q, y))
            assert min(sign*(-1)**i*t for t in diff) > F(1, 10**6)
        first = jac(pair)
        last = jac(tuple(z+offset for z in pair))
        da, db = (sub(u, v) for u, v in zip(first, last, strict=True))
        assert min(sign*z for z in da) > F(1, 100) and db[0] > F(1, 100)
    print("四次式在两个起点区间内均有等宽解，参数雅可比行列式严格为负。")


if __name__=="__main__":
    if not __debug__:
        raise RuntimeError("请使用正常模式启用断言。")
    certificates()
    quartic_contrast()
