"""核验 2078 至 2080 的盒计数、共同尺度和双曲线轨道。"""
from itertools import combinations,product
from collections import Counter,defaultdict
from math import isqrt
from fractions import Fraction as F
from random import Random


def box(table,p,q,jset,k=64):
    pairs=[(min(p[j],q[j]),max(p[j],q[j])) for j in jset]
    return [t for t in table if all(k*a-(b-a)<=k*t[j]<=k*b+(b-a)
                                  for j,(a,b) in zip(jset,pairs))]


def grouped_test(table,b):
    # 每对按得到足够多坐标的端点重新编号。检查组内所有前项均落在当前盒中。
    units=tuple(range(b))
    groups=defaultdict(list)
    count=0
    for x,y in combinations(table,2):
        gap=[abs(u-v) for u,v in zip(x,y)]
        if min(gap)==0:
            continue
        whom=[sum(4*abs(t[j]-x[j])<=gap[j] for t in table)
              <=sum(4*abs(t[j]-y[j])<=gap[j] for t in table) for j in units]
        p,q=(x,y) if sum(whom)>=b-1 else (y,x)
        assigned=[j for j in units if whom[j]==(p==x)][:b-1]
        assert len(assigned)==b-1
        last=next(j for j in units if j not in assigned)
        classes=[]
        for j in assigned:
            a=1<<(gap[j].bit_length()-1)
            assert sum(abs(t[j]-p[j])<=4*a for t in table)>=2*sum(
                4*abs(t[j]-p[j])<=a for t in table)
            classes.append((a,64*gap[j]//a))
        key=(p,last,tuple(t>u for t,u in zip(p,q)),tuple(classes))
        groups[key].append(q)
        count+=1
    for (p,last,_,_),targets in groups.items():
        seen=set()
        for q in sorted(targets,key=lambda u:abs(p[last]-u[last])):
            seen.add(q)
            assert seen.issubset(box(table,p,q,units))
    return count


def common_scale(ts,speeds,other):
    # 对同一行的全部非平凡子表逐项检查共同端点、放宽盒以及权的乘积。
    b=len(speeds)
    r=min(3,b)
    js=list(combinations(range(b),r))
    row=[tuple(t*v for v in speeds) for t in ts]
    table=row+other
    count=0
    for k in range(2,len(row)+1):
        for sub in combinations(range(len(ts)),k):
            t0,t1=ts[sub[0]],ts[sub[-1]]
            span=t1-t0
            halves=[[i for i in sub if (2*ts[i]<=t0+t1)==left] for left in (True,False)]
            for side,child in zip((sub[-1],sub[0]),halves):
                p=row[side]
                def enlarged(branch,jset):
                    w=ts[branch[-1]]-ts[branch[0]]
                    return {q for q in table if all(
                        8*min(row[branch[0]][j],row[branch[-1]][j])-abs(speeds[j])*w
                        <=8*q[j]<=
                        8*max(row[branch[0]][j],row[branch[-1]][j])+abs(speeds[j])*w for j in jset)}
                f=g=F(1)
                for jset in js:
                    parent=enlarged(sub,jset)
                    small=enlarged(child,jset)
                    assert small<=parent
                    scale={j:1<<((span*abs(speeds[j])).bit_length()-1) for j in jset}
                    picked={q for q in table if all(scale[j]<=4*abs(q[j]-p[j])<=16*scale[j]
                                                    for j in jset)}
                    assert small<=picked
                    assert all(set(box(table,p,q,jset))<=parent for q in small)
                    f*=F(len(small),len(parent))
                    g*=sum(F(1,len(box(table,p,q,jset))) for q in picked)
                assert f<=g
                count+=1
    return count


def hyperbola(p,m):
    # 在有理基下逐项保存两个坐标，避免以浮点数代替有理线性无关。
    n=8*p*m
    a=(4*m)**2
    d=isqrt(m-1)+1
    total=0
    for j in range(m):
        s=n+1+2*j
        u,v=divmod(j,d)
        assert u<d and F(-1,a**(n+1+2*v))/a**(2*u*d)==F(-1,a**s)
        used=set()
        for pair in product(range(2*j+1,n+1),repeat=p):
            if pair in used:
                continue
            orbit=set(product(*[(x,s-x) for x in pair]))
            assert len(orbit)==1<<p and not (orbit&used)
            used.update(orbit)
            assert all(a**(s-x)+a**x==a**(s-y)+a**y
                       for q in orbit for x,y in zip(q,pair))
            total+=1
        assert len(used)==(n-2*j)**p and 4*len(used)>=3*n**p
        hist=Counter()
        for x,y in product(range(1,n+1),repeat=2):
            assert (a**(s-x)+a**x==a**(s-y)+a**y)==(x==y or x+y==s)
            hist[x+y==s]+=1
        assert hist[1]==n-2*j
        prob=1-F(hist[0],n*n)**p
        assert prob<=F(p,n)
    return total


def main():
    gen=Random(2078)
    c=0
    for b in range(1,4):
        t=[tuple(gen.randrange(1<<gen.randrange(2,12)) for _ in range(b)) for _ in range(38)]
        c+=grouped_test(sorted(set(t)),b)
    m=8
    x=[(4**i,4**(m-i),0,0) for i in range(m)]
    y=[(0,0,4**i,4**(m-i)) for i in range(m)]
    for p,q in product(x,y):
        assert len(box(x+y,p,q,range(4)))==2
    print(f"坐标盒分组核验通过，共 {c} 对，四坐标反例另验 {m*m} 对。")
    n=0
    for b in (2,3,4,5):
        v=(2,-3,6,1,-4)[:b]
        other=[tuple(gen.randrange(-400,400) for _ in range(b)) for _ in range(8)]
        n+=common_scale([0,1,4,23,25,60],v,other)
    print(f"两半树的共同端点与乘积核验通过，共 {n} 次。")
    t=sum(hyperbola(p,m) for p,m in ((1,6),(2,4),(3,2)))
    print(f"双曲线方向、交换概率和整数和核验通过，共 {t} 个轨道。")


if __name__=="__main__":
    main()
