"""核对二进差的历史分解、短名单、加权匹配与多层重排。"""
from collections import Counter
from fractions import Fraction as F
from itertools import product, combinations
from math import log, exp, comb, isclose
from random import Random


def 相等(x, y):
    assert isclose(x, y, rel_tol=2e-11, abs_tol=2e-11), (x, y)


def 熵(表, 键):
    数 = Counter()
    for 记录, 权 in 表.items():
        数[键(*记录)] += 权
    总 = sum(数.values())
    return sum(v * log(总/v) for v in 数.values() if v) / 总


def 词差(w, b):
    return tuple(u-v for u, v in zip(w, b))


def 历史(种子, d, r):
    随机 = Random(种子)
    词 = list(product(range(2), repeat=d))
    表 = {(w, b, 词差(w, b)): 随机.randrange(20)
          for w, b in product(词, repeat=2) if 随机.random() < 0.47}
    表 = {k: v for k, v in 表.items() if v}
    总 = sum(表.values())
    全 = 熵(表, lambda w, b, x: (w, b))
    hx = 熵(表, lambda w, b, x: x)
    费用 = r*熵(表, lambda w, b, x: w)+(1-r)*熵(表, lambda w, b, x: b)-全+hx
    泄露 = 单位熵 = 单位费 = 0
    for i in range(d):
        # 用联合熵差还原条件熵，未来标记的贡献单独计算。
        h = 熵(表, lambda w, b, x: (w[:i], b[:i]))
        hx0 = 熵(表, lambda w, b, x: (w[:i], x[:i+1]))
        h1 = 熵(表, lambda w, b, x: (w[:i+1], x[:i+1]))
        h2 = 熵(表, lambda w, b, x: (w[:i+1], x))
        h3 = 熵(表, lambda w, b, x: (w[:i], x))
        u = 熵(表, lambda w, b, x: (w[:i+1], b[:i]))
        v = 熵(表, lambda w, b, x: (b[:i+1], w[:i]))
        单位熵 += hx0-h
        泄露 += h1-hx0-h2+h3
        单位费 += r*u+(1-r)*v-h-h1+hx0
    相等(hx, 泄露+单位熵)
    assert 费用+1e-12 >= 泄露+单位费 and 泄露 >= -1e-12

    # 直接生成时可看整串，参考分布每次只看当前标记及历史。
    计 = Counter()
    for (w, b, x), n in 表.items():
        for i in range(d):
            计[w[:i], x[:i+1], None] += n
            计[w[:i], x[:i+1], w[i]] += n
    散度 = 0
    分支 = {}
    for (w, b, x), n in 表.items():
        概率 = 3.0**(-d)
        for i in range(d):
            概率 *= 计[w[:i], x[:i+1], w[i]]/计[w[:i], x[:i+1], None]
        散度 += n/总*log(n/(总*概率))
        分支.setdefault(x, [0, Counter(), Counter()])
        分支[x][0] += n
        分支[x][1][w] += n
        分支[x][2][b] += n
    相等(散度, 泄露+d*log(3)-hx)
    assert 费用+1e-12 >= r*(1-r)/2*(1-max(z[0] for z in 分支.values())/总)


def 名单(d, t):
    # 丙类序号与历史相关。对固定随机数的所有可行标记树作穷举。
    通过 = Counter()
    概率和 = Counter()
    for x in product((-1, 0, 1), repeat=d):
        历史码 = g = 0
        指定 = []
        概率 = F(1)
        for i, v in enumerate(x):
            类 = (历史码+2*i) % 5
            if 类 == 0:
                概率 *= F((1, 2, 3)[v+1], 6)
            elif 类 == 1:
                if v:
                    break
            else:
                g += 1
                if v:
                    指定.append(g*v)
            历史码 = 7*历史码+v+1
        else:
            if len(指定) < t:
                概率和[tuple(指定)] += 概率
                通过[tuple(指定)] += (概率 >= F(1, 12))
    assert max(概率和.values()) <= 1 and max(通过.values()) <= 12
    assert sum(通过.values()) <= 12*(1+2*d)**(t-1)


def 匹配(d, t, s, r):
    词 = list(product(range(4), repeat=d))
    高 = lambda w: sum(x >= 2 for x in w)
    A = 2**d*sum(comb(d, i) for i in range(s+1))
    C = 2**d*sum(comb(d, i) for i in range(s-t+1))
    码 = set()
    边 = []
    for J in combinations(range(d), t):
        u = tuple(2*int(i in J) for i in range(d))
        for w in 词:
            if 高(w) > s or not all(w[i] >= 2 for i in J):
                continue
            b = 词差(w, u)
            z = tuple(h-k//2 for h, k in zip(w, u))
            assert min(b) >= 0 and 高(b) <= s-t and 高(z) <= s
            assert 词差(tuple(int(h >= 2) for h in w),
                      tuple(int(h >= 2) for h in b)) == tuple(h//2 for h in u)
            f = tuple(h+k for h, k in zip(w, u))
            assert f not in 码
            码.add(f)
            边.append((w, b, J))
    m = comb(d, t)
    assert len(码) == m*2**d*sum(comb(d-t, i) for i in range(s-t+1))
    assert len({w for w, _, _ in 边}) <= A and len({b for _, b, _ in 边}) <= C
    # 非均匀端点权下，直接核算熵与两项相对熵的恒等式。
    def 权(j):
        h = {e[j]: 1+sum(e[j]) for e in 边}
        n = sum(h.values())
        return {k: v/n for k, v in h.items()}
    a, c = 权(0), 权(1)
    表 = {(u,v,x): a[u]**r*c[v]**(1-r) for u,v,x in 边}
    总 = sum(表.values())
    h = 熵(表, lambda u, v, x: (u,v,x))
    hx = 熵(表, lambda u, v, x: x)
    和 = log(m)-hx
    for j, p, l in [(0, a, r), (1, c, 1-r)]:
        概率 = Counter()
        for e,n in 表.items():
            概率[e[j]] += n/总
        互信息 = 熵(表, lambda *e: e[j])+hx-h
        和 += l*(互信息+sum(v*log(v/p[k]) for k,v in 概率.items()))
    相等(-log(总/m), 和)


def 重排():
    # 保持左特征向量关系精确，在包含临界点的有理盒的八个顶点核对。
    for l, b, c in product((228, 229), (1179, 1180), (1216, 1217)):
        tau, p, q = F(l,100), F(b,1000), F(c,1000)
        f = [tau-p, tau*p-q, tau*q-1]
        势 = lambda s: s[0]+p*s[1]+q*s[2]
        for z in range(1, 4):
            s = [int(i < z) for i in range(3)]
            y = sum(i*j for i, j in zip(s, f))
            assert 势(s) <= y <= F(3,2)*势(s)
            for j in range(3):
                v = [s[j]+y]+[s[k] for k in range(3) if k != j]
                assert 势(v) <= tau*势(s)-F(17,100)*(s[j]-s[2])
    assert log(2.28) > 1.5/2.28 and 1.5/(4*2.28) < 0.8*log(2.28)


if __name__ == "__main__":
    for i in range(12):
        历史(113+i, 3+i%3, (1+i)/14)
    for t in (1, 2, 3):
        名单(8, t)
        匹配(5, t, 3, 0.3533)
    重排()
    print("历史与泄露分解、条件短名单、四进读数、加权匹配及三列重排均通过。")
