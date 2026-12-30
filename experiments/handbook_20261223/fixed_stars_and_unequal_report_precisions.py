"""以小整数格和有理指数核对笔记 2102 的等式。"""
from fractions import Fraction as Q
from itertools import product
from four_step_counts_and_geometric_reports import finite_table


def transpose(a):
    return list(map(list,zip(*a)))


def mul(a,b):
    bt=transpose(b)
    return [[sum(i*j for i,j in zip(x,y)) for y in bt] for x in a]


def difference(a,b):
    return [[x-y for x,y in zip(r,s)] for r,s in zip(a,b)]


def diag(a):
    return [[a[i][j] if i==j else 0 for j in range(len(a))] for i in range(len(a))]


def dot(a,b):
    return sum(i*j for x,y in zip(a,b) for i,j in zip(x,y))


def squared(a):
    return dot(a,a)


def grid_test(m):
    # 为避免小数，所有矩阵都乘回其归一化时去掉的 m 的幂。
    rows, flags, at = finite_table(m)
    points=list(at)
    a=[[int(p in flags[i]) for p in points] for i in rows]
    c=mul(a,transpose(a))
    for length in (1, 2, m):
        sectors=range((m-1)//length+1)
        u=[[int(p in flags[i] and i[0]//length==h)
            for p,h in product(points,sectors)] for i in rows]
        v=[[int(p in flags[j] and p[0]//length==h) for p in points]
           for j,h in product(rows,sectors)]
        e0=mul(u,transpose(u))
        l0=mul(transpose(v),v)
        assert diag(e0)==diag(c)
        assert diag(l0)==diag(mul(transpose(a),a))
        e=difference(e0,diag(e0))
        l=difference(l0,diag(l0))
        left,right=mul(e,a),mul(a,l)
        check_left=[[sum(i!=z and i[0]//length==z[0]//length
                     for p in flags[i] for z in at[p] if q in flags[z])
                    for q in points] for i in rows]
        check_right=[[sum(p!=q and p[0]//length==q[0]//length
                      for p in flags[i] for z in at[p] if q in flags[z])
                     for q in points] for i in rows]
        assert (left,right)==(check_left,check_right)
        assert dot(left,right)**2 <= squared(left)*squared(right)
        s=mul(mul(transpose(u),a),transpose(v))
        assert squared(s)==dot(mul(e0,a),mul(a,l0))
        first=mul(transpose(u),c)
        assert difference(mul(transpose(first),first),mul(mul(c,diag(e0)),c))==mul(mul(c,e),c)
        # 独立枚举首行相同时两末行间所有路对，分别计两中间点重合和分离。
        back=mul(mul(c,diag(e0)),c)
        for ii,i in enumerate(rows):
            for jj,j in enumerate(rows):
                if i==j:
                    continue
                equal=apart=0
                for q,h in product(flags[i],flags[j]):
                    for y in set(at[q]).intersection(at[h]):
                        if q==h:
                            equal+=len(flags[y])
                        else:
                            apart+=len(flags[y])
                assert equal<=m*m and equal+apart==back[ii][jj]
    print("整数格阶数",m,"两端扣除回退、分量内积和不同末行的共点计数通过。")


def check_rates():
    cases=[0]*4
    # 从有理网格复算各段交界。严格单射取额外任意一个固定有理增量。
    for a,g in product(range(1,25),repeat=2):
        alpha,gamma=Q(a,24),Q(g,24)
        b=3-alpha-gamma
        for e in (Q(t,24) for t in range(1,min(a,g)+1)):
            p=b/e
            assert 6-alpha-gamma-e*p==3 and p>=1
            if p>=4:
                assert 3-e*(p-4)/2 <= 3
                cases[0]+=1
            elif p>3:
                assert b<2 and (p-2)*e/2 <= 1-e
                cases[1]+=1
            else:
                assert b<2
                cases[2 if p>1 else 3]+=1
            for excess in [Q(1,7),Q(1,2),Q(1)]:
                assert 3-e*((b+excess)/e-p)/2 == 3-excess/2
            k=3-3*e/2
            assert 2*k/3-2==-e and -e/2+k/3-1==-e
    assert all(cases)
    print("四个实指数区间的有理样例数",cases,"临界阶数及严格增量通过。")


if __name__=="__main__":
    grid_test(2)
    grid_test(3)
    check_rates()
