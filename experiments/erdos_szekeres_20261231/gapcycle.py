"""用整数叉积核验凸包弧替换、最小分摊和分摊比的取等例。"""
from fractions import Fraction
from functools import cmp_to_key
from itertools import combinations
from math import cos, pi, sin
from random import Random

from periodic import endpoints, events
from verify_shortcuts import area, require, POINTS


def extreme(P):
    """一般位置、至少三点。返回逆时针排列的凸包顶点。"""
    def chain(A):
        W=[]
        for x in A:
            while len(W)>1 and area(W[-2],W[-1],x)<0:
                W.pop()
            W.append(x)
        return W[:-1]
    V=sorted(P)
    return chain(V)+chain(V[::-1])


def chi(P):
    if len(P)<=2:
        return len(P)
    # 剪切消去整数点的投影重合，然后按固定端点的上下链独立计算。
    scale=1+2*max(abs(y) for x,y in P)
    L=events([(scale*x+y,y) for x,y in P])
    U,C=endpoints(len(P),L)
    return max(U[i][j]+C[i][j] for i,j in L)


def radial(X,z):
    """以极点 z 为起点，按射线顺序计算链长。计入末点，不计 z。"""
    L=sorted(X,key=cmp_to_key(lambda a,b:-area(z,a,b)))
    W={}
    best={}
    for j,q in enumerate(L):
        best[q]=1
        for i,p in enumerate(L[:j]):
            W[p,q]=1+max((W[a,p] for a in L[:i] if area(a,p,q)>0),default=1)
            best[q]=max(best[q],W[p,q])
    return best,W


def direct(H,Q):
    """内部只用 Q 的弧增益，包括可能为负的整段替换。"""
    h=len(H)
    W={}
    for i,p in enumerate(H):
        D,F=radial(Q,p)
        W[i,h]=max(D.values(),default=0)+1-h
        for r in range(1,h):
            v=H[(i+r)%h]
            L=[z for z in Q if area(p,z,v)>0]
            n=max((F[a,b] for a in L for b in L if (a,b) in F and area(a,b,v)>0),
                  default=int(bool(L)))
            W[i,r]=n+1-r
    return W


def relax(W,h,start,width):
    """沿展开的凸包作任意次弧替换，返回各前缀的最佳总增益。"""
    A=[0]
    for t in range(1,width+1):
        A.append(max(A[u]+W[(start+u)%h,t-u] for u in range(max(0,t-h),t)))
    return A


def budget(W,h,value):
    """给定总额，求差分约束的一组势并直接核验边分摊。"""
    b=[0]*h
    for _ in range(h-1):
        for (i,d),w in W.items():
            j=(i+d)%h
            b[j]=max(b[j],b[i]+w-value*((i+d)//h))
    b.append(b[0]+value)
    z=[y-x for x,y in zip(b,b[1:])]
    require(all(sum((z*2)[i:i+d])>=w for (i,d),w in W.items()))
    require(sum(z)==value and min(z)>=0)
    return z


def inspect(P):
    require(len(set(P))==len(P)>=3 and all(area(*t) for t in combinations(P,3)))
    H=extreme(P)
    Q=[p for p in P if p not in H]
    h=len(H)
    W=direct(H,Q)
    g=0
    value=0
    for i,p in enumerate(H):
        A=relax(W,h,i,h*h)
        D,_=radial([q for q in P if q!=p],p)
        # 这次允许任意外点入链。逐条弧核对，含首尾相同的整圈。
        for r in range(1,h):
            require(A[r]==D[H[(i+r)%h]]-r)
        require(A[h]==1+max(D.values())-h)
        g=max(g,A[h])
        value=max(value,max(Fraction(A[t*h],t) for t in range(1,h+1)))
    require(chi(P)==max(chi(Q),h+g))
    require(g<=value<=(2-Fraction(1,(h+1)//2))*g)
    budget(W,h,value)
    z=budget(W,h,-(-value//1))
    require(all(isinstance(x,int) for x in z))
    return h,g,value


def example(h,g,stride=1):
    """浮点数只用来选取候选整数点，所有性质重新以整数核验。"""
    m=h if h%2 else h-1
    s=m//2
    rng=Random(h+g)
    def point(a,x,y):
        u,v=cos(a),sin(a)
        return (round(u*x-v*y)+rng.randrange(1000),round(v*x+u*y)+rng.randrange(1000))
    H=[point(2*pi*i/m,10**16,0) for i in range(m)]
    if h>m:
        H.append(point(1.01*pi/m,10**16,0))
    P=H.copy()
    for i in range(0,m,stride):
        # 左半平面含从 i 起的 s+1 个原顶点。
        a=(2*i+s)*pi/m
        extra=int(h>m and cos(a-1.01*pi/m)<0)
        for t in range(s+g+extra):
            P.append(point(a,10**12+10**4*t*t,-10**8*t))
    return P


def main():
    rng=Random(19147)
    inspect(list(POINTS))
    for n in range(3,15):
        for _ in range(100):
            P=[(rng.randrange(10**8),rng.randrange(10**8)) for _ in range(n)]
            inspect(P)
    print("已核对固定十六点及 1200 个一般位置样本")
    for h in range(3,8):
        s=(h-1)//2
        g=3*s+2
        P=example(h,g)
        value=(2-Fraction(1,s+1))*g
        require(inspect(P)==(h,g,value))
        print("凸包",h,"总点数",len(P),"可实现增益",g,"最小实数分摊",value)
    h,g=15,1
    P=example(h,g,5)
    k,u,v=inspect(P)
    require((k,u)==(h,g) and v>=Fraction(3,2))
    print("凸包",h,"总点数",len(P),"可实现增益",u,"最小实数分摊",v)


if __name__=="__main__":
    main()
