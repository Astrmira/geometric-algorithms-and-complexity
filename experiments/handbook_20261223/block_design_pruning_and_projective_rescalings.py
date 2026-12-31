"""核对分块设计矩阵删行、单块恢复和射影参数中的比例。"""
from itertools import combinations, product
from random import Random
from fractions import Fraction as F
from collections import Counter


def 消元(行列):
    旧 = {}
    for v in 行列:
        q = list(map(F,v))
        for i,k in 旧.items():
            if q[i]:
                q = [x-q[i]*a for x,a in zip(q,k)]
        j = next((i for i,x in enumerate(q) if x),None)
        if j is not None:
            旧[j] = [a/q[j] for a in q]
    return 旧


def 秩(行列):
    return len(消元(行列))


def 列块(行,p,k):
    return 行[p*k:p*k+k]


def 支撑(行,n,k):
    return [p for p in range(n) if any(列块(行,p,k))]


def 删行(行列,n,k,b):
    # 枚举由少于满秩的行所张成的空间，足以找到删行证据。
    余 = list(行列)
    while True:
        丢弃 = None
        for p in range(n):
            E = {i:列块(行,p,k) for i,行 in enumerate(余) if any(列块(行,p,k))}
            d = 秩(E.values())
            for r in range(d):
                for 子列 in combinations(E.values(),r):
                    if 秩(子列) != r:
                        continue
                    外 = {i for i,v in E.items() if 秩(子列+(v,))>r}
                    if len(外)<b*(d-r):
                        丢弃 = 外
                        break
                if 丢弃:
                    break
            if 丢弃:
                break
        if not 丢弃:
            return 余
        余 = [行 for i,行 in enumerate(余) if i not in 丢弃]


def 拟阵核对(行列,n,k,b):
    余 = 删行(行列,n,k,b)
    assert len(行列)-len(余) <= n*k*b
    if not 余:
        return 0
    s = max(len(支撑(行,n,k)) for 行 in 行列)
    L = max(Counter(d for 行 in 行列 for d in combinations(支撑(行,n,k),2)).values(),default=0)
    d = 0
    for p in range(n):
        E = [列块(行,p,k) for 行 in 余 if any(列块(行,p,k))]
        j = 秩(E)
        d += j
        if not j:
            continue
        if j == 1:
            assert len(E)>=b
        else:
            基 = [set(S) for S in combinations(range(len(E)),j)
                 if 秩([E[i] for i in S])==j]
            def 选取(数,起,已选):
                if 数==0:
                    return True
                return any(选取(数-1,h+1,已选|基[h]) for h in range(起,len(基))
                           if not (基[h]&已选))
            assert 选取(b,0,set())
    缺 = d-秩(余)
    assert 0 <= 缺*b <= L*s*d
    return 缺


def 分块():
    随机 = Random(2231)
    for _ in range(64):
        n,k,b = 5,2,随机.choice((2,3))
        行列 = []
        for 组 in combinations(range(n),3):
            if 随机.randrange(8)==0:
                continue
            v = [0]*(n*k)
            for j in 组:
                v[2*j:2*j+2] = (1,随机.randrange(3))
            行列.append(v)
        拟阵核对(行列,n,k,b)
    # 三个位置各放十三个点，同一对最多用一次。
    n = 13
    行列 = []
    for i,j in product(range(n),repeat=2):
        v = [0]*(3*n)
        v[i],v[n+j],v[2*n+(i+j)%n] = 1,1,-1
        行列.append(v)
    assert 拟阵核对(行列,3*n,1,n)==2


def 比例():
    随机 = Random(2235)
    for _ in range(200):
        xs = list(map(F,随机.sample(range(-10,10),3)))
        a,b,c,d = [F(随机.randint(-7,7)) for _ in range(4)]
        if not a*d-b*c:
            a,b,c,d = map(F,(2,1,1,2))
        if any(c*x+d == 0 for x in xs):
            c,d = F(1),F(15)
            if not a*d-b*c:
                a,b = F(1),F(0)
        u = [F(随机.choice((-1,1))*10**随机.randint(1,70)) for _ in xs]
        v = F(2,5)
        H = [(c*x+d)/(v*h) for x,h in zip(xs,u)]
        t = [(a*x+b)/(c*x+d) for x in xs]
        列 = [(t[j]-t[k])/H[i]/u[i] for i,j,k in ((0,1,2),(1,2,0),(2,0,1))]
        assert all(列[i]*(c*xs[0]+d)*(c*xs[1]+d)*(c*xs[2]+d)
                   ==v*(a*d-b*c)*(xs[(i+1)%3]-xs[(i+2)%3]) for i in range(3))
        assert sum(列)==0 and sum(x*z for x,z in zip(xs,列))==0
        P = [(x,3*x-2,1) for x in xs]
        assert all(sum(z*p[j] for z,p in zip(列,P))==0 for j in range(3))
        U,V = [[F(随机.randint(-9,9)) for _ in xs] for _ in range(2)]
        W = [U[(i+1)%3]*V[(i+2)%3]-U[(i+2)%3]*V[(i+1)%3] for i in range(3)]
        s,r = F(3),F(-2)
        det = (U[0]+s*U[1])*(V[2]+r*V[1])-(V[0]+s*V[1])*(U[2]+r*U[1])
        assert det == W[0]*s-W[1]+W[2]*r


def 单块恢复():
    # 点投影用两个表值组合，展开三元组中各点所属的单块行。
    表 = (F(1),F(5,13))
    v = [(1,0),(0,1),(1,1),(2,1),(-2,3),(5,4)]
    x = [a*表[0]+b*表[1] for a,b in v]
    w = [F(1,2**(11*i)) for i in range(6)]
    Z = [[w[i]*p[j]*t for i,p in enumerate((a,2*a+1,1) for a in x)
           for t in 表] for j in range(3)]
    A,块 = [],[]
    for S in combinations(range(6),3):
        行 = [0]*12
        for i in range(3):
            j,k,l = S[i],S[(i+1)%3],S[(i+2)%3]
            片 = [0]*12
            for h in range(2):
                行[2*j+h] = 片[2*j+h] = int((v[k][h]-v[l][h])/w[j])
            块.append((j,片))
        A.append(行)
    def 内积(a,b):
        return sum(i*j for i,j in zip(a,b))
    assert all(内积(u,z)==0 for u in A for z in Z)
    补 = []
    for _,u in 块:
        if 秩(A+补+[u])>秩(A+补):
            补.append(u)
    assert len(补)==sum(秩(列块(u,i,2) for u in A) for i in range(6))-秩(A)
    # 只用补行的读数，还原每条单块行在三列上的作用。
    for z in Z:
        基 = 消元([u+[0] for u in A]+[u+[内积(u,z)] for u in 补])
        for _,u in 块:
            r = list(map(F,u))+[F(0)]
            for i,k in 基.items():
                r = [a-r[i]*b for a,b in zip(r,k)]
            assert not any(r[:-1]) and -r[-1]==内积(u,z)
    for i,u in 块:
        a,b,c = [内积(u,z) for z in Z]
        assert (a/c,b/c) == (x[i],2*x[i]+1)


if __name__ == "__main__":
    分块()
    比例()
    单块恢复()
    print("分块删行与不交基、秩亏、补行读数、跨行比例和射影变换行列式均通过。")
