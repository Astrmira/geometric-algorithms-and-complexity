"""核验成功窗口的双侧次序、三种链的长度界和参数空间内的强制命中。"""

from fractions import Fraction as F
from itertools import combinations, permutations, product
from random import Random
from verify_slope_probes_and_guards import parts, window


def before(left, right):
    return left[1] is not None and left[1] <= right[0]


def edge(u, v):
    if not before(u[0], v[0]):
        return -1
    a, b = u[1]
    A, B = v[1]
    assert b*A < B*a
    if a <= A:
        return 0
    if b >= B:
        return 1
    return 2


def evaluate(table, L):
    # 同一真实斜率不存在严格前后关系。
    data = sorted(table, key=lambda u: F(u[1][1], u[1][0]))
    n = len(data)
    f, g = [[1]*3 for _ in data], [[1]*3 for _ in data]
    for i in range(n):
        for j in range(i):
            c = edge(data[j], data[i])
            if c >= 0:
                f[i][c] = max(f[i][c], f[j][c]+1)
    for i in reversed(range(n)):
        for j in range(i+1, n):
            c = edge(data[i], data[j])
            if c >= 0:
                g[i][c] = max(g[i][c], g[j][c]+1)
    poor = [i for i in range(n) if all(min(f[i][c], g[i][c]) <= L for c in range(3))]
    # 独立枚举左右链，并穷举缺少见证标签中最大的不交子族。
    for i in range(n):
        ok = False
        for ids in combinations(range(n), 2*L+1):
            if ids[L] == i:
                colors = {edge(data[a], data[b]) for a,b in zip(ids, ids[1:])}
                if len(colors)==1 and -1 not in colors:
                    ok = True
                    break
        assert ok == (i not in poor)
    longest = max((len(ids) for m in range(len(poor)+1) for ids in combinations(poor, m)
                   if all(before(data[i][0], data[j][0]) for i,j in zip(ids,ids[1:]))), default=0)
    assert longest <= (2*L)**3
    return len(data)-len(poor)


def rank_check(P, B, others):
    if not B:
        return 0, 0
    d = max((len(B & T) for _, T in others), default=0)
    if not d:
        return 0, 0
    spans = {}
    for i in B:
        ss = [s for s,T in others if i in T]
        if ss:
            spans[i] = min(ss), max(ss)
    events = {t for pair in spans.values() for t in pair}
    for i,j in combinations(B, 2):
        x,y = P[i]
        X,Y = P[j]
        if x!=X:
            t = F(Y-y,x-X)
            if t>0:
                events.add(t)
    cuts = sorted(events)
    tests = cuts + [(a+b)/2 for a,b in zip(cuts,cuts[1:])]
    checks = 0
    for t in tests:
        active = [p for p,(a,b) in spans.items() if a<=t<=b]
        vals = {i:P[i][1]+t*P[i][0] for i in B}
        for p in active:
            assert sum(v>=vals[p] for v in vals.values()) <= 2*d-1
            checks += 1
        assert len(active) <= 2*d-1
    colors = []
    for a,b in sorted(spans.values()):
        pos = next((j for j,v in enumerate(colors) if v<a),len(colors))
        if pos==len(colors):
            colors.append(b)
        else:
            colors[pos] = b
    assert len(colors)<=2*d-1
    return checks,len(spans)


def tangent_example():
    e = F(1, 1000)
    P = [(F(1,2)+i*e, F(1,2)-i*e-(i*e)**2) for i in range(8)]
    others = []
    for i,(x,y) in enumerate(P):
        for j in range(-2,3):
            s = 1+2*i*e+j*e/16
            b = y+s*x-e*e/16
            a = b/s
            assert a>F(9,10) and b>F(9,10)
            T,_ = parts(P,range(len(P)),(a,b),False)
            assert T=={i}
            others.append((s,T))
    B,_ = parts(P,range(len(P)),(F(9,10),F(9,10)),False)
    assert len(B)==len(P)
    checks,count = rank_check(P,B,others)
    assert count==8 and checks>0
    return checks


def sharp_rank(d, cap):
    r = 128*d+1
    x0,y0 = F(135,100),F(18,100)
    eta = F(1,100000)
    main = F(144,100), F(144,100)
    ss = [F(97,100), F(103,100)]
    ends = [(x0+(y0-eta)/s, y0+s*x0-eta) for s in ss]
    assert all(a>=main[0] and b>=main[1] for a,b in ends)
    P = [(x0,y0)]
    for sign in [-1,1]:
        for i in range(1,d):
            x = x0+sign*(F(3,100)+F(i,1000*d))
            P.append((x,y0+x0-x+eta))
    P += [(x0,F(12,100)+F(i,10000*r)) for i in range(r-(2*d-1))]
    (a,b),(A,B) = ends
    P += [((a+A)/2,F(1,50)+F(i,10000*r)) for i in range(r-d)]
    scale = 4 if cap else 1
    P += [(A-F(1,1000),(b+B)/(2*scale)+F(i,10000*r)) for i in range(r-d)]
    T,U,V = [parts(P,range(len(P)),q,cap)[0] for q in [main,*ends]]
    assert all(len(g)==r for g in [T,U,V])
    assert len(T & U)==d and len(T & V)==d and (U & V)=={0}
    assert sum(P[i][0]+P[i][1]>=x0+y0 for i in T)==2*d-1
    assert T|U|V == set(range(len(P)))


def main():
    for d in [1,2,7]:
        for cap in [False,True]:
            sharp_rank(d,cap)
    rng = Random(360916)
    regular = tables = 0
    for _ in range(200):
        m = rng.randrange(3, 10)
        ss = sorted(rng.sample(range(2, 30), m))
        rows = []
        for s in ss:
            a = F(rng.randint(2, 18))
            rows.append(((s-F(rng.randint(1, 6), 3), s+F(rng.randint(1, 6), 3)), (a,s*a)))
        for L in [1, 2]:
            regular += evaluate(rows,L)
            tables += 1
    geom = rectangles = segments = ranks = 0
    for cap in [False, True]:
        for _ in range(50):
            P = rng.sample(list(product(range(1, 11), repeat=2)), 14)
            Q = rng.sample(list(product(range(4, 18), range(5, 24))), 9)
            true = []
            rows = []
            for q in Q:
                T,Z = parts(P, range(len(P)), q, cap)
                true.append(T)
                rows.append((window(P,T,Z,F(q[1],q[0]),len(T),0),q) if T else None)
            for p in range(len(P)):
                sub = [rows[i] for i,T in enumerate(true) if p in T]
                if sub:
                    evaluate(sub,1)
                    geom += 1
            for i,q in enumerate(Q):
                others = [(F(b,a),true[j]) for j,(a,b) in enumerate(Q)
                          if i!=j and a>=q[0] and b>=q[1]]
                ranks += rank_check(P,true[i],others)[0]
            for i,j in permutations(range(len(Q)),2):
                common = true[i] & true[j]
                if not common:
                    continue
                a,b = Q[i]
                A,B = Q[j]
                if a<=A and b<=B:
                    for z,(xx,yy) in enumerate(Q):
                        if a<=xx<=A and b<=yy<=B:
                            assert common <= true[z]
                            rectangles += int(z not in [i,j])
                s,S = F(b,a),F(B,A)
                if s<S:
                    for z,(xx,yy) in enumerate(Q):
                        t = F(yy,xx)
                        if s<=t<=S and xx>=min(a,A) and yy>=min(b,B) and (S-s)*yy <= (S-t)*b+(t-s)*B:
                            assert common <= true[z]
                            segments += int(z not in [i,j])
    print(f"方向区间内非严格排名核验 {ranks} 次，八个独立斜率区间另核验 {tangent_example()} 次")
    print(f"抽象次序表 {tables} 张，具有双侧同类链的关联 {regular} 次；"
          f"真实逐点窗口表 {geom} 张，第三条实际标签的参数框核验 {rectangles} 次，割线核验 {segments} 次")


if __name__ == "__main__":
    main()
