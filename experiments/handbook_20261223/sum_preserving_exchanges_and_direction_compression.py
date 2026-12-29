"""核验 2075 至 2077 的条件排名、位移熵和缺项交换。"""
from collections import Counter, defaultdict
from itertools import combinations, combinations_with_replacement, product
from fractions import Fraction as F
from math import log2, e


def entropy(hist):
    s=sum(hist.values())
    return -sum((x/s)*log2(x/s) for x in hist.values() if x)


def add_hist(f,g):
    out=Counter()
    for x,r in f.items():
        for y,t in g.items():
            out[x+y]+=r*t
    return out


def sub_sums(values):
    out={0}
    for x in values:
        out|={s+x for s in out}
    return out


def signed(values):
    w=sub_sums(values)
    return {x-y for x in w for y in w}


def ranking(hist, u):
    n=len(u)
    s=sum(hist.values())
    h=entropy(hist)
    d=entropy(add_hist(hist,Counter(u)))-h
    # 在每个输出处给相同概率的下标分别排位。
    z_list={x+y for x in hist for y in u}
    rank_sum=0
    for z in z_list:
        mass=sorted((hist[z-x] for x in u),reverse=True)
        rank_sum+=sum(j*p for j,p in enumerate(mass,1))
    ov=[[sum(min(hist[z-x],hist[z-y]) for z in z_list) for y in u] for x in u]
    total=sum(map(sum,ov))
    assert 2*rank_sum==total+n*s
    assert n*2**(-d)<=e*total/(s*n)+1e-10
    i=max(range(n),key=lambda t:sum(ov[t]))
    seq=sorted(range(n),key=lambda j:-ov[i][j])
    r=max(range(1,n+1),key=lambda j:j*ov[i][seq[j-1]])
    basis=[]
    for t in seq[:r]:
        a=u[t]-u[i]
        if a not in signed(basis):
            basis.append(a)
    assert len(sub_sums(basis))==2**len(basis)
    assert len(basis)*ov[i][seq[r-1]]<=s*h+1e-10
    selected=signed([u[i]]+basis)
    assert all(u[t] in selected for t in seq[:r])
    assert r*e*(1+h)*sum(1/j for j in range(1,n+1))+1e-10>=n*(1+len(basis))*2**(-d)


def split_entropy(hist, k):
    # 给定每一对输入，可按三种置换之一移动或不动。
    pairs=list(product(hist,repeat=2))
    groups=defaultdict(list)
    for a,b in pairs:
        groups[a+b,hist[a]*hist[b]].append((a,b))
    laws=Counter()
    for a,b in pairs:
        group=groups[a+b,hist[a]*hist[b]]
        j=group.index((a,b))
        u=tuple(group[(j+d)%len(group)][0]-a for d in (0,1,-1))
        laws[u]+=hist[a]*hist[b]
    mass=sum(hist.values())
    expected=0
    costs=[0.0]*k
    for seq in product(laws,repeat=k):
        f=Counter({0:1})
        wt=1
        changes=[]
        for u in seq:
            wt*=laws[u]
            g=add_hist(f,Counter(u))
            delta=entropy(g)-entropy(f)
            success=[x for x in u if x]
            if success:
                gain=entropy(add_hist(f,Counter(success)))-entropy(f)
                assert delta+1e-10>=len(success)/len(u)*gain
            changes.append(delta)
            f=g
        expected+=wt*entropy(f)
        for i,d in enumerate(changes):
            costs[i]+=wt*d
    f=Counter({0:1})
    for _ in range(k):
        f=add_hist(f,hist)
    delta=2*entropy(f)-entropy(add_hist(f,f))
    assert abs(sum(costs)-expected)<=1e-9*mass**(2*k)
    assert expected/(mass**(2*k))<=delta+1e-10
    assert min(costs)/(mass**(2*k))<=delta/k+1e-10


def holes(times):
    # 行号给纵坐标，整体平移后不同行的原点不同。
    p=[(x+i*i,i) for i,row in enumerate(times) for x in row]
    q=min(map(len,times))
    n=len(p)
    m=len(set().union(*times))
    rows=defaultdict(list)
    for a,b in product(p,repeat=2):
        rows[a[0]+b[0],a[1],b[1]].append((a,b))
    perm={}
    for group in rows.values():
        for (a,b),(c,d) in zip(group,group[1:]+group[:1]):
            assert a[1]==c[1] and b[1]==d[1] and a[0]+b[0]==c[0]+d[0]
            perm[a,b]=c,d
    assert set(perm.values())==set(product(p,repeat=2))
    changed=sum(a!=c for (a,b),(c,d) in perm.items())
    pair_count=Counter((x,y) for row in times for x in row for y in row if x!=y)
    count=sum(v*v for v in pair_count.values())
    assert changed>=count
    assert count*m*(m-1)>=n*n*(q-1)**2
    assert F(changed,n*n)>=F(q*q,4*m*m)


def main():
    hists=[Counter({-2:a,0:b,3:c}) for a,b,c in product((1,3),repeat=3)]
    r=s=t=0
    for hist in hists:
        for u in combinations_with_replacement((-4,-2,1,2,3,5),5):
            ranking(hist,u)
            r+=1
    for hist in hists+[Counter(range(4)),Counter({0:1,1:2,2:4,3:8})]:
        for k in (1,2,3):
            split_entropy(hist,k)
            s+=1
    pool=[row for r0 in (2,3,4) for row in combinations((-15,0,1,9,12),r0)]
    for rows in combinations_with_replacement(pool,3):
        holes(rows)
        t+=1
    print(f"平移条件排名和带符号表示核验通过，共 {r} 组。")
    print(f"两批和及逐步条件熵核验通过，共 {s} 组。")
    print(f"有缺项的时刻交换和循环置换核验通过，共 {t} 组。")


if __name__=="__main__":
    main()
