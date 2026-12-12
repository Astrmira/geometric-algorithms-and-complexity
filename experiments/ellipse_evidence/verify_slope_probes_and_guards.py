"""用整数和有理数复核 36n 的斜率区间、成批护卫、秩树收缩和支撑反例。"""

from fractions import Fraction as F
from itertools import combinations, product
from random import Random

from verify_routed_light_losses import gates, hit


def score(p, t):
    return p[1] + t*p[0]


def parts(P, B, q, closed=False):
    T = {i for i in B if hit(P[i], q, closed)}
    Z = {i for i in B if gates(P[i], q, closed)}-T
    return T, Z


def probe(P, T, Z, t, h):
    top = sorted(Z, key=lambda i: (score(P[i], t), i), reverse=True)[:h+1]
    if len(top) <= h:
        return set(T), set(top)
    d = score(P[top[-1]], t)
    return {i for i in T if score(P[i], t)>d}, set(top)


def window(P, T, Z, s, k, h):
    assert len(T)>=k
    left, right = [], []
    for i in T:
        x, y = P[i]
        lo, hi = [], []
        for j in Z:
            X, Y = P[j]
            assert Y+s*X < y+s*x
            if X==x:
                continue
            t = F(Y-y, x-X)
            if t>0:
                (lo if X<x else hi).append(t)
        lo.sort(reverse=True)
        hi.sort()
        left.append(lo[h] if len(lo)>h else F(0))
        if len(hi)>h:
            right.append(hi[h])
    # 正无穷右端排在所有有限右端之前（按降序）。
    missing = len(T)-len(right)
    return sorted(left)[k-1], None if missing>=k else sorted(right, reverse=True)[k-missing-1]


def check_chord_directions(P,T,Z,s,k,h):
    a,b=window(P,T,Z,s,k,h)
    if not a or b is None:
        return 0
    before,L=probe(P,T,Z,a,h)
    after,R=probe(P,T,Z,b,h)
    core=T-before-after
    if not core:
        return 0
    assert len(before)<k and len(after)<k and len(L)==len(R)==h+1
    for l,z in product(L,R):
        xl,yl=P[l]
        xz,yz=P[z]
        t=F(yl-yz,xz-xl)
        assert a<t<b and len(probe(P,T,Z,t,h)[0])>=k
        assert all(xl<P[p][0]<xz and yz<P[p][1]<yl and score(P[p],t)>score(P[l],t) for p in core)
    return (h+1)**2


def representatives(intervals):
    ends = sorted({F(0)} | {v for pair in intervals for v in pair if v is not None})
    cells = [(a+b)/2 for a,b in zip(ends, ends[1:])]+[ends[-1]+1]
    rest = [set(i for i,t in enumerate(cells) if a<t and (b is None or t<b)) for a,b in intervals]
    pivots = []
    while rest:
        pivot = min(map(max, rest))
        pivots.append(cells[pivot])
        rest = [row for row in rest if pivot not in row]
    return pivots


def check_windows():
    rng = Random(36140)
    checks = ties = certs = chords = 0
    for closed in (False, True):
        for _ in range(50):
            P = rng.sample(list(product(range(1,15), repeat=2)), 19)
            Q = rng.sample(list(product(range(4,20), range(4,40))), 8)
            intervals=[]
            for q in Q:
                s=F(q[1],q[0])
                T,Z=parts(P, range(len(P)), q, closed)
                if not T:
                    continue
                roots=sorted({F(0),s}|{F(P[j][1]-P[i][1],P[i][0]-P[j][0])
                    for i in T for j in Z if P[i][0]!=P[j][0] and
                    F(P[j][1]-P[i][1],P[i][0]-P[j][0])>0})
                samples=set(roots[1:])|{(a+b)/2 for a,b in zip(roots,roots[1:])}|{roots[-1]+1}
                for h in (0,1,2):
                    for k in sorted({1,max(1,(len(T)+1)//2),len(T)}):
                        a,b=window(P,T,Z,s,k,h)
                        chords+=check_chord_directions(P,T,Z,s,k,h)
                        for t in samples:
                            keep,_=probe(P,T,Z,t,h)
                            assert (len(keep)>=k)==(a<t and (b is None or t<b))
                            ties+=int(t==a or t==b)
                            checks+=1
                intervals.append(window(P,T,Z,s,max(1,(len(T)+1)//2),0))
            if intervals:
                result=representatives(intervals)
                def separate(u,v):
                    return (u[1] is not None and u[1]<=v[0]) or (v[1] is not None and v[1]<=u[0])
                opt=max(k for k in range(len(intervals)+1) if any(
                    all(separate(u,v) for u,v in combinations(group,2)) for group in combinations(intervals,k)))
                assert len(result)==opt
                certs+=1
    assert ties and certs
    return checks,ties,certs,chords


def check_data_palette():
    # 参数平面的直线为三个门限；顶点、边和二维面均有代表查询。
    P=[(20,80),(23,77),(26,74),(47,54),(48,53),(49,52),(50,51),
       (51,50),(72,28),(75,25),(78,22),(35,30),(110,60)]
    n=len(P)
    proj={(x,y) for x,y in P}
    def positive_crossings(lines):
        return {t for (a,b),(c,d) in combinations(lines,2) if a!=c
                and (t:=F(d-b,a-c))>0}
    cross=positive_crossings(proj)
    ends=[min(cross)/2,max(cross)*2]
    configurations=extra=faces=0
    for closed in (False,True):
        coef=4 if closed else 1
        events=sorted(positive_crossings(proj|{(x,0) for x,y in P}|{(0,coef*y) for x,y in P}))
        probes=set(events)|{(a+b)/2 for a,b in zip([F(0)]+events,events)}|{events[-1]+1}
        rows=set()
        for s in probes:
            a,b=s.numerator,s.denominator
            gates_x=[2*x*a for x,y in P]
            gates_y=[2*coef*y*b for x,y in P]
            upper=[2*(x*a+y*b) for x,y in P]
            ts=sorted(set(gates_x+gates_y+upper))
            heights=set(ts)|{(i+j)//2 for i,j in zip([0]+ts,ts)}|{ts[-1]+1}
            for height in heights:
                passed=[i for i in range(n) if gates_x[i]<height and
                        (gates_y[i]<=height if closed else gates_y[i]<height)]
                T=tuple(i for i in passed if height<upper[i])
                Z=tuple(i for i in passed if height>=upper[i])
                rows.add((T,Z))
                faces+=1
        for k,h in ((1,0),(1,1),(2,1)):
            marked=[]
            for l,z in product(P,repeat=2):
                if l[0]>=z[0] or l[1]<=z[1]:
                    continue
                t=F(l[1]-z[1],z[0]-l[0])
                if sum(l[0]<p[0]<z[0] and z[1]<p[1]<l[1] and score(p,t)>score(l,t) for p in P)>=2*k:
                    marked.append(t)
            step=(h+1)**2
            palette=set(ends+sorted(marked)[step-1::step])
            for T,Z in rows:
                if len(T)<4*k:
                    continue
                assert any(len(probe(P,T,Z,t,h)[0])>=k for t in palette)
                extra+=not any(len(probe(P,T,Z,t,h)[0])>=k for t in ends)
                configurations+=1
    assert extra
    return faces,configurations,extra


def ranks(P, axis):
    return {i:j for j,i in enumerate(sorted(range(len(P)), key=lambda i:(P[i][axis],i)))}


def fork(size, a, b):
    low, high = 0, size
    while True:
        cut=(low+high)//2
        if a<cut<=b:
            return low,cut,high
        if b<cut:
            high=cut
        else:
            low=cut


def nested_step(P, q, S, rect, rx, ry, u, v, k, h):
    X0,X1,Y0,Y1=rect
    B={i for i in range(len(P)) if X0<=rx[i]<X1 and Y0<=ry[i]<Y1}
    T,Z=parts(P,B,q)
    assert S<=T and len(S)>=4*k
    left,L=probe(P,T,Z,u,h)
    right,R=probe(P,T,Z,v,h)
    assert len(left)<k and len(right)<k
    A=S-left-right
    children_x,children_y=[],[]
    for l,z in product(L,R):
        xl,yl=P[l]
        xz,yz=P[z]
        t=F(yl-yz,xz-xl)
        assert u<t<v and all(xl<P[p][0]<xz and yz<P[p][1]<yl and score(P[p],t)>score(P[l],t) for p in A)
        lo,cx,hix=fork(len(P),rx[l],rx[z])
        bot,cy,hiy=fork(len(P),ry[z],ry[l])
        D={i for i in B if lo<=rx[i]<hix and bot<=ry[i]<hiy}
        assert A<=D
        assert len({i for i in D&T if rx[i]<cx})<k
        assert len({i for i in D&T if ry[i]<cy})<k
        children_x.append((cx,hix))
        children_y.append((cy,hiy))
    I=min(children_x,key=lambda w:w[1]-w[0])
    J=min(children_y,key=lambda w:w[1]-w[0])
    nxt=(*I,*J)
    assert I!=(X0,X1) and J!=(Y0,Y1)
    core={p for p in A if I[0]<=rx[p]<I[1] and J[0]<=ry[p]<J[1]}
    assert len(core)>=len(S)-4*(k-1)
    assert all(rx[p]<I[0] and J[0]<=ry[p]<J[1] for p in L)
    assert all(ry[p]<J[0] and I[0]<=rx[p]<I[1] for p in R)
    return core,nxt,L|R


def check_nesting():
    P=[(49900+i,100010-49900-i) for i in range(128)]
    q=(100000,100000)
    for a in (20000,38000):
        for i in range(2):
            p=(a+i,100000-a-i)
            P.extend([p,p[::-1]])
    for a,n in ((28000,510),(42000,254),(44000,124)):
        P.extend((a+i,a+i) for i in range(n))
    assert len(P)==1024
    rx,ry=ranks(P,0),ranks(P,1)
    S=set(range(128))
    rect=(0,len(P),0,len(P))
    old=set()
    T,Z=parts(P, range(len(P)), q)
    assert check_chord_directions(P,T,Z,F(1),4,1)==4
    for expected in (512,768):
        S,rect,removed=nested_step(P,q,S,rect,rx,ry,F(1,2),F(2),4,1)
        assert rect==(expected,1024,expected,1024) and not old&removed
        old|=removed
    assert len(old)==8 and len(S)==128
    # 此例在最后的小矩形中能被识别，并不声称它全局逃过了所有局部测试。
    assert probe(P,S,set(),F(2),1)[0]==S
    return len(S),len(old)


def supported(J,r):
    D=4000*r*(r+1)
    step=D//(10*(r+1))
    eta=D//(1000*(r+1))
    cores=[(45*D//100+i*step, D-45*D//100-i*step+eta) for i in range(1,r+1)]
    left=[(D//5+i*step,D-D//5-i*step) for i in range(1,r+1)]
    right=[(7*D//10+i*step,D-7*D//10-i*step) for i in range(1,r+1)]
    guards=left+right
    for i,((x,y),(X,Y)) in enumerate(zip(cores,cores[1:]),1):
        guards.extend([((x+X)//2,D-(x+X)//2),(x+step//4,2*D),(2*D+i*D//(10*r),(y+Y)//2)])
    assert len({x for x,y in cores+guards})==len(cores)+len(guards)
    big=100*D**2
    U=10*(big+1)
    M=2*big+7
    points=[]
    labels=[]
    centers=[]
    Lsets=[]
    Rsets=[]
    for j in range(J):
        H=M**j
        V=M**(J-1-j)
        base=len(points)
        points.extend((x*U*H,y*V) for x,y in cores)
        centers.append(len(labels))
        labels.append(((D*U*H,D*V),set(range(base,base+r))))
        Lsets.append(set())
        Rsets.append(set())
        for i,(x,y) in enumerate(guards):
            at=len(points)
            if i<r:
                Lsets[-1].add(at)
            elif i<2*r:
                Rsets[-1].add(at)
            points.extend((x*U*H,z*V) for z in [y]+list(range(1,r)))
            labels.append((((x*U+1)*H,big*V),set(range(at,at+r))))
    assert len(points)==J*(5*r*r-2*r)
    supported_points=set()
    checked_pairs=0
    for a,expected in labels:
        actual={i for i,p in enumerate(points) if hit(p,a)}
        assert actual==expected and len(actual)==r and not (supported_points & actual)
        supported_points|=actual
    assert len(supported_points)==len(points)
    windows=[]
    for j,idx in enumerate(centers):
        q,T=labels[idx]
        s=F(q[1],q[0])
        _,Z=parts(points,range(len(points)),q)
        for t,guardside in ((3*s/4,Lsets[j]),(5*s/4,Rsets[j])):
            assert min(score(points[i],t) for i in guardside)>max(score(points[i],t) for i in T)
            assert not probe(points,T,Z,t,r-1)[0]
        assert probe(points,T,Z,s,r-1)[0]==T
        a,b=window(points,T,Z,s,1,r-1)
        assert a>=3*s/4 and b is not None and b<=5*s/4
        windows.append((a,b))
        other=[points[i] for i in supported_points-T]
        for i,k in combinations(sorted(T),2):
            x,y=points[i]
            X,Y=points[k]
            assert x<X and Y<y
            assert any(x<xx<X and Y<yy<y for xx,yy in other)
            assert any(x<xx<X and yy>=y for xx,yy in other)
            assert any(Y<yy<y and xx>=X for xx,yy in other)
            checked_pairs+=1
    assert len(representatives(windows))==J
    return len(points),len(labels),checked_pairs


if __name__=="__main__":
    checks,ties,certs,chords=check_windows()
    print(f"方向区间和直接投影比对 {checks} 次，其中端点等号 {ties} 次；最小方向表与不交区间证书比对 {certs} 组；两端失败后得到 {chords} 个成功的护卫点对方向（计重）。",flush=True)
    faces,rows,extra=check_data_palette()
    print(f"开闭模型共检查 {faces} 个参数位置，数据方向表覆盖 {rows} 个表与门槛组合，其中 {extra} 个仅靠两端哨兵无法覆盖。",flush=True)
    core,guards=check_nesting()
    print(f"两次严格的双轴收缩保留同一批 {core} 个真点，两轮共有 {guards} 个互异负护卫。",flush=True)
    for J,r in ((1,8),(3,8),(4,10),(2,16)):
        n,m,pairs=supported(J,r)
        print(f"{J} 份、每迹 {r} 点，支撑底集 {n} 点、真实标签 {m} 条，矩形和两轴窗帘阻挡复核 {pairs} 对。",flush=True)
