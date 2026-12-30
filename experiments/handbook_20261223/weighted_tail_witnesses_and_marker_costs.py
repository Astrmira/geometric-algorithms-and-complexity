"""核对标记尾部的加权交叠、配对熵差及最优参数。"""
from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import product, combinations
from math import prod
from critical_rotation_and_support_weights import enclosed, log


def verify_constants():
    lo = Q("0.53155539771579124713252080")
    hi = Q("0.53155539771579124713252082")
    assert lo**6 < (1-lo)**5 and hi**6 > (1-hi)**5
    p = enclosed(lo, hi)
    beta = enclosed("1.94007526274942999305", "1.94007526274942999306")
    r = 1-beta/3
    c = 1-5*r/3
    t = c*p/(1-p/6)
    b = c-5*t/6
    b.positive()
    (r-t).positive()
    t.inside("0.23979","0.23980")
    val = -c*log(1-p)
    val.inside("0.31179","0.31180")
    e = -r*log(r)-(1-r)*log(1-r)
    e.inside("0.64947","0.64948")
    print("一般标记系数",val,"指定两列时的系数",e)


def check_pair(records):
    # 将总权乘熵后取指数，全部比较只涉及整数幂的乘积和商。
    def h(*names):
        vals = Counter()
        for row,a in records:
            vals[tuple(row[n] for n in names)] += a
        k = sum(vals.values())
        return Q(k**k,prod(v**v for v in vals.values()))

    s = h('f')
    assert s == h('u',0,1,2)
    x = prod(h(('x',i)) for i in range(3))
    y = prod(h(i) for i in range(3))
    u = h('u')
    w = h('w')
    z = prod(h(('z',i)) for i in range(3))
    for i,j in combinations(range(3),2):
        k = 3-i-j
        assert h(('x',i),j)*h(('x',j),i) >= h(('z',k))*h('u',i,j)
    assert x*x*y*y >= z*u*s*s
    d0 = u*y/s
    d1 = x*y/s**2
    assert d1**3>=d0
    assert d1**2*d0>=(u*w/s)**2
    assert d0>=u*h('b')/s


def verify_pair():
    data=[]
    for i,(u,a,b,c) in enumerate(product(range(3),repeat=4)):
        row={'u':u,0:a,1:b,2:c,'f':2*u+a+b+c,'w':u+a+b+c,'b':a+b+c}
        for j,y in enumerate((a,b,c)):
            row['x',j]=y+u
            row['z',j]=row['w']-y
        data.append((row,1+i%4))
    count=0
    for step in (1,2,4,5,7):
        for off in range(len(data)):
            part={}
            for k in range(len(data)):
                row,a=data[(step*k+off)%len(data)]
                part.setdefault(row['f'],(row,a))
            check_pair(list(part.values()))
            count+=1
    print("整数熵乘积比较通过，保留表数",count)


def witness(table):
    # 同一外推码只留一条边。将所有见证按两份低层条件概率展开。
    assert len({w+j+t for w,j,t in table})==len(table)
    left=defaultdict(set)
    right=defaultdict(set)
    freq=Counter()
    joint=Counter()
    for w,j,t in table:
        left[w].add((j,t))
        right[w-j-t].add((j,t))
        freq[j]+=table[w,j,t]
        joint[j,t]+=table[w,j,t]
    total=sum(freq.values())
    tails={t for _,_,t in table}
    def wt(i,s,t):return Q(joint[i,s]*joint[i,t],total*freq[i])
    guess=sum(max(wt(i,s,t) for i in freq) for s,t in product(tails,repeat=2))
    assert max(freq.values())<=total*guess<=total
    seen={}
    differences=defaultdict(set)
    lhs=Q(0)
    rhs=Q(0)
    for w,j,h in table:
        b=w-j-h
        for i in freq:
            first=[s for s in tails if (i,s) in left[w]]
            last=[t for t in tails if (i,t) in right[b]]
            lhs+=Q(sum(joint[i,s] for s in first)*sum(joint[i,t] for t in last),total*freq[i])
            for s,t in product(first,last):
                u=b+i+t
                assert w+i+s==u+j+h+s-t
                key=(u,j,h,s,t)
                assert key not in seen
                seen[key]=(w,i)
                differences[u,j,h,s-t].add((w,i,s))
                rhs+=wt(i,s,t)
    assert lhs==rhs
    assert all(len(v)==1 for v in differences.values())
    return len(seen)


def verify_witness():
    count=0
    for m,k in product(range(2,7),range(1,6)):
        # 通过多种错位和稀疏删选制造同一端点有多种尾部选择的样例。
        for step in (0,1,2,3):
            edges={}
            for w,j,t in product(range(12),range(m),range(k)):
                h=w+7*j+2*t
                if (w+2*j+t+step)%5:
                    edges.setdefault(h, (w,7*j,2*t))
            count+=witness({p:1+(h+step)%3 for h,p in edges.items()})
    print("两端交叠的加权恒等式和尾部差集的复原核验通过，见证对数",count)


if __name__=="__main__":
    verify_constants()
    verify_pair()
    verify_witness()
