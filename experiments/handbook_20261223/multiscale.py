"""笔记 929 的多层整数码、真实位移与层长核验。无浮点判定。"""
from fractions import Fraction
from itertools import product
from math import prod


def require(test, message):
    if not test:
        raise ArithmeticError(message)


def layer(n):
    """在本层枚举二的标记、零一词与三枚普通数字及一枚额外数字。"""
    base = 3**n
    s = 2**n*n-1
    z0 = base*s**3
    modulus = z0*n**2
    raw = [set() for _ in range(8)]
    shifted = [[set() for _ in range(8)] for _ in range(n)]
    F, I = set(), set()
    count = 0
    for r in range(n):
        x = 3**r
        for word in product((0,1),repeat=n):
            if word[r]:
                continue
            d = sum(3**j*w for j,w in enumerate(word))
            for alpha,beta,gamma,zeta in product(range(s),range(s),range(s),range(n*n)):
                a,b,c = x-base*alpha, x+base*s*beta, x+base*s*s*gamma
                z,t = x+d+z0*zeta,x
                f = b+c+z-a
                g = f-a+t
                F.add(f%modulus)
                I.add(g%modulus)
                count += 1
                if a>t:
                    raise ArithmeticError("首个斜率指数为正")
                for j,v in enumerate((a,b,c,z,t,2*a-t,2*b-t,2*c-t)):
                    raw[j].add(v)
                    for u in range(n):
                        shifted[u][j].add(v-x-z0*u)
    require(len(F)==len(I)==count==n*2**(n-1)*s**3*n**2,"解码数不符")
    for m in range(1,n+1):
        for j in range(8):
            low = set.union(*(row[j] for row in shifted[:m]))
            if j==3:
                require(len(raw[j]|low)<=2**n*(n*n+n-1),"额外数字并集超界")
            else:
                scale = 1 if j==4 else s
                require(len(raw[j])<=n*scale and len(low)<=m*scale,"普通数字数目超界")
    print("穷举层长、实际记录、编号余数、第二编号余数", n,count,len(F),len(I))


def params(x):
    b = (x**4-1).bit_length()
    goal = (16*x+b-1)//b
    l = 1
    sizes = []
    while l<goal:
        i = len(sizes)+1
        n = min(b*l//(200*(i+1)**2), (goal+l-1)//l)
        require(n>=2,"初始规模不足")
        sizes.append(n)
        l *= n
    return b,goal,sizes


def verify_budget(x):
    """以长度和整式代替巨大的位串，不截断中间整数。"""
    b,goal,sizes = params(x)
    k = len(sizes)
    l,slots,sum_n = 1,1,0
    total = Fraction(1)
    z_extra = Fraction(1)
    loss = Fraction(1)
    for i,n in enumerate(sizes,1):
        sum_n += n
        require(200*sum_n <= b*slots,"前面层的选择数不足")
        m = (n+(i+1)**2-1)//(i+1)**2 if i<k else n
        slots += m*l
        l *= n
        total += Fraction(m,n)
        z_extra *= 1+Fraction(1,n)
        # 用 2 的 n 次方至少为 4 得到无需写出 2 的 n 次方的下界。
        loss *= (1-Fraction(1,4*n))**3
    require(goal<=l<2*goal and sum_n<4*goal,"总长度失控")
    require(slots*b>=16*x and total<=6 and z_extra<=4 and loss>Fraction(1,16),
            "时刻数或层的乘积常数不符")
    require((4*b).bit_length()+8*sum_n<x//2,"末端细尺度太长")
    require((2**k)*(b.bit_length()-1)<=64*x.bit_length(),"层数增长超出估计")
    return k


def small_clock(sizes,coords,marks,take,b):
    """以手工小参数枚举时刻表，用稀疏位置做完全精确的计算。"""
    weights,shifts,moduli = [],[],[]
    partial = 1
    for n,r in zip(sizes,coords):
        s = 2**n*n-1
        z0 = 3**n*s**3
        weights.append(partial)
        shifts.append([(3**r+z0*j)*partial for j in range(n)])
        partial *= z0*n*n
        moduli.append(partial)
    starts = [0]
    for j,m in enumerate(marks):
        # 在每段的最高活动层截断可用的数字，其余活动层不截断。
        for digits in product(*shifts[:j],shifts[j][:m]):
            u = sum(digits)
            require(weights[j]<=u<moduli[j],"位移跑到了其他层")
            starts.append(u)
    require(len(starts)==len(set(starts)),"跨层位移碰撞")
    pitch = 4*b
    blocks = []
    for u in starts:
        if take<=0:
            break
        blocks.append((-b-pitch*u,min(take,b)))
        take -= b
    require(take<=0,"容量不足")
    # 测试来自同一真实记录的各种速度平移。相邻位置按二倍预留。
    for velocity in [-partial, -19, 0, 57, partial]:
        starts_by_speed = sorted(a+velocity for a,_ in blocks)
        require(all(v-u>=2*b for u,v in zip(starts_by_speed,starts_by_speed[1:])),"预留段重叠")
    for j,limit in enumerate([1]+moduli):
        upper = [u for u in starts if u<limit]
        high = [width for a,width in blocks if a>=-pitch*limit]
        require(sum(high)==min(b*len(upper),sum(w for _,w in blocks)),"时刻前缀长度错误")
    return len(starts)


def offsets():
    """穷举末段的进位与反解，最后一段可以不足满宽。"""
    trials = 0
    for b in range(1,7):
        for width in range(1,b+1):
            for shift in range(2**(2*b)-2**b+1):
                for digit in range(2**width):
                    v = shift+digit
                    require(v<2**(2*b) and v-digit==shift,"段内进位溢出")
                    trials += 1
    return trials


def main():
    layer(2)
    # 更长的层由证明中的逐位逆映射处理，避免对指数大词表假装穷举。
    trials = 0
    sizes = [2,3,2]
    for coords in product(*(range(n) for n in sizes)):
        for marks in ([1,1,2],[2,2,2],[2,3,2]):
            cap = 1+marks[0]+2*marks[1]+6*marks[2]
            for take in range(1,cap*3+1):
                require(small_clock(sizes,coords,marks,take,3)==cap,"时刻基数错误")
                trials += 1
    print("三层时刻与截断实例、段内加法例数",trials,offsets())
    inputs = {2**v+u for v in (800,1200,1600,2048,2800,4096,6144,8192,12288,16384,32768,65536)
              for u in (-1,0,1)}
    tests = [verify_budget(x) for x in sorted(inputs)]
    print("完整参数组、最浅层数、最深层数",len(tests),min(tests),max(tests))


if __name__=="__main__":
    main()
