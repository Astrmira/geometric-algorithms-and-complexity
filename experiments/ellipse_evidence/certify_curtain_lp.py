"""在给定有限关联表上搜索零误收的分数方案，并用有理数核验原始和对偶证书。"""

from collections import Counter
from fractions import Fraction as F

from verify_curtain_runs import gates, inside
from verify_median_gap import build_dispersed


def rational_pool_fixture():
    """取底池与多尺度点簇的有理变体，返回固定样本的全部点和代表。"""
    points = []
    half = 128
    for left,span,base,stretch in ((F(3,2),F(2,5),-200,40),(F(21,20),F(17,20),-120,118)):
        for i in range(half):
            rev = int(format(i,'07b')[::-1],2)
            z = F(base)+F(stretch*rev,half)
            k = z.numerator//z.denominator
            points.append((left+span*F(2*i+1,2*half),F(2)**k*(1+z-k)))
    pairs = [(59,126),(18,92),(43,110),(45,102),(47,125),(21,114),(14,108),(9,94),
             (61,86),(42,100),(30,124),(93,126),(15,109),(90,120),(33,82),(11,118)]
    labels = []
    for i,j in pairs:
        x,y = points[i]
        u,v = points[j]
        slope = (v-y)/(x-u)
        wall = x+y/slope+(F(1,10000) if (i,j)==(18,92) else F(1,10000000))
        labels.append((wall,wall*slope*F(63,64)))
    labels.sort()
    traces = [{p for p in points if inside(p,T,True)} for T in labels]
    assert all(1<=a<2 for a,_ in labels) and all(len(S)==8 for S in traces)
    assert max(len(S&T) for i,S in enumerate(traces) for T in traces[:i])==2
    peak = 0
    for (a,b),S in zip(labels,traces):
        intervals = [(a-y*a/b,x) for x,y in S]
        peak = max(peak, max(sum(left<z<=right for left,right in intervals)
                             for _,z in intervals))
    assert peak==3
    return points,labels


def safe_supports(points, labels, horn):
    if list(labels) != sorted(labels,key=lambda q:q[0]):
        raise ValueError('代表须按墙坐标排序。')
    counts = Counter()
    for p in points:
        support = []
        for i,label in enumerate(labels):
            if inside(p,label,horn):
                support.append(i)
            elif gates(p,label,horn)[2]:
                if support:
                    counts[tuple(support)] += 1
                    support = []
        if support:
            counts[tuple(support)] += 1
    return counts


def certify(supports, h, primal, dual):
    """此核验仅使用整数与有理数，不依赖求解器。"""
    if len(dual)!=len(h) or set(primal)!=set(supports):
        raise ValueError('证书维度不符。')
    if any(u<0 for u in dual) or any(not 0<=v<=supports[S] for S,v in primal.items()):
        raise ValueError('证书的权重超出允许范围。')
    for i,r in enumerate(h):
        if sum(v for S,v in primal.items() if i in S)<r:
            raise ValueError(f'第 {i+1} 条代表没有保够权重。')
    cost = sum(primal.values())
    lower = sum(r*u for r,u in zip(h,dual))-sum(
        count*max(0,sum(dual[i] for i in S)-1) for S,count in supports.items())
    if cost!=lower:
        raise ValueError(f'原始值 {cost} 与对偶下界 {lower} 不等。')
    return cost


def find_certificate(supports, h):
    """数值求解只提议权重，返回前必须通过有理数核验。"""
    import numpy as np
    from scipy.optimize import linprog
    from scipy.sparse import coo_matrix

    ss = sorted(supports)
    rows,cols = zip(*[(i,j) for j,S in enumerate(ss) for i in S])
    A = coo_matrix((-np.ones(len(rows)),(rows,cols)),shape=(len(h),len(ss))).tocsr()
    result = linprog(np.ones(len(ss)),A_ub=A,b_ub=[-float(x) for x in h],
                     bounds=[(0,supports[S]) for S in ss],method='highs')
    if not result.success:
        raise ValueError('未找到可行的数值候选。')
    for limit in (16,256,4096,65536,1000000):
        primal = {S:F(float(v)).limit_denominator(limit) for S,v in zip(ss,result.x)}
        dual = [F(-float(u)).limit_denominator(limit) for u in result.ineqlin.marginals]
        try:
            cost = certify(supports,h,primal,dual)
        except ValueError:
            continue
        return cost,primal,dual
    raise ValueError('数值候选尚未转换为可核验的有理最优证书。')


if __name__ == '__main__':
    import argparse
    parser = argparse.ArgumentParser(description='核验分数窗帘证书。')
    parser.add_argument('--verify-only',action='store_true',help='只核验显式证书，不调用数值求解器。')
    only = parser.parse_args().verify_only
    labels = [(F(3,2),F(53,10)),(F(17,10),F(27,5)),(F(37,20),F(39,10))]
    pts = [(F(29,20),F(5,4)),(F(7,5),F(19,20)),(F(33,20),F(19,20))]
    supports = safe_supports(pts,labels,True)
    assert supports=={(0,1):1,(0,2):1,(1,2):1}
    cost = certify(supports,[1]*3,{S:F(1,2) for S in supports},[F(1,2)]*3)
    assert cost==F(3,2)
    if not only:
        assert find_certificate(supports,[1]*3)[0]==cost
    print(f'三点分数例通过，原始与对偶的精确最优值均为 {cost}。')
    points,horns,_ = build_dispersed()
    labels = sorted([(a,4*cap) for a,cap in horns],key=lambda t:t[0])
    supports = safe_supports(points,labels,True)
    primal = {(j,):F(16 if j<7 else 15) for j in range(9)}
    primal[(7,8)] = F(1)
    dual = [F(1)]*9
    cost = certify(supports,[16]*9,primal,dual)
    assert cost==143
    if not only:
        assert find_certificate(supports,[16]*9)[0]==cost
    rows = [([i for i,T in enumerate(labels) if inside(p,T,True)],p) for p in points]
    assert all(len(idx) in (1,2) for idx,p in rows)
    special = sorted((idx[0],idx[-1],sum(gates(p,labels[k],True)[2]
                      for k in range(idx[0]+1,idx[-1]))) for idx,p in rows if len(idx)==2)
    assert special==[(j,8,7-j) for j in range(8)]
    for i in range(9):
        shared = sum(len(idx)==2 and i in idx for idx,p in rows)
        own = sum(idx==[i] for idx,p in rows)
        assert 0<=16-shared<=own
    for E,expected in ((0,F(143)),(4,F(422,3)),(28,F(136))):
        left = F(E)
        saved = F(0)
        for fee in sorted(fee for _,_,fee in special):
            w = min(F(1),left/fee) if fee else F(1)
            left -= w*fee
            saved += w
        assert 144-saved==expected
        print(f'总误收预算 {E}，可行原方案与间隔代价下界一致，最优权重 {expected}。')
    print(f'既有分散构造通过，{len(points)} 点、{len(labels)} 条代表、'
          f'{len(supports)} 种非空支持，每条保留 16 点权重，精确最优值 {cost}。')
    print('非零原始权重（标签自 1 数起）：',
          [(tuple(i+1 for i in S),str(v)) for S,v in primal.items() if v])
    print('对偶权重：',[str(v) for v in dual])
    pool,labels = rational_pool_fixture()
    ss = safe_supports(pool,labels,True)
    v = {S:F(count if len(S)>1 else 0) for S,count in ss.items()}
    for i in range(len(labels)):
        v[(i,)] = 4-sum(w for S,w in v.items() if len(S)>1 and i in S)
    price = certify(ss,[4]*len(labels),v,[F(1)]*len(labels))
    assert price==51
    if not only:
        assert find_certificate(ss,[4]*len(labels))[0]==price
    print(f'有理底池变体通过，{len(pool)} 点、{len(labels)} 条代表，每条恰有 8 点，'
          f'两两重叠至多 2、内接矩形至多 3 点，保半迹的零误收最优权重 {price}。')
