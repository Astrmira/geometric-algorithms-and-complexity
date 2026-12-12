"""验证带方向的三组真点、跨根区间计数及有理数反例。"""

from collections import Counter
from bisect import bisect_left, bisect_right
from fractions import Fraction as F
from itertools import combinations
from random import Random


def proj(p, s):
    return p[1]+s*p[0]


def grab(points, s, b, count):
    eps = min(proj(p,s)-b for p in points)/2
    intervals = sorted((p[0],(b+eps-p[1])/s,p) for p in points)
    out = []
    for _ in range(4):
        assert len(intervals)>=count
        t = intervals[count-1][0]
        out.append([p for _,_,p in intervals[:count]])
        intervals = [a for a in intervals[count:] if a[1]>t]
    return out


def certificate(groups, s):
    a,b,c,d = groups
    b = sorted(b,key=lambda p:proj(p,s))
    c = sorted(c,key=lambda p:proj(p,s))
    mid = (len(b)-1)//2
    if proj(b[mid],s)<=proj(c[mid],s):
        return 0,b[:mid+1],c[mid:],d
    return 1,c[:mid+1],b[mid:],a


def hit(p,q,lam):
    s,b = q
    x,y = p
    return s*x<b and (y<b if lam==1 else 4*y<=b) and proj(p,s)>b


def sampling_checks():
    rng = Random(362003)
    outcomes = Counter()
    for _ in range(420):
        n = rng.randrange(32,79)
        # 直接生成区间；横坐标取右端，纵坐标由左端反解。
        counts = [rng.randrange(1,4) for _ in range(n)]
        ends = [(F(100*n+7*i+10),F(100*n+7*i+10+counts[i])) for i in range(n)]
        s = F(rng.randrange(1,5))
        b = 120*n*s
        P = [(right,b-s*left) for left,right in ends]
        groups = grab(P,s,b,n//6)
        axis,L,M,R = certificate(groups,s)
        assert max(p[axis] for p in L)<min(p[axis] for p in M)<=max(p[axis] for p in M)<min(p[axis] for p in R)
        assert min(p[1-axis] for p in L)>max(p[1-axis] for p in M)>=min(p[1-axis] for p in M)>max(p[1-axis] for p in R)
        assert max(proj(p,s) for p in L)<=min(proj(p,s) for p in M)
        # 同斜率端点、穿过数据点的墙和顶，以及斜边等号都纳入。
        d = max(1,len(M)//3)
        cut = sorted(p[axis] for p in M)[d]
        for lam in (1,4):
            assert all(hit(p,(s,b),lam) for p in P)
            x0,y0 = L[0]
            fine = lam*y0+F(1,10)
            for sv in (s/3,s,3*s,1000*s,(fine-y0/2)/x0):
                if (sv-s)*(1 if axis==0 else -1)<0:
                    continue
                vals = {F(lam*cut if axis else sv*cut),b,sv*x0+y0/2,fine}
                for p in rng.sample(P,3):
                    vals.update((sv*p[0],lam*p[1],proj(p,sv)))
                for bv in vals:
                    q = (sv,bv)
                    if any(hit(p,q,lam) for p in L) and sum(hit(p,q,lam) for p in M)<=d:
                        gate = bv/lam if axis else bv/sv
                        assert (gate<cut if axis and lam==4 else gate<=cut)
                        assert all(not hit(p,q,lam) for p in R)
                        outcomes[axis] += 1
    assert all(outcomes[i] for i in (0,1))
    print(f"区间四组与两种排除方向核验 420 份，墙、顶的非空比较分别为 {outcomes[0]}、{outcomes[1]} 次")


def rectangle_checks():
    rng = Random(362004)
    runs = 0
    for _ in range(260):
        P = rng.sample([(x,y) for x in range(1,10) for y in range(1,10)],14)
        a,b = F(rng.randrange(5,13)),F(rng.randrange(8,36))
        s = b/a
        for lam in (1,4):
            T = [p for p in P if hit(p,(s,b),lam)]
            if not T:
                continue
            e = min(proj(p,s)-b for p in T)/2
            ints = {p:((b+e-p[1])/s,p[0]) for p in T}
            depth = max(sum(l<=t<=u for l,u in ints.values()) for _,t in ints.values())
            intersections = comparable = 0
            for p,z in combinations(T,2):
                l,u = ints[p]
                ll,uu = ints[z]
                overlap = max(l,ll)<=min(u,uu)
                comp = (p[0]-z[0])*(p[1]-z[1])>=0
                assert not comp or overlap
                intersections += overlap
                comparable += comp
            assert comparable<=intersections<=(depth-1)*len(T)
            for t in {u for _,u in ints.values()}:
                rect = {p for p in P if p[0]>=t and p[1]>=b+e-s*t
                        and p[0]<a and (p[1]<b if lam==1 else 4*p[1]<=b)}
                assert rect == {p for p,(l,u) in ints.items() if l<=t<=u}
            runs += 1
    print(f"真实开闭顶矩形与可比点对表核验 {runs} 份")


def repeated_wall(r,K):
    d = (r-1)//128
    step = F(1,16*(K+1))
    eta = step/(100*r)
    common = [(F(1),1+F(j,2*d)*eta) for j in range(1,d+1)]
    P = set(common)
    tables = []
    for i in range(1,K+1):
        a = F(5,4)+i*step
        s = 1/(a-1)
        priv = []
        for j in range(1,r-d+1):
            x = a-step+step*F(j,r-d+1)
            priv.append((x,s*(a-x)+2*eta))
        P.update(priv)
        tables.append(((s,1+s),common+priv))
    assert len(P)==d+K*(r-d)
    totals = Counter()
    for q,pts in tables:
        for lam in (1,4):
            # 每组专属点共线，两道门的极值和斜边的符号均在端点可检验。
            for _,other in tables:
                segment = other[d:]
                res = [hit(p,q,lam) for p in (segment[0],segment[-1])]
                if other==pts:
                    assert all(res) and all(hit(p,q,lam) for p in common)
                else:
                    assert (q[0]*segment[0][0]>=q[1] or
                            max(proj(p,q[0]) for p in (segment[0],segment[-1]))<=q[1])
            totals[lam] += 1
    g = r//6
    stops = []
    for (s,b),pts in tables:
        L,M,R = pts[:g],pts[g:2*g],pts[-g:]
        c = sorted(p[0] for p in M)[d]
        assert set(common)<=set(L) and max(proj(p,s) for p in L)<=min(proj(p,s) for p in M)
        assert c<min(p[0] for p in R) and all(p[0]<b/s for p in R)
        stops.append((c,b/s))
    assert all(u<=v for (_,u),(v,_) in zip(stops,stops[1:]))
    pivot = common[0]
    partners = {z for _,row in tables for z in row[-g:]}
    eligible = sorted(z[0] for z in partners if z[0]>pivot[0] and z[1]<pivot[1])
    ratios = []
    for i,(cut,wall) in enumerate(stops):
        H = bisect_left(eligible,wall)
        t = H-bisect_left(eligible,cut)
        assert H==(i+1)*g and t==g
        ratios.append(F(t,H))
    assert sum(ratios)==sum(F(1,i) for i in range(1,K+1))
    print(f"重复墙区间实例共 {len(P)} 点、{K} 根、{d} 个共享枢点，伙伴底集的调和和精确取等")


def dense_sources(r,D,G):
    """按列的两个有理端点认证整列；不把数百万点展开成稠密矩阵。"""
    g,d = r//6,(r-1)//128
    assert d>=1 and r>=129 and D>=2 and G>=1
    a0 = F(3,2)
    xs = [F(5,4)+F(j+1,12*(r+1)) for j in range(r)]
    extra = [(x+y)/2 for x,y in zip(xs,xs[1:])]
    gap = [xs[g-1]+(xs[g]-xs[g-1])*F(j,2*G+3) for j in range(1,G+1)]
    allx = sorted(xs+extra+gap)
    w = min(v-u for u,v in zip(allx,allx[1:]))/100
    tau = w/100
    pts = [(x,a0-x+tau) for x in xs]
    base = {x:y for x,y in pts}
    base.update({x:a0-x-tau for x in extra+gap})
    tail = set(xs[-g:])
    centers = sorted(tail | set(extra) | set(gap))
    # 每个条目是横坐标、高度下界、上界、点数。辅助单列支持查询最后统一处理。
    cols = [(x,y,y,1) for x,y in base.items()]
    labels = 1
    lowcols = 0
    partdeg = Counter({x:1 for x in tail})
    partner_marks = [(x,base[x],0) for x in tail]
    signed_rows = [(F(1),a0,xs[(g-1)//2],xs[g+d],a0)]
    for z in centers:
        Y = a0-z
        m = z-w
        S = (3*Y/4+w/2)/w
        omega = w/(100*(S+1))
        copies = D if z in tail or z in gap else 1
        step = omega/(copies+1)
        us = [i*step for i in range(1,copies+1)]
        slack = step*step/(100*r)
        local = []
        for u in us:
            slope = S+2*u
            height = Y+w/2+u*u
            wall = m+height/slope
            assert z<wall<z+w and 1<wall<2 and slope*(wall-(z-90*w))>1
            assert slope*wall/4>1 and 0<height-slope*w<base[z]<1
            seg = []
            for j in range(1,r):
                t = u+step*F(2*j-r,20*r)
                x,y = m+t,height-slope*t+slack
                seg.append((x,y))
                cols.append((x,y,y,1))
            assert m-w/4<seg[0][0]<=seg[-1][0]<z
            assert base[z]<seg[-1][1]<=seg[0][1]<1
            assert all(y<a0-x for x,y in (seg[0],seg[-1]))
            # 这些专属点之间的每个开框里放一整列负点。两旧端点与共享点的末间隙无需填。
            for (x0,y0),(x1,y1) in zip(seg,seg[1:]):
                xx = (x0+x1)/2
                line = height-slope*(xx-m)
                lo,hi = line-2*slack,line-slack
                assert y1<lo<=hi<y0 and 0<lo<hi<a0-xx and hi<1
                cols.append((xx,lo,hi,r))
                lowcols += 1
            local.append((u,slope,height,seg))
            anchors,middle = seg[:g],seg[g:2*g]
            receivers = seg[-(g-1):]+[(z,base[z])]
            assert max(y+slope*x for x,y in anchors)<=min(y+slope*x for x,y in middle)
            assert middle[-1][0]<receivers[0][0] and middle[-1][1]>receivers[0][1]
            assert receivers[-2][0]<z and receivers[-2][1]>base[z]
            assert all(c[0]<wall for c in receivers)
            partner_marks.extend((x,y,labels) for x,y in receivers)
            signed_rows.append((slope,height+slope*m,anchors[(g-1)//2][0],middle[d][0],wall))
            labels += 1
            partdeg[z] += 1
        for u,s,h,seg in local:
            for v,ss,hh,others in local:
                # 两条斜边的差与横坐标线性；只需核对私有段两端。
                if u!=v:
                    assert all(y < h-s*(x-m) for x,y in (others[0],others[-1]))
                else:
                    assert all(y > h-s*(x-m) for x,y in (seg[0],seg[-1]))
            # 该标签自己的列在自己的斜边下；别组列比别组的专属直线还低。
    assert all(cols[i][3] in (1,r) for i in range(len(cols)))
    ordered = sorted(cols)
    dx = min(v[0]-u[0] for u,v in zip(ordered,ordered[1:]))
    assert dx>0 and max(c[2] for c in cols)<1 and min(c[1] for c in cols)>0
    # 全部微列横坐标互异。统一的大截距和墙偏移给出严格单列支持。
    big = 100/dx
    xi = min(dx/8,min(c[1] for c in cols)/(4*big))
    assert min(c[0] for c in cols)>1 and max(c[0]+xi for c in cols)<2
    assert big*dx/2>1 and big*xi<min(c[1] for c in cols) and big/4>1
    assert all(pts[i+1][1]<base[x]<pts[i][1] for i,x in enumerate(extra))
    high = {x for x,n in partdeg.items() if n>=D}
    assert high == tail|set(gap)
    L,M = pts[:g],pts[g:2*g]
    cut = sorted(p[0] for p in M)[d]
    for x,y in L:
        elig = [z for z in high if z>x and base[z]<y and z<a0]
        terminal = [z for z in elig if z>=cut]
        assert len(elig)==G+g and len(terminal)==g
        assert all(x<z<cut and base[z]<y and base[z]<a0-z for z in gap)
    # 只枚举真实伙伴坐标，检查静态来源图。两个顶门对这批点均严格通过。
    partner_marks.sort()
    mx = [z[0] for z in partner_marks]
    edges = []
    for i,(s,b,start,cut,wall) in enumerate(signed_rows):
        candidates = partner_marks[bisect_right(mx,start):bisect_left(mx,cut)]
        out = {v for x,y,v in candidates if x<wall and 4*y<b and y+s*x<=b}
        assert all(signed_rows[v][3]<cut for v in out)
        edges.append(out)
    assert len(edges[0])>=D*G and all(not vs for vs in edges[1:])
    print(f"高次数负点实例的两种顶门共用证书：{sum(c[3] for c in cols)} 点、"
          f"{labels+lowcols} 条实际标签、{labels-1} 条辅助三角形；"
          f"{g} 个枢点共享 {G} 个次数为 {D} 的指定负点，终端比例 {F(g,G+g)}；"
          f"中心有 {len(edges[0])} 个来源，最长路只有一条边")
    # 在加单列支持查询之前，另给中心枢点补两侧墙记录。下面具体核验闭顶版。
    if G>=96 and r==129:
        bridge_anchors(cols,signed_rows,partner_marks,pts,g,cut0=xs[g+d],D=D,G=G,K=2)


def bridge_anchors(cols,old_rows,old_marks,pts,g,cut0,D,G,K):
    byx = sorted(cols)
    xs = [x for x,_,_,_ in byx]
    forbidden = set(xs)|{row[4] for row in old_rows}
    maxheight = max(h for x,l,h,n in cols)
    tau0 = pts[0][0]+pts[0][1]-F(3,2)
    assert all(h<=F(3,2)-x+tau0 for x,l,h,n in cols)
    plans = []
    for i,(x,y) in enumerate(pts[:g]):
        ix = bisect_left(xs,x)
        assert byx[ix] == (x,y,y,1)
        dxr = xs[ix+1]-x
        dxl = x-xs[ix-1] if ix else F(1)
        dy = min((l-y for xx,l,hh,n in byx[:ix]),default=F(1))
        assert dy>0
        for j in range(K):
            for near in (False,True):
                step = min(dy,F(1,100))/2**(j+2)
                while True:
                    s = ((4+maxheight+2*y)/min(dxl,dxr,cut0-x)/step if near
                         else (3*y+step)/x)
                    a = x+y/s
                    if a not in forbidden:
                        break
                    step /= 2
                forbidden.add(a)
                if near:
                    assert x<a<min(x+dxr,cut0) and s*dxl/2>maxheight
                else:
                    assert F(3,2)<a<2 and s<1 and s*a/4<y+dy
                plans.append((a,s,i,near,dxr))
    coords = sorted(forbidden)
    sep = min(v-u for u,v in zip(coords,coords[1:]))
    smin = min([v[0] for v in old_rows]+[ss/2 for a,ss,i,near,dr in plans])
    low = min(F(1),smin*sep/10,min(l for x,l,h,n in cols)/10)
    newmarks = set()
    root_marks = [set() for _ in old_rows]
    for xx,yy,j in old_marks:
        root_marks[j].add((xx,yy))
    records = [[(cut0,F(3,2))] for _ in pts[:g]]
    for a,s0,i,near,dr in plans:
        x,y = pts[i]
        width = min(sep/8,low/(4*(s0+1)))
        slack = min(s0*width/(200*g*10),y/8,
                    (s0*a-4*y)*(a-x)/(4*a),
                    dr*(1-s0)/4 if not near else y/8)
        assert slack>0
        s = (y-slack)/(a-x)
        assert s>=s0/2 and s*a>4*y and 0<y-s*(a-x)<=slack
        if not near:
            assert s<1 and slack < (1-s)*dr
        priv = []
        for j in range(1,len(pts)):
            u = a-width*(F(1,2)-F(j,4*len(pts)))
            v = s*(a-u)+2*slack
            priv.append((u,v))
        assert x<priv[0][0] and y>priv[0][1] and priv[0][1]<low
        L = [(x,y)]+priv[:g-1]
        M = priv[g-1:2*g-1]
        R = priv[-g:]
        assert max(proj(p,s) for p in L)<=min(proj(p,s) for p in M)
        assert R[0][0] > M[-1][0] and R[0][1] < M[-1][1]
        assert (R[-1][0]<cut0 if near else R[0][0]>F(3,2))
        assert all(p not in newmarks for p in R)
        newmarks.update(R)
        records[i].append((M[(len(pts)-1)//128][0],a))
        root_marks.append(set(R))
        for (u,v),(uu,vv) in zip(priv,priv[1:]):
            f = s*(a-(u+uu)/2)
            assert 0<vv<f-2*slack<f-slack<v<1
    freq = Counter(p for group in root_marks for p in group)
    high = {p for p,amount in freq.items() if amount>=D}
    first = [i for i,group in enumerate(root_marks) if 2*len(group&high)>=len(group)]
    assert first==[0]
    assert all(sum(a<=cut0 for c,a in track)>=K and
               sum(c>=F(3,2) for c,a in track)>=K for track in records)
    mid = pts[(g-1)//2][0]
    W = {p for p in high if mid<p[0]<cut0 and p[1]+p[0]<=F(3,2) and 4*p[1]<=F(3,2)}
    assert 32*len(W)>(80-1)*len(pts)-64*len(pts) and len(W)>=G
    assert not any(v>=D for v in Counter(p for i in first for p in root_marks[i]).values())
    print(f"闭顶补充 {len(plans)} 条有分组的查询，每个中心枢点前后各有 {K} 条，"
          f"三项合并规则在 B=80、D={D} 时首轮留下中心，次轮删去")


def nested_sources(r,N,threshold):
    g,d = r//6,(r-1)//128
    region = (F(5,4),F(11,8))
    rows, cols, boxes = [],[],[]
    for i in range(N):
        lo,hi = region
        width = hi-lo
        s,a,Y = 8/width,lo+3*width/4,F(1,8**(i+1))
        eps = Y/(100*(r+1))
        points = []
        for j in range(r):
            y0 = Y*(F(1,2)-F(j+1,4*(r+1)))
            x,y = a-y0/s,y0+eps
            points.append((x,y))
            cols.append((x,y,y))
        these = [(x,y,y) for x,y in points]
        for (x,y),(xx,yy) in zip(points,points[1:]):
            t = (x+xx)/2
            low,high = s*(a-t)-2*eps,s*(a-t)-eps
            assert yy<low<high<y
            cols.append((t,low,high))
            these.append((t,low,high))
        assert all(lo<x<a<hi and 0<l<=u<Y<1 for x,l,u in these)
        assert all((0<s*(a-x)<l) == (l==u) for x,l,u in these)
        assert all((l==u or u<s*(a-x)) for x,l,u in these)
        assert s*a/4>1 and s*(a-lo)>1
        x0,x1 = points[g-1][0],points[g][0]
        region = (x0+(x1-x0)/8,x0+(x1-x0)/4)
        assert all(not region[0]<=x<=region[1] for x,l,u in these)
        assert s*(a-region[1])>Y/4
        rows.append((s,a,points[(g-1)//2][0],points[g+d][0],points[-g:]))
        boxes.append((lo,hi,min(l for x,l,u in these),max(u for x,l,u in these)))
    xs = sorted(x for x,l,u in cols)
    gap = min(v-u for u,v in zip(xs,xs[1:]))
    ymin = min(l for x,l,u in cols)
    assert gap>0 and ymin>0
    slope_b = 100/gap
    shift = min(gap/8,ymin/(4*slope_b))
    assert min(xs)>1 and max(xs)+shift<2 and slope_b*gap/2>1 and slope_b*shift<ymin
    graph = []
    for i,(s,a,start,cut,R) in enumerate(rows):
        out = set()
        for j,(ss,aa,start2,cut2,rr) in enumerate(rows):
            if i==j:
                continue
            # 后代全部落在祖先的空隙；反向用高斜率和子单元外无旧点核验。
            if j>i:
                lo,hi,_,top = boxes[j]
                assert start<lo<hi<cut and top<s*(a-hi)
            else:
                assert all(not boxes[i][0]<=x<=boxes[i][1] for x,y in rr)
            if any(start<x<cut and y<=s*(a-x) for x,y in rr):
                out.add(j)
        assert out==set(range(i+1,N))
        graph.append(out)
    alive,counts = set(range(N)),[]
    while alive:
        alive = {i for i in alive if len(graph[i]&alive)>=threshold}
        counts.append(len(alive))
    assert counts==[max(0,N-j*threshold) for j in range(1,(N+threshold-1)//threshold+1)]
    print(f"严格有序的来源图：{N*r*r} 点、{N*r} 条互不相交的实际迹，"
          f"{N} 条签名根、{sum(map(len,graph))} 条来源边，阈值 {threshold} 的余量依次为 {counts}")


if __name__ == "__main__":
    sampling_checks()
    rectangle_checks()
    repeated_wall(257,41)
    dense_sources(129,3,96)
    nested_sources(129,31,4)
