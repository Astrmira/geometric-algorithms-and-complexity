"""核对稀疏表的一尾恢复、重抽信息分解及前缀比较。"""
from collections import Counter, defaultdict
from itertools import product
from math import log, isclose
from fractions import Fraction as F
from random import Random


def 相等(a, b):
    assert isclose(a, b, abs_tol=1e-10, rel_tol=1e-10), (a, b)


def 读数分布():
    # 取有空格的两表和一个外部尾项，允许移位重合与外推歧义。
    随机 = Random(220161)
    表 = {}
    for i, j, t, w in product(range(3), range(3), range(2), range(3)):
        if i == j == 0 or i == j == 2:
            continue
        b = w-i-2*j+t
        f = 2*w-b
        表[(i,j,t,w,b,f,b+i,b+2*j)] = 随机.randint(1,9)
    总 = sum(表.values())
    表 = {键: F(权,总) for 键,权 in 表.items()}
    # 重抽时只固定整组步号。按另一个尾部重抽也在允许范围内。
    边缘 = defaultdict(lambda: [Counter(), Counter()])
    for e, p in 表.items():
        for j in range(2):
            边缘[e[:2]][j][e[6+j]] += p
    新表 = {}
    for e, p in 表.items():
        a, b = 边缘[e[:2]]
        q = sum(a.values())
        assert sum(b.values()) == q
        for u, v, z in product(a, a, b):
            新表[e+(u,v,z)] = p*a[u]*a[v]*b[z]/q**3
    assert sum(新表.values()) == 1
    return 新表


def 信息(表):
    缓存 = {}
    def 熵(a):
        a = tuple(sorted(set(a)))
        if a not in 缓存:
            计数 = Counter()
            for e, p in 表.items():
                计数[tuple(e[i] for i in a)] += float(p)
            缓存[a] = -sum(v*log(v) for v in 计数.values())
        return 缓存[a]

    def 互(a,b,c=()):
        return 熵(a+c)+熵(b+c)-熵(c)-熵(a+b+c)

    def 费(a,c=()):
        return (互(a,(3,),c)+2*互(a,(4,),c))/3

    i,j,t,w,b,f,v,h,u,u2,z = [(a,) for a in range(11)]
    # 各个新读数的给定标签复制关系，先读第一坐标再读第二坐标。
    相等(互(i,u), 互(i,v))
    相等(互(i,u2,u), 互(i,v,u))
    相等(互(i,u+u2), 互(i,v)+互(i,v,u))
    相等(互(j,z,i+u+u2), 互(j,h,i+u+u2))
    相等(互(u+u2+z,t+w+b,i+j),0)
    相等(费(i+j), 费(u+u2)+费(i,u+u2)+费(j,i+u+u2))
    相等(费(j,i+u+u2), 费(z,i+u+u2)+费(j,i+u+u2+z))
    assert 互(j,u+u2+z,i+t) <= 2*互(j,v,i)+互(j,h,i)+1e-10
    assert 互(i,u+u2,j+t) <= 2*互(i,v,j)+1e-10
    assert 互(i,v,j) <= 互(i,t,j)+互(i,w,j+t)+1e-10
    assert 互(i,t,j) <= log(7)-熵(i+j+t)+熵(t)+1e-10

    # 固定中心平移和中间读数，见证外推码只依赖尾部。
    按码 = defaultdict(set)
    按组 = defaultdict(set)
    for e in 表:
        a,c,d,y,y1,g = e[:6]
        按码[g].add(e[:4])
        for 中心 in range(-1,7):
            中间 = y-中心+a
            assert 中间+中心+2*c-d == g
            按组[中心,中间,c,d].add(e[:4])
    for (中心,中间,c,d),列 in 按组.items():
        assert 列 <= 按码[中间+中心+2*c-d]


def 射影平面(p):
    # 按第一个非零坐标归一化，列出点线关联。
    向量 = [v for v in product(range(p), repeat=3)
          if any(v) and next(a for a in v if a) == 1]
    长 = p*p+p+1
    assert len(向量) == 长
    邻接 = {v:[w for w in 向量 if sum(a*b for a,b in zip(v,w))%p == 0] for v in 向量}
    assert all(len(t) == p+1 for t in 邻接.values())
    计 = Counter((s,t) for 行 in 邻接.values() for s,t in product(行, repeat=2))
    assert len(计) == 长*长
    assert all(n == (p+1 if s == t else 1) for (s,t),n in 计.items())
    一次 = F(1,p+1)
    两次 = F(len(计),长*(p+1)**2)
    assert 两次 == 1-一次+一次**2
    return 一次,两次


def 重排():
    # 取有理左向量，反解三个系数，逐次比较真实过程和分列暂存过程。
    tau = F(22822,10000)
    p = [F(1), F(11795,10000), F(12165,10000)]
    f = [tau-p[1], tau*p[1]-p[2], tau*p[2]-1]
    def 值(s, w):
        return sum(a*b for a,b in zip(sorted(s, reverse=True),w))
    随机 = Random(9177)
    真实, 已用, 暂存 = [3,4,2], [3,4,2], [0]*3
    h = 1
    次数 = [0,0]
    for 序 in range(135):
        j = 随机.randrange(3)
        t = h**10
        assert max(暂存) < t
        额 = int(值(真实,f))
        a = [随机.randint(0,额), 额, 2*额, 1][序%4]
        上限 = 值(已用,f)+6*t
        assert 额+暂存[j] <= 上限
        真实[j] += a
        暂存[j] += a
        if 暂存[j] < t:
            continue
        x = 暂存[j]
        assert x <= 2*上限
        旧 = 值(已用,p)
        y = 值(已用,f)
        已用[j] += x
        新 = 值(已用,p)
        assert 新 <= tau*旧+x-y and y <= F(3,2)*旧
        if x >= 上限 and (x-上限)**4 >= (1+x)**3:
            assert 新 <= (tau+F(3,2))*旧+12*t
            次数[1] += 1
        else:
            assert 新 <= tau*旧+6*t or (新-tau*旧-6*t)**4 <= (1+x)**3
            次数[0] += 1
        h += 1
        暂存[j] = 0
        assert all(a+b == c for a,b,c in zip(已用,暂存,真实))
    assert min(次数) > 2 and tau+F(3,2) < tau*tau


if __name__ == "__main__":
    信息(读数分布())
    for 素数 in (2,3,5,7):
        甲,乙 = 射影平面(素数)
        print(f"{素数} 阶平面上，给一条线与独立抽两条线时猜点的成功率分别为 {甲} 和 {乙}。")
    重排()
    print("单尾部恢复、重抽信息等式、条件泄露上界、射影平面和逐列暂存均通过。")
