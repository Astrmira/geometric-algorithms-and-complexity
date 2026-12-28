"""精确核对开链的对偶边界、两列极限、导数秩与可变权的长度。"""

from fractions import Fraction as Q
from itertools import combinations, product
from polygon_jacobian_certificates import P, basis, minor


def slope(p, q):
    x, y = p
    u, v = q
    s = (y-v)/(x-u)
    return s, y-s*x


def moving_line(p, q, dp, dq):
    x, y = p
    u, v = q
    s, b = slope(p, q)
    ds = (dp[1]-dq[1]-s*(dp[0]-dq[0]))/(x-u)
    db = dp[1]-s*dp[0]-x*ds
    assert db == dq[1]-s*dq[0]-u*ds
    return s, b, ds, db


def power_rate(x, a, dx):
    return a*x**(a-1)*dx if a else 0


def derivative(flag, rate, mon):
    value = Q(0)
    for j in range(3):
        term = power_rate(flag[j], mon[j], rate[j])
        for t in range(3):
            if j != t:
                term *= flag[t]**mon[t]
        value += term
    return value


def primal(p, dp, line, mon):
    s, b, ds, db = line
    return derivative((p[0], s, b), (dp[0], ds, db), mon)


def dual(l0, l1, mon):
    # 把两条原线当作对偶点，相交处取原点。对偶权含负号。
    s, b, ds, db = l0
    t, c, dt, dc = l1
    x, z, dx, dz = moving_line((s, -b), (t, -c), (ds, -db), (dt, -dc))
    return -derivative((x, s, -z-x*s), (dx, ds, -dz-dx*s-x*ds), mon)


def dual_check():
    count = 0
    for n in range(2, 7):
        pts = [(Q(i-2, 3), Q(i*i+3*i-1, 5)) for i in range(n+2)]
        for u, v in product((-2, 0, 1), repeat=2):
            rates = [(Q(2*i+1, 3), Q(3-i*i, 4)) for i in range(n+2)]
            rates[0] = rates[-1] = (Q(0), Q(0))
            rates[1] = (Q(u), u*slope(pts[0], pts[1])[0])
            rates[-2] = (Q(v), v*slope(pts[-2], pts[-1])[0])
            lines = [moving_line(pts[j], pts[j+1], rates[j], rates[j+1])
                     for j in range(n+1)]
            assert lines[0][2:] == lines[-1][2:] == (0, 0)
            if any(any(w) for w in rates):
                assert any(any(row[2:]) for row in lines[1:-1])
            for mon in basis(4):
                a = sum(primal(pts[j], rates[j], row, mon) -
                        primal(pts[j+1], rates[j+1], row, mon)
                        for j, row in enumerate(lines))
                b = sum(dual(left, right, mon) - dual(right, left, mon)
                        for left, right in zip(lines, lines[1:]))
                assert a == b
                count += 1
    return count


def limit_check():
    count = 0
    for (a,j,k), x, s, y in product(basis(6), (Q(1,3), Q(-2)), (Q(3,5), Q(-4,7)), (Q(1), Q(-3,4))):
        b = y-s*x
        g = s**j*b**k
        gs = power_rate(s,j,Q(1))*b**k
        gb = s**j*power_rate(b,k,Q(1))
        # 固定 p 沿过 p 的线束求导。给定另一端的两列常数也应进入导数。
        cx, cy = Q(2), Q(-5,11)
        da = a*x**(a-1)*(gs-x*gb)-cy
        # 无需除以趋零的横距。两个幂差商在对角线上分别为幂次乘前一幂。
        db = a*x**(a-1)*gs-(a+1)*x**a*gb+x**a*gb-cy
        assert da == db
        for h in (Q(2,9), Q(-3,7)):
            w = x+h
            coeff = ((x**a-w**a)*gs-(x**(a+1)-w**(a+1))*gb)/(x-w)+x**a*gb-cy
            q = (w, y+s*h)
            data = moving_line((x,y), q, (Q(0),Q(1)), (Q(0),Q(0)))
            direct = (primal((x,y),(Q(0),Q(1)),data,(a,j,k))
                      -primal(q,(Q(0),Q(0)),data,(a,j,k))-cy)
            assert coeff == direct
            assert a*x**(a-1)*g-cx-s*cy == derivative((x,s,b),(1,0,0),(a,j,k))-cx-s*cy
            count += 1
    return count


def ranks():
    trials = 0
    # 先对每个有理坐标逐方向求导，再把行列式输入约到有限域。
    families = list(combinations(basis(3), 2))
    families += [basis(d) for d in (3,4,5)]
    families += [basis(5)[j::3] for j in range(3)]
    for family in families:
        r = len(family)
        t = r//2+1
        for length in sorted({1, max(1,t-1), t}):
            best = 0
            for step in (2, 3, 5):
                pts = [(Q(i),Q(pow(step,i*i+i+1,P))) for i in range(length+2)]
                grid = []
                for mon in family:
                    vals = []
                    for j in range(1,length+1):
                        for direction in ((1,0), (0,1)):
                            a = moving_line(pts[j-1],pts[j],(0,0),direction)
                            b = moving_line(pts[j],pts[j+1],direction,(0,0))
                            val = (primal(pts[j-1],(0,0),a,mon)-primal(pts[j],direction,a,mon)
                                   +primal(pts[j],direction,b,mon)-primal(pts[j+1],(0,0),b,mon))
                            vals.append(val.numerator*pow(val.denominator,-1,P)%P)
                    grid.append(vals)
                best = max(best, minor(grid)[0])
                if best == min(r,2*length):
                    break
            assert best >= min(r,2*length)-int(r==2*length)
            trials += 1
    return trials


def budgets():
    count = 0
    for r in range(1, 1201):
        t = r//2+1
        closed, both = 2*(t+2), 2*(t+3)+6
        assert r < 2*t and r+5 <= closed <= r+6
        assert r+13 <= both <= r+14
        for extra in range(4):
            length = both+extra
            prefix, middle, suffix = 3, 2*(t+3), 3+extra
            assert length == prefix+middle+suffix
            assert prefix+middle-3+suffix == length-3
            count += 1
    return count


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请保留断言")
    print("开链首尾速度与对偶交错和", dual_check())
    print("相遇极限及直接微分", limit_check())
    print("多项式子空间的开链秩", ranks())
    print("闭路与定端路径的步数", budgets())
