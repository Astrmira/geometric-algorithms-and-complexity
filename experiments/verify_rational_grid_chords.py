"""用有理数复算笔记 273 的长短弦、反向横坐标和射影分母。"""
from fractions import Fraction
from itertools import product


def dyadic_floor(x):
    """给正有理数求不超过它的最大二次幂。"""
    assert x > 0
    power = x.numerator.bit_length() - x.denominator.bit_length()
    val = Fraction(2)**power
    val = val if val <= x else val/2
    assert val <= x < 2*val
    return val


def check_chords():
    count = 0
    for ax, ay, bend, slope, center in product(
        (-7, -1, 1, 3), (-15, -2, 1, 17), (-1, 0, 1), (-3, 0, 4), (-1, 0, 1)
    ):
        # 以 16 为区间长度。整段的分母都在 54 至 74 之间。
        def image(t):
            t = Fraction(t)
            x = ax*t/(64+bend*t)
            y = slope*x + ay*t*t/(64+bend*t)
            return x, y

        x0, y0 = image(center)
        den = 64 + bend*center
        # 直接对两个商求一、二阶导数。
        dx = Fraction(64*ax, den**2)
        ddx = Fraction(-128*ax*bend, den**3)
        dy = slope*dx + Fraction(ay*center*(128+bend*center), den**2)
        ddy = slope*ddx + Fraction(2*64*64*ay, den**3)
        ratio = (dx*ddy - ddx*dy)/dx
        assert ratio == Fraction(2*ay, den)
        sign = 1 if ratio > 0 else -1
        offset = dyadic_floor(abs(ratio))*16**2/(1 << 23)

        def height(u, v):
            xa, ya = image(center-u)
            xb, yb = image(center+v)
            assert min(xa, xb) <= x0 <= max(xa, xb)
            exact = sign*((xb-x0)*ya + (x0-xa)*yb)/(xb-xa) - sign*y0
            base = abs(ratio)*u*v
            assert base/(1 << 13) <= exact <= base*(1 << 11)
            assert 2*exact == base
            return exact

        for u, v in product((1, 2, 5, 8), repeat=2):
            large = height(u, v)
            for shift in (Fraction(1, 1 << 36), Fraction(1, 1 << 47), 0):
                assert height(u, shift) <= offset <= large
                assert height(shift, v) <= offset <= large
                count += 2
    return count


def check_anchors():
    """逐步枚举余数与负步长，复核每个指定长度的连续窗口含锚点。"""
    count = 0
    for step in range(-9, 10):
        if not step:
            continue
        for modulus in range(1, 13):
            for start in range(abs(step)*modulus):
                labels = [(start+t*step)//abs(step) for t in range(3*modulus)]
                for i in range(2*modulus+1):
                    assert sum(v % modulus == 0 for v in labels[i:i+modulus]) == 1
                    count += 1
    return count


if __name__ == "__main__":
    print(f"有理曲线长短弦 {check_chords()} 组，格线锚点窗口 {check_anchors()} 组，均通过。")
