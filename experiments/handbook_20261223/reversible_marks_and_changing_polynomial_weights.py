"""用嵌套对偶数逐项核对双向微分、反解、三步消元与变化的多项式权。"""

from fractions import Fraction as Q
from itertools import product


class Jet:
    """一阶方向与值。内层保存先前方向，故不同深度可取混合导数。"""

    def __init__(self, value, tangent=0):
        self.v = value
        self.d = tangent

    @staticmethod
    def lift(x):
        return x if isinstance(x, Jet) else Jet(x)

    def __add__(self, y):
        y = self.lift(y)
        return Jet(self.v+y.v, self.d+y.d)

    __radd__ = __add__

    def __neg__(self):
        return Jet(-self.v, -self.d)

    def __sub__(self, y):
        return self + (-y)

    def __rsub__(self, y):
        return -self + y

    def __mul__(self, y):
        y = self.lift(y)
        return Jet(self.v*y.v, self.d*y.v+self.v*y.d)

    __rmul__ = __mul__

    def __truediv__(self, y):
        y = self.lift(y)
        return Jet(self.v/y.v, (self.d*y.v-self.v*y.d)/(y.v*y.v))

    def __rtruediv__(self, y):
        return self.lift(y)/self

    def __pow__(self, n):
        assert isinstance(n, int) and n >= 0
        ans = Jet(Q(1))
        for _ in range(n):
            ans = ans*self
        return ans


def derivative(f, direction):
    def apply(*args):
        d = direction(*args)
        assert len(d) == len(args)
        t = f(*(Jet(x, a) for x, a in zip(args, d)))
        return Jet.lift(t).d
    return apply


def axis(f, j):
    return derivative(f, lambda *args: [int(i == j) for i in range(len(args))])


def X(f):
    return axis(f, 0)


def Y(f):
    return derivative(f, lambda x, s, b, *v: (0, 1, -x, *(0 for _ in v)))


def forward(a, x, s, b, v, w):
    # 两个随旗变化的三角变换相继作用，第二式依赖第一项的输出。
    u = v+a*x*b+s*w*w+b*s+x*x
    return u, w+(b+a*s)*u*u+x*s*b


def backward(a, x, s, b, u, t):
    w = t-(b+a*s)*u*u-x*s*b
    return u-a*x*b-s*w*w-b*s-x*x, w


def Y_inverse(a, args):
    x, s, b, v, w = args
    uv = forward(a, *args)
    return tuple(Y(lambda *z: backward(a, *z)[j])(x, s, b, *uv) for j in range(2))


def mixed_and_references():
    tests = 0
    for a, x, s, b in product((Q(-1), Q(2)), (Q(1, 2), Q(-2, 3)),
                              (Q(2, 3), Q(1, 5), Q(-1)), (Q(3, 7), Q(0))):
        v, w = Q(2, 7), Q(-3, 5)
        data = (x, s, b, v, w)
        uv = forward(a, *data)
        assert backward(a, x, s, b, *uv) == (v, w)
        T = Y_inverse(a, data)
        dT = [X(lambda *z: Y_inverse(a, z)[j])(*data) for j in range(2)]
        z = Q(-4, 5)
        h = s*z+b
        other = (z, s, b, v, w)
        marks = forward(a+1, *other)
        Tq = Y_inverse(a+1, other)
        for k in range(2):
            f = lambda *args: forward(a, *args)[k]
            fv = [axis(f, j)(*data) for j in (3, 4)]
            fb = axis(f, 2)(*data)
            assert Y(f)(*data) + sum(c*t for c, t in zip(fv, T)) == 0
            lhs = fb-sum(c*t for c, t in zip(fv, dT))
            rhs = Y(X(f))(*data)+sum(axis(X(f), 3+j)(*data)*T[j] for j in range(2))
            assert lhs == rhs

            def read(px, py):
                slope = (py-h)/(px-z)
                off = h-slope*z
                return f(px, slope, off, *backward(a+1, z, slope, off, *marks))
            grad = [axis(read, j)(x, s*x+b) for j in (0, 1)]
            normal = fb+sum(fv[j]*(Tq[j]-T[j])/(x-z) for j in range(2))
            assert grad == [X(f)(*data)-s*normal, normal]
            tests += 1
    return tests


def three_steps():
    # 点、行各有自己的坐标函数。先用各边的公式传递，再独立对终行求导。
    count = 0
    for x0, y0, x, s, b in product((Q(-1), Q(-3, 2)), (Q(1), Q(2)),
                                    (Q(1, 3), Q(2, 5)), (Q(1), Q(-2)), (Q(0), Q(3, 7))):
        if s*x0+b == y0:
            continue

        def point(xp, yp, k):
            return (k+xp)*yp**2+xp**3

        def row(sp, bp, k):
            return k*sp*bp+sp**3+bp

        def walk(w, t, c):
            slope = (t*w+c-y0)/(w-x0)
            off = y0-slope*x0
            start = point(x0, y0, 1)+Q(17, 3)
            first = start-point(x0, slope*x0+off, 1)+row(slope, off, 2)
            second = first-row(slope, off, 2)+point(w, slope*w+off, 3)
            return second-point(w, t*w+c, 3)+row(t, c, 4)

        assert walk(x, s, b) == row(s, b, 4)+Q(17, 3)
        assert axis(walk, 0)(x, s, b) == 0
        assert axis(walk, 1)(x, s, b) == 4*b+3*s*s
        assert axis(walk, 2)(x, s, b) == 4*s+1
        count += 1
    return count


def polynomial_checks():
    count = 0
    for a, b0, c, t in product(range(4), range(4), range(4), (-3, -1, 1, 4)):
        def separated(x, s, b):
            return x**a*(s*x+b)**b0+s**c*b**a
        for x, s, b in ((Q(-3, 4), Q(1, 2), Q(1)), (Q(3), Q(-1, 5), Q(-2, 9))):
            for f, dx, dy in ((separated, 0, 0),
                              (lambda x, s, b: separated(x, s, b)+t*x*b, -2*t, 0),
                              (lambda x, s, b: separated(x, s, b)+t*x*s*s, 0, 2*t)):
                assert X(X(Y(f)))(x, s, b) == dx
                assert Y(Y(X(f)))(x, s, b) == dy
                count += 1
    # 固定步长的有限差分不直接消去行函数。取 g(s,b)=b²。
    for h, c in product((Q(1, 3), Q(-2)), (Q(3, 5), Q(-1))):
        diff = lambda x: (1-x*c)**2-1
        assert diff(2*h)-2*diff(h)+diff(0) == 2*h*h*c*c != 0
    return count


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    print("双向混合微分与两点反解分量", mixed_and_references())
    print("三步真实传递与中间变量消去", three_steps())
    print("分离多项式与逐旗改变的权", polynomial_checks())
    print("固定步长差分的非零反例", 4)


if __name__ == "__main__":
    main()
