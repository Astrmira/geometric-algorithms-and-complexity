"""用有理数及同列高度端点核验交叉门限实例和区间分配。"""

from fractions import Fraction as F
from random import Random
from itertools import combinations


def distribute(families, quotas):
    if len(set(quotas))>1:
        # 不等配额拆成单位请求；同一原组不保证只占一个连续角段。
        owners=[i for i,k in enumerate(quotas) for _ in range(k)]
        pieces=distribute([families[i] for i in owners],[1]*len(owners))
        return {i:[v for j,row in pieces.items() if owners[j]==i for v in row] for i in range(len(quotas))}
    # 按最早能交足配额的右端分段；开端点相接时不占用下一段。
    rows = {i: sorted(row, key=lambda v:v[1]) for i,row in enumerate(families)}
    assert all(len(row)>=sum(quotas) for row in rows.values())
    out = {}
    while rows:
        i = min(rows, key=lambda j:rows[j][quotas[j]-1][1])
        out[i] = rows.pop(i)[:quotas[i]]
        cut = out[i][-1][1]
        rows = {j:[v for v in row if v[0]>=cut] for j,row in rows.items()}
        assert all(len(row)>=sum(quotas[j] for j in rows) for row in rows.values())
    selected = sorted(v for row in out.values() for v in row)
    assert all(u[1]<=v[0] for u,v in zip(selected,selected[1:]))
    return out


def interval_checks():
    rng = Random(361007)
    for _ in range(1000):
        n = rng.randrange(1,10)
        quotas = [rng.randrange(1,5) for _ in range(n)]
        rows = []
        for i in range(n):
            x = rng.randrange(6)
            row = []
            for _ in range(sum(quotas)+rng.randrange(4)):
                y = x+rng.randrange(1,5)
                row.append((x,y))
                x = y+rng.randrange(3)
            rows.append(row)
        distribute(rows,quotas)
    # 相同窗口表给出总配额条件的紧例。
    rows = [[(2*j,2*j+1) for j in range(8)] for _ in range(4)]
    distribute(rows,[2]*4)
    print("整数端点分配表 1000 张及相同窗口的取等例通过")


def bounded_chain(rows, demand, cutoff, brute):
    def next_to(u,v):
        return u[1]<=v[0] and u[2]>v[2] and u[3]<v[3]
    good=sorted((u for u in rows if u[4]>=cutoff),key=lambda u:u[0])
    if brute:
        return any(all(next_to(a,b) for a,b in zip(chain,chain[1:]))
                   for chain in combinations(good,demand))
    dp=[]
    for j,row in enumerate(good):
        dp.append(1+max((dp[i] for i in range(j) if next_to(good[i],row)),default=0))
    return max(dp,default=0)>=demand


def check_boxes():
    rng=Random(361008)
    nontrivial=0
    for _ in range(320):
        n=rng.randint(3,7)
        yy=rng.sample(range(1,n+1),n)
        ranks=[(i+1,yy[i]) for i in range(n)]
        demand=rng.randint(1,3)
        def generate(is_left):
            rows=[]
            for j in range(8):
                k=rng.randint(1,n)
                a,b=(20+rng.randint(1,n),k) if is_left else (k,20+rng.randint(1,n))
                s=F(b,a)
                rows.append((s-F(1,500),s+F(1,500),a,b,k))
            return rows
        left,right=generate(True),generate(False)
        pairs=[([row for row in left if row[4]>=y and rng.randrange(5)],
                [row for row in right if row[4]>=x and rng.randrange(5)]) for x,y in ranks]
        boxes=[]
        for (x,y),(ll,rr) in zip(ranks,pairs):
            Y=max((k for k in range(y,n+1) if bounded_chain(ll,demand,k,False)),default=0)
            X=max((k for k in range(x,n+1) if bounded_chain(rr,demand,k,False)),default=0)
            boxes.append((x,X,y,Y))
        predicted=max(sum(a<=i<=b and c<=j<=d for a,b,c,d in boxes)
                      for i in range(1,n+1) for j in range(1,n+1))
        opt=0
        for mask in range(1,1<<n):
            subset=[i for i in range(n) if mask>>i&1]
            if len(subset)<=opt:
                continue
            X=max(ranks[i][0] for i in subset)
            Y=max(ranks[i][1] for i in subset)
            if all(bounded_chain(pairs[i][0],demand,Y,True) and
                   bounded_chain(pairs[i][1],demand,X,True) for i in subset):
                opt=len(subset)
        assert predicted==opt
        nontrivial+=int(opt>=2)
    print(f"共同区域的最大可服务点数与枚举核对 320 张表，其中 {nontrivial} 张可同时服务至少两点")


def band(x,y,z,n):
    # 表示同一横坐标处含两个端点的 n 个等距有理高度。
    assert n>=1 and (y==z if n==1 else y<z)
    return x,y,z,n


def extremes(cols):
    return (min(c[0] for c in cols),max(c[0] for c in cols),
            min(c[1] for c in cols),max(c[2] for c in cols))


def check(r,L,lam,export_verified=False):
    N = 2*L+1
    aq = bq = F(3,2)
    y = [F(1,100*16**i) for i in range(r)]
    x = [aq-yv/2 for yv in y]
    u = y[-1]
    B = 100/u
    e = u**3/(10**7*(N+1)**2*B**2)
    piv = [band(xv,yv,yv,1) for xv,yv in zip(x,y)]
    guard = [band(F(5,4),F(24,100), F(241,1000),r),
             band(aq-u/100,u/400,u/300,r)]
    between = [band(x[i]+y[i]/(100*B),y[i]/10,101*y[i]/1000,r) for i in range(r-1)]
    cols = piv+guard+between
    fans = []
    for i in range(r):
        for right in (False,True):
            if right:
                a = x[i]+y[i]/(2*B)
                b,X = B, a*(1-2/B)
            else:
                a,b,X = F(9,5),F(11*lam,10)*y[i],F(8,5)
            s = b/a
            Y = b-s*X
            local,queries = [],[]
            for j in range(N):
                t = j*e
                h = Y-s*t-t*t
                local.append(band(X+t,h-e*e/100,h+e*e/100,r-1))
                sj,bj = s+2*t,b+2*X*t+t*t-e*e/4
                queries.append((bj/sj,bj,sj))
            amin,bmin,smin = map(min,zip(*queries))
            amax,bmax,smax = map(max,zip(*queries))
            assert 1<=amin<=amax<2
            if right:
                assert x[i]<amin<=amax<(x[i+1] if i+1<r else aq) and bmin>bq
            else:
                assert amin>aq and y[i]<bmin/lam<=bmax/lam<(y[i-1] if i else bq/lam)
            assert all(aa>A and bb<C for (aa,bb,_),(A,C,_) in zip(queries,queries[1:]))
            fans.append((i,right,local,queries,(amin,amax,bmin,bmax,smin,smax),extremes(local)))
    def absent(querybox,box):
        _,am,bm,bM,_,sM=querybox
        xl,xr,yl,yr=box
        return xl>=am or yl>bM/lam or yr+sM*xr<=bm
    def uniform(q,c):
        a,b,s=q
        X,lo,hi,n=c
        def hits(v):
            return X<a and (v<b if lam==1 else 4*v<=b) and v+s*X>b
        v0,v1=hits(lo),hits(hi)
        # 两端都假时排除中间跨过整个可行高度区间。
        assert v0==v1
        if not v0:
            assert X>=a or (lo>=b if lam==1 else 4*lo>b) or hi+s*X<=b
        return v0
    main=(aq,bq,F(1))
    assert all(uniform(main,c)==(j<r) for j,c in enumerate(cols))
    assert all(absent((aq,aq,bq,bq,1,1),g[-1]) for g in fans)
    for t,gg in [(F(1,2),guard[0]),(F(3),guard[1])]:
        assert gg[1]+t*gg[0]>max(c[2]+t*c[0] for c in piv)
        assert (gg[0]<x[0] if t<1 else gg[0]>x[-1])
    for gidx,(i,right,local,qs,qbox,box) in enumerate(fans):
        for idx,c in enumerate(cols):
            btest=(c[0],c[0],c[1],c[2])
            if idx==i:
                assert all(uniform(q,c) for q in qs)
            else:
                assert absent(qbox,btest)
        for other,fan in enumerate(fans):
            if other!=gidx:
                assert absent(qbox,fan[-1])
        for j,q in enumerate(qs):
            assert all(uniform(q,c)==(h==j) for h,c in enumerate(local))
            if j%2:
                for step in [-1,1]:
                    t=q[2]+step*5*e/4
                    c,z=local[j],local[j+step]
                    assert z[1]+t*z[0]>c[2]+t*c[0] and (z[0]-c[0])*step>0
                assert (q[2]+5*e/4<F(1,2) if not right else q[2]-5*e/4>3)
        if i<r-1 and not right:
            assert all(xc>x[-1] and y[i+1]<lo<=hi<y[i] for xc,lo,hi,_ in local)
        if i>0 and right:
            assert all(x[i-1]<xc<x[i] and lo>y[0] for xc,lo,hi,_ in local)
    for sign in [False,True]:
        rows=[[(q[2]-5*e/4,q[2]+5*e/4) for j,q in enumerate(f[3]) if j%2]
              for f in fans if f[1]==sign]
        m=min(r,L)
        distribute(rows[:m],[L//m]*m)
    allcols=cols+[c for f in fans for c in f[2]]
    assert all(F(3,4)<c[0]<2 and c[1]>0 for c in allcols)
    xs=sorted({c[0] for c in allcols})
    gap=min(b-a for a,b in zip(xs,xs[1:]))
    low=min(c[1] for c in allcols)
    high=max(c[2] for c in allcols)
    big=100*(1+xs[-1])*(1+high)/gap
    dx=min(gap/8,xs[0]*low/(4*big))
    # 支持查询位于本列右方，之前任何列的斜边都高于数据全集。
    for c in guard+between:
        a=c[0]+dx
        assert sum(C[0]==c[0] for C in allcols)==1 and 1<a<2
        assert big*gap/a>high and big*dx/a<low and big/lam>high
    h=r//128
    assert r-1>=h+1 and all(x[i]<c[0]<x[i+1] and y[i+1]<c[1]<=c[2]<y[i]
                             for i,c in enumerate(between))
    count=sum(c[3] for c in allcols)
    labels=1+len(guard+between)+sum(len(f[3]) for f in fans)
    print(f"顶门系数 {lam}，迹重 {r}，每侧链长 {L}，点数 {count}，标签 {labels}，"
          f"全部 {r} 个交叉框各含一个中心真点")
    if export_verified:
        # 返回经上述完整几何检查的列证书，供后续小交换及排名检查复用。
        return piv,fans


if __name__ == "__main__":
    interval_checks()
    check_boxes()
    for lam in [1,4]:
        for r,L in [(9,8),(129,3)]:
            check(r,L,lam)
