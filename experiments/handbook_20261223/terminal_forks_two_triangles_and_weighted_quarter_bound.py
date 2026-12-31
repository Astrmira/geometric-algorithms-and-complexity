"""检验分叉对应的线性空间、双向三角形计数及其等号。"""
from fractions import Fraction as F
from itertools import product, combinations
from random import Random


def 秩(行):
    主元 = {}
    for v in 行:
        x = list(map(F,v))
        for i in sorted(主元):
            if x[i]:
                x = [a-x[i]*b for a,b in zip(x,主元[i])]
        i = next((k for k,a in enumerate(x) if a),None)
        if i is not None:
            主元[i] = [a/x[i] for a in x]
    return len(主元)


def 张量(m):
    return [(1,m,m*m,m*m*m,0,0,0,0),
            (0,0,0,0,1,m,m*m,m*m*m)]


def 出发(z):
    return [tuple(int(i == j) for i in range(4))+
            tuple(z*int(i == j) for i in range(4)) for j in range(4)]


def 分叉():
    # 在一个八维块中分别检验出发型与到达型。直和后逐块相加。
    for a,b in combinations(range(1,6),2):
        assert 秩(出发(a)+出发(b)) == 8
        assert 秩(张量(2*a)+张量(2*a+1)+张量(2*b)+张量(2*b+1)) == 8
        for c in range(2):
            assert 秩(出发(a)+张量(2*b+c)) == 5
    for 组 in combinations(range(1,6),4):
        assert 秩(sum((张量(2*j) for j in 组),[])) == 8
    # 每个中间点保留横坐标列时先取两母行，随后再投影掉中心行两列。
    备选 = []
    for a in range(1,3):
        矩阵 = []
        for j in (2*a,2*a+1):
            矩阵.append((-a,-1)+(0,)*8+(j,))
            矩阵.extend((0,0)+x+(0,) for x in 张量(j))
        assert 秩(矩阵) == 6
        删一列 = [x[:-1] for x in 矩阵]
        assert 秩(删一列) == 5
        备选 += 删一列
    assert 秩(备选) == 10 and 秩([x[2:] for x in 备选]) == 8


def 穷举():
    # 完全二部图每侧两个标号。每条路径上的成功与否独立选择。
    路 = list(product(range(2), repeat=4))
    def 位(p,i,q,j):
        return 1 << 路.index((p,i,q,j))
    禁用 = set()
    for i,p,q,r,j,k in product(range(2),repeat=6):
        禁用.add(位(p,i,q,j)|位(p,i,r,k)|位(q,i,r,k))
        禁用.add(位(j,q,i,p)|位(k,r,i,p)|位(k,r,i,q))
    可用 = [a for a in range(1 << len(路)) if not any(a & b == b for b in 禁用)]
    最多 = max(a.bit_count() for a in 可用)
    最优 = [a for a in 可用 if a.bit_count() == 最多]
    assert 最多 == 4
    assert 最优 == [sum(位(*x) for x in 路 if x[0] != x[2] and x[1] != x[3])]
    print(f"十六条路的全部成功集合中，免双向三角形的有 {len(可用)} 个，最大者唯一，含 {最多} 条路。")


def 有向(权, 成功, 阈, 松):
    # 权以中间边的行、点为两下标，允许每个位置的质量不同。
    n = len(权)
    集 = range(n)
    行 = [sum(a) for a in 权]
    点 = [sum(a) for a in zip(*权)]
    横 = [[权[i][p]/行[i] for p in 集] for i in 集]
    纵 = [[权[i][p]/点[p] for i in 集] for p in 集]
    def 支(p,i,q):
        return sum(纵[q][j] for j in 集 if 成功[p,i,q,j])
    密 = {(p,i,q):支(p,i,q) for p,i,q in product(集,repeat=3)}
    度 = [[sum(横[i][q] for q in 集 if 密[p,i,q] >= 阈) for p in 集] for i in 集]
    三角 = 倒数 = 内边 = 概率 = F(0)
    for i,q,j in product(集,repeat=3):
        质量 = 权[i][q]*纵[q][j]
        组 = [p for p in 集 if 成功[p,i,q,j]]
        两角 = sum(横[i][p]*横[i][t]*密[p,i,t] for p,t in product(组,repeat=2))
        有向边 = sum(横[i][p]*横[i][t] for p,t in product(组,repeat=2) if 密[p,i,t]>=阈)
        逆 = sum(横[i][p]/(1-度[i][p]+松) for p in 组)
        assert 逆 <= 1+有向边/松**2
        三角 += 质量*两角
        内边 += 质量*有向边
        倒数 += 质量*逆
        概率 += 质量*sum(横[i][p] for p in 组)
    assert 阈*内边 <= 三角 and 倒数 <= 1+内边/松**2
    偏差 = sum(权[i][p]*(度[i][p]-F(1,2))**2 for i,p in product(集,repeat=2))
    return 概率,三角,密,度,偏差


def 双向():
    源 = Random(2222)
    集 = range(4)
    for 轮 in range(22):
        表 = [[源.randint(1,40) for _ in 集] for _ in 集]
        总 = sum(map(sum,表))
        权 = [[F(a,总) for a in 行] for 行 in 表]
        成功 = {e: int(源.random() < (轮+1)/23) for e in product(集,repeat=4)}
        逆 = {e[::-1]:v for e,v in 成功.items()}
        阈,松 = F(1+(轮%5),20),F(1+(轮%3),20)
        P,T,R,D,Q = 有向(权,成功,阈,松)
        p,t,r,d,q = 有向(list(zip(*权)),逆,阈,松)
        assert p == P
        交叉 = 失去 = F(0)
        for e,v in 成功.items():
            if not v:
                continue
            a,i,b,j = e
            重 = 权[i][b]*权[i][a]/sum(权[i])*权[j][b]/sum(z[b] for z in 权)
            if R[a,i,b]<阈 or r[j,b,i]<阈:
                失去 += 重
                continue
            x,y = 1-D[i][a]+松,1-d[b][j]+松
            交叉 += 重*(x-y)**2/(x*y)
        assert 失去 <= 2*阈
        assert P+(Q+q+交叉)/2 <= F(1,4)+2*阈+松+(T+t)/(阈*松**2)


if __name__ == "__main__":
    分叉()
    穷举()
    双向()
    print("八维张量块、两次投影、非均匀权下的倒数计数和交叉余量均通过。")
