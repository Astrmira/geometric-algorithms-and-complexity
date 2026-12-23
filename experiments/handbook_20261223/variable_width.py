"""笔记 931 的人工小实例、各层宽度和整式预算核验。"""
from itertools import product

from multiscale import require


def ceiling(a, b):
    return (a+b-1)//b


def budget(x, ell):
    """不展开双指数位表。逐前缀检验整数放缩、低位和覆盖预算。"""
    m = 1 << ell
    b = ell*4096
    require(m >= 4*b, "整数规模不足")
    goal = ceiling(16*x, b)
    a, l, width = 1, 1, b
    cost, bits, total_n, i = 0, b, 0, 0
    inv = 0
    truncated, saturated = False, False
    while a < goal:
        i += 1
        full = b*a//(256*(i+1)**2)
        n = min(full, ceiling(goal, a))
        require(n >= 2, "层长太小")
        total_n += n
        require(256*total_n <= bits, "进入新层时高位个数不足")
        require(16*(ell+8*total_n) <= bits, "区间抗集中预算不足")
        new = min(2*width, m//4)
        choices = ceiling(n*width, new)
        require(1 <= choices <= n and (choices-1)*new < n*width <= choices*new,
                "宽度改变后取整失败")
        a *= n
        used = choices if a >= goal else ceiling(choices, (i+1)**2)
        last = used*l*new
        bits += last
        l *= choices
        require(b*a <= new*l <= 4*b*a, "逐层乘法常数不足")
        require(2*a.bit_length() < new, "整列覆盖预算不足")
        require(a >= goal or last*(i+1)**2 >= b*a, "下一层的前置选择不够")
        # 有理数放大后只向上舍入，检验所用常数为真正上界。
        cost += ceiling(used*65536, choices)
        inv += ceiling(65536, n)
        truncated |= 2*width > new and width < new
        saturated |= width == new
        width = new
    require(last >= 16*x and goal <= a < 2*goal, "末段容量不符")
    require(65536+cost <= 4*65536 and inv <= 2*65536, "层间总成本过大")
    require(total_n <= 3*goal and 16*(4*ell+8*total_n) < x, "最小间距预算不足")
    require((1 << i)*(b.bit_length()-1) <= 32*x.bit_length(), "层数过大")
    return i, truncated, saturated


def micro():
    """两种读码都要从真实的带进位整数恢复最低位和三枚最高位。"""
    m, lam = 8, 3
    n, s, size = 2, 7, 9
    z0 = size*s**3
    mod = z0*n*n
    period = m*mod*lam**3
    seen = [bytearray(period), bytearray(period)]
    count = 0
    carries = [0, 0]
    for r, bit, alpha, beta, gamma, zeta in product(
            range(2), range(2), range(s), range(s), range(s), range(4)):
        t = 3**r
        d = bit*3**(1-r)
        a = t-size*alpha
        b = t+size*s*beta
        c = t+size*s*s*gamma
        z = t+d+z0*zeta
        f = b+c+z-a
        g = f-a+t
        for u, v, w in product(range(lam), repeat=3):
            h = m*mod
            av, bv, cv = m*a-h*u, m*b+h*lam*v, m*c+h*lam*lam*w
            require(av <= m*t, "负号失配")
            for low in range(m):
                fv = bv+cv+(m*z+low)-av
                gv = fv-av+m*t
                for j, (key, mid) in enumerate(((fv, f), (gv, g))):
                    residue = key % period
                    require(not seen[j][residue], "整条记录编号碰撞")
                    seen[j][residue] = 1
                    upper, digit = divmod(residue, m)
                    require(digit == low and upper % mod == mid % mod, "低位解码错误")
                    top = ((upper-mid)//mod) % lam**3
                    first = (top*pow(1+j, -1, lam)) % lam
                    tail = ((top-(1+j)*first)//lam) % (lam*lam)
                    require((first, tail % lam, tail//lam) == (u, v, w), "高位解码错误")
                    carries[j] += key >= period
                count += 1
    require(count == 5488*m*lam**3 and carries[1] > 0, "漏掉了发生进位的记录")
    return count, carries


def clocks():
    """测试宽度增加、封顶、截断，按真实位移检查拼接位置。"""
    sizes = (2, 3, 2)
    m = 32
    lengths = (2, 4, 8, 8)
    count = 0
    low_points = set()
    for coords in product(*(range(n) for n in sizes)):
        u = []
        limits = [m]
        for i, (r, n) in enumerate(zip(coords, sizes), 1):
            z0 = 3**n*(2**n*n-1)**3
            l = ceiling(n*lengths[i-1], lengths[i])
            u.append([(3**r+z0*d)*limits[-1] for d in range(l)])
            limits.append(limits[-1]*z0*n*n)
        for mm in product(*(range(1, len(vals)+1) for vals in u)):
            blocks = [(0, lengths[0])]
            for i, vals in enumerate(u):
                for digits in product(*u[:i], vals[:mm[i]]):
                    t = sum(digits)
                    require(limits[i] <= t < limits[i+1], "跨层选择越界")
                    blocks.append((t, lengths[i+1]))
            total = sum(w for _, w in blocks)
            for p in range(1, total+1):
                left = p
                reserved = set()
                digits = []
                for t, w in blocks:
                    if left == 0:
                        break
                    pos = set(range(-t-w, -t+w))
                    require(not reserved.intersection(pos), "真实预留位置重叠")
                    reserved.update(pos)
                    add = min(left, w)
                    digits.append((-t-w, add))
                    left -= add
                require(left == 0, "时刻容量计算不符")
                for limit in limits:
                    prefix = sum(width for start, width in digits if start >= -limit)
                    plan = min(p, sum(width for t, width in blocks if t < limit))
                    require(prefix == plan, "网格前缀计算不符")
                count += 1
            # 同一个商的各种不同宽度的 z 槽只付一次连续低位宽度。
            for t, width in blocks:
                require(t % m == 0, "低位被时刻平移侵入")
                for z in range(m):
                    low_points.update(range(z-width, z+width))
    require(len(low_points) <= 3*m//2, "低位合并失败")
    return count, len(low_points)


def main():
    print("双编号记录数及两套编号发生最高位回绕的次数", *micro())
    print("变长截断参数组及同一商的低位位置数", *clocks())
    cases = []
    for t in (16384, 24576, 32768, 49152, 65536, 98304, 131072, 262144, 524288):
        for delta in (-1, 0, 1):
            # log2(2^t+δ) 的取整边界在 32t 为二次幂时需区分正负。
            ell = (32*t-1+int(delta > 0)).bit_length()
            if 2**ell >= 4*4096*ell:
                cases.append(budget(2**t+delta, ell))
    require(any(a for _, a, b in cases) and any(b for _, a, b in cases), "未经过段宽封顶")
    print("大参数组、最浅层数、最深层数、末段恰过上限组数、连续封顶组数",
          len(cases), min(c[0] for c in cases), max(c[0] for c in cases),
          sum(c[1] for c in cases), sum(c[2] for c in cases))


if __name__ == "__main__":
    main()
