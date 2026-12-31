"""给螺旋上的每个位置配一簇。用整数坐标独立核验闭路和最大凸子集。"""
from fractions import Fraction as F
from itertools import combinations, product
from math import ceil, comb, exp, log, log2

from corona_points import axes, ray
from band import paths
from gapcycle import chi, extreme
from periodic import events
from spiral import turns
from verify_shortcuts import area, require


def direction(u):
    a,b=ray(u)
    return int(a*10**9),int(b*10**9)


def local(a,M,b,p):
    """只在中部填横步，按横坐标阈值制作一个小簇。"""
    S=[tuple(sum(i<t for i in I) for t in range(M)) for I in combinations(range(b,M-b),p)]
    P=[[0,0] for _ in S]
    power=1
    for s,L in enumerate(zip(*S)):
        for j in range(min(L)+1,max(L)+1):
            u=a+(s+F(17+j,47))/M
            x,y=direction(u)
            for z,w in zip(P,L):
                if w>=j:
                    z[0]+=power*x
                    z[1]+=power*y
            power*=10**9
    return list(map(tuple,P))


def make(k,r,M,b,p,shift=F(1,31)):
    m=2*k+1
    G=[]
    for t in range(r*m+2):
        i,j=divmod(t,m)
        a=(2*j+shift+F(i,4*(r+1)))/m
        x,y=direction(a)
        P=local(a,M,b,p)
        base=10**(8*(t+1))*(1+max(abs(y) for z in P for y in z))
        G.append([(base*x+u,base*y+v) for u,v in P])
    return G


def join(H,G,C):
    A=C+[u for B in G for u in B]
    R=1+max(abs(x)for z in A for x in z)
    V=[(u*R*10**8,v*R*10**8)for u,v in H]
    return A+V,V


def audit(k,r,M,b,p):
    G=make(k,r,M,b,p)
    n=len(G)
    K=(n-1)//(r+1)
    require(len(G[0])==comb(M-2*b,p) and n>K*(r+1))
    H=axes((0,)*K)
    C=[(0,0),(3271,1289),(2467,-1171)]
    P,V=join(H,G,C)
    require(set(extreme(P))==set(V))
    # 每个位置任取一点，所有相邻三点方向及每条边横向符号都不变。
    R=[B[0] for B in G]
    require(turns(R)==r+1)
    for i in range(n):
        for z,x,y in product(G[i-2],G[i-1],G[i]):
            require(area(z,x,y)>0)
            require((x[0]<y[0])==(R[i-1][0]<R[i][0]))
    Q=chi(P)
    print("螺旋",k,r,"每簇",len(G[0]),"凸包",K,"点数",len(P),"最大凸子集",Q,
          "闭路比",F(n,r+1),flush=True)
    require(Q==K)


def central(K,k,S):
    """枚举周期字，核对每个弧段的上界，包括跨反向接缝的情形。"""
    count=0
    for w in product((0,1),repeat=K):
        if sum(w)%2:
            continue
        a=w+tuple(1-x for x in w)+w
        X=[0]
        for x in a:
            X.append(X[-1]+x)
        if all(K*(X[i+j]-X[i]-S)<=k*j for i in range(2*K) for j in range(1,K+1)):
            count+=1
    require((2**(K-1)-count)<=4*K*K*2**(K-1)*exp(-8*S*(k/K-.5)))
    return count


def medians(lo,hi):
    """按子树在先、父节点在后的顺序列出所有二分阈值。"""
    if lo>=hi:
        return []
    t=(lo+hi+1)//2
    return medians(lo,t-1)+medians(t,hi)+[t]


def central_arcs(K):
    """给全部周期字配置阈值向量，逐区间核对跨点链长。"""
    W=list(paths(K,0))
    n=len(W)
    P=[[0,0] for _ in W]
    A=K+2
    base=100*A**4
    power=1
    for s in range(K):
        D=[w[s] for w in W]
        for j,t in enumerate(medians(min(D),max(D)),1):
            for B,x in zip(P,D):
                if x>=t:
                    B[0]+=power*A
                    B[1]+=power*(s*A+j)
            power*=base
    P=[tuple(v) for v in P]
    W=[w+tuple(i-x for i,x in enumerate(w))+tuple(K+x for x in w)
       for _,w in sorted(zip(P,W))]
    H=[[] for _ in range(K)]
    R=sorted(P)
    for i,j in events(P):
        s=(R[j][1]-R[i][1])//(R[j][0]-R[i][0])
        require(0<=s<K and W[i][s]<W[j][s] and W[i][s+1:K]==W[j][s+1:K])
        H[s].append((i,j))
    H+=[[(j,i) for i,j in B] for B in H]
    H+=H[:K]
    h0=K.bit_length()
    for l in range(2*K):
        Y=[0]*n
        for t in range(l,l+K+1):
            for i,j in H[t]:
                Y[j]=max(Y[j],Y[i]+1)
            s=max(range(l,t+1),key=lambda u:u%K)
            if s==l and t==l+K:
                bound=2*h0+max(w[t]-w[l] for w in W)
            else:
                bound=h0+max(w[s]-w[l] for w in W)+max(w[t]-w[s] for w in W)
            require(max(Y)<=bound)
    print("二分阈值的跨点链长核对通过，周期",K,"格路数",n)


def profile(M,p,b):
    """核对缩小参数上的前后缀界和跨半周的区间界。"""
    k=M-p
    D=0
    cases=0
    for I in combinations(range(b,M-b),p):
        A=[int(i in I) for i in range(M)]
        X=[0]
        for t in A+[1-x for x in A]+A:
            X.append(X[-1]+t)
        d=max(abs(M*X[i]-i*p) for i in range(M+1))
        for i in range(M+1):
            require(X[i]==0 or M*(X[i]+1)<=i*k)
            require(p==X[M-i] or M*(p-X[M-i]+1)<=i*k)
        for i in range(2*M):
            for t in range(1,M+1):
                require(M*(X[i+t]-X[i])<=k*t+2*d)
        cases+=1
        D=max(D,d)
    require(cases==comb(M-2*b,p))
    print("局部格路",M,p,b,"合计",cases,"最大偏差",F(D,M))


def estimate(K):
    T=ceil((K*log(K)**2)**(1/3))
    k=ceil(K/2+4*K*log(K)/T)
    M=K-300*T
    p=M-k
    N=M-32*T
    block=int(T*T/log(K))
    count=(N+block-1)//block
    require(k<=K-400*T and 0<p<N and p*M<=k*N)
    a=p/N
    bits=N*(-a*log2(a)-(1-a)*log2(1-a))-5*count*log2(K)
    length=F(T*(2*k+1)+2,T+1)
    require(bits>0 and length>K)
    print("参数",K,"每簇点数的二进对数下界与参数之比",round(bits/K,10),
          "闭路平均长度与参数之比",round(float(length/K),6))


if __name__=="__main__":
    for M,p,b in [(10,1,3),(16,2,4),(20,3,6)]:
        profile(M,p,b)
    print("小参数下满足全部弧段条件的中心字数",central(12,9,1))
    for k in (5,6,7,8):
        central_arcs(k)
    audit(10,3,11,4,1)
    for K in (10**9,10**12,10**15):
        estimate(K)
