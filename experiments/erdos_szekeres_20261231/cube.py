"""用二元串计数，并在给定点集以外的两个位置补齐。"""
from functools import cache
from itertools import product
from math import comb
from sector import block, construct, join, lower, measure, require
from periodic import endpoints, events

def legal(K,a,b,d):
    return K>=2 and 0<=d<=min(a,b) and max(a,b)<K

@cache
def ball(N,r):
    return sum(comb(N,i) for i in range(min(N,r)+1))

@cache
def overlap(N,a,b,h):
    require(0<=h<=N)
    return sum(comb(h,t)*ball(N-h,min(a-t,b-h+t)) for t in range(h+1))

def volume(K,a,b,d):
    require(legal(K,a,b,d))
    N=K-1
    return overlap(N,a,b,min(N,a+b-2*d))

def build(K,a,b,d):
    require(legal(K,a,b,d))
    N=K-1
    if a+b-d<N:
        return construct(K,a,b,d)
    # 在补球不相交的区间，取连续的杯帽组，所有边均为正斜率。
    P=()
    for i in range(N-b,a+1):
        P=join(P,block(i,N-i),0)
    return [(x,y) for x,y,_ in P]

def padding(K,a,b,d):
    """两个外簇都把指向原点集的方向排在第一位。负半径表示不放点。"""
    require(legal(K,a,b,d))
    N=K-1
    u,v=N-1-a,N-1-b
    U=(u,u,u) if u>=0 else None
    V=(v,v,v) if v>=0 else None
    if a+b-d>=N:
        return U,V
    if a==d:
        return U,None
    if b==d:
        return None,V
    return U,(v,a,a-d-1)

def check_split(K,a,b,d):
    N=K-1
    U,V=padding(K,a,b,d)
    size=volume(K,a,b,d)
    if a+b-d>=N:
        require(size==ball(N,a)+ball(N,b)-(1<<N))
    else:
        require(size==lower(K,a,b,d))
    for Q,c in ((U,a),(V,b)):
        if Q is not None:
            require(legal(K,*Q) and Q[0]+c<=N-1)
            size+=volume(K,*Q)
    if U is not None and V is not None:
        require(U[1]+V[1]<=N-1 and d+U[2]+V[2]<=N-2)
    require(size==1<<N)
    extra=0
    if a>d and b<N:
        v0=N-1-b
        h=min(a-d-1,v0)
        require(legal(K,v0,a,h))
        extra=volume(K,v0,a,h)
    require(volume(K,a,b,d)+extra==ball(N,a))

def complete(P,K,a,b,d):
    """输入为整数点。输出三个整数点簇，第一簇只是把原坐标原样复制。"""
    require(legal(K,a,b,d))
    require(all(x<=y for x,y in zip(measure(P),(K,a,b,d))))
    U,V=padding(K,a,b,d)
    B=[] if U is None else build(K,*U)
    C=[] if V is None else build(K,*V)
    # 三个中心依次为原点、正纵轴和正横轴。局部纵轴正向均指向第一目标。
    A=list(map(tuple,P))
    B=[(x,-x-y) for x,y in B]
    C=[(-x-y,x) for x,y in C]
    radius=max(max(abs(x),abs(y)) for x,y in A+B+C)
    scale=64*(radius+1)**2
    return A,[(x,y+scale) for x,y in B],[(x+scale,y) for x,y in C]

def extend_one(P,K,a,b,d):
    """保留从上方观察的下链限制，在右边补入一个点簇。"""
    require(legal(K,a,b,d))
    require(all(x<=y for x,y in zip(measure(P),(K,a,b,d))))
    N=K-1
    if a==d or b==N:
        return list(P)
    v=N-1-b
    h=min(a-d-1,v)
    Q=build(K,v,a,h)
    radius=max(max(abs(x),abs(y)) for x,y in list(P)+Q)
    scale=64*(radius+1)**2
    return list(P)+[(scale-y,x) for x,y in Q]

def convexity(P):
    # 整数剪切使第一坐标互异，再核验一般位置与固定端点链长。
    s=1+2*max(abs(y) for x,y in P)
    W=sorted((s*x+y,y) for x,y in P)
    L=events(W)
    U,C=endpoints(len(W),L)
    return max([1]+[U[i][j]+C[i][j] for i,j in L])

def triangle(K,r,d):
    """给三角形的六个有向角标安排球心，返回六个二元串的整数表示。"""
    N=K-1
    require(len(d)==3 and sum(d)<=N-2)
    edges=((0,1),(1,0),(1,2),(2,1),(2,0),(0,2))
    bounds=[]
    for i,(p,q) in enumerate(edges):
        u,v=edges[(i+1)%6]
        if p==u:
            require(legal(K,r[p,q],r[p,v],d[p]))
            bounds.append(min(N,r[p,q]+r[p,v]-2*d[p]))
        else:
            bounds.append(N-1-r[p,q]-r[q,p])
    require(min(bounds)>=0 and sum(bounds)>=N)
    centers={}
    full=(1<<N)-1
    used=z=0
    for i,(edge,bound) in enumerate(zip(edges,bounds)):
        centers[edge]=z
        count=min(bound,N-used)
        exceptions=((1<<count)-1)<<used
        z^=exceptions if i%2 else full^exceptions
        used+=count
    require(z==0 and used==N)
    for p,q in edges:
        require((centers[p,q]^centers[q,p]).bit_count()>r[p,q]+r[q,p])
        v=3-p-q
        require((centers[p,q]^centers[p,v]).bit_count()<=r[p,q]+r[p,v]-2*d[p])
    return centers

def triangular_checks():
    count=0
    for K in range(3,8):
        N=K-1
        for x,y,z in product(range(N),repeat=3):
            # 对向半径之和取满。其余情形由减小半径得到。
            r={(0,1):x,(1,0):N-1-x,(1,2):y,(2,1):N-1-y,(2,0):z,(0,2):N-1-z}
            parts=[range(1+min(r[i,j] for j in range(3) if i!=j)) for i in range(3)]
            for d in product(*parts):
                if sum(d)>N-2:
                    continue
                C=triangle(K,r,d)
                total=0
                union=set()
                for i in range(3):
                    j,k=[s for s in range(3) if s!=i]
                    a,b=r[i,j],r[i,k]
                    group={w for w in range(1<<N) if (w^C[i,j]).bit_count()<=a and (w^C[i,k]).bit_count()<=b}
                    target=volume(K,a,b,d[i])
                    require(len(group)>=target and not group&union)
                    union.update(group)
                    total+=target
                require(total<=1<<N)
                count+=1
    print("三角形六球心构造核验",count,"组。")

def verify(limit=25,point_limit=6):
    counts=[0,0,0]
    for K in range(2,limit+1):
        N=K-1
        for a,b in product(range(K),repeat=2):
            for d in range(min(a,b)+1):
                tag=K,a,b,d
                check_split(*tag)
                counts[0]+=1
                if K<=10:
                    delta=(1<<min(N,a+b-2*d))-1
                    size=sum(v.bit_count()<=a and (v^delta).bit_count()<=b for v in range(1<<N))
                    require(volume(*tag)==size)
                    counts[1]+=1
                if K>point_limit:
                    continue
                P=build(*tag)
                require(len(P)==volume(*tag))
                A,B,C=complete(P,*tag)
                require(P==A and len(A+B+C)==1<<N and convexity(A+B+C)==K)
                Q=extend_one(P,*tag)
                U,C0=endpoints(len(Q),events(Q))
                require(len(Q)==ball(N,a) and max(max(row) for row in U)<=a)
                require(max([1]+[U[i][j]+C0[i][j] for i in range(len(Q)) for j in range(i+1,len(Q))])<=K)
                counts[2]+=1
    print("容量恒等式",counts[0],"组。直接枚举二元串",counts[1],"组。平面补点",counts[2],"组。")
    for tag in ((6,2,2,1),(6,4,4,3),(6,3,2,0)):
        A,B,C=complete(build(*tag),*tag)
        print("原参数",tag,"三簇点数",len(A),len(B),len(C),"最大凸子集大小",convexity(A+B+C))

if __name__=="__main__":
    verify()
    triangular_checks()
