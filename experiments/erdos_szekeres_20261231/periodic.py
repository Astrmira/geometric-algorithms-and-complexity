"""计算旋转路径的整数势。仅依赖标准库，斜率用有理数精确比较。"""
from fractions import Fraction
from itertools import combinations

def events(points):
    P=sorted(points)
    if len(set(x for x,y in P))<len(P):
        raise ValueError("请先作使横坐标互异的剪切")
    edges=sorted((Fraction(v-y,u-x),i,j)
                 for (i,(x,y)),(j,(u,v)) in combinations(enumerate(P),2))
    seen=set()
    for t,i,j in edges:
        if (t,i) in seen or (t,j) in seen:
            raise ValueError("有三点共线")
        seen.update(((t,i),(t,j)))
    return [(i,j) for _,i,j in edges]

def endpoints(n,L):
    # 从各个固定左端出发，按两种斜率次序各扫一次。
    tables=[]
    for arcs in (L,L[::-1]):
        M=[]
        for i in range(n):
            r=[-n-1]*n
            r[i]=0
            for j,k in arcs:
                if r[j]>=0:
                    r[k]=max(r[k],r[j]+1)
            M.append(r)
        tables.append(M)
    return tuple(tables)

def potentials(U,C,K):
    """返回两组整数势。若差分约束不可行，返回空值。"""
    n=len(U)
    a=[0]*n
    for _ in range(n):
        b=[max(a[i]+U[i][j] for i in range(j+1)) for j in range(n)]
        z=[max(b[j]+C[i][j]-K for j in range(i,n)) for i in range(n)]
        if all(x<=y for x,y in zip(z,a)):
            return a,b
        a=list(map(max,a,z))
    return None

def codewords(L,a,b,K):
    """构造每条周期格路在坐标和从零到 K 时的东西、南北步编码。"""
    n=len(a)
    x=a.copy()
    y=b.copy()
    bits=[[] for _ in a]
    for i,j in L:
        while x[j]<=x[i]:
            x[j]+=1
            bits[j].append(1)
        while y[i]<=y[j]:
            y[i]+=1
            bits[i].append(0)
    result=[]
    for i,u in enumerate(bits):
        if x[i]>b[i] or y[i]>a[i]+K:
            raise ArithmeticError("势函数未通过检查")
        u+=[1]*(b[i]-x[i])+[0]*(a[i]+K-y[i])
        # 一步横移经扭转平移后变成一步纵移，反之亦然。
        t=(-a[i]-b[i])%(2*K)
        block=u+[1-v for v in u]
        w=tuple((block+block)[t:t+K])
        if len(u)!=K or sum(w)%2:
            raise ArithmeticError("步数或奇偶性错误")
        result.append(w)
    if len(set(result))!=n:
        raise ArithmeticError("不同点的编码发生冲突")
    return result

def check(points):
    n=len(points)
    if not n:
        raise ValueError("点集不能为空")
    L=events(points)
    U,C=endpoints(n,L)
    K=max([1]+[U[i][j]+C[i][j] for i,j in L])
    pair=potentials(U,C,K)
    if pair is None:
        return K,None
    return K,codewords(L,*pair,K)

if __name__=="__main__":
    P=[(0,-1),(1,1),(2,0),(3,1),(4,-1)]
    Q=[(0,-3),(1,3),(2,1),(3,-2),(4,-2),(5,-3)]
    for X in (P,Q):
        k,words=check(X)
        print("点数",len(X),"最大凸子集大小",k)
        if words is None:
            print("整数势不可行，此法不能判定。")
        else:
            print("偶校验编码",["".join(map(str,w)) for w in words])
