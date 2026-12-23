"""手册第 2、7 问补充材料核验。只用 Python 标准库，不调用归档内的程序。"""
from itertools import combinations, product
from math import comb, gcd, isqrt, log2

if not __debug__:
    raise RuntimeError("请以普通模式执行本程序，保留精确断言。")


def ceil_log(x):
    """正整数的二进制对数上整，完全使用整数。"""
    return (x - 1).bit_length()


def odd(x):
    return x - 1 + x % 2


def macro_words(n, e, p):
    """从上层 z 的低值位置出发再选出稀有符号，独立生成整数词。"""
    powers = [4**i for i in range(n)]
    all_one = sum(powers)
    for low in combinations(range(n), e + p):
        low_weight = sum(powers[i] for i in low)
        for rare in combinations(low, e):
            rare_weight = sum(powers[i] for i in rare)
            x = all_one - rare_weight
            d = all_one - low_weight + rare_weight
            yield x, d


def test_words(n, e, p):
    words = list(macro_words(n, e, p))
    codes = {2*x+d for x, d in words}
    actual = [len({x for x,d in words}), len({d for x,d in words}),
              len({x+d for x,d in words}), len(codes)]
    expected = [comb(n,e), comb(n,p), comb(n,p+e), comb(n,p)*comb(n-p,e)]
    assert actual == expected and len(codes) == len(words)
    print("三态词长度、上层普通槽、下层 z、上层 z、双码数", n, *actual)


def test_physical(n, e, p, radix, length):
    """合成为有符号的整数后逐条检查双码、共同位移及十六个位置集合。"""
    assert radix % 2 == length % 2 == 1
    base = 4**n
    weights = [base*radix**j for j in range(4)]
    a0, b0, c0, z0 = weights
    modulus = z0*length
    top, bottom = [set() for _ in range(8)], [set() for _ in range(8)]
    seen_f, seen_i = set(), set()
    for x, d in macro_words(n,e,p):
        shifts = [-x+u*z0 for u in range(length)]
        assert len(set(shifts)) == length
        for i,j,k,l in product(range(radix),range(radix),range(radix),range(length)):
            a,b,c,z,t = x-i*a0,x+j*b0,x+k*c0,x+d+l*z0,x
            f = b+c+z-a
            second = b+c+z-2*a+t
            assert a <= t and f % modulus not in seen_f and second % modulus not in seen_i
            seen_f.add(f % modulus)
            seen_i.add(second % modulus)
            for r,u in enumerate((a,b,c,z,t,2*a-t,2*b-t,2*c-t)):
                top[r].add(u)
                bottom[r].update(u+v for v in shifts)
    cap_a,cap_c,cap_z = comb(n,e),comb(n,p),comb(n,p+e)
    assert len(seen_f) == len(seen_i) == cap_c*comb(n-p,e)*radix**3*length
    caps = [radix*cap_a]*3+[cap_z*length,cap_a]+[radix*cap_a]*3
    caps += [radix*length]*3+[cap_c*(2*length-1),length]+[radix*length]*3
    assert all(len(b)<=v for b,v in zip(top+bottom,caps))
    print("物理记录、每条指定共同位移、实际最大槽数", len(seen_f), length,
          max(map(len,top+bottom)))


def test_fixed(bits, macro):
    n, m = bits-2, 2**bits-1
    k = (3*m-2)*m**5
    s, l = (2*macro)**n*m**8, m**5
    assert max((macro+1)**n*m**2, 2**n*(2*m-1)**2*m**3, (2*m-1)*m**5) <= k
    assert max(macro**n,l)**16*s < k**16
    if bits == 80:
        assert k**16 < s**4*l**9
    else:
        assert k**200 < s**50*l**111
    print("固定整数块位数、指数近似值", bits, round((4*log2(k)-log2(s))/log2(l),10))


def test_rare(n, e, widths):
    p = n//3
    a, c, z = comb(n,e), comb(n,p), comb(n,p+e)
    s0 = z*comb(p+e,e)
    assert s0 == c*comb(n-p,e)
    ms, mn, mz = (2**b-1 for b in widths)
    l = mn**3*mz
    s = s0*ms**3*l
    k = max(a*ms*mn, z*mz, a, (3*mn-2)*ms*mn**2*mz, c*(2*mz-1)*mn**3, l)
    assert k**40 < s**10*l**21
    assert k**16 > max(a,l)**16*s
    print("稀有符号块长度、指数近似值", n, round((4*log2(k)-log2(s))/log2(l),10))


def tiny_original(m, macro_count, quiet, noisy_groups):
    """把两套原始小块逐层合成实际的 5 元组，再按可行位移集合反查。"""
    records = [((0,0,0,0,0), (0,))]
    weight = 1
    for axis in [-1]*macro_count + [quiet] + list(noisy_groups):
        if axis == -1:
            choices = [((x,x,x,x+d,x), (-x,)) for x in range(3) for d in (0,1)]
            radix = 6
        else:
            choices = []
            for d in range(m):
                values = [0]*5
                values[axis] = -d if axis==0 else d
                choices.append((values,(0,) if axis==quiet else range(m)))
            radix = m
        records = [(tuple(v+weight*w for v,w in zip(prev, digits)),
                    tuple(t+weight*j for t in shifts for j in offsets))
                   for prev,shifts in records for digits,offsets in choices]
        weight *= radix
    fset, iset = set(), set()
    translated = [set() for _ in range(8)]
    inventory = []
    for (a,b,c,z,t),shifts in records:
        fset.add((b+c+z-a) % weight)
        iset.add((b+c+z-2*a+t) % weight)
        assert a <= t
        roles = (a,b,c,z,t,2*a-t,2*b-t,2*c-t)
        for s,r in zip(translated,roles):
            s.update(r+u for u in shifts)
        inventory.append((roles,set(shifts)))
    assert len(fset)==len(iset)==len(records)==weight
    extras = 0
    for roles, shifts in inventory:
        support = set.intersection(*({v-r for v in s} for r,s in zip(roles,translated)))
        assert shifts <= support and len(shifts)==m**len(noisy_groups)
        extras += int(support != shifts)
    print("原始块记录、指定共同位移、额外位移记录", weight, len(shifts), extras)


def min_multiple_of_three(e, target):
    """以前一项和后一项夹住最小整数解。"""
    low, high = 0, 3*e*(1 << ((ceil_log(target)+e-1)//e))
    while high - low > 1:
        mid = (high+low)//2
        if comb(mid,e) >= target:
            high = mid
        else:
            low = mid
    n = (high+2)//3*3
    assert comb(n-3,e) < target <= comb(n,e)
    return n


def test_target(x, show=False):
    """检查 Q4480 的参数、位移、修正槽、共同前缀以及跨阈值插值。"""
    t = ceil_log(x)
    e = isqrt(t-1)+1
    assert (1 << (e-1)**2) < x <= (1 << e**2)
    n = min_multiple_of_three(e,32*x)
    p0 = n//3
    a,c,z = comb(n,e),comb(n,p0),comb(n,p0+e)
    d = z*comb(p0+e,e)
    assert d == c*comb(2*p0,e)
    assert 32*x <= a <= 64*x and 3*e<=n
    assert z <= c<<e and d<<e >= c*a
    s, length = odd(c), odd(a)
    k, g = (c*a) << (e+1), d*s**3*length
    assert min(s,length)>=3 and length>=16*x
    top = [a*s]*3+[z*length,a]+[a*s]*3
    bot = [s*length]*3+[c*(2*length-1),length]+[s*length]*3
    assert len(top+bot)==16 and max(top+bot)<=k
    assert (g*a**2 << (5*e+8)) >= k**4
    # 用更大的二幂包住上整的十六次方根，避免浮点和取整误差。
    w_bound = 1 << ((ceil_log(g)+15)//16)
    assert max(a,length)*w_bound <= k
    q_native = (s**3*length) << (2*n)
    sigma = ceil_log(length*length)+4
    pitch = 4*sigma+4
    b = 128*pitch*q_native
    sigma0 = ceil_log(128*b)+5
    assert 128*b <= 1 << (sigma0-5)
    assert 2*sigma < pitch and 2**sigma >= 16*length*length
    assert b > pitch*q_native+sigma0+2*sigma
    # 明确给出一组可用的共同位置上界和外层规模，独立于 n 的扫描步。
    used = 2*sigma0*(sum(top)+(32*w_bound+1)*a)
    used += 2*sigma*(sum(bot)+(32*w_bound+1)*length)
    pool = 4096*n*k
    assert used <= pool <= b
    left, right = x//2, 2*x
    for j in (left,right):
        bits = 4*j+ceil_log(g)
        assert 4*j <= bits <= 6*j and bits>sigma0
        assert (bits-sigma0+sigma-1)//sigma <= length
    # 只在对数层比较，绝不生成指数长度的标签表。
    # 取 1024 组每组 2^j 个普通坐标，可以覆盖线性形式的全部数组。
    r0 = ceil_log(1024*pool) + left
    r1 = ceil_log((4*left+ceil_log(g))*(g-1))
    assert max(r0,r1)+1 < x and right>x
    if show:
        print("目标二重对数的对数、稀有个数、词长、位移比", t,e,n,round(length/x,4))


def check_q2():
    for args in [(9,1,3),(12,2,4)]: test_words(*args)
    for args in [(3,1,1,3,3),(6,1,2,3,5),(6,2,2,3,3)]: test_physical(*args)
    test_fixed(80,16)
    test_fixed(4096,15)
    test_rare(60_000,300,(55089,98,2523))
    test_rare(30_000,30,(27541,10,319))
    baseline = (16,36,64,100,144)
    cases = sorted({1<<u for u in (*range(16,81),81,99,100,101,120,121,122,143,144,145,156,169)}
                   |{(1<<u)+1 for u in (16,25,36,49,64,100,121,144)}
                   |{(3<<u)+17 for u in (16,25,36,64,100,121,144)})
    for x in cases:
        test_target(x,x in {1<<u for u in baseline})
    print("统一参数组数",len(cases))


def det3(a,b,c):
    return (a[0]*(b[1]*c[2]-b[2]*c[1]) + a[1]*(b[2]*c[0]-b[0]*c[2])
            + a[2]*(b[0]*c[1]-b[1]*c[0]))


def det4(rows):
    return sum((-1)**(i+3)*r[3]*det3(*(v for j,v in enumerate(rows) if i!=j))
               for i,r in enumerate(rows))


def check_grid(t,q):
    """独立按行列式解支撑面方程，在同一个输入内去重。"""
    k = q*q
    d = 100000*t*k
    seen = set()
    for i,j,l in product(range(t//3),range(t//3,2*t//3),range(2*t//3,t)):
        u,v,w = 20*i+3,20*j+3,20*l
        za,xb,yc = 20*i-1,20*j+2,20*l+2
        for a,b,c in product(range(1-k,k,2),repeat=3):
            first,second,third = (d,-b,0), (0,d,-c), (-a,0,d)
            rhs = (d*u-a*za,d*v-b*xb,d*w-c*yc)
            den = det3(first,second,third)
            x = det3(rhs,second,third)
            y = det3(first,rhs,third)
            z = det3(first,second,rhs)
            assert den>0 and (d*x-a*z,d*y-b*x,d*z-c*y)==tuple(den*h for h in rhs)
            assert 10*max(abs(x-den*u),abs(y-den*v),abs(z-den*w))<den
            assert z!=den*za and x!=den*xb and y!=den*yc
            g = gcd(x,y,z,den)
            seen.add((x//g,y//g,z//g,den//g))
    assert len(seen)==(t//3*k)**3
    print("分箱、配额、互异虚交点数",t,q,len(seen))
    return len(seen)


def dot(a,b):
    return sum(i*j for i,j in zip(a,b))


def neg(v):
    return tuple(-x for x in v)


def clipped_vertices(row):
    """半空间裁剪后只需原角点与被切棱上的新顶点，使用齐次整数。"""
    corners = [(*v,2) for v in product([-2,2],[-2,2],[-1,2])]
    vertices = [v for v in corners if dot(row,v)>=0]
    for u,v in combinations(corners,2):
        if sum(i!=j for i,j in zip(u,v))!=1:
            continue
        s,t = dot(row,u),dot(row,v)
        if s*t<0:
            vertices.append(tuple(abs(s)*y+abs(t)*x for x,y in zip(u,v)))
    return vertices


def bipartite(active, pairs):
    """两条链覆盖等价于不可比图二染色。"""
    color = {}
    for i in active:
        if i in color:
            continue
        color[i] = 0
        queue = [i]
        while queue:
            pt = queue.pop()
            for x,y in pairs:
                if pt not in (x,y):
                    continue
                nb = x+y-pt
                if nb not in active:
                    continue
                if nb in color:
                    if color[nb]==color[pt]:
                        return False
                else:
                    color[nb] = 1-color[pt]
                    queue.append(nb)
    return True


def check_local(k):
    n = 2*k+2
    planes = []
    for i in range(n):
        v = 10*(i%k+1)
        if i<k:
            base = (1000,0,-v,-v)
        elif i<2*k:
            base = (0,1000,-v,-v)
        else:
            base = (300,100,0,0) if i==2*k else (100,300,0,0)
        planes.append(tuple(coef*10**18+(i+1)**j for j,coef in enumerate(base)))
    assert all(det4(f)!=0 for f in combinations(planes,4))
    assert all(det3(*f)!=0 for f in combinations(planes,3))
    clipped = {v:clipped_vertices(v) for a in planes for v in (a,neg(a))}

    def contained(a,b):
        return all(dot(b,v)>=0 for v in clipped[a])

    def ordered(a,b):
        return contained(a,b) or contained(b,a)

    pairs = []
    for i,j in combinations(range(n),2):
        a,b = planes[i],planes[j]
        if not ordered(a,b):
            # 再验四种局部翻向，排除共同取向改变后能额外覆盖的情况。
            assert not any(ordered(r,s) for r in (a,neg(a)) for s in (b,neg(b)))
            pairs.append((i,j))
    best = next(count for count in range(n,-1,-1)
                if any(bipartite(group,pairs) for group in combinations(range(n),count)))
    assert best==n-2
    print("平面数、非零四阶行列式数、最大双链、最少例外数",n,comb(n,4),best,n-best)
    return comb(n,4)


if __name__=="__main__":
    print("第 2 问的整数块与统一参数")
    tiny_original(3,1,0,(1,3))
    tiny_original(5,2,2,(0,))
    check_q2()
    print("第 7 问的虚交点与双链例子")
    assert sum(check_grid(t,q) for t,q in [(3,3),(6,4),(9,4)])==144089
    assert sum(check_local(k) for k in (3,4,5))==775
    print("全部有限核验通过。渐近论证、几何转移和适用范围请见复核说明。")
