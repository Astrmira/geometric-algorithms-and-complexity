"""2071、2072 的配对梯度、六步迹、同步删边与有理恢复。"""
from itertools import combinations, product
from math import comb

import sympy as sp


def blocks(n):
    # 偶数个点的轮换匹配，有些行在另一轮重复相同的点对。
    out = []
    for i in range(n-1):
        out.append([(n-1,i)]+[((i-j)%(n-1),(i+j)%(n-1)) for j in range(1,n//2)])
    assert len({tuple(sorted(e)) for row in out for e in row}) == comb(n,2)
    return out+[out[1],out[2]]


def cut(edges,n):
    result = None
    for size in range(1,n//2+1):
        for a in combinations(range(n),size):
            v = sp.Rational(sum((p in a)!=(q in a) for p,q in edges),size)
            if result is None or v<result:
                result=v
    return result


def basis_proj(c):
    cols = c.columnspace()
    if not cols:
        return sp.zeros(c.rows)
    u = sp.Matrix.hstack(*cols)
    return u*(u.T*u).inv()*u.T


def verify(n,steps):
    match = blocks(n)
    pairs = [e for row in match for e in row]
    d = len(match)
    h = cut(pairs,n)
    assert h>0
    ny = len(pairs)
    b = sp.zeros(ny,n)
    for i,(p,q) in enumerate(pairs):
        b[i,p],b[i,q] = -1,1
    funcs = sp.Matrix([[i**a for a in range(1,steps+1)] for i in range(n)])
    b1 = b*funcs
    span = [b1[i:i+n//2,:] for i in range(0,ny,n//2)]
    c = sp.diag(*span)
    p = sp.diag(*(basis_proj(s) for s in span))
    assert p*p == p and p*c == c and p*b1 == b1
    lev = max(p[i,i] for i in range(ny))
    r = max(s.rank() for s in span)
    total = b.rank()+c.rank()-b.row_join(c).rank()
    assert total==n-(b-p*b).rank()-1 >= steps
    tr = sp.trace((b.T*p*b)**3)
    trace6 = (n*d)**3
    assert total*(h*h/(2*d))**3 <= tr <= r**3*lev**3*trace6
    # 检查从差分行选基时不需要固定平移。
    mat = b.row_join(-c)
    l = b.row_join(sp.zeros(ny,c.cols))
    rows = list(mat.col_join(l).T.rref()[1])
    chosen = [j-ny for j in rows if j>=ny]
    assert len(chosen)==total
    sub = mat.col_join(l)[rows,:]
    cols = list(sub.rref()[1])
    coeff = l[:,cols]*sub[:,cols].inv()
    assert coeff*sub == l
    weights = coeff[:,-total:]
    assert weights*b1[chosen,:] == b1
    noise = sp.Matrix([sp.Rational((i%5)-2,10**7) for i in range(n)])
    signal = funcs[:,0]+noise
    out = b*signal
    err = out-weights*out[chosen,:]
    delta = b*noise
    left = [j for j in rows if j<ny]
    assert err==coeff[:,:-total]*delta[left,:]
    return total


def removal():
    cnt=0
    for a in product(range(-2,3),repeat=4):
        c = sp.Matrix([[1,q] for q in a])
        if c.rank()<2:
            continue
        proj = basis_proj(c)
        det = (c.T*c).det()
        assert det == sum((a[i]-a[j])**2 for i,j in combinations(range(4),2))
        for i in range(4):
            z = c.copy()
            z.row_del(i)
            assert (z.T*z).det() == det*(1-proj[i,i])
            assert (proj[i,i]==1)==(z.rank()<2)
            cnt+=1
    return cnt


if __name__=="__main__":
    values = [verify(n,a) for n in (6,8,10) for a in (1,2)]
    print("核验配对差分像的维数、割界、六步迹以及带误差行基。")
    print("六组差分维数为",*values)
    print(f"逐项核验 {removal()} 次杠杆删除与秩下降。")
