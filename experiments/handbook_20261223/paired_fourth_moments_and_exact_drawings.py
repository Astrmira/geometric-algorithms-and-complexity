"""手册第二问 1868 至 1872。用精确有理运算核对混合四阶矩、幂次和标架。"""
from itertools import product
from fractions import Fraction as F
from sympy import I, Matrix, Rational as R, diag, eye, simplify, symbols, zeros


def pairing():
    # 每项去掉共同的 1/√2，四阶矩因而最后除以四。
    f = (2, -1, -1)
    pairs = [(f[i], -f[j]) for i, j in product(range(3), repeat=2) if i != j]
    for x in set(f):
        row = [y for u, y in pairs if u == x]
        assert 2*sum(row) == len(row)*x
    assert F(sum(x*y for x, y in pairs), len(pairs)*2) == F(1, 2)
    assert F(sum(x**4 for x, y in pairs), len(pairs)*4) == F(3, 2)
    assert sum(x**3 for x, y in pairs) > 0
    tests = 0
    for a, b in product(range(-3, 4), repeat=2):
        # 两份独立拷贝，检验一般方向的条件读数。
        xy = [(a*x+b*u, a*y+b*v) for (x, y), (u, v) in product(pairs, repeat=2)]
        m4 = F(sum(x**4+y**4 for x, y in xy), 8*len(xy))
        c = F(sum(x*x*y*y for x, y in xy), 4*len(xy))
        j4 = F(sum((x-y)**4 for x, y in xy), 4*len(xy))
        assert j4 == 6*c-2*m4
        assert (5*m4+4*j4)/9 == (8*c-m4)/3 <= 3*(a*a+b*b)**2
        assert m4 == (5*m4+4*j4)/9
        tests += 1
    return tests


def contraction():
    # 取三份独立拷贝。偶次张量在整体变号下不变，故可直接用左端样本。
    d = 3
    base = range(d)
    law = list(product((2, -1, -1), repeat=d))
    def gaussian(i, j, k, l):
        return int(i == j and k == l)+int(i == k and j == l)+int(i == l and j == k)
    def fourth(i, j, k, l):
        return F(sum(x[i]*x[j]*x[k]*x[l] for x in law), 4*len(law))
    idx = list(product(base, repeat=4))
    tensor = {u:fourth(*u)-gaussian(*u) for u in idx}
    assert all(value == (F(-3, 2) if len(set(u)) == 1 else 0) for u, value in tensor.items())
    matrices = (Matrix([[2, 1, 0], [1, 3, 1], [0, 1, 1]]),
                Matrix([[1, 2, -1], [2, 4, -2], [-1, -2, 1]]),
                diag(1, 3, 5), eye(d))
    for A in matrices:
        assert A.is_positive_semidefinite
        def pair(u, v):
            w = 1
            for i, j in zip(u, v):
                w *= A[i, j]
            return w
        direct = sum(tensor[u]*tensor[v]*pair(u, v) for u in idx for v in idx
                     if tensor[u] and tensor[v])
        r = sum((Matrix(x).T*A*A*Matrix(x))[0]**2 for x in law)/(4*len(law))
        mm = sum((Matrix(x).T*A*Matrix(y))[0]**4 for x in law for y in law)/(16*len(law)**2)
        gaussian_square = 3*(A*A).trace()**2+6*(A**4).trace()
        assert mm <= 3*r
        assert direct == mm-6*r+gaussian_square <= 6*(A**4).trace()
    # 对一个非均匀权重取三次矩算子的实际列，核对正交投影的不等式。
    a = (1, 2, 3)
    W = Matrix([[a[i]*a[j]*(R(x[i]*x[j], 2)-int(i == j))
                 for i, j in product(base, repeat=2)] for x in law])
    X = Matrix(law)
    assert X.T*X == 2*len(law)*eye(d)
    assert W.T*Matrix.ones(len(law), 1) == zeros(d*d, 1)
    B = W.T*W/len(law)
    C = W.T*X/len(law)
    assert (B-C*C.T/2).is_positive_semidefinite
    assert (diag(*(2*a[i]**2*a[j]**2 for i, j in product(base, repeat=2)))
            - B).is_positive_semidefinite
    return len(matrices)


def exponents():
    for left, right in ((F(3, 16), F(1, 4)), (F(1, 4), F(5, 16))):
        assert 2*left-right >= F(1, 8)
    assert 2*F(5, 16)-F(1, 2) == F(1, 8)
    assert 2*F(3, 16) == F(1, 2)-F(1, 8) == F(3, 8)
    for r in range(1, 91):
        x = F(r, 5)
        y = F(3, 2)+x/2
        assert 2*(x+y)/3 == x+1
        for k in range(1, 18):
            assert y == 3+(x-3)/2**k
            y = F(3, 2)+y/2
    assert F(1, 7)-F(1, 5)+F(2, 27) == F(16, 945)
    assert F(1, 10)-F(1, 6)+F(2, 27) == F(1, 135)


def frames():
    # 标架允许复数射影变换和逐列缩放，归一后应仍为同一组实点。
    def normalize(P):
        D = P[:, :3].inv()
        Q = (diag(*(1/simplify(z) for z in D*P[:, 3]))*D*P).applyfunc(simplify)
        return Matrix.hstack(*(Q[:, i]/next(z for z in Q[:, i] if z != 0)
                               for i in range(Q.cols))).applyfunc(simplify)
    t = symbols("t", real=True)
    P = Matrix([[0, 1, 0, 1, 0, 1, 2],
                [0, 0, 1, 1, 0, 1+t, 2],
                [1, 1, 1, 1, 1, 1, 1]])
    assert P[:, 4:7].det() == -2*t
    A = Matrix([[1, I, 0], [1+I, 2-I, 1], [1, 1, 1+I]])
    assert A.det() != 0
    for k in (2, 5, 31):
        S = P.subs(t, R(1, 2**k))
        Q = A*S*diag(1, I, 1+I, -1, 3-I, 1, 1)
        assert normalize(Q) == normalize(Q.conjugate()) == normalize(S)
        assert normalize(Q)[:, 4:].det() != 0


if __name__ == "__main__":
    print("配对和四阶混合权的方向数", pairing())
    print("平方和恒等式与半正定比较的矩阵组数", contraction())
    exponents()
    frames()
    print("已核对三档幂次、增长递推、实复中心三阶矩及复共轭标架。")
