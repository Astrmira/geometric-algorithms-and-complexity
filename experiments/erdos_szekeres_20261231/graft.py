"""用互补的半周约束分簇，核对循环汉明球计数和精确补点。"""
from functools import cache
from itertools import combinations, product
from random import Random

from corona import audit
from gapcycle import chi
from periodic import events
from verify_shortcuts import POINTS, area, require


def dist(K,s,t):
    return min((s-t)%(2*K),(t-s)%(2*K))


def profile(K,C):
    """C 是若干对时刻编号及半周链长上限。重复时刻可保留。"""
    require(all(0<=s<2*K and (s+a-K)%2==0 for s,a in C))
    U=[min([K-s%2]+[a+dist(K,s,t) for t,a in C]) for s in range(2*K)]
    L=[K-U[(s+K)%(2*K)] for s in range(2*K)]
    return L,U


def volume(K,C):
    L,U=profile(K,C)
    if any(l>u for l,u in zip(L,U)):
        return 0
    total=0
    for z in range(L[0],U[0]+1,2):
        H={z:1}
        for i in range(1,K+1):
            H={a:H.get(a-1,0)+H.get(a+1,0) for a in range(L[i],U[i]+1,2)}
        total+=H.get(K-z,0)
    return total


@cache
def words(K):
    return [x for x in range(1<<K) if x.bit_count()%2==0]


def center(K,s):
    a=(1<<(s%K))-1
    return a if s>=K else (1<<K)-1-a


def radius(K,s,x):
    return (x^center(K,s)).bit_count()


def codes(K,C):
    return [x for x in words(K) if all(radius(K,s,x)<=a for s,a in C)]


def vector(K,t,d=0,m=1):
    """时刻 t 的有理射线。正的 d 选择该时刻之后的方向。"""
    u=K*m
    v=(t%K)*m+d
    sign=1 if t%(2*K)<K else -1
    return sign*(u*u-v*v),sign*2*u*v


def tree(K,H):
    """优先选取两边大小最接近的有向阈值。"""
    if len(H)<=1:
        return [(0,0)] if H else []
    options=[]
    for s in range(K):
        v=sorted(radius(K,s,x) for x in H)
        for i in range(1,len(v)):
            if v[i-1]!=v[i]:
                options.append((abs(len(v)-2*i),s,v[i-1]))
    _,s,a=min(options)
    A=[x for x in H if radius(K,s,x)<=a]
    B=[x for x in H if radius(K,s,x)>a]
    return s,tree(K,A),tree(K,B)


def circuit(K,C,keep=()):
    """优先按待删除的条件切开，返回每一层的分离方向和两棵子树。"""
    H=codes(K,keep)
    T=[]
    for s,a in C:
        Y=[x for x in H if radius(K,s,x)>a]
        H=[x for x in H if radius(K,s,x)<=a]
        if Y:
            T.append((s,tree(K,Y)))
    A=tree(K,H)
    for s,B in reversed(T):
        A=(s,A,B) if A else B
    return A


def flatten(K,T):
    def depth(Z):
        return 0 if isinstance(Z,list) else 1+max(depth(Z[1]),depth(Z[2]))
    h=depth(T)
    m=h+2
    scale=32*(K*m)**4
    def rec(Z,d):
        if isinstance(Z,list):
            return Z
        s,A,B=Z
        G=rec(A,d+1)
        H=rec(B,d+1)
        x,y=vector(K,s,d+1,m)
        power=scale**(h-d)
        return G+[(u+x*power,v+y*power) for u,v in H]
    return rec(T,0)


def merge(K,s,A,B):
    """保留 A 的原坐标，将 B 整体平移。两组都不含平行于分界的弦。"""
    if not A or not B:
        return A+B
    R=1+max(abs(z) for p in A+B for z in p)
    x,y=vector(K,s)
    # 先偏转一个小角度，让跨组方向避开分界，再拉开到足够大的距离。
    h=32*R*K**4
    u,v=h*x-y,h*y+x
    d=32*(R+K*K)**2
    return A+[(a+d*u,b+d*v) for a,b in B]


def graft(K,C,Q,keep=()):
    check_arcs(K,C+list(keep),Q)
    require(chi(Q)<=K)
    P=Q.copy()
    for j in reversed(range(len(C))):
        s,a=C[j]
        D=C[:j]+list(keep)+[((s+K)%(2*K),K-2-a)]
        H=codes(K,D)
        if H:
            B=flatten(K,tree(K,H))
            P=merge(K,s,P,B)
    require(len(P)==len(Q)+volume(K,keep)-volume(K,C+list(keep)))
    check_arcs(K,keep,P)
    require(P[:len(Q)]==Q and chi(P)<=K)
    return P


def check_arcs(K,C,P):
    """从每条规定射线的反向开始，直接扫描角区间内的链。"""
    if not P:
        return
    for j,b in C:
        x,y=vector(K,j)
        A=sorted((y*u-x*v,x*u+y*v) for u,v in P)
        E=events(A)
        for i,a in C:
            d=(j-i)%(2*K)
            if d>K:
                continue
            u,v=vector(K,i)
            end=(y*u-x*v,x*u+y*v)
            H=[0]*len(P)
            for r,s in E:
                if d==0 or (d<K and area(A[r],A[s],(A[r][0]+end[0],A[r][1]+end[1]))>0):
                    H[s]=max(H[s],H[r]+1)
            require(2*max(H)<=a+b-d)


def family(p):
    K=len(p)
    return [((2*i-q)%(2*K),K-2-q) for i,q in enumerate(p) if q>=0]


def unordered():
    P=[(0,0),(1,100),(4,250),(6,55),(100,150),(110,115),(120,0)]
    require(chi(P)==6)
    E=events(P)
    h=len(E)
    E=E+[(j,i) for i,j in E]
    I=[0,29,5,11]
    def longest(a,b):
        d=[0]*len(P)
        for i,j in (E+E)[a:b]:
            d[j]=max(d[j],d[i]+1)
        return max(d)
    def overlap(a,b):
        if (b-a)%(2*h)>h:
            a,b=b,a
        return longest(b,b+h-(b-a)%(2*h))
    A=[longest(i,i+h) for i in I]
    B=[0,33,38,7]
    require(A==[2,2,3,3])
    for i,j in combinations(range(4),2):
        require((B[i]^B[j]).bit_count()==A[i]+A[j]-2*overlap(I[i],I[j]))
    W=[w for w in words(6) if all((w^z).bit_count()<=a for z,a in zip(B,A))]
    require(len(W)==6)
    print("任意球心的七点障碍通过，偶重量交集",W)


def verify():
    unordered()
    rng=Random(9314)
    cnt=0
    for K in range(2,11):
        for _ in range(180):
            C=[(s,rng.randrange((K-s)%2,K,2)) for s in rng.sample(range(2*K),rng.randint(0,K+2))]
            n=volume(K,C)
            require(n==len(codes(K,C)))
            require(bool(n)==all(a+b>=dist(K,i,j) for (i,a),(j,b) in combinations(C,2)))
            s=rng.randrange(2*K)
            a=rng.randrange((K-s)%2,K+1,2)
            require(n==volume(K,C+[(s,a)])+volume(K,C+[((s+K)%(2*K),K-2-a)]))
            if K<=6 and n:
                Q=flatten(K,tree(K,codes(K,C)))
                require(len(Q)==n and chi(Q)<=K)
                check_arcs(K,C,Q)
                cnt+=1
    print("格路计数、非空条件与互补分拆通过，实点核验组数",cnt)
    # 另取与二分构造无关的原有十六点，略作整数剪切，保留全部输入坐标。
    A=[(1000*x+y,1000*y+x) for x,y in POINTS]
    P=graft(6,[(0,4),(6,4)],A)
    print("保留给定点集",len(A),"补点后",len(P))
    for p in [(0,)*5,(0,)*6,(1,)*6,(0,1,2,-1,0,1,-1),(1,)*7,(2,)*8,(3,)*9]:
        K=len(p)
        C=family(p)
        W,O,gap=audit(p)
        require(volume(K,C)==W)
        Q=flatten(K,tree(K,codes(K,C)))
        check_arcs(K,C,Q)
        require(chi(Q)<=K)
        # 只解除一半条件时，原点集连同新点都还要满足留下的条件。
        R=C[::2]
        B=flatten(K,circuit(K,C[1::2],R))
        require(len(B)==volume(K,R) and chi(B)<=K)
        check_arcs(K,R,B)
        P=flatten(K,circuit(K,C))
        require(len(P)==1<<(K-1) and chi(P)==K)
        print("参数",K,"中心",W,"同尺度外簇",sum(O),"额外补入",gap,"最后点数",len(P),flush=True)


if __name__=="__main__":
    verify()
