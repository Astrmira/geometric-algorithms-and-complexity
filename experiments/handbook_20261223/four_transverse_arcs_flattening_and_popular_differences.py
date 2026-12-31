"""用三阶展开检验四弧计算，再检验拉直与频繁差选择。"""
from collections import defaultdict, Counter
from fractions import Fraction as F
from itertools import permutations, combinations
from random import Random


class 截断:
    # 二元多项式，只保留总次数至多三的项。
    def __init__(self, v):
        if isinstance(v, 截断):
            self.项 = v.项
        elif isinstance(v, dict):
            self.项 = {k:F(x) for k,x in v.items() if x}
        else:
            self.项 = {(0,0):F(v)} if v else {}

    def 常数(self):
        return self.项.get((0,0),F(0))

    def __add__(self, v):
        d = defaultdict(F, self.项)
        for k,a in 截断(v).项.items():
            d[k] += a
        return 截断(d)

    __radd__ = __add__

    def __neg__(self):
        return 截断({k:-a for k,a in self.项.items()})

    def __sub__(self,v):
        return self+(-v)

    def __rsub__(self,v):
        return (-self)+v

    def __mul__(self, v):
        d = defaultdict(F)
        for (i,j),a in self.项.items():
            for (k,l),b in 截断(v).项.items():
                if i+j+k+l <= 3:
                    d[i+k,j+l] += a*b
        return 截断(d)

    __rmul__ = __mul__

    def __truediv__(self, v):
        v = 截断(v)
        c = v.常数()
        t = (v-c)*(-1/c)
        return self*(1/c)*(1+t+t*t+t*t*t)

    def 偏导(self, j):
        return 截断({(a-1+j,b-j):v*(a,b)[j] for (a,b),v in self.项.items()
                   if (a,b)[j] > 0})


def 坐标(弧, t):
    x,u,v,w,l,q,r = 弧
    return (x+t*(u+t*(v/2+t*w/6)),t*(l+t*(q/2+t*r/6)))


def 交点(弧, a, b):
    # 直接按弧的定义解方程，不用待验的导数公式。
    t = 截断(0)
    for _ in range(3):
        x,y = 坐标(弧,t)
        t += (a*x+b-y)/弧[4]
    x,y = 坐标(弧,t)
    assert not (y-a*x-b).项
    return t


def 导数(弧):
    x,u,v,w,l,q,r = 弧
    return x, 1/l, u/l, (v*l-u*q)/(l*l*l)


def 混合(表):
    X,Y = 截断({(1,0):1}),截断({(0,1):1})
    x,y = 坐标(表[0],X)
    s,t = 坐标(表[1],Y)
    a = (t-y)/(s-x)
    b = y-a*x
    def 取值(弧):
        z = 交点(弧,a,b)
        比 = z.偏导(0)/z.偏导(1)
        项 = 比.偏导(1)/比
        return 项.常数(),项.偏导(0).常数()
    h,d = 取值(表[2])
    k,e = 取值(表[3])
    r,l,v,w = zip(*(导数(z) for z in 表))
    差商 = lambda j:(v[1]-v[j])/(r[1]-r[j])
    assert h-k == (差商(2)-差商(3))/l[1]
    assert d*(r[0]-r[1])*l[0]*l[1] == w[0]+w[1]+w[2]
    assert e*(r[0]-r[1])*l[0]*l[1] == w[0]+w[1]+w[3]
    return d*(r[0]-r[1])*l[0]*l[1]


def 四弧():
    随机 = Random(2227)
    试验 = 0
    for _ in range(12):
        表 = []
        for r in 随机.sample(range(-10,12),4):
            c = [r]+[随机.randint(-5,5) for _ in range(6)]
            c[4] = c[4] or -2
            表.append(tuple(map(F,c)))
        和 = {}
        for 次序 in permutations(range(4)):
            项 = 混合([表[i] for i in 次序])
            assert 项 == 和.setdefault(次序[-1],项)
            试验 += 1
        for i in range(4):
            assert sum(和.values())/3-和[i] == 导数(表[i])[-1]
    return 试验


def 拉直():
    for B in map(F,(-3,-1,0,2,5)):
        A = F(5,7)
        for a in map(F,(-1,0,1,2)):
            for b in range(-3,4):
                点 = []
                for c in map(F,(-2,1,5)):
                    q = a*c+b
                    if 1 == B*q:
                        break
                    x,t = (c+A*q)/(1-B*q),q/(1-B*q)
                    assert x == c+(A+B*c)*t
                    assert (x-A*t)/(1+B*t) == c and t/(1+B*t) == q
                    点.append((x,t,c,q))
                else:
                    for i,j in ((0,1),(2,3)):
                        (x,r),(y,s),(z,t) = [p[i:j+1] for p in 点]
                        assert (x-y)*(r-t) == (x-z)*(r-s)


def 频繁差(集合,l):
    # 路径上的有向差用整数记录，检验每个频繁差都能由所选差表示。
    n = len(集合)
    差 = defaultdict(list)
    for i,j in combinations(range(n),2):
        差[集合[j]-集合[i]].append((i,j))
    分量 = list(range(n))
    邻居 = [[] for _ in 集合]
    选 = []
    for d,边 in 差.items():
        if len(边) < l or any(分量[i] == 分量[j] for i,j in 边):
            continue
        选.append(d)
        用过 = set()
        旧大小 = Counter(分量)
        旧 = 分量[:]
        for i,j in 边:
            if i in 用过 or j in 用过:
                continue
            用过.update((i,j))
            邻居[i].append((j,d))
            邻居[j].append((i,-d))
            u,v = 分量[i],分量[j]
            分量 = [u if x==v else x for x in 分量]
        新大小 = Counter(分量)
        assert sum(新大小[分量[i]] >= 2*旧大小[旧[i]] for i in 用过)*3 >= l
    assert len(选)*l <= 3*n*n.bit_length()
    for d,边 in 差.items():
        if len(边) < l:
            continue
        i,j = next((i,j) for i,j in 边 if 分量[i] == 分量[j])
        达到 = {i:(0,0)}
        栈 = [i]
        while 栈:
            p = 栈.pop()
            for q,k in 邻居[p]:
                if q not in 达到:
                    assert abs(k) in 选
                    达到[q] = (达到[p][0]+k,达到[p][1]+1)
                    栈.append(q)
        assert 达到[j][0] == d and 达到[j][1] < n


if __name__ == "__main__":
    次数 = 四弧()
    拉直()
    for n in range(3,9):
        for 表 in combinations(range(1,11),n):
            频繁差(表,1)
            频繁差(表,(n+1)//2)
    print(f"四弧三阶有理展开 {次数} 次、全部三项和、射影拉直与频繁差路径均通过。")
